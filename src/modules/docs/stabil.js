// v144 – No dead buttons in the bottom sheets.
// The app's button dispatcher only listens inside the main screen; a sheet (H(), class .dtsheet) sits outside it, so a
// button with data-act in a sheet only works if whoever opened the sheet wired it up – «Neuer Vertrag» (v143) was not.
// Safety net: a click on such a button that changes nothing at all (no handler prevented it, no DOM change, same screen,
// sheet still open) after 80 ms is dispatched to the registered action, the sheet is closed first (as all sheet handlers do),
// and the case is written to Hooks.errors as «deadact» so the smoke test can name it.
let stbLast = '', stbRen = 0;
Hooks.on('render', () => { stbRen++; });
document.addEventListener('click', e => {
  try {
    const a = e.target && e.target.closest && e.target.closest('[data-act]'); if (!a) return;
    const sh = a.closest('.dtsheet'); if (!sh) return;
    const act = a.dataset.act, fn = L[act]; if (typeof fn !== 'function') return;
    /* «something happened» = a render, a route change, the sheet changed or closed, or a new overlay/toast on the page */
    let mut = 0; const mo = new MutationObserver(r => { mut += r.length; });
    mo.observe(sh, { subtree: true, childList: true, attributes: true, characterData: true });
    mo.observe(document.body, { childList: true });
    const r0 = m.route, n0 = stbRen;
    setTimeout(() => {
      mo.disconnect();
      if (e.defaultPrevented || mut || stbRen !== n0 || m.route !== r0 || !sh.isConnected || !a.isConnected) return;
      stbLast = act; try { Hooks.err('deadact', new Error(act)); } catch { }
      sh.remove(); fn(a.dataset, a, e);
    }, 80);
  } catch (er) { try { Hooks.err('stbclick', er); } catch { } }
}, true);

// v144 – screen readers (VoiceOver): an on/off switch without words gets the name of its row («Face ID: an»).
Hooks.on('render', () => {
  try {
    document.querySelectorAll('.screen button[aria-pressed]:not([aria-label]),.screen button[role=switch]:not([aria-label])').forEach(b => {
      if ((b.textContent || '').trim()) return;
      const row = b.closest('.odr,.zlr,li,.row,label'); const t = row && (row.querySelector('b') || row.querySelector('strong')); const nm = t && t.textContent.trim();
      if (nm) { b.setAttribute('aria-label', nm); b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', b.getAttribute('aria-pressed') === 'true' ? 'true' : 'false'); }
    });
  } catch (e) { Hooks.err('stba11y', e); }
});

// v145 – speed with many documents: which folder a document belongs to (zlArea: 14 text patterns per document) was worked out
// again for every document on every screen. The answer is now kept until the next save ($() changes g.ts), so it can never
// be stale: any change to the data clears it. With 2000 documents this was a third of the time of Start/Fristen/Dokumente.
try {
  const _zlA = zlArea; let zlMemoTs = -1; let zlMemo = new WeakMap();
  zlArea = function (d) {
    if (!d || typeof d !== 'object') return _zlA.apply(this, arguments);
    if (g.ts !== zlMemoTs) { zlMemoTs = g.ts; zlMemo = new WeakMap(); }
    let r = zlMemo.get(d); if (r === undefined) { r = _zlA.apply(this, arguments); zlMemo.set(d, r); }
    return r;
  };
} catch (e) { Hooks.err('zlmemo', e); }

// v147 – the extra languages live in i18n/<lang>.js. The chosen language is remembered outside the (maybe encrypted) data,
// so index.html can load its file before the app starts; switching to another one loads it now and draws the screen again.
const LANG_X = /^(tr|pl|fr|es|it|uk|ro|bg|sr|hr)$/;
const langLoading = {};
function langLoad(l) {
  if (!LANG_X.test(l || '')) return Promise.resolve(true);
  if (window.I18N && window.I18N[l] && window.I18N_AL) return Promise.resolve(true);
  if (langLoading[l]) return langLoading[l];
  const v = (String(NT).match(/^\d+/) || ['0'])[0];
  const one = src => new Promise(res => { const s = document.createElement('script'); s.src = src + '?v=' + v; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s); });
  return (langLoading[l] = (window.I18N_AL ? Promise.resolve(true) : one('i18n/alias.js')).then(() => one('i18n/' + l + '.js')).then(ok => { if (!ok) delete langLoading[l]; return ok; }));
}
window.__bdLang = langLoad;
Hooks.on('save', () => { try { if (g && g.lang && localStorage.getItem('bd.lang') !== g.lang) localStorage.setItem('bd.lang', g.lang); } catch { } });
Hooks.on('render', () => { try { const l = g && g.lang; if (LANG_X.test(l || '') && !(window.I18N && window.I18N[l])) langLoad(l).then(ok => { if (ok) v(); }); } catch (e) { Hooks.err('langload', e); } });
