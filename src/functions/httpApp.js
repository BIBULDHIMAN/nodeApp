import http from 'node:http';
import { app } from '@azure/functions';
import expressApp from '../app.js';

const ALL_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'];

/**
 * Converts an Azure Functions v4 HttpRequest into a Node IncomingMessage,
 * runs it through the Express app, and returns an Azure Functions response.
 * Any route or static asset added to Express works automatically without editing this file.
 */
async function handleWithExpress(request) {
  const url = new URL(request.url);
  const req = new http.IncomingMessage(null);
  req.method = request.method;
  req.url = url.pathname + url.search;
  req.headers = {};

  for (const [key, value] of request.headers.entries()) {
    req.headers[key.toLowerCase()] = value;
  }
  if (!req.headers.host) {
    req.headers.host = url.host;
  }

  if (request.method !== 'GET' && request.method !== 'HEAD' && request.body) {
    const bodyBuffer = Buffer.from(await request.arrayBuffer());
    if (bodyBuffer.length > 0) {
      req.push(bodyBuffer);
    }
  }
  req.push(null);

  return new Promise((resolve, reject) => {
    const res = new http.ServerResponse(req);
    const chunks = [];
    let settled = false;

    const finalize = () => {
      if (settled) return;
      settled = true;

      const headers = {};
      for (const [key, value] of Object.entries(res.getHeaders())) {
        if (value !== undefined) {
          headers[key] = Array.isArray(value) ? value.join(', ') : String(value);
        }
      }

      resolve({
        status: res.statusCode,
        headers,
        body: Buffer.concat(chunks),
      });
    };

    res.write = (chunk, encoding, cb) => {
      if (typeof encoding === 'function') {
        cb = encoding;
        encoding = undefined;
      }
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding || 'utf8'));
      }
      if (typeof cb === 'function') cb();
      return true;
    };

    res.end = (chunk, encoding, cb) => {
      if (typeof chunk === 'function') {
        cb = chunk;
        chunk = undefined;
      }
      if (typeof encoding === 'function') {
        cb = encoding;
        encoding = undefined;
      }
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding || 'utf8'));
      }
      if (typeof cb === 'function') cb();
      finalize();
      return res;
    };

    res.on('error', reject);
    expressApp(req, res, reject);
  });
}

app.http('expressProxy', {
  methods: ALL_METHODS,
  authLevel: 'anonymous',
  route: '{*segments}',
  handler: handleWithExpress,
});
