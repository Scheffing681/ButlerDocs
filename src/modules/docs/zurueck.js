// v197 – one «back» for everything. The button ‹ on a sub-page (a person in «Familie», a trip in «Mein Auto» …) went one level up,
// but the swipe from the left edge, Esc and the system back only knew whole screens and left the area. Now all of them first
// do what the visible ‹ does; only when a screen has no own step they go back in the history. Going back also keeps the
// place in the list, and «Mehr → Alles zeigen» stays open.
let zrBusy = 0; const zrY = {};
/* sub-states of a screen whose ‹ has no own step: return true when one was closed */
const ZR_IN = [
  () => { if (m.route === 'dall' && m.klAll) { m.klAll = 0; v(); return true; } },
  () => { if (m.route === 'fzm' && typeof fzCat !== 'undefined' && fzCat) { fzCat = ''; v(); return true; } },
  () => { if (m.route === 'pcw' && m.pcW && m.pcW.open) { m.pcW.open = 0; pcCovG = ''; v(); return true; } },
  () => { if (m.route === 'archive' && m.ezRo) { m.ezRo = 0; v(); return true; } },
  () => { if (m.route === 'profile' && typeof pgTab !== 'undefined' && pgTab) { L.bgback({}); return true; } },
  () => { if (m.zrTab && m.route === 'kar' && krD().tab !== 'job') { m.zrTab = 0; L.krtab({ k: 'job' }); return true; } if (m.zrTab && m.route === 'dnach' && (g.dnach || {}).tab === 'a') { m.zrTab = 0; L.dntab({ k: 'v' }); return true; } },
  /* a tab opened inside an area (Verträge, Dokumente, Fristen …) → first back to its overview */
  () => { if (!m.zrTab) return; m.zrTab = 0; if (m.route === 'fzm') { L.fvtab({ k: 'ueb', f: 1 }); return true; } if (m.route === 'zla' && rmTab !== 'ueb' && document.querySelector('.screen .rmtabs')) { rmTab = 'ueb'; v(); return true; } },
];
document.addEventListener('click', e => { try { const b = e.target.closest && e.target.closest('[data-act="rmtab"],[data-act="fvtab"],[data-act="krtab"],[data-act="dntab"]'); if (b) m.zrTab = b.dataset.k === 'ueb' ? 0 : 1; } catch { } }, true);
const zrTop = () => { const s = document.querySelector('.screen'); return [s ? s.scrollTop : 0, window.scrollY || 0]; };
Hooks.on('route', r => { try { if (m.route && m.route !== r) zrY[m.route] = zrTop(); if (r === 'home' || r === 'dall') { m.fdp = null; m.fdForm = null; m.zrTab = 0; } } catch (e) { Hooks.err('zrroute', e); } });
eg = (eg0 => { const plain = /^(go|odback|back|bgback)$/;
  const hist = () => { const r0 = m.route; let ok = eg0(); /* the paper has moved (safe, deleted): skip its empty page */ if (ok && m.route === 'bdoc' && r0 !== 'bdoc' && !qe(m.bdid)) ok = eg0(); if (ok && m.route !== r0) { if (m.route === 'dall' && m.klWas) { m.klAll = 1; m.klWas = 0; v(); } if (m.route === 'archive' && m.ezWas && (m.ezWas[0] || m.ezWas[1])) { [m.ezDk, m.ezRo] = m.ezWas; m.ezWas = 0; v(); } const y = zrY[m.route]; if (y && (y[0] || y[1])) { const set = () => { const s = document.querySelector('.screen'); if (s) s.scrollTop = y[0]; window.scrollTo(0, y[1]); }; set(); requestAnimationFrame(set); } } return ok; };
  return function () {
    if (zrBusy || !m.logged || m.sheet) return hist();
    try {
      if (typeof ov223 === 'function' && ov223()) return true;
      for (const f of ZR_IN) if (f()) return true;
      const b = [...document.querySelectorAll('.screen .bghd>.bgcb:first-child,.screen .sub-hdr>button:first-child')].find(x => { const a = x.dataset.iact || x.dataset.act || ''; return a && !plain.test(a) && typeof L[a] === 'function'; });
      if (b) { zrBusy = 1; try { L.bgback(Object.assign({}, b.dataset, { iact: b.dataset.iact || b.dataset.act }), b); } finally { zrBusy = 0; } return true; }
    } catch (e) { Hooks.err('zurueck', e); }
    return hist();
  }; })(eg);
