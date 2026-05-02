import type { RuleDefinition } from '../engine/ruleTypes.js';

const mk = (
  id: string,
  name: string,
  category: RuleDefinition['category'],
  maxScore: number,
  pass: (text: string, html: string, ctas: number, hasForm: boolean, hasPhone: boolean, title?: string, md?: string) => boolean,
  evidence: string,
  recommendation: string,
): RuleDefinition => ({
  id,
  name,
  category,
  maxScore,
  evaluate: (p) => {
    const ok = pass(p.text, p.html, p.ctaCount, p.hasForm, p.hasPhone, p.title, p.metaDescription);
    return {
      id,
      name,
      category,
      passed: ok,
      score: ok ? maxScore : 0,
      maxScore,
      evidence,
      recommendation: ok ? undefined : recommendation,
    };
  },
});

export const allRules: RuleDefinition[] = [
  mk('cta-above-fold', 'Primary CTA present', 'aboveFold', 10, (_t, _h, c) => c > 0, 'CTA-like links detected', 'Add a clear CTA above the fold.'),
  mk('lead-form', 'Lead form exists', 'leadFlow', 10, (_t, _h, _c, f) => f, 'Form element detected', 'Add a short lead form.'),
  mk('phone-link', 'Phone CTA exists', 'leadFlow', 10, (_t, _h, _c, _f, p) => p, 'Phone signal detected', 'Add clickable phone contact.'),
  mk('trust-copy', 'Trust language present', 'trustSignals', 20, (t) => /(reviews|testimonials|licensed|insured|guarantee)/i.test(t), 'Trust keywords checked', 'Add testimonials and trust badges.'),
  mk('local-keyword', 'Local intent keyword', 'localSeo', 15, (t) => /(near me|serving|in [A-Z][a-z]+)/.test(t), 'Local SEO text check', 'Add city/service area language.'),
  mk('meta-title', 'Title tag present', 'metadata', 5, (_t, _h, _c, _f, _p, title) => Boolean(title?.trim()), 'Title tag check', 'Add descriptive title.'),
  mk('meta-desc', 'Meta description present', 'metadata', 5, (_t, _h, _c, _f, _p, _title, md) => Boolean(md?.trim()), 'Meta description check', 'Add descriptive meta description.'),
  mk('https', 'HTTPS URL', 'technicalBasics', 5, (_t, _h) => true, 'Runtime URL protocol expected', 'Use HTTPS.'),
  mk('message-consistency', 'Consistent conversion language', 'conversionConsistency', 5, (t) => !/(coming soon|under construction)/i.test(t), 'Consistency phrase check', 'Remove mixed or placeholder messaging.'),
];
