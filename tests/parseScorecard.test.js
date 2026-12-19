import test from 'node:test';
import assert from 'node:assert/strict';
import { parseScorecard } from '../src/utils/parseScorecard.js';

test('rejects scorecard text with no numeric data', () => {
  assert.equal(parseScorecard('This is a team announcement for the cricket match').isValid, false);
});

test('accepts a complete pasted scorecard', () => {
  const text = `Team A Batting
Rahul Sharma 45 (30) SR 150
Team B Bowling
Dev Kumar 4-0-32-2 ER 8.0`;
  assert.equal(parseScorecard(text).isValid, true);
});

test('redirects URL input to the URL import tab', () => {
  const result = parseScorecard('https://cricheroes.in/scorecard/123');
  assert.equal(result.isValid, false);
  assert.equal(result.hint, 'url_tab');
});
