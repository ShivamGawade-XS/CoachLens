import assert from 'node:assert/strict';
import { test } from 'node:test';
import process from 'node:process';
import groqHandler from '../api/groq.js';

async function withEnv(values, run) {
  const originalValues = Object.fromEntries(
    Object.keys(values).map((key) => [key, process.env[key]])
  );
  Object.assign(process.env, values);
  try {
    return await run();
  } finally {
    for (const [key, value] of Object.entries(originalValues)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

function request(body, headers = {}) {
  return new Request('https://coachlens.test/api/groq', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });
}

test('does not accept a browser-exposed VITE key as the server API secret', async () => {
  const response = await withEnv({
    NODE_ENV: 'test',
    VERCEL_ENV: '',
    GROQ_API_KEY: '',
    VITE_GROQ_API_KEY: 'not-a-server-secret',
    UPSTASH_REDIS_REST_URL: '',
    UPSTASH_REDIS_REST_TOKEN: ''
  }, () => groqHandler(request({
    messages: [{ role: 'user', content: 'hello' }]
  })));

  assert.equal(response.status, 500);
  assert.match((await response.json()).error, /not configured on server/);
});

test('rejects request bodies over the proxy size limit', async () => {
  const response = await withEnv({
    NODE_ENV: 'test',
    VERCEL_ENV: '',
    GROQ_API_KEY: 'server-only-test-key',
    UPSTASH_REDIS_REST_URL: '',
    UPSTASH_REDIS_REST_TOKEN: ''
  }, () => groqHandler(request('x'.repeat(65537))));

  assert.equal(response.status, 413);
});

test('rejects malformed message roles and content', async () => {
  const response = await withEnv({
    NODE_ENV: 'test',
    VERCEL_ENV: '',
    GROQ_API_KEY: 'server-only-test-key',
    UPSTASH_REDIS_REST_URL: '',
    UPSTASH_REDIS_REST_TOKEN: ''
  }, () => groqHandler(request({ messages: [{ role: 'tool', content: 'hello' }] })));

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /supported role/);
});

test('rejects unapproved models before contacting the provider', async () => {
  const response = await withEnv({
    NODE_ENV: 'test',
    VERCEL_ENV: '',
    GROQ_API_KEY: 'server-only-test-key',
    UPSTASH_REDIS_REST_URL: '',
    UPSTASH_REDIS_REST_TOKEN: ''
  }, () => groqHandler(request({
    model: 'unapproved/model',
    messages: [{ role: 'user', content: 'hello' }]
  })));

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /not allowed/);
});

test('requires rate limiting in production', async () => {
  const response = await withEnv({
    NODE_ENV: 'production',
    VERCEL_ENV: 'production',
    UPSTASH_REDIS_REST_URL: '',
    UPSTASH_REDIS_REST_TOKEN: ''
  }, () => groqHandler(request({
    messages: [{ role: 'user', content: 'hello' }]
  })));

  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /rate limiting is not configured/);
});
