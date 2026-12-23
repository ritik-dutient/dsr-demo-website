'use strict';

module.exports = async function handler(req, res) {
  const backendBase = (process.env.DSAR_BACKEND_URL || '').trim().replace(/\/+$/, '');
  if (!backendBase) {
    res.status(500).json({ message: 'DSAR_BACKEND_URL environment variable is not configured.' });
    return;
  }

  const incomingUrl = req.url || '/api/public/dsar';
  if (!incomingUrl.startsWith('/api/public/dsar')) {
    res.status(404).json({ message: 'Not found.' });
    return;
  }

  const targetUrl = `${backendBase}${incomingUrl}`;
  const headers = {};
  if (req.headers.cookie) headers.cookie = req.headers.cookie;
  if (req.headers['content-type']) headers['content-type'] = req.headers['content-type'];
  if (req.headers.accept) headers.accept = req.headers.accept;

  let body;
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    if (req.body !== undefined && req.body !== null) {
      if (Buffer.isBuffer(req.body) || typeof req.body === 'string') {
        body = req.body;
      } else {
        body = JSON.stringify(req.body);
      }
    } else {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      if (chunks.length > 0) body = Buffer.concat(chunks);
    }
  }

  let upstream;
  try {
    upstream = await fetch(targetUrl, {
      method,
      headers,
      body,
      redirect: 'manual',
    });
  } catch (err) {
    res.status(502).json({
      message: `Unable to reach DSR backend at ${backendBase}.`,
      detail: err instanceof Error ? err.message : String(err),
    });
    return;
  }

  const setCookies = typeof upstream.headers.getSetCookie === 'function'
    ? upstream.headers.getSetCookie()
    : (upstream.headers.get('set-cookie') ? [upstream.headers.get('set-cookie')] : []);
  if (setCookies.length > 0) {
    res.setHeader('set-cookie', setCookies);
  }

  const contentType = upstream.headers.get('content-type');
  if (contentType) {
    res.setHeader('content-type', contentType);
  }

  if (upstream.status === 204) {
    res.status(204).end();
    return;
  }

  const payload = Buffer.from(await upstream.arrayBuffer());
  res.status(upstream.status).send(payload);
};
