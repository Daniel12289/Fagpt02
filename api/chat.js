// Secure Vercel proxy to the Floot-hosted FABLOCK AI backend.
// Configure FLOOT_BACKEND_URL and FABLOCK_PROXY_SECRET in Vercel Environment Variables.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const backend = process.env.FLOOT_BACKEND_URL?.trim().replace(/\/$/, '');
  const secret = process.env.FABLOCK_PROXY_SECRET;
  if (!backend || !/^https:\/\//i.test(backend)) {
    return res.status(503).json({ error: 'Add FLOOT_BACKEND_URL to Vercel Environment Variables.' });
  }
  if (!secret) return res.status(503).json({ error: 'Add FABLOCK_PROXY_SECRET to Vercel Environment Variables.' });
  try {
    const upstream = await fetch(`${backend}/_api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-fablock-proxy-secret': secret },
      body: JSON.stringify(req.body ?? {}),
      signal: AbortSignal.timeout(60000)
    });
    const body = await upstream.text();
    res.status(upstream.status);
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json; charset=utf-8');
    return res.send(body);
  } catch (error) {
    console.error('FABLOCK AI proxy error:', error);
    return res.status(502).json({ error: 'Could not reach the FABLOCK AI backend. Please try again.' });
  }
}
