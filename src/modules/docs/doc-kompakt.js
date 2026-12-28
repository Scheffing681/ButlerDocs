// v130 – Dokument kompakt (Eskiz «Dokument kompakt»): oben das Blatt klein neben Titel, Absender und Datum,
// darunter eine Reihe klarer Glas-Tasten (Frist · Teilen · Drucken · Tresor · Fragen), «Butler hat gelesen» mit
// den wichtigsten Angaben, Bereich + Verknüpft. Seltenes (Vorgang, KI, Steuer, Seiten, Löschen) liegt unter «⋯»,
// alles Übrige (Seiten, Text, Dateien …) hinter «Seiten, Text & mehr». Dazu: ein Arbeitszeugnis, das noch den
// Firmennamen als Titel trägt, heißt jetzt «Arbeitszeugnis» (die Firma bleibt als Absender).
const DK_S = {
  frist: ['Срок', 'Frist', 'Deadline'], share: ['Поделиться', 'Teilen', 'Share'], print: ['Печать', 'Drucken', 'Print'], vault: ['Сейф', 'Tresor', 'Vault'],
  ask: ['Спросить', 'Fragen', 'Ask'], kdg: ['Расторгнуть', 'Kündigen', 'Cancel'], read: ['Батлер прочитал', 'Butler hat gelesen', 'Butler has read'],
  art: ['Тип', 'Art', 'Type'], from: ['Отправитель', 'Absender', 'From'], date: ['Дата', 'Datum', 'Date'], added: ['Добавлен', 'Hinzugefügt', 'Added'], until: ['Действует до', 'Gültig bis', 'Valid until'],
  pages: ['%n стр.', '%n Seiten', '%n pages'], page1: ['1 стр.', '1 Seite', '1 page'], noEnd: ['без срока', 'ohne Ablauf', 'no expiry'],
  more: ['Страницы, текст и ещё ›', 'Seiten, Text & mehr ›', 'Pages, text & more ›'], less: ['‹ Компактно', '‹ Kompakt', '‹ Compact'],
  tap: ['Нажмите на лист – он откроется крупно.', 'Tippen Sie auf das Blatt – es öffnet sich groß.', 'Tap the page to open it large.'],
  actions: ['Ещё действия', 'Weitere Aktionen', 'More actions'], vg: ['Создать дело', 'Als Vorgang anlegen', 'Create a case'], vg_s: ['шаги, сроки, письма', 'Schritte, Fristen, Briefe dazu', 'steps, deadlines, letters'],
  ai: ['Поделиться с ИИ …', 'Mit einer KI teilen …', 'Share with an AI …'], ai_s: ['только этот документ, вы выбираете', 'nur dieses Dokument, Sie wählen', 'only this document, you choose'],
  tax: ['Отметить «для налогов»', '„Für die Steuer“ markieren', 'Mark “for taxes”'], pgs: ['Редактировать страницы', 'Seiten bearbeiten', 'Edit pages'],
  del: ['Удалить документ', 'Dokument löschen', 'Delete document'], close: ['Закрыть', 'Schließen', 'Close'], add: ['Добавить файл', 'Datei hinzufügen', 'Add file'],
};
const dkt = (k, o) => { let s = cv5n(DK_S[k]); if (o) for (const x in o) s = s.split('%' + x).join(o[x]); return s; };
const DK_G = {
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  share: '<path d="M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v7.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V12"/>',
  print: '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  spark: '<path d="M12 3l2.2 6.3L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.7z"/>',
  pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>', eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  proj: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M8 9h8M8 13h8M8 17h5"/>', euro: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4.5 4.5 0 1 0 0 7M7 10.5h6M7 13.5h6"/>',
  pages: '<path d="M8 3h9l3 3v12H8z"/><path d="M4 7v14h11"/>', trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>', plus: '<path d="M12 5v14M5 12h14"/>',
};
const dkSv = (k, w) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DK_G[k]}</svg>`;
const dkDoc = () => { try { return Ke().items.find(z => z.id === m.bdid); } catch { return null; } };
const dkDate = k => { try { return k && /^\d{4}-\d\d-\d\d/.test(k) ? new Date(k.slice(0, 10) + 'T00:00:00').toLocaleDateString(he(), { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''; } catch { return k || ''; } };
let dkAll = false, dkLast = '';

/* «Weiss-Druck» → «Arbeitszeugnis»: the firm stays as sender */
async function dkFixTitle(d) {
  try {
    if (!d || d.dkT || !(d.zl === 'arb' || d.kzAZ || d.dtype === 'work')) return false; d.dkT = 1;
    let t = ''; try { t = (Fa.text && Fa.text[d.id]) || ''; } catch { }
    if (!t) { try { const r = await fl('dtext', d.id); t = r && r.t || ''; } catch { } }
    t = t || d.snip || ''; if (!kzIsAZ(t + ' ' + (d.title || ''))) return false;
    const firm = kzFirm(t), ti = String(d.title || '').trim();
    const looksFirm = ti && (ti === d.party || (firm && firm.toLowerCase().includes(ti.toLowerCase().replace(/\s+gmbh.*$/i, ''))) || /gmbh|\bag\b|\bkg\b/i.test(ti));
    if (!looksFirm || /zeugnis/i.test(ti)) return false;
    if (!d.party) d.party = firm || ti; d.title = kzt('az'); d.kzAZ = 1; d.ts2 = Date.now(); $(); return true;
  } catch (e) { Hooks.err('dkfix', e); return false; }
}

function dkBuild(sc, d) {
  if (sc.dataset.dk) return; sc.dataset.dk = '1';
  const has = a => !!sc.querySelector(`[data-act="${a}"]`);
  const b4 = sc.classList.contains('b4tabs');
  sc.classList.add('dk'); if (!b4) sc.classList.add('dkc');
  /* hero: the page small next to title, sender and date */
  const title = (sc.querySelector('.bgtitle') || {}).textContent || d.title || '';
  const n = (d.pages || []).length;
  const chips = [];
  if (d.end) chips.push(`<span class="dkchip">${i(dkt('until'))} ${i(dkDate(d.end))}</span>`);
  else if (d.kzAZ || /zeugnis|urkunde|diplom/i.test(title)) chips.push(`<span class="dkchip ok">✓ ${i(dkt('noEnd'))}</span>`);
  if (n) chips.push(`<span class="dkchip">${i(n === 1 ? dkt('page1') : dkt('pages', { n }))}</span>`);
  const dAdd = !!d.date && !!d.ts && d.date === x(new Date(d.ts)); /* v185: the day of saving is not the date of the document */
  const sub = [d.party, dAdd ? dkt('added') + ': ' + dkDate(d.date) : dkDate(d.date)].filter(Boolean).join(' · ');
  const hero = document.createElement('div'); hero.className = 'dkhero';
  hero.innerHTML = `<div class="dkpg"></div><div class="dkht"><h2>${i(title)}</h2>${sub ? `<p>${i(sub)}</p>` : ''}${chips.length ? `<div class="dkchips">${chips.join('')}</div>` : ''}${n ? `<small class="dktap">${i(dkt('tap'))}</small>` : ''}</div>`;
  const pw = sc.querySelector('.dcpw'), slot = hero.querySelector('.dkpg');
  if (pw) slot.appendChild(pw);
  else slot.innerHTML = `<button type="button" class="dkadd" data-act="gsdo" data-k="dkaddf">${dkSv('plus', 22)}<span>${i(dkt('add'))}</span></button>`;
  const t0 = sc.querySelector('.bgtitle') || sc.querySelector('.bghd') || sc.querySelector('.sub-hdr'); if (t0) t0.after(hero); else sc.prepend(hero);
  /* one row of clear glass keys (replaces the coloured row of contracts) */
  const K = [[has('b3cal') ? 'b3cal' : 'dkfrist', 'cal', 'frist'], has('b3kdg') ? ['b3kdg', 'pen', 'kdg'] : null, ['dzpdf', 'share', 'share'], ['dzprint', 'print', 'print'], has('vin') ? ['vin', 'lock', 'vault'] : null, ['gsask', 'spark', 'ask']].filter(Boolean).slice(0, 6);
  const bar = document.createElement('div'); bar.className = 'dkbar';
  bar.innerHTML = K.map(([a, g, l]) => `<button type="button" class="dkk${a === 'gsask' ? ' dkai' : ''}" data-act="gsdo" data-k="${a}"><span>${dkSv(g, 21)}</span><b>${i(dkt(l))}</b></button>`).join('');
  hero.after(bar);
  const gsx = sc.querySelector('.gsx'); if (gsx) gsx.classList.add('dkhide');
  /* «Butler hat gelesen» – only what is known */
  const rows = []; let art = ''; try { art = we('c_' + ho(d)); } catch { }
  if (d.kzAZ) art = kzt('az'); if (art) rows.push([dkt('art'), art]);
  if (d.party) rows.push([dkt('from'), d.party]); if (d.date) rows.push([dkt(dAdd ? 'added' : 'date'), dkDate(d.date)]); if (d.end) rows.push([dkt('until'), dkDate(d.end)]);
  let after = bar;
  if (rows.length && !b4) {
    const rd = document.createElement('div'); rd.className = 'dhcard dkread';
    rd.innerHTML = `<div class="dkrh"><span class="dkri">${dkSv('eye', 16)}</span><b>${i(dkt('read'))}</b></div>${rows.slice(0, 4).map(([k, v2]) => `<div class="dkkv"><span>${i(k)}</span><b>${i(v2)}</b></div>`).join('')}`;
    after.after(rd); after = rd;
  }
  const zc = sc.querySelector('.dhcard.zlcard'); if (zc && !b4) { zc.classList.add('dkzl'); after.after(zc); after = zc; }
  if (!b4) { const mo = document.createElement('button'); mo.type = 'button'; mo.className = 'dkmore'; mo.dataset.act = 'dkall'; mo.textContent = dkAll ? dkt('less') : dkt('more'); after.after(mo);
    }
  sc.querySelectorAll('.akdcw,.abai,.vabtn.abai').forEach(e => e.classList.add('dkhide'));
  /* «⋯» top right */
  const hd = sc.querySelector('.bghd'); const sp = hd && hd.querySelector(':scope>span:last-child:not(.sgwm)');
  const dots = document.createElement('button'); dots.type = 'button'; dots.className = 'bgcb dkdots'; dots.dataset.act = 'dkmenu'; dots.setAttribute('aria-label', dkt('actions')); dots.textContent = '⋯';
  if (sp) sp.replaceWith(dots); else if (hd && !hd.querySelector('.dkdots')) hd.appendChild(dots);
  sc.classList.toggle('dkopen', !!dkAll);
}
function dkMenu() {
  const sc = document.querySelector('.screen.dzv'); if (!sc) return;
  const has = a => !!sc.querySelector(`[data-act="${a}"]`);
  const R = [['kpasvg', 'proj', 'vg', 'vg_s'], ['abai', 'spark', 'ai', 'ai_s'], ['taxtog', 'euro', 'tax', ''], ['spopen', 'pages', 'pgs', ''], ['dzdeldoc', 'trash', 'del', '']].filter(r => has(r[0]));
  const w = document.createElement('div'); w.className = 'dksheet';
  w.innerHTML = `<div class="dkveil" data-dkx="1"></div><div class="dksh"><i class="dkgrab"></i><p class="dksht">${i(dkt('actions'))}</p>${R.map(([a, g, l, s]) => `<button type="button" class="dkshr${a === 'dzdeldoc' ? ' del' : ''}" data-act="gsdo" data-k="${a}" data-dkx="1"><span class="dkri">${dkSv(g, 19)}</span><span class="dkst"><b>${i(dkt(l))}</b>${s ? `<small>${i(dkt(s))}</small>` : ''}</span><em>›</em></button>`).join('')}<button type="button" class="dkshc" data-dkx="1">${i(dkt('close'))}</button></div>`;
  sc.appendChild(w); requestAnimationFrame(() => w.classList.add('on'));
}
document.addEventListener('click', e => { const x = e.target.closest && e.target.closest('[data-dkx]'); if (!x) return; const s = x.closest('.dksheet'); s && setTimeout(() => s.remove(), x.dataset.act ? 0 : 0); }, true);
Hooks.act('dkmenu', () => { try { dkMenu(); } catch (e) { Hooks.err('dkmenu', e); } });
Hooks.act('dkall', () => { dkAll = !dkAll; const sc = document.querySelector('.screen.dzv'); if (sc) { sc.classList.toggle('dkopen', dkAll); const b = sc.querySelector('.dkmore'); if (b) b.textContent = dkAll ? dkt('less') : dkt('more'); } });
/* gsdo knows the original buttons; the extra keys here */
try {
  const _gd = L.gsdo;
  if (_gd && !_gd.__dk) {
    L.gsdo = function (d) {
      if (d && d.k === 'dkfrist') { try { const x = dkDoc(); m.sheet = { k: 'task', t: x ? x.title : '' }; v(); } catch (e) { Hooks.err('dkfrist', e); } return; }
      if (d && d.k === 'dkaddf') { const l = document.querySelector('.screen.dzv .dzbtns label'); l && l.click(); return; }
      return _gd.apply(this, arguments);
    };
    L.gsdo.__dk = 1; L.gsdo.__bh = _gd.__bh;
  }
} catch (e) { Hooks.err('dkgsdo', e); }
Hooks.on('render', () => {
  try {
    if (m.route !== 'bdoc') { dkAll = false; return; }
    const d = dkDoc(); if (!d) return;
    if (dkLast !== d.id) { dkLast = d.id; dkAll = false; }
    if (!d.dkT) dkFixTitle(d).then(ok => ok && v());
    const sc = document.querySelector('.screen.dzv'); if (sc) dkBuild(sc, d);
  } catch (e) { Hooks.err('dkbuild', e); }
});
Hooks.css('docs-doc-kompakt', `
.screen.dk>.bgtitle,.screen.dk .dkhide{display:none!important}
.screen.dk>.akdcw,.screen.dk>.vabtn.abai{display:none!important}
.screen.dkc:not(.dkopen)>:not(.bghd):not(.dkhero):not(.dkbar):not(.fdwho):not(.dkread):not(.dkzl):not(.dkmore):not(.gssw):not(.dksheet):not(.fvsug){display:none!important}
.screen.dkc.dkopen>.sub-hdr{display:none!important}
.dkhero{display:flex;gap:14px;align-items:flex-start;margin:2px 0 12px}
.dkpg{flex:none;width:112px}
.dkpg .dcpw{width:112px!important;height:150px!important;margin:0!important;padding:0!important;border-radius:12px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.5),0 12px 22px rgba(40,60,100,.18)!important}
.dkpg .dcprev{width:100%!important;height:100%!important;margin:0!important;border-radius:0!important;border:0!important;padding:0!important;background:#fff!important}
.dkpg .dcprev img,.dkpg .dcprev canvas{width:100%!important;height:100%!important;object-fit:cover!important;object-position:top!important}
.dkpg .dcpt{display:none!important}
.dkadd{width:112px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:12px;border:2px dashed rgba(120,150,190,.5);background:rgba(255,255,255,.6);font:600 12.5px var(--body);color:#2A3242}
.dkadd svg{width:40px;height:40px;padding:8px;border-radius:20px;background:#fff;box-shadow:0 0 0 1.5px rgba(150,190,225,.6)}
.dkht{flex:1;min-width:0;padding-top:2px}.dkht h2{font:800 24px/1.12 var(--display,var(--body));letter-spacing:-.01em;margin:0 0 4px;color:var(--ink);overflow-wrap:anywhere}
.dkht p{margin:0;font-size:14px!important;line-height:1.35!important;color:#4A5468}.dktap{display:block;margin-top:8px;font-size:12px!important;line-height:1.35!important;color:#6A7385!important}
.dkchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.dkchip{font:700 12px var(--body);padding:5px 10px;border-radius:12px;background:rgba(255,255,255,.85);color:#2A3242}.dkchip.ok{background:#E3F4EA;color:#1F6F45}
.dkbar{display:flex;justify-content:space-around;gap:4px;padding:12px 6px;margin:0 0 12px;border-radius:24px;background:rgba(255,255,255,.82);border:1px solid #fff;box-shadow:0 8px 20px rgba(60,90,140,.08)}
.dkk{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;padding:0;font:600 12px var(--body);color:#1F2633}
.dkk>span{position:relative;width:48px;height:48px;display:grid;place-items:center;border-radius:30%;color:#1A2A40;background:linear-gradient(165deg,rgba(255,255,255,.95),rgba(255,255,255,.5) 50%,rgba(212,234,252,.72));
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 2.6px rgba(150,190,225,.6),inset 0 2px 0 #fff,inset 0 -4px 8px rgba(90,160,220,.24),0 6px 12px rgba(60,110,170,.16);transition:transform .16s cubic-bezier(.34,1.56,.64,1)}
.dkk:active>span{transform:translateY(2px) scale(.92);box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6),inset 0 4px 9px rgba(60,100,150,.32)}
.dkk.dkai>span:after{content:"";position:absolute;inset:-3px;border-radius:32%;padding:2px;background:conic-gradient(#ff8a8a,#ffd27a,#7fe0b5,#7cc8ff,#b79cff,#ff8a8a);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.dkread{padding:12px 16px!important;margin:0 0 12px!important}.dkrh{display:flex;align-items:center;gap:10px;margin-bottom:4px}.dkrh b{font:700 15px var(--body);color:var(--ink)}
.dkri{flex:none;width:32px;height:32px;display:grid;place-items:center;border-radius:30%;color:#1A2A40;background:linear-gradient(165deg,rgba(255,255,255,.95),rgba(212,234,252,.72));box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6)}
.dkkv{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid rgba(120,130,160,.15);font-size:14px}.dkkv:last-child{border:0}.dkkv span{color:#5B6475}.dkkv b{text-align:right;color:var(--ink)}
.dkmore{display:block;width:100%;margin:4px 0 14px;padding:12px;border:0;border-radius:18px;background:rgba(255,255,255,.7);font:700 14px var(--body);color:#1F5F96}
.dksheet{position:fixed;inset:0;z-index:80}.dkveil{position:absolute;inset:0;background:rgba(20,30,45,.35);opacity:0;transition:opacity .2s}
.dksh{position:absolute;left:0;right:0;bottom:0;padding:10px 16px calc(18px + env(safe-area-inset-bottom));border-radius:30px 30px 0 0;background:linear-gradient(180deg,#F7FBFF,#EEF5FC);box-shadow:0 -12px 30px rgba(0,0,0,.2);transform:translateY(100%);transition:transform .25s cubic-bezier(.2,.9,.3,1)}
.dksheet.on .dkveil{opacity:1}.dksheet.on .dksh{transform:none}
.dkgrab{display:block;width:44px;height:5px;border-radius:3px;background:#C3CBD6;margin:2px auto 10px}.dksht{font:800 15px var(--body);margin:0 4px 6px;color:#14181F}
.dkshr{display:flex;width:100%;align-items:center;gap:12px;padding:10px 4px;border:0;border-bottom:1px solid rgba(120,130,160,.15);background:none;text-align:left;font-family:var(--body);color:#14181F}
.dkst{flex:1;display:flex;flex-direction:column}.dkst b{font-size:15px}.dkst small{font-size:12.5px!important;line-height:1.3!important;color:#5B6475}.dkshr em{font-style:normal;color:#9AA3B5;font-size:20px}
.dkshr.del b,.dkshr.del .dkri{color:#D23A52}.dkshc{display:block;width:100%;margin-top:10px;padding:12px;border:0;border-radius:16px;background:#fff;font:700 15px var(--body);color:#1A2030}
:root[data-bd="dunkel"] .dkht p,:root[data-bd="dunkel"] .dktap{color:#9AA3B5}:root[data-bd="dunkel"] .dkchip{background:rgba(255,255,255,.1);color:#E6EDF5}:root[data-bd="dunkel"] .dkchip.ok{background:rgba(80,200,130,.18);color:#8FE8B5}
:root[data-bd="dunkel"] .dkbar{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12)}:root[data-bd="dunkel"] .dkk{color:#D4DAE6}
:root[data-bd="dunkel"] :is(.dkk>span,.dkri){color:#EAF6FF;background:linear-gradient(165deg,rgba(255,255,255,.18),rgba(255,255,255,.03) 50%,rgba(80,170,255,.13));box-shadow:0 0 0 1px rgba(150,210,255,.4),0 0 14px rgba(90,180,255,.35),inset 0 1px 0 rgba(255,255,255,.3)}
:root[data-bd="dunkel"] .dkkv span{color:#9AA3B5}:root[data-bd="dunkel"] .dkmore{background:rgba(255,255,255,.07);color:#9FD6FF}
:root[data-bd="dunkel"] .dksh{background:linear-gradient(180deg,#15202C,#0E1620)}:root[data-bd="dunkel"] .dksht,:root[data-bd="dunkel"] .dkshr{color:#fff}:root[data-bd="dunkel"] .dkshc{background:rgba(255,255,255,.1);color:#fff}
`);
