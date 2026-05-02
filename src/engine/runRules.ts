import type { PageData, RuleDefinition, RuleResult } from './ruleTypes.js';

export function runRules(page: PageData, rules: RuleDefinition[]): RuleResult[] {
  return rules.map((r) => r.evaluate(page));
}
