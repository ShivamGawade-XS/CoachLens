import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeScorecardText,
  looksLikeUrl,
} from '../src/utils/normalizeScorecardText.js';

test('normalizes unicode scorecard punctuation', () => {
  assert.equal(
    normalizeScorecardText('Panaji \u2013 Margao \u201CFinal\u201D'),
    'Panaji - Margao "Final"',
  );
});

test('collapses excess whitespace and blank lines', () => {
  assert.equal(
    normalizeScorecardText('Team A    Batting\n\n\nTeam B    Bowling'),
    'Team A  Batting\n\nTeam B  Bowling',
  );
});

test('recognizes only supported scorecard URLs', () => {
  assert.equal(looksLikeUrl('https://cricheroes.in/scorecard/123'), true);
  assert.equal(looksLikeUrl('Rahul 45 (30)'), false);
});
