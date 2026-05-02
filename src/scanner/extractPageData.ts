import * as cheerio from 'cheerio';
import type { PageData } from '../engine/ruleTypes.js';

export function extractPageData(url: string, html: string): PageData {
  const $ = cheerio.load(html);
  const text = $('body').text().replace(/\s+/g, ' ').trim();
  const links = $('a').toArray();
  const ctaCount = links.filter((a) => /(call|book|schedule|get quote|contact|start)/i.test($(a).text())).length;
  return {
    url,
    html,
    text,
    title: $('title').text() || undefined,
    metaDescription: $('meta[name="description"]').attr('content'),
    hasPhone: /tel:/i.test(html) || /\(\d{3}\)\s?\d{3}-\d{4}/.test(text),
    hasForm: $('form').length > 0,
    ctaCount,
  };
}
