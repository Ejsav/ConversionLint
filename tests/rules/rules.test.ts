import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { extractPageData } from '../../src/scanner/extractPageData.js';
import { runRules } from '../../src/engine/runRules.js';
import { allRules } from '../../src/rules/index.js';
import { calculateScore } from '../../src/engine/score.js';

describe('rules', () => {
  it('scores stronger page higher', () => {
    const good = readFileSync('tests/fixtures/sample-good.html', 'utf8');
    const weak = readFileSync('tests/fixtures/sample-weak.html', 'utf8');
    const goodScore = calculateScore(runRules(extractPageData('https://example.com', good), allRules)).total;
    const weakScore = calculateScore(runRules(extractPageData('https://example.com', weak), allRules)).total;
    expect(goodScore).toBeGreaterThan(weakScore);
  });
});
