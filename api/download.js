import { releases } from '../releases.js';

// /download always leads to the newest finished version. With none, to the list.
export async function GET(request) {
  let to = new URL('/#versions', request.url).href, keep = 'no-store';
  try {
    const all = await releases(), newest = all.find(r => !r.beta);
    if (newest) { to = newest.url; keep = 'public, s-maxage=300'; }
  } catch {}
  return new Response(null, { status: 302, headers: { Location: to, 'Cache-Control': keep } });
}
