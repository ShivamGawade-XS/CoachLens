import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // Rate Limiting
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if ((!upstashUrl || !upstashToken) &&
      (process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production')) {
    return new Response(JSON.stringify({ error: 'Production rate limiting is not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  if (upstashUrl && upstashToken) {
    const ratelimit = new Ratelimit({
      redis: new Redis({ url: upstashUrl, token: upstashToken }),
      limiter: Ratelimit.slidingWindow(60, '1 h'),
      analytics: false,
    });
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const { success } = await ratelimit.limit(ip);
    if (!success) {
      return new Response(JSON.stringify({ error: 'Rate limit exceeded. Try again in an hour.' }), {
        status: 429,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Groq API key not configured on server' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const contentLength = Number(req.headers.get('content-length') || 0);
    if (contentLength > 65536) {
      return new Response(JSON.stringify({ error: 'Request body exceeds the 64 KB limit' }), {
        status: 413,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const rawBody = await req.text();
    if (new TextEncoder().encode(rawBody).byteLength > 65536) {
      return new Response(JSON.stringify({ error: 'Request body exceeds the 64 KB limit' }), {
        status: 413,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON request body' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 20) {
      return new Response(JSON.stringify({ error: 'Request must include between 1 and 20 messages' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const messageRoles = new Set(['system', 'user', 'assistant']);
    if (body.messages.some((message) =>
      !message || !messageRoles.has(message.role) || typeof message.content !== 'string'
    )) {
      return new Response(JSON.stringify({ error: 'Each message must have a supported role and string content' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    const messageLength = body.messages.reduce((total, message) => total + message.content.length, 0);
    if (messageLength > 20000) {
      return new Response(JSON.stringify({ error: 'Combined message content exceeds the 20,000 character limit' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const availableModels = [...new Set([
      process.env.GROQ_MODEL,
      process.env.GROQ_ANALYZE_MODEL,
      'openai/gpt-oss-20b',
      'openai/gpt-oss-120b',
      'llama-3.1-8b-instant',
      'llama-3.3-70b-versatile'
    ].filter(Boolean))];
    const requestedModel = body.model || process.env.GROQ_MODEL || 'openai/gpt-oss-20b';
    if (!availableModels.includes(requestedModel)) {
      return new Response(JSON.stringify({ error: 'Requested model is not allowed' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    const candidateModels = [
      requestedModel,
      ...availableModels.filter((model) => model !== requestedModel)
    ];
    if (body.response_format && body.response_format.type !== 'json_object') {
      return new Response(JSON.stringify({ error: 'Only JSON object response format is supported' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    const temperature = body.temperature ?? 0.3;
    const maxTokens = body.max_tokens ?? 1000;
    if (typeof temperature !== 'number' || temperature < 0 || temperature > 2 ||
        !Number.isInteger(maxTokens) || maxTokens < 1 || maxTokens > 2000) {
      return new Response(JSON.stringify({ error: 'Invalid generation settings' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    let response = null;
    let lastErrorMsg = '';

    for (const model of candidateModels) {
      const payload = {
        model,
        messages: body.messages,
        temperature,
        max_tokens: maxTokens,
        ...(body.response_format ? { response_format: body.response_format } : {})
      };
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        response = res;
        break;
      }

      const errClone = res.clone();
      const errData = await errClone.json().catch(() => null);
      lastErrorMsg = errData?.error?.message || res.statusText;
      console.warn(`Groq model ${model} failed in api/groq (${lastErrorMsg}). Trying next candidate...`);

      // If unauthorized (401), fail fast
      if (res.status === 401) {
        return new Response(JSON.stringify({ error: `Groq API error: ${lastErrorMsg}` }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    if (!response || !response.ok) {
      return new Response(JSON.stringify({ error: `Groq API error: ${lastErrorMsg || 'All candidate models failed'}` }), {
        status: response ? response.status : 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(response.body, {
      status: response.status,
      headers: {
        'Content-Type': response.headers.get('Content-Type') || 'application/json',
        'Cache-Control': 'no-cache'
      }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
