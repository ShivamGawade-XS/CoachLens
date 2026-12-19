import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSeasonForm } from '../src/utils/seasonScoring.js';

test('season form excludes records with unknown match impact', () => {
  const matches = [
    {
      date: '2026-05-01T00:00:00.000Z',
      analysis: {
        players: [
          { name: 'A', role: 'Batsman', match_impact: null, tag: 'Aggressor' },
        ],
      },
    },
  ];

  assert.deepEqual(calculateSeasonForm(matches), []);
});

test('season form calculates only explicit numeric match impact', () => {
  const matches = [
    {
      date: '2026-05-01T00:00:00.000Z',
      analysis: {
        players: [
          { name: 'A', role: 'Batsman', match_impact: '6', tag: 'Aggressor' },
        ],
      },
    },
    {
      date: '2026-05-08T00:00:00.000Z',
      analysis: {
        players: [
          { name: 'A', role: 'Batsman', match_impact: '8', tag: 'Aggressor' },
        ],
      },
    },
  ];

  assert.equal(calculateSeasonForm(matches)[0].score, 7);
});
