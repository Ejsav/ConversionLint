import { CATEGORY_WEIGHTS } from './weights.js';
import type { RuleResult } from './ruleTypes.js';

export function calculateScore(results: RuleResult[]) {
  const categories = Object.keys(CATEGORY_WEIGHTS) as (keyof typeof CATEGORY_WEIGHTS)[];
  const breakdown = categories.map((category) => {
    const bucket = results.filter((r) => r.category === category);
    const earned = bucket.reduce((s, r) => s + r.score, 0);
    const possible = bucket.reduce((s, r) => s + r.maxScore, 0) || 1;
    const weighted = Math.round((earned / possible) * CATEGORY_WEIGHTS[category]);
    return { category, earned, possible, weighted, max: CATEGORY_WEIGHTS[category] };
  });
  const total = breakdown.reduce((s, c) => s + c.weighted, 0);
  return { total, breakdown };
}
