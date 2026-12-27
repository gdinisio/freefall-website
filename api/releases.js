import { releases } from '../releases.js';

// Kept for five minutes, so a new release shows up by itself without a new deployment.
export async function GET() {
  try {
    return Response.json(await releases(), { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=86400' } });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
