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
     POST /api/ai {messages,images?,max?} (auth) → {text,used,max}   Butler KI (test) via Workers AI, a daily limit per address
   auth = headers  X-Box: <name>  ·  Authorization: Bearer <token>                                              */

const TTL = 30 * 24 * 3600;            // unfetched letters: 30 days
const MAX = 24 * 1024 * 1024;          // KV value limit is 25 MiB
const NAME = /^[a-z0-9](?:[a-z0-9._-]{1,38}[a-z0-9])$/;
const RESERVED = new Set(['admin', 'postmaster', 'abuse', 'hostmaster', 'webmaster', 'root', 'info', 'support', 'noreply', 'no-reply', 'mail', 'butler', 'butlerx', 'security', 'datenschutz', 'impressum', 'kontakt', 'service', 'upload']);

const AI_MODEL = '@cf/meta/llama-4-scout-17b-16e-instruct';   // function calling + vision, zero data retention
const AI_DAY = 150;                                               // requests per address and day (free tier: 10 000 neurons/day)
const STT_MODEL = '@cf/openai/whisper-large-v3-turbo';             // speech → text, language detected by itself, audio is not stored
const STT_DAY = 400;                                               // voice phrases per address and day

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
      if (p === '/api/ai') {
        if (!env.AI) return json({ err: 'noai' }, 503);
        const day = new Date().toISOString().slice(0, 10), ck = 'ai:' + A.name + ':' + day, used = +(await env.BOX.get(ck) || 0);
        if (used >= AI_DAY) return json({ err: 'limit', used, max: AI_DAY }, 429);
        await env.BOX.put(ck, String(used + 1), { expirationTtl: 2 * 86400 });
        const R = new Set(['system', 'user', 'assistant']);
        const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-30)
          .map(m => ({ role: R.has(m && m.role) ? m.role : 'user', content: String(m && m.content || '').slice(0, 24000) })).filter(m => m.content);
        if (!messages.length) return json({ err: 'empty' }, 400);
        const imgs = (Array.isArray(body.images) ? body.images : []).filter(u => typeof u === 'string' && /^data:image\/(png|jpe?g|webp);base64,/.test(u) && u.length < 3e6).slice(0, 4);
        if (imgs.length) { const last = messages.map(m => m.role).lastIndexOf('user'); if (last >= 0) messages[last] = { role: 'user', content: [{ type: 'text', text: messages[last].content }, ...imgs.map(u => ({ type: 'image_url', image_url: { url: u } }))] }; }
        let r;
        try { r = await env.AI.run(AI_MODEL, { messages, max_tokens: Math.min(Math.max(+body.max || 1200, 100), 2500), temperature: 0.2 }); }
        catch (e) { return json({ err: 'ai', msg: String(e && e.message || e).slice(0, 200) }, 502); }
        let text = r && (r.response ?? (r.result && r.result.response) ?? (r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content));
        if (typeof text !== 'string') text = text == null ? '' : JSON.stringify(text);
        return json({ text, used: used + 1, max: AI_DAY });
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
        return json({ addr: n2 + '@' + (env.DOMAIN || 'butlerx.de') });
      }
      if (p === '/api/drop') {
        const keys = await listAll(env, pre);
        await Promise.all(keys.map(k => env.BOX.delete(k.name)));
        if (A.u.slug) await env.BOX.delete('s:' + A.u.slug);
        await env.BOX.delete('u:' + A.name);
        return json({ ok: true });
      }
      return json({ err: 'notfound' }, 404);
    } catch (e) {
      return json({ err: 'server' }, 500);
    }
  }
};
