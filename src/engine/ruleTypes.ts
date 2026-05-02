export type RuleCategory =
  | 'aboveFold'
  | 'leadFlow'
  | 'trustSignals'
  | 'localSeo'
  | 'metadata'
  | 'technicalBasics'
  | 'conversionConsistency';

export interface PageData {
  url: string;
  html: string;
  text: string;
  title?: string;
  metaDescription?: string;
  hasPhone: boolean;
  hasForm: boolean;
  ctaCount: number;
}

export interface RuleResult {
  id: string;
  name: string;
  category: RuleCategory;
  passed: boolean;
  score: number;
  maxScore: number;
  evidence: string;
  recommendation?: string;
}

export interface RuleDefinition {
  id: string;
  name: string;
  category: RuleCategory;
  maxScore: number;
  evaluate: (page: PageData) => RuleResult;
}
