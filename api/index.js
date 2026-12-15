import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const app = require('../server/index.cjs');

export default function handler(req, res) {
  const url = req.url || '/';
  // Ensure Express always sees the /api prefix, even if the platform strips it.
  if (!/^\/api(\/|\?|$)/.test(url)) {
    req.url = '/api' + (url.startsWith('/') ? url : '/' + url);
  }
  return app(req, res);
}
