export function markdownReport(scan: any): string {
  const rows = scan.results
    .map((r: any) => `| ${r.name} | ${r.category} | ${r.passed ? '✅' : '❌'} | ${r.score}/${r.maxScore} |`)
    .join('\n');
  return `# ConversionLint Report\n\n- URL: ${scan.url}\n- Score: **${scan.score.total}/100**\n\n| Rule | Category | Pass | Score |\n|---|---|---|---|\n${rows}\n`;
}
