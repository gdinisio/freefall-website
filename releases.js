// The one place that knows where the downloads are: this repository's own GitHub releases.
const REPO = process.env.DOWNLOADS_REPO || 'gdinisio/freefall-website';

export async function releases() {
  const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'freefall-website',
      ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) },
  });
  if (r.status === 404) return []; // nothing published yet
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  return (await r.json())
    .filter(x => !x.draft)
    .map(x => {
      const dmg = x.assets.find(a => a.name.endsWith('.dmg') && a.state === 'uploaded');
      return dmg && {
        version: x.tag_name.replace(/^v/, ''), date: x.published_at, beta: x.prerelease, notes: x.body || '',
        url: dmg.browser_download_url, size: dmg.size, sha256: (dmg.digest || '').replace('sha256:', ''),
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date));
}
