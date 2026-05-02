import { writeFileSync } from 'node:fs';
import { scanUrl } from '../scanner/scanUrl.js';
import { markdownReport } from '../reports/markdownReport.js';

const url = process.env.INPUT_URL;
const output = process.env.INPUT_OUTPUT || 'conversionlint-report.md';
const failUnder = Number(process.env.INPUT_FAIL_UNDER || '0');

if (!url) throw new Error('INPUT_URL is required');

const scan = await scanUrl(url);
const report = markdownReport(scan);
writeFileSync(output, report, 'utf8');
console.log(report);
if (scan.score.total < failUnder) process.exit(1);
