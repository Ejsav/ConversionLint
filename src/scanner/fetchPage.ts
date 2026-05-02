export async function fetchPage(url: string): Promise<string> {
  const res = await fetch(url, { headers: { 'user-agent': 'conversionlint/2.0' } });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return res.text();
}
