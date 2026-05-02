export function jsonReport(scan: unknown): string {
  return JSON.stringify(scan, null, 2);
}
