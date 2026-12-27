/* Butler X – Briefe-Server (Cloudflare Worker)
   Receives e-mail for <name>@butlerx.de (Cloudflare Email Routing → «Send to a Worker») and uploads from the
   QR page (/u/<code>). Every letter is encrypted at once for the owner's phone (RSA-OAEP 2048 + AES-GCM 256):
   the server keeps only ciphertext and cannot read it. The app fetches the letters, decrypts them on the phone
   and deletes them here. Letters that are never fetched are deleted after 30 days.

   Bindings (wrangler.toml): KV namespace BOX · var DOMAIN · optional secret REG_CODE (then a new address needs it)
   · optional Workers AI binding AI (then /api/ai works; model in AI_MODEL, daily limit per address in AI_DAY).
   API (JSON, CORS open – everything is protected by the box token):
     GET  /api/check?n=name                 → {valid, free}
     POST /api/register {n,pub,code}        → {addr, tok, slug}
     GET  /api/list           (auth)        → {items:[{id,sz,at,k}]}
     GET  /api/msg?id=…       (auth)        → encrypted bytes
     POST /api/del {ids}      (auth)        → {n}
     POST /api/slug           (auth)        → {slug}   new QR link, the old one stops working
     POST /api/rename {n2}    (auth)        → {addr}
     POST /api/drop           (auth)        → {ok}     address and everything stored are deleted
     POST /api/stt {audio(base64 wav),lang?} (auth) → {text,lang}    Butler Stimme via Whisper
     POST /api/ai {messages,images?,max?,kind?} (auth) → {text,used,max,plan}   Butler KI; kind = brief|draft|ask (counted per month)
     GET  /api/me             (auth)        → {plan,billing,use,lim,model,pay}   subscription and this month's use
     POST /api/plus {code}    (auth)        → {plan}   test code (secret PLUS_CODE) switches Plus on; {off:1} back to free
     POST /api/checkout       (auth)        → {url}    Stripe Checkout (only when STRIPE_KEY + STRIPE_PRICE are set)
     POST /api/portal         (auth)        → {url}    Stripe customer portal (cancel, card)
     GET  /api/push           (auth)        → {key,on}   web push: public VAPID key (made by itself on first use, kept in KV «vapid»)
     POST /api/push {a:set,sub,on,fr,ev,bk,base,tx} | {a:sync,fr,ev,bk,on,tx} | {a:test} | {a:off,ep?}   (auth)
          fr = only the DATES of the deadlines (no titles), tx = the texts in the phone's language. Messages never say what it is about.
          New letter → message at once; deadlines 7, 3, 1 days before and the backup → by the Cron Trigger (scheduled), once a day from 9 o'clock.
          ev = [[minutes since 1970, hours before]] of the appointments (v177): needs the Cron Trigger every 15 minutes (see README of the server) instead of once a day.
     POST /api/stripe         (Stripe)      → webhook, signed with STRIPE_WH (Plus on / off)
   Abo: var BILLING = "on" switches the monthly limits on. Without it (test phase) everything is free and only counted.
   Plus model: secret ANTHROPIC_API_KEY (Claude Haiku 5.5, var PLUS_MODEL to change); without the key Plus also uses Llama.
   Free always uses Llama on Workers AI. Personal data is masked on the phone before it is sent (pii-mask.js).
   auth = headers  X-Box: <name>  ·  Authorization: Bearer <token>                                              */

const TTL = 30 * 24 * 3600;            // unfetched letters: 30 days
const MAX = 24 * 1024 * 1024;          // KV value limit is 25 MiB
const NAME = /^[a-z0-9](?:[a-z0-9._-]{1,38}[a-z0-9])$/;
const RESERVED = new Set(['admin', 'postmaster', 'abuse', 'hostmaster', 'webmaster', 'root', 'info', 'support', 'noreply', 'no-reply', 'mail', 'butler', 'butlerx', 'security', 'datenschutz', 'impressum', 'kontakt', 'service', 'upload']);

const AI_MODEL = '@cf/meta/llama-4-scout-17b-16e-instruct';   // function calling + vision, zero data retention
const AI_DAY = 150;                                               // requests per address and day (free tier: 10 000 neurons/day)
const STT_MODEL = '@cf/openai/whisper-large-v3-turbo';             // speech → text, language detected by itself, audio is not stored
const STT_DAY = 400;
/* --- the subscription: limits per month. Plus: 200 letters in the first 3 months, then 150 --- */
const LIM = { free: { brief: 5, ask: 20 }, plus: { brief: 150, briefStart: 200, ask: 1500 } };
const PLUS_DAY = 400;                                              // Plus requests per day (safety cap)
const month = () => new Date().toISOString().slice(0, 7);
function planOf(u) { const P = u && u.plus; if (P && P.on && (!P.until || P.until > Date.now())) return 'plus'; return 'free'; }
function limOf(u, env) {
  const pl = planOf(u); let L = { ...LIM[pl] };
  try { const o = env.LIMITS && JSON.parse(env.LIMITS); if (o && o[pl]) L = { ...L, ...o[pl] }; } catch {}
  if (pl === 'plus') { const since = (u.plus && u.plus.since) || Date.now(); if (Date.now() - since < 92 * 864e5) L.brief = L.briefStart || L.brief; }
  return { brief: L.brief, ask: L.ask };
}
async function useOf(env, name) { return (await env.BOX.get('use:' + name + ':' + month(), 'json')) || { brief: 0, ask: 0, draft: 0 }; }
/* Stripe: form-encoded calls and the webhook signature */
async function stripe(env, path, form) {
  const r = await fetch('https://api.stripe.com/v1/' + path, { method: 'POST', headers: { Authorization: 'Bearer ' + env.STRIPE_KEY, 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(form) });
  return r.json();
}
async function stripeOk(env, raw, sig) {
  const t = (sig.match(/t=(\d+)/) || [])[1], v1 = [...sig.matchAll(/v1=([0-9a-f]+)/g)].map(m => m[1]);
  if (!t || !v1.length || Math.abs(Date.now() / 1000 - +t) > 600) return false;
  const k = await crypto.subtle.importKey('raw', enc.encode(env.STRIPE_WH), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const h = hex(await crypto.subtle.sign('HMAC', k, enc.encode(t + '.' + raw)));
  return v1.includes(h);
}
async function setPlus(env, name, patch) {
  const u = await env.BOX.get('u:' + name, 'json'); if (!u) return;
  u.plus = { ...(u.plus || {}), ...patch }; if (patch.on && !u.plus.since) u.plus.since = Date.now();
  await env.BOX.put('u:' + name, JSON.stringify(u));
}
/* Claude (Anthropic Messages API) for Plus; the same message shape as Llama */
async function claude(env, messages, max) {
  const sys = messages.filter(m => m.role === 'system').map(m => typeof m.content === 'string' ? m.content : '').join('\n\n');
  const msgs = messages.filter(m => m.role !== 'system').map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user',
    content: typeof m.content === 'string' ? m.content : m.content.map(c => c.type === 'text' ? { type: 'text', text: c.text } : (() => { const mm = /^data:(image\/[a-z]+);base64,(.*)$/.exec(c.image_url.url); return { type: 'image', source: { type: 'base64', media_type: mm[1].replace('jpg', 'jpeg'), data: mm[2] } }; })()) }));
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: env.PLUS_MODEL || 'claude-haiku-5-5', max_tokens: max, temperature: 0.2, ...(sys ? { system: sys } : {}), messages: msgs }) });
  const j = await r.json();
  if (!r.ok) throw new Error((j.error && j.error.message) || ('claude ' + r.status));
  return (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
}                                               // voice phrases per address and day

const enc = new TextEncoder();
const b64u = a => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const rnd = n => b64u(crypto.getRandomValues(new Uint8Array(n)));
const hex = a => [...new Uint8Array(a)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const clean = n => String(n || '').trim().toLowerCase().split('+')[0];

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Box', 'Access-Control-Max-Age': '86400' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS } });

/* --- a little rate limit per IP (per isolate; enough against simple abuse) --- */
const hits = new Map();
function rateOk(ip, key, max) {
  const now = Date.now(), k = key + '|' + ip, h = (hits.get(k) || []).filter(t => now - t < 60000);
  h.push(now); hits.set(k, h); if (hits.size > 5000) hits.clear();
  return h.length <= max;
}

/* --- encryption for the phone --- */
async function seal(pubJwk, bytes) {
  const pub = await crypto.subtle.importKey('jwk', pubJwk, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
  const key = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
  const aes = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, bytes));
  const wk = new Uint8Array(await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pub, key));
  const out = new Uint8Array(3 + wk.length + 12 + ct.length);
  out[0] = 1; out[1] = wk.length >> 8; out[2] = wk.length & 255;
  out.set(wk, 3); out.set(iv, 3 + wk.length); out.set(ct, 15 + wk.length);
  return out;
}
async function store(env, name, u, bytes, kind) {
  const box = await seal(u.pub, bytes), at = Date.now();
  const id = at.toString(36).padStart(9, '0') + '-' + rnd(6);
  await env.BOX.put('m:' + name + ':' + id, box, { expirationTtl: TTL, metadata: { sz: bytes.length, at, k: kind } });
  return id;
}

/* --- web push (RFC 8291 aes128gcm + VAPID RFC 8292), no library --- */
const pbEnc = b => { const u = b instanceof Uint8Array ? b : new Uint8Array(b); let t = ''; for (const c of u) t += String.fromCharCode(c); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const pbDec = t => Uint8Array.from(atob(String(t).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
/* only the real push services of the browsers – never an address somebody makes up */
const PUSH_HOST = /^(?:[a-z0-9-]+\.)*(?:push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
async function vapid(env) {
  let v = await env.BOX.get('vapid', 'json');
  if (!v) {
    const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    v = { jwk: await crypto.subtle.exportKey('jwk', k.privateKey), pub: pbEnc(await crypto.subtle.exportKey('raw', k.publicKey)) };
    await env.BOX.put('vapid', JSON.stringify(v));
  }
  return v;
}
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}
async function pushEnc(sub, text) {
  const ua = pbDec(sub.keys.p256dh), au = pbDec(sub.keys.auth);
  const kp = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const as = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey));
  const uk = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const sec = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uk }, kp.privateKey, 256));
  const ikm = await hkdf(au, sec, cat(enc.encode('WebPush: info\0'), ua, as), 32), salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16), iv = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const k = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, cat(enc.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0, 65]), as, ct);
}
async function pushOne(env, sub, msg) {
  const v = await vapid(env), u = new URL(sub.endpoint);
  const h = pbEnc(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))), c = pbEnc(enc.encode(JSON.stringify({ aud: u.origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: 'https://' + (env.DOMAIN || 'butlerx.de') })));
  const k = await crypto.subtle.importKey('jwk', v.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sg = pbEnc(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, enc.encode(h + '.' + c)));
  const r = await fetch(sub.endpoint, { method: 'POST', headers: { Authorization: 'vapid t=' + h + '.' + c + '.' + sg + ', k=' + v.pub, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '172800', Urgency: 'normal' }, body: await pushEnc(sub, JSON.stringify(msg)) });
  return r.status;
}
/* one message to every phone of this address; phones that are gone (404/410) are forgotten. The caller saves P. */
async function pushAll(env, P, kind, n) {
  const T = (P.tx && P.tx[kind]) || ['Butler Docs', ''], f = s => String(s || '').replace(/%n/g, String(n || ''));
  const to = kind === 'mail' ? 'mail' : /^ev/.test(kind) ? 'ev' : kind === 'bk' ? 'bk' : kind === 'test' ? '' : 'fr';
  const msg = { web_push: 8030, notification: { title: f(T[0]), body: f(T[1]), navigate: P.base + (to ? '?pn=' + to : ''), tag: kind, silent: false } };
  const keep = [], st = [];
  for (const s of P.subs || []) { let c = 0; try { c = await pushOne(env, s, msg); } catch {} st.push(c); if (c !== 404 && c !== 410) keep.push(s); }
  P.subs = keep; return st;
}
async function pushMail(env, name) {
  try {
    const P = await env.BOX.get('pn:' + name, 'json');
    if (!P || !P.on || !P.on.mail || !(P.subs || []).length || Date.now() - (P.lm || 0) < 12e4) return;
    P.lm = Date.now(); await pushAll(env, P, 'mail'); await env.BOX.put('pn:' + name, JSON.stringify(P));
  } catch {}
}
const berlinDay = (add) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(Date.now() + (add || 0) * 864e5));
async function pushDaily(env) {
  const day = berlinDay();
  for (const k of await listAll(env, 'pn:')) {
    try {
      const P = await env.BOX.get(k.name, 'json');
      if (!P || !(P.subs || []).length || P.day === day) continue;
      P.day = day; const left = d => Math.round((Date.parse(d) - Date.parse(day)) / 864e5);
      if (P.on.fr) {
        const N = (P.fr || []).map(left).filter(n => n === 7 || n === 3 || n === 1).sort((a, b) => a - b);
        if (N.length > 1) await pushAll(env, P, 'frn', N.length); else if (N.length) await pushAll(env, P, N[0] === 1 ? 'fr1' : 'fr', N[0]);
      }
      if (P.on.bk && P.bk && left(P.bk) <= 0) { await pushAll(env, P, 'bk'); P.bk = berlinDay(30); }
      await env.BOX.put(k.name, JSON.stringify(P));
    } catch {}
  }
}
/* appointments: [[minutes since 1970, hours before], …] – sent by the 15-minute cron; no titles are known here */
async function pushTimes(env) {
  const now = Date.now() / 6e4;
  for (const k of await listAll(env, 'pn:')) {
    try {
      const P = await env.BOX.get(k.name, 'json');
      if (!P || !(P.subs || []).length || !(P.ev || []).length || P.ev[0][0] > now) continue;
      const due = P.ev.filter(e => e[0] <= now), L = due[due.length - 1]; P.ev = P.ev.filter(e => e[0] > now); P.evd = Math.floor(now);
      await env.BOX.put(k.name, JSON.stringify(P)); /* first noted, then sent: never twice */
      if (P.on.ev !== false && L[0] > now - 90) { const h = L[1]; await pushAll(env, P, h === 0 ? 'evt' : h === 1 ? 'ev1' : h < 24 ? 'ev' : h < 48 ? 'evm' : 'evd', h < 24 ? h : Math.round(h / 24)); }
    } catch {}
  }
}
const cleanEv = (a, from) => (Array.isArray(a) ? a : []).filter(e => Array.isArray(e) && Number.isInteger(e[0]) && Number.isInteger(e[1]) && e[1] >= 0 && e[1] <= 2400 && e[0] > Math.max(from || 0, Date.now() / 6e4 - 20)).map(e => [e[0], e[1]]).sort((x, y) => x[0] - y[0]).slice(0, 80);
const cleanTx = t0 => { const o = {}; for (const q of ['mail', 'fr', 'fr1', 'frn', 'bk', 'test', 'ev', 'ev1', 'evt', 'evm', 'evd']) { const t = (t0 || {})[q]; o[q] = [String(t && t[0] || 'Butler Docs').slice(0, 80), String(t && t[1] || '').slice(0, 160)]; } return o; };
const cleanFr = a => [...new Set((Array.isArray(a) ? a : []).filter(d => /^\d{4}-\d\d-\d\d$/.test(d)))].sort().slice(0, 80);

/* --- auth --- */
async function auth(req, env) {
  const name = clean(req.headers.get('X-Box')), tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!name || !tok) return null;
  const u = await env.BOX.get('u:' + name, 'json');
  if (!u || u.tok !== await sha(tok)) return null;
  return { name, u };
}
async function listAll(env, prefix) {
  const out = []; let cursor;
  do { const r = await env.BOX.list({ prefix, cursor }); out.push(...r.keys); cursor = r.list_complete ? null : r.cursor; } while (cursor);
  return out;
}

/* --- the QR upload page --- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function page(title, body) {
  return new Response(`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>body{font:17px/1.45 -apple-system,Segoe UI,Roboto,sans-serif;margin:0;background:linear-gradient(170deg,#cfe3f4,#eef4ea);color:#14281f;min-height:100vh}
main{max-width:460px;margin:0 auto;padding:28px 18px}h1{font-size:26px;margin:0 0 6px}p{color:#3c4a44}
.card{background:#fff;border-radius:22px;padding:18px;box-shadow:0 8px 24px rgba(20,60,40,.12);margin-top:16px}
label{display:block;font-weight:700;font-size:14px;margin:12px 0 6px}input,textarea{width:100%;box-sizing:border-box;font:inherit;padding:11px 12px;border:1.5px solid #c8d4cc;border-radius:12px;background:#fbfdfb}
button{width:100%;margin-top:16px;padding:14px;border:0;border-radius:999px;background:#1f6b47;color:#fff;font:700 17px inherit;cursor:pointer}
small{color:#68756e}.ok{font-size:44px;text-align:center}</style></head><body><main>${body}</main></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'" } });
}
const upForm = (slug, err) => page('Dokument senden – Butler X', `<h1>Dokument senden</h1><p>Die Datei geht verschlüsselt direkt an den Empfänger in die App «Butler Docs». Niemand sonst kann sie lesen.</p>
${err ? `<p style="color:#b33;font-weight:700">${esc(err)}</p>` : ''}
<form class="card" method="post" enctype="multipart/form-data" action="/u/${esc(slug)}">
<label>Datei(en) – PDF oder Foto</label><input type="file" name="f" multiple required accept="application/pdf,image/*,.doc,.docx,.txt">
<label>Von (Praxis, Kanzlei, Name)</label><input name="von" maxlength="120" placeholder="z. B. Praxis Dr. Müller">
<label>Nachricht (optional)</label><textarea name="txt" rows="3" maxlength="2000"></textarea>
<button type="submit">Sicher senden</button><p><small>Bis 20 MB. Butler X speichert nichts lesbar.</small></p></form>`);

function b64lines(bytes) {
  let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
  return btoa(s).replace(/.{76}/g, '$&\r\n');
}
const hdrWord = s => /^[\x20-\x7e]*$/.test(s) ? s : '=?utf-8?B?' + btoa(String.fromCharCode(...enc.encode(s))) + '?=';
async function uploadToMime(form, ip) {
  const files = form.getAll('f').filter(f => f && typeof f === 'object' && f.size > 0);
  const von = String(form.get('von') || '').slice(0, 120).replace(/[\r\n"<>]/g, ' ').trim(), txt = String(form.get('txt') || '').slice(0, 2000);
  const b = 'bx' + rnd(12), parts = [];
  parts.push(`--${b}\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${b64lines(enc.encode(txt || '(QR-Upload ohne Nachricht)'))}`);
  for (const f of files.slice(0, 10)) {
    const fn = String(f.name || 'datei').replace(/[\r\n"]/g, '_').slice(0, 120), ty = /^[\w.+-]+\/[\w.+-]+$/.test(f.type || '') ? f.type : 'application/octet-stream';
    parts.push(`--${b}\r\nContent-Type: ${ty}; name="${hdrWord(fn)}"\r\nContent-Disposition: attachment; filename="${hdrWord(fn)}"\r\nContent-Transfer-Encoding: base64\r\n\r\n${b64lines(new Uint8Array(await f.arrayBuffer()))}`);
  }
  const head = `From: ${hdrWord(von || 'QR-Upload')} <upload@butlerx.de>\r\nSubject: ${hdrWord('Upload' + (files[0] ? ': ' + files[0].name : ''))}\r\nDate: ${new Date().toUTCString()}\r\nX-Butler-Upload: 1\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary="${b}"\r\n\r\n`;
  return { bytes: enc.encode(head + parts.join('\r\n') + `\r\n--${b}--\r\n`), n: files.length };
}

export default {
  /* Cloudflare Email Routing → this Worker */
  async email(message, env) {
    const to = String(message.to || '').toLowerCase(), at = to.lastIndexOf('@'), name = clean(to.slice(0, at)), dom = to.slice(at + 1);
    if (env.DOMAIN && dom !== env.DOMAIN) return message.setReject('Unknown domain');
    const u = name && await env.BOX.get('u:' + name, 'json');
    if (!u) return message.setReject('Unknown address');
    if (message.rawSize > MAX) return message.setReject('Message too large (max 24 MB)');
    const raw = new Uint8Array(await new Response(message.raw).arrayBuffer());
    await store(env, name, u, raw, 'mail');
    await pushMail(env, name);
  },

  /* Cloudflare → Settings → Triggers → Cron: 0 8 * * *  (9:00 in winter, 10:00 in summer) */
  async scheduled(ev, env) {
    await pushTimes(env);
    /* the daily part once a day, from 9 o'clock on (the cron comes by every 15 minutes) */
    const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', hourCycle: 'h23' }).format(new Date());
    if (!ev || !ev.cron || ev.cron === '0 8 * * *' || h >= 9) await pushDaily(env);
  },

  async fetch(req, env) {
    const url = new URL(req.url), p = url.pathname, ip = req.headers.get('CF-Connecting-IP') || '?';
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    try {
      /* --- QR upload page --- */
      if (p.startsWith('/u/')) {
        const slug = p.slice(3).replace(/\/$/, '');
        const name = /^[A-Za-z0-9_-]{6,40}$/.test(slug) && await env.BOX.get('s:' + slug);
        const u = name && await env.BOX.get('u:' + name, 'json');
        if (!u) return page('Nicht gefunden', '<h1>Link ungültig</h1><p>Dieser QR-Code ist nicht mehr gültig. Bitte fragen Sie nach dem neuen Code.</p>');
        if (req.method === 'GET') return upForm(slug);
        if (!rateOk(ip, 'up', 10)) return upForm(slug, 'Zu viele Versuche – bitte in einer Minute noch einmal.');
        if (+(req.headers.get('Content-Length') || 0) > 21 * 1024 * 1024) return upForm(slug, 'Zu groß – höchstens 20 MB.');
        const m = await uploadToMime(await req.formData(), ip);
        if (!m.n) return upForm(slug, 'Bitte eine Datei auswählen.');
        if (m.bytes.length > MAX) return upForm(slug, 'Zu groß – höchstens 20 MB.');
        await store(env, name, u, m.bytes, 'up');
        await pushMail(env, name);
        return page('Gesendet', '<div class="card"><div class="ok">✓</div><h1 style="text-align:center">Gesendet</h1><p style="text-align:center">Vielen Dank. Die Datei ist sicher angekommen.</p></div>');
      }
      if (!p.startsWith('/api/')) return page('Butler X', '<h1>Butler X</h1><p>Ihre Dokumente. Ihr Telefon. Sonst niemand.</p>');

      /* --- API --- */
      if (p === '/api/check') {
        if (!rateOk(ip, 'chk', 60)) return json({ err: 'rate' }, 429);
        const n = clean(url.searchParams.get('n')), valid = NAME.test(n) && !RESERVED.has(n) && !/[._-]{2}/.test(n);
        return json({ valid, free: valid && !(await env.BOX.get('u:' + n)) });
      }
      if (req.method !== 'GET' && req.method !== 'POST') return json({ err: 'method' }, 405);
      if (p === '/api/stripe') {
        if (!env.STRIPE_WH) return json({ err: 'off' }, 404);
        const raw = await req.text();
        if (!(await stripeOk(env, raw, req.headers.get('stripe-signature') || ''))) return json({ err: 'sig' }, 400);
        const ev = JSON.parse(raw), o = (ev.data && ev.data.object) || {};
        if (ev.type === 'checkout.session.completed' && o.client_reference_id) {
          const name = o.client_reference_id;
          await setPlus(env, name, { on: true, src: 'stripe', cus: o.customer || '', sub: o.subscription || '', until: 0 });
          if (o.subscription) await env.BOX.put('sub:' + o.subscription, name);
          if (o.customer) await env.BOX.put('cus:' + o.customer, name);
        }
        if (ev.type === 'customer.subscription.updated' || ev.type === 'customer.subscription.deleted') {
          const name = await env.BOX.get('sub:' + o.id);
          if (name) {
            const gone = ev.type === 'customer.subscription.deleted' || ['canceled', 'unpaid', 'incomplete_expired'].includes(o.status);
            await setPlus(env, name, gone ? { on: false } : { on: true, until: o.cancel_at_period_end && o.current_period_end ? o.current_period_end * 1000 : 0 });
          }
        }
        return json({ ok: true });
      }
      const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};

      if (p === '/api/register') {
        if (!rateOk(ip, 'reg', 5)) return json({ err: 'rate' }, 429);
        const n = clean(body.n);
        if (!NAME.test(n) || RESERVED.has(n) || /[._-]{2}/.test(n)) return json({ err: 'name' }, 400);
        if (env.REG_CODE && String(body.code || '') !== env.REG_CODE) return json({ err: 'code' }, 403);
        const pub = body.pub;
        if (!pub || pub.kty !== 'RSA' || !pub.n || !pub.e) return json({ err: 'key' }, 400);
        await crypto.subtle.importKey('jwk', pub, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
        if (await env.BOX.get('u:' + n)) return json({ err: 'taken' }, 409);
        const tok = rnd(32), slug = rnd(9);
        await env.BOX.put('u:' + n, JSON.stringify({ pub: { kty: 'RSA', n: pub.n, e: pub.e, alg: 'RSA-OAEP-256', ext: true }, tok: await sha(tok), slug, at: Date.now() }));
        await env.BOX.put('s:' + slug, n);
        return json({ addr: n + '@' + (env.DOMAIN || 'butlerx.de'), tok, slug });
      }

      const A = await auth(req, env);
      if (!A) return json({ err: 'auth' }, 401);
      const pre = 'm:' + A.name + ':';
      if (p === '/api/me') {
        const use = await useOf(env, A.name), pl = planOf(A.u), P = A.u.plus || {};
        return json({ plan: pl, billing: env.BILLING === 'on', use, lim: limOf(A.u, env), model: pl === 'plus' && env.ANTHROPIC_API_KEY ? 'claude' : 'llama',
          pay: !!(env.STRIPE_KEY && env.STRIPE_PRICE), src: P.src || '', until: P.until || 0, since: P.since || 0, test: !!env.PLUS_CODE });
      }
      if (p === '/api/push') {
        const kn = 'pn:' + A.name, P = (await env.BOX.get(kn, 'json')) || { subs: [], on: {}, fr: [] };
        if (req.method === 'GET') return json({ key: (await vapid(env)).pub, on: P.on, n: P.subs.length, day: P.day || '' });
        const onOf = o => ({ mail: !!(o && o.mail), fr: !!(o && o.fr), ev: !(o && (o.ev === 0 || o.ev === false)), bk: !!(o && o.bk) }), bkOf = d => /^\d{4}-\d\d-\d\d$/.test(d || '') ? d : '';
        if (body.a === 'set') {
          const s = body.sub || {}, k = s.keys || {}; let u; try { u = new URL(s.endpoint); } catch {}
          if (!u || u.protocol !== 'https:' || !PUSH_HOST.test(u.hostname) || String(s.endpoint).length > 1000) return json({ err: 'sub' }, 400);
          try { if (pbDec(k.p256dh).length !== 65 || pbDec(k.auth).length !== 16) throw 0; } catch { return json({ err: 'sub' }, 400); }
          if (!/^(?:https:\/\/|http:\/\/localhost)[^\s?#]{3,200}$/.test(body.base || '')) return json({ err: 'base' }, 400);
          P.subs = P.subs.filter(x => x.endpoint !== s.endpoint).concat({ endpoint: s.endpoint, keys: { p256dh: k.p256dh, auth: k.auth } }).slice(-5);
          P.base = body.base; P.tx = cleanTx(body.tx); P.ev = cleanEv(body.ev, P.evd);
          P.on = onOf(body.on); P.fr = cleanFr(body.fr); P.bk = bkOf(body.bk);
        } else if (body.a === 'sync') { if (!P.subs.length) return json({ n: 0 }); P.fr = cleanFr(body.fr); if (body.ev) P.ev = cleanEv(body.ev, P.evd); if (body.tx) P.tx = cleanTx(body.tx); P.bk = bkOf(body.bk); if (body.on) P.on = onOf(body.on); }
        else if (body.a === 'test') { if (!rateOk(ip, 'pt', 5)) return json({ err: 'rate' }, 429); const st = await pushAll(env, P, 'test'); await env.BOX.put(kn, JSON.stringify(P)); return json({ n: P.subs.length, st }); }
        else if (body.a === 'off') { P.subs = body.ep ? P.subs.filter(x => x.endpoint !== body.ep) : []; if (!P.subs.length) { await env.BOX.delete(kn); return json({ n: 0 }); } }
        else return json({ err: 'a' }, 400);
        await env.BOX.put(kn, JSON.stringify(P));
        return json({ n: P.subs.length });
      }
      if (p === '/api/plus') {
        if (body.off) { await setPlus(env, A.name, { on: false }); return json({ plan: 'free' }); }
        if (!rateOk(ip, 'plus', 5)) return json({ err: 'rate' }, 429);
        if (!env.PLUS_CODE || String(body.code || '') !== env.PLUS_CODE) return json({ err: 'code' }, 403);
        await setPlus(env, A.name, { on: true, src: 'test', until: 0 });
        return json({ plan: 'plus' });
      }
      if (p === '/api/checkout') {
        if (!env.STRIPE_KEY || !env.STRIPE_PRICE) return json({ err: 'soon' }, 503);
        const back = String(body.back || 'https://' + (env.DOMAIN || 'butlerx.de')).slice(0, 300);
        const r = await stripe(env, 'checkout/sessions', { mode: 'subscription', 'line_items[0][price]': env.STRIPE_PRICE, 'line_items[0][quantity]': '1', client_reference_id: A.name,
          success_url: back + (back.includes('?') ? '&' : '?') + 'abo=ok', cancel_url: back, allow_promotion_codes: 'true', ...(env.TRIAL_DAYS ? { 'subscription_data[trial_period_days]': env.TRIAL_DAYS } : {}) });
        return r.url ? json({ url: r.url }) : json({ err: 'stripe', msg: String((r.error && r.error.message) || '').slice(0, 200) }, 502);
      }
      if (p === '/api/portal') {
        const cus = A.u.plus && A.u.plus.cus;
        if (!env.STRIPE_KEY || !cus) return json({ err: 'soon' }, 503);
        const r = await stripe(env, 'billing_portal/sessions', { customer: cus, return_url: String(body.back || 'https://' + (env.DOMAIN || 'butlerx.de')).slice(0, 300) });
        return r.url ? json({ url: r.url }) : json({ err: 'stripe' }, 502);
      }
      if (p === '/api/ai') {
        if (!env.AI) return json({ err: 'noai' }, 503);
        const pl = planOf(A.u), kind = ['brief', 'draft'].includes(body.kind) ? body.kind : 'ask';
        const day = new Date().toISOString().slice(0, 10), ck = 'ai:' + A.name + ':' + day, used = +(await env.BOX.get(ck) || 0), dmax = pl === 'plus' ? PLUS_DAY : AI_DAY;
        if (used >= dmax) return json({ err: 'limit', used, max: dmax }, 429);
        const use = await useOf(env, A.name), lim = limOf(A.u, env), billing = env.BILLING === 'on';
        if (billing) {
          if (kind === 'draft' && pl !== 'plus') return json({ err: 'plus', use, lim, plan: pl }, 402);
          const k2 = kind === 'draft' ? 'brief' : kind;
          if ((use[k2] || 0) >= lim[k2]) return json({ err: 'month', kind: k2, use, lim, plan: pl }, 402);
        }
        await env.BOX.put(ck, String(used + 1), { expirationTtl: 2 * 86400 });
        use[kind === 'draft' ? 'brief' : kind] = (use[kind === 'draft' ? 'brief' : kind] || 0) + 1; if (kind === 'draft') use.draft = (use.draft || 0) + 1;
        await env.BOX.put('use:' + A.name + ':' + month(), JSON.stringify(use), { expirationTtl: 70 * 86400 });
        const R = new Set(['system', 'user', 'assistant']);
        const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-30)
          .map(m => ({ role: R.has(m && m.role) ? m.role : 'user', content: String(m && m.content || '').slice(0, 24000) })).filter(m => m.content);
        if (!messages.length) return json({ err: 'empty' }, 400);
        const imgs = (Array.isArray(body.images) ? body.images : []).filter(u => typeof u === 'string' && /^data:image\/(png|jpe?g|webp);base64,/.test(u) && u.length < 3e6).slice(0, 4);
        if (imgs.length) { const last = messages.map(m => m.role).lastIndexOf('user'); if (last >= 0) messages[last] = { role: 'user', content: [{ type: 'text', text: messages[last].content }, ...imgs.map(u => ({ type: 'image_url', image_url: { url: u } }))] }; }
        const max = Math.min(Math.max(+body.max || 1200, 100), 2500);
        let text, model = 'llama';
        if (pl === 'plus' && env.ANTHROPIC_API_KEY) { try { text = await claude(env, messages, max); model = 'claude'; } catch (e) { text = undefined; } }
        if (text === undefined) {
          let r;
          try { r = await env.AI.run(AI_MODEL, { messages, max_tokens: max, temperature: 0.2 }); }
          catch (e) { return json({ err: 'ai', msg: String(e && e.message || e).slice(0, 200) }, 502); }
          text = r && (r.response ?? (r.result && r.result.response) ?? (r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content));
          if (typeof text !== 'string') text = text == null ? '' : JSON.stringify(text);
        }
        return json({ text, used: used + 1, max: dmax, plan: pl, model, use, lim });
      }
      if (p === '/api/stt') {
        if (!env.AI) return json({ err: 'noai' }, 503);
        const audio = String(body.audio || '');
        if (audio.length < 2000 || audio.length > 2.5e6 || !/^[A-Za-z0-9+/=]+$/.test(audio.slice(0, 400))) return json({ err: 'audio' }, 400);
        const day = new Date().toISOString().slice(0, 10), ck = 'stt:' + A.name + ':' + day, used = +(await env.BOX.get(ck) || 0);
        if (used >= STT_DAY) return json({ err: 'limit', used, max: STT_DAY }, 429);
        await env.BOX.put(ck, String(used + 1), { expirationTtl: 2 * 86400 });
        const inp = { audio, task: 'transcribe' }, hint = clean(body.lang).slice(0, 2);
        if (body.fix && /^[a-z]{2}$/.test(hint)) inp.language = hint;
        let r;
        try { r = await env.AI.run(STT_MODEL, inp); }
        catch (e) { return json({ err: 'ai', msg: String(e && e.message || e).slice(0, 200) }, 502); }
        const text = String((r && (r.text ?? (r.result && r.result.text))) || '').trim();
        const lang = String((r && r.transcription_info && r.transcription_info.language) || '').slice(0, 5);
        return json({ text, lang, used: used + 1, max: STT_DAY });
      }
      if (p === '/api/list') {
        const keys = await listAll(env, pre);
        return json({ items: keys.map(k => ({ id: k.name.slice(pre.length), ...(k.metadata || {}) })) });
      }
      if (p === '/api/msg') {
        const id = String(url.searchParams.get('id') || '');
        if (!/^[0-9a-z]{9}-[A-Za-z0-9_-]{8}$/.test(id)) return json({ err: 'id' }, 400);
        const v = await env.BOX.get(pre + id, 'arrayBuffer');
        if (!v) return json({ err: 'gone' }, 404);
        return new Response(v, { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store', ...CORS } });
      }
      if (p === '/api/del') {
        const ids = (Array.isArray(body.ids) ? body.ids : []).filter(id => /^[0-9a-z]{9}-[A-Za-z0-9_-]{8}$/.test(id)).slice(0, 200);
        await Promise.all(ids.map(id => env.BOX.delete(pre + id)));
        return json({ n: ids.length });
      }
      if (p === '/api/slug') {
        const slug = rnd(9);
        if (A.u.slug) await env.BOX.delete('s:' + A.u.slug);
        A.u.slug = slug; await env.BOX.put('u:' + A.name, JSON.stringify(A.u)); await env.BOX.put('s:' + slug, A.name);
        return json({ slug });
      }
      if (p === '/api/rename') {
        const n2 = clean(body.n2);
        if (!NAME.test(n2) || RESERVED.has(n2) || /[._-]{2}/.test(n2)) return json({ err: 'name' }, 400);
        if (await env.BOX.get('u:' + n2)) return json({ err: 'taken' }, 409);
        if ((await listAll(env, pre)).length) return json({ err: 'notempty' }, 409);
        await env.BOX.put('u:' + n2, JSON.stringify(A.u)); await env.BOX.put('s:' + A.u.slug, n2); await env.BOX.delete('u:' + A.name);
        for (const q of ['pn:']) { const o = await env.BOX.get(q + A.name); if (o) { await env.BOX.put(q + n2, o); await env.BOX.delete(q + A.name); } }
        return json({ addr: n2 + '@' + (env.DOMAIN || 'butlerx.de') });
      }
      if (p === '/api/drop') {
        const keys = await listAll(env, pre);
        await Promise.all(keys.map(k => env.BOX.delete(k.name)));
        if (A.u.slug) await env.BOX.delete('s:' + A.u.slug);
        await env.BOX.delete('u:' + A.name); await env.BOX.delete('pn:' + A.name);
        return json({ ok: true });
      }
      return json({ err: 'notfound' }, 404);
    } catch (e) {
      return json({ err: 'server' }, 500);
    }
  }
};
