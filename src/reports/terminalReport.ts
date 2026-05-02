export function terminalReport(scan: any): string {
  const lines = [`ConversionLint Score: ${scan.score.total}/100`, '', 'Issues:'];
  for (const r of scan.results.filter((x: any) => !x.passed)) {
    lines.push(`- ${r.name}: ${r.recommendation}`);
  }
  return lines.join('\n');
}
