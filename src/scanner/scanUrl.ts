import { fetchPage } from './fetchPage.js';
import { extractPageData } from './extractPageData.js';
import { allRules } from '../rules/index.js';
import { runRules } from '../engine/runRules.js';
import { calculateScore } from '../engine/score.js';

export async function scanUrl(url: string) {
  const html = await fetchPage(url);
  const page = extractPageData(url, html);
  const results = runRules(page, allRules);
  const score = calculateScore(results);
  return { url, page, results, score };
}
