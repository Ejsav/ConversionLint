#!/usr/bin/env node
import { Command } from 'commander';
import { z } from 'zod';
import { normalizeUrl } from './utils/normalizeUrl.js';
import { scanUrl } from './scanner/scanUrl.js';
import { terminalReport } from './reports/terminalReport.js';
import { markdownReport } from './reports/markdownReport.js';
import { jsonReport } from './reports/jsonReport.js';
import { writeFileSync } from 'node:fs';

const program = new Command();
program
  .argument('<url>')
  .option('--report', 'write markdown report')
  .option('--json', 'print json report')
  .option('--output <path>', 'output file', 'conversionlint-report.md')
  .option('--fail-under <n>', 'exit non-zero if score below threshold', '0');

program.parse(process.argv);

const opts = program.opts();
const [input] = program.args;
const schema = z.string().min(3);
const url = normalizeUrl(schema.parse(input));
const scan = await scanUrl(url);

if (opts.json) console.log(jsonReport(scan));
else console.log(terminalReport(scan));

if (opts.report) {
  writeFileSync(opts.output, markdownReport(scan), 'utf8');
  console.error(`Wrote report: ${opts.output}`);
}

if (scan.score.total < Number(opts.failUnder)) process.exit(1);
