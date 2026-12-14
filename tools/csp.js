/* v144 – Content-Security-Policy for index.html.
   The page's own inline <script> blocks are allowed by their SHA-256 hash; every other script must come from this site
   (or the MediaPipe model from cdn.jsdelivr.net). An injected <img onerror=…> or <script> in a scanned letter can no longer run.
   Run: node tools/csp.js   (tests/bump.js runs it on every release, so a changed inline script never drifts out of the policy) */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const F = path.resolve(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8');
const hashes = [...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
const pol = [
  "default-src 'self'",
  `script-src 'self' ${hashes.join(' ')} https://cdn.jsdelivr.net 'wasm-unsafe-eval'`,
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' data: blob: https:",
  "connect-src 'self' data: blob: https:",
  "frame-src 'self' blob: data:",
  "object-src 'none'",
  "base-uri 'self'",
  "manifest-src 'self'"
].join('; ');
const tag = `<meta http-equiv="Content-Security-Policy" content="${pol}">`;
s = /<meta http-equiv="Content-Security-Policy"[^>]*>/.test(s) ? s.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, tag) : s.replace(/(<meta charset="utf-8">)/, `$1\n${tag}`);
fs.writeFileSync(F, s);
console.log(`CSP: ${hashes.length} inline scripts allowed by hash`);
