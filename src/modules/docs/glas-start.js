// v120 – Liquid Glass, part 3: Start compact and sideways (Diese Woche as swipe cards, a row of glass quick
// actions, «Ihre Bereiche» as a sideways row that leads into the rooms), the letter view gets a sideways row
// of glass actions and «Wischen: Frist übernehmen», the day strip in Fristen becomes glass.
const GS_S = {
  q_scan: ['Скан', 'Scannen', 'Scan'], q_file: ['Файл', 'Datei', 'File'], q_brief: ['Письмо', 'Brief', 'Letter'], q_frist: ['Срок', 'Frist', 'Deadline'], q_note: ['Заметка', 'Notiz', 'Note'],
  areas: ['Ваши разделы', 'Ihre Bereiche', 'Your areas'], all: ['Все ›', 'Alle ›', 'All ›'],
  x_cal: ['Срок', 'Frist', 'Deadline'], x_kdg: ['Расторгнуть', 'Kündigen', 'Cancel'], x_print: ['Печать', 'Drucken', 'Print'], x_pdf: ['PDF', 'PDF', 'PDF'], x_vault: ['Сейф', 'Tresor', 'Vault'], x_ask: ['Спросить', 'Fragen', 'Ask'],
  sw_cal: ['Проведите: внести срок', 'Wischen: Frist übernehmen', 'Swipe: add deadline'], sw_done: ['Срок внесён ✓', 'Frist eingetragen ✓', 'Deadline added ✓'],
};
const gst = k => cv5n(GS_S[k] || [k]);
const GS_ROOMS = ['beh', 'pers', 'steu', 'vers', 'ges', 'immo', 'fin', 'arb'];
const GS_SHORT = { beh: ['Ведомства', 'Behörden', 'Offices'], pers: ['Личное', 'Persönlich', 'Personal'], steu: ['Налоги', 'Steuern', 'Taxes'], vers: ['Страховки', 'Versicherung', 'Insurance'],
  ges: ['Здоровье', 'Gesundheit', 'Health'], immo: ['Жильё', 'Wohnen', 'Home'], fin: ['Финансы', 'Finanzen', 'Finance'], arb: ['Работа', 'Arbeit', 'Work'],
  /* v167: the other six areas – in Dokumente every area has its tile again */
  vtr: ['Договоры', 'Verträge', 'Contracts'], fz: ['Транспорт', 'Fahrzeuge', 'Vehicles'], fam: ['Семья', 'Familie', 'Family'], vors: ['Обеспечение', 'Vorsorge', 'Provision'], bild: ['Учёба', 'Bildung', 'Education'], son: ['Прочее', 'Sonstiges', 'Other'] };
const GS_ALL = ['beh', 'pers', 'steu', 'vers', 'ges', 'immo', 'fin', 'arb', 'vtr', 'fz', 'fam', 'vors', 'bild', 'son'];
const GS_DOK = ['%n док.', '%n Dok.', '%n docs'];
function gsRooms(all) {
  return (all ? GS_ALL.filter(k => { try { return ZL_A.some(a => a[0] === k); } catch { return true; } }) : GS_ROOMS).map(r => { const z = zlA(r); let n = 0; try { n = zlDocs().filter(d => zlIn(d, r)).length; } catch { }
    return `<button type="button" class="gsroom" data-act="zlopen" data-k="${r}">${iknF(z[1], z[2])}<b>${i(cv5n(GS_SHORT[r]))}</b><small>${i(cv5n(GS_DOK).replace('%n', n))}</small></button>`; }).join('');
}
Hooks.on('screen', h => {
  try {
    if (typeof h !== 'string') return h;
    // Start
    if (h.includes('class="screen dhome stn sgs"') && !h.includes('class="gsq"')) {
      const q = [['stcap', '', 'scan', '#1F7A60', 'q_scan'], ['ddfile', '', 'doc', '#3D6FD0', 'q_file'], ['mlnew', '', 'mail', '#8257C9', 'q_brief'], ['go', 'dsrok', 'cal', '#E07A2B', 'q_frist'], ['go', 'notiz', 'pen', '#C9921F', 'q_note']];
      const row = `<div class="gsq">${q.map(([a, to, g, c, l]) => `<button type="button" data-act="${a}"${to ? ` data-to="${to}"` : ''}>${iknF(g, c)}<span>${i(gst(l))}</span></button>`).join('')}</div>`;
      const j = h.indexOf('<div class="stcard odr zlr bsxcard"');
      const k = j > 0 ? j : h.indexOf('<div class="stcard', h.indexOf('class="snsec"'));
      if (k > 0) h = h.slice(0, k) + row + h.slice(k);
      // «Ihre Bereiche»: the four focus tiles stay first, then the rooms, all in one sideways row
      let a = h.indexOf('<div class="star sgar">');
      if (a > 0 && typeof zlA === 'function') {
        const rooms = gsRooms();
        const _unused = GS_ROOMS.map(r => { const z = zlA(r); let n = 0; try { n = zlDocs().filter(d => zlIn(d, r)).length; } catch { }
          return `<button type="button" class="gsroom" data-act="zlopen" data-k="${r}">${iknF(z[1], z[2])}<b>${i(cv5n(GS_SHORT[r]))}</b><small>${i(cv5n(GS_DOK).replace('%n', n))}</small></button>`; }).join('');
        const hb = h.lastIndexOf('<div class="sgh snh">', a);
        if (hb > 0 && a - hb < 600) { const he2 = h.indexOf('</div>', hb) + 6; if (he2 <= a) { h = h.slice(0, hb) + h.slice(he2); a -= (he2 - hb); } }
        const o = '<div class="star sgar">', e = h.indexOf('</div>', a);
        if (e > a) h = h.slice(0, a) + `<div class="gsar"><div class="gsh"><b>${i(gst('areas'))}</b><button type="button" data-act="go" data-to="archive">${i(gst('all'))}</button></div><div class="gsrow">` + rooms + '<div class="star sgar">' + h.slice(a + o.length, e) + '</div></div></div>' + h.slice(e + 6);
      }
      return h;
    }
  } catch (e) { Hooks.err('glas-start', e); }
  return h;
});
Hooks.on('render', () => {
  try {
    const sc = document.querySelector('.screen.dzv'); if (!sc || sc.querySelector('.gsx')) return;
    const bar = sc.querySelector('.b4bar'); if (!bar) return;
    const has = a => !!sc.querySelector(`[data-act="${a}"]`);
    const X = [['b3cal', 'cal', '#E07A2B', 'x_cal'], ['b3kdg', 'pen', '#C9482F', 'x_kdg'], ['dzprint', 'doc', '#5D6B66', 'x_print'], ['dzpdf', 'down', '#3D6FD0', 'x_pdf'], ['vin', 'lock', '#8257C9', 'x_vault'], ['gsask', 'spark', '#2F8F72', 'x_ask']].filter(x => x[0] === 'gsask' || has(x[0]));
    const w = document.createElement('div');
    w.innerHTML = `<div class="gsx">${X.map(([a, g, c, l]) => `<button type="button" data-act="gsdo" data-k="${a}">${iknF(g, c)}<span>${i(gst(l))}</span></button>`).join('')}</div>`
      + (has('b3cal') ? `<div class="gssw" role="button" tabindex="0" aria-label="${i(gst('sw_cal'))}"><span class="t">${i(gst('sw_cal'))}</span><span class="d">${i(gst('sw_done'))}</span><span class="kn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>` : '');
    const anchor = sc.querySelector('.dhcard.zlcard') || bar;
    [...w.children].forEach(el => anchor.before(el));
  } catch (e) { Hooks.err('gsx', e); }
});
Hooks.act('gsdo', d => {
  try {
    if (d.k === 'gsask') return bdSheet();
    const b = document.querySelector(`.screen [data-act="${d.k}"]:not([data-k])`) || document.querySelector(`.screen [data-act="${d.k}"]`);
    b && b.click();
  } catch (e) { Hooks.err('gsdo', e); }
});
// the swipe button: drag the glass knob to the end (or tap it) to take over the deadline
(() => {
  let st = null;
  const done = sw => { const kk = sw.querySelector('.kn'); kk && (kk.style.transform = `translateX(${sw.clientWidth - kk.offsetWidth - 10}px)`); sw.classList.add('ok'); try { navigator.vibrate && navigator.vibrate(12); } catch { }
    setTimeout(() => { const b = document.querySelector('.screen [data-act="b3cal"]'); b && b.click(); }, 450); };
  document.addEventListener('pointerdown', e => { const k = e.target.closest && e.target.closest('.gssw .kn'); if (!k) return; const sw = k.parentElement; if (sw.classList.contains('ok')) return;
    st = { sw, k, x: e.clientX, max: sw.clientWidth - k.offsetWidth - 10, moved: 0 }; k.style.transition = 'none'; try { k.setPointerCapture(e.pointerId); } catch { } });
  document.addEventListener('pointermove', e => { if (!st) return; const dx = Math.max(0, Math.min(st.max, e.clientX - st.x)); st.moved = dx; st.k.style.transform = `translateX(${dx}px)`; st.sw.style.setProperty('--p', (dx / st.max).toFixed(2)); });
  const up = () => { if (!st) return; const { sw, k, moved, max } = st; st = null; k.style.transition = ''; if (!(moved >= max * .8 || moved < 4)) k.style.transform = '';
    if (moved >= max * .8 || moved < 4) done(sw); else sw.style.setProperty('--p', 0); };
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  document.addEventListener('keydown', e => { const sw = e.target.closest && e.target.closest('.gssw'); if (sw && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); done(sw); } });
})();
Hooks.css('docs-glas-start', `
/* Diese Woche: swipe cards */
.screen.sgs .snwk{display:flex!important;grid-template-columns:none!important;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:16px;margin:0 -16px;padding:2px 16px 8px;scrollbar-width:none}
.screen.sgs .snwk::-webkit-scrollbar{display:none}
.screen.sgs .snwk .snw{flex:none;width:min(66vw,250px);min-height:128px;scroll-snap-align:start;border-radius:24px;padding:16px;-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 12px 28px rgba(10,40,30,.10),inset 0 1.5px 0 rgba(255,255,255,.8)}
.screen.sgs .snwk .snw b{font-size:17px}.screen.sgs .snwk .snw small{font-size:14px}
:root[data-bd="hell"] .screen.sgs .snw.o{background:rgba(253,241,230,.88)}:root[data-bd="hell"] .screen.sgs .snw.g{background:rgba(232,246,241,.88)}:root[data-bd="hell"] .screen.sgs .snw.v{background:rgba(241,237,253,.88)}
/* quick actions */
.gsq{display:flex;gap:6px;overflow-x:auto;scroll-snap-type:x mandatory;padding:14px 10px 10px;border-radius:30px;background:var(--bd-glass,var(--surface));border:1px solid var(--bd-edge,var(--line));scrollbar-width:none;-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}
.gsq::-webkit-scrollbar{display:none}
.gsq button,.gsx button{flex:1 0 64px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:7px;border:0;background:none;padding:0;color:var(--ink);font:600 12.5px var(--body);cursor:pointer}
.gsq .ddf,.gsx .ddf{width:56px!important;height:56px!important;border-radius:19px!important;margin:0!important}.gsq .ddf svg,.gsx .ddf svg{width:25px!important;height:25px!important}
/* Ihre Bereiche: sideways */
.gsar{display:flex;flex-direction:column;gap:8px;padding:14px 0 10px;border-radius:30px;background:var(--bd-glass,var(--surface));border:1px solid var(--bd-edge,var(--line));-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}
.gsh{display:flex;justify-content:space-between;align-items:center;padding:0 16px}.gsh b{font-size:17px;color:var(--ink)}.gsh button{border:0;background:none;color:var(--bd-acc);font:700 14px var(--body);padding:6px 0;cursor:pointer}
.gsar .gsrow{display:flex!important;grid-template-columns:none!important;gap:4px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:10px;padding:2px 10px 4px;margin:0!important;scrollbar-width:none}
.gsar .gsrow::-webkit-scrollbar{display:none}
.gsar .gsrow:has(.orjig){overflow:visible}.gsar .gsrow:has(.orjig) .gsroom{display:none!important}.gsar .gsrow .sgar.orjig{flex-wrap:wrap!important;flex:1 1 auto!important}
.gsar .gsrow .star.sgar{display:flex!important;grid-template-columns:none!important;gap:4px;margin:0!important;padding:0!important;flex:none;overflow:visible}
.gsar .gsrow :is(.sga,.gsroom){flex:none;width:88px;scroll-snap-align:start;background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:4px 2px!important;min-height:0!important}
:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) .ddf{width:56px!important;height:56px!important;border-radius:19px!important}:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) .ddf svg{width:25px!important;height:25px!important}
.gsar .gsrow :is(.sga,.gsroom) b{font-size:12.5px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:86px}
/* letter: sideways actions + swipe button */
.gsx{display:flex;gap:4px;overflow-x:auto;scroll-snap-type:x mandatory;margin:2px -16px 10px;padding:4px 16px 6px;scrollbar-width:none}.gsx::-webkit-scrollbar{display:none}
.gsx button{flex:0 0 72px}
.gssw{--p:0;position:relative;height:58px;margin:0 0 14px;border-radius:29px;background:#0F2A21;box-shadow:inset 0 2px 6px rgba(0,0,0,.5),0 1px 0 rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.gssw .t,.gssw .d{font:600 14px var(--body);padding-left:70px;transition:opacity .3s}.gssw .t{color:rgba(255,255,255,.62);opacity:calc(1 - var(--p))}
.gssw .d{position:absolute;left:24px;padding:0;color:#5FD9BC;opacity:0}
.gssw .kn{position:absolute;left:5px;top:5px;width:82px;height:48px;border-radius:24px;box-sizing:border-box;border:2px solid transparent;cursor:grab;color:#C9D6D1;display:flex;align-items:center;justify-content:center;
 background:linear-gradient(#25302C,#25302C) padding-box,linear-gradient(160deg,#fff,#8fa39b 40%,#ffd27a 55%,#8a7dff 62%,#e8ecea 80%) border-box;transition:transform .55s cubic-bezier(.3,1.35,.5,1)}
.gssw .kn svg{width:22px;height:22px}
.gssw.ok .t{opacity:0}.gssw.ok .d{opacity:1}
/* ---- v120: like the approved picture (Entwurf 2) ---- */
/* Start cards: light frosted glass, brighter at the top */
:root[data-bd="hell"] .screen.sgs .snwk .snw{background:linear-gradient(180deg,rgba(255,255,255,.88),rgba(255,255,255,.42))!important;border:1px solid rgba(255,255,255,.8)!important;box-shadow:0 14px 34px rgba(10,40,30,.18),inset 1.5px 1.5px 0 rgba(255,255,255,.95),inset 0 0 18px rgba(255,255,255,.35)!important}
:root[data-bd="hell"] .gsq,:root[data-bd="hell"] .gsar{background:rgba(255,255,255,.40)!important;border:1px solid rgba(255,255,255,.75)!important;box-shadow:0 14px 34px rgba(10,40,30,.18),inset 1.5px 1.5px 0 rgba(255,255,255,.95),inset -1px -1px 0 rgba(255,255,255,.45),inset 0 0 18px rgba(255,255,255,.35)}
:root[data-bd="hell"] .screen.sgs .sgq{background:rgba(255,255,255,.42)!important;border:1px solid rgba(255,255,255,.8)!important;box-shadow:0 10px 26px rgba(10,40,30,.14),inset 1.5px 1.5px 0 rgba(255,255,255,.95)!important}
/* quick actions: round chrome buttons, «Scannen» green with a prism ring */
:root[data-bd] .gsq .ddf{width:58px!important;height:58px!important;border-radius:50%!important;--ic:var(--ink)!important;color:var(--ink)!important;border:1.5px solid #2E3532!important;background:linear-gradient(180deg,#F7F8F7,#D6D9D8)!important;box-shadow:inset 0 1.5px 0 #fff,inset 0 -2px 0 rgba(0,0,0,.10),0 6px 14px rgba(0,0,0,.18)!important}
:root[data-bd] .gsq .ddf:before{display:none!important}:root[data-bd] .gsq .ddf svg{filter:none!important;stroke:#1A2420;color:#1A2420;stroke-width:1.9!important}
:root[data-bd] .gsq button:first-child .ddf{border:2.5px solid transparent!important;background:linear-gradient(#1F6F5A,#1F6F5A) padding-box,conic-gradient(from 200deg,#ffd27a,#ff6b9a,#8a7dff,#46c8ff,#5fd9bc,#ffd27a) border-box!important;box-shadow:0 0 22px rgba(95,217,188,.45),inset 0 1px 0 rgba(255,255,255,.35)!important}
:root[data-bd] .gsq button:first-child .ddf svg,:root[data-bd] .gsq button:first-child .ddf svg *{stroke:#fff!important;color:#fff!important}
:root[data-bd="dunkel"] .screen .gsq .ddf{border-color:#000!important;background:linear-gradient(180deg,#2A302E,#141917)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),0 6px 14px rgba(0,0,0,.4)!important}
:root[data-bd="dunkel"] .screen .gsq .ddf svg{stroke:#EEF4F1;color:#EEF4F1}
/* Ihre Bereiche: 3D folders */
:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) .ddf{position:relative;overflow:visible!important;width:64px!important;height:56px!important;margin:2px 4px 4px!important;border:0!important;border-radius:10px!important;box-shadow:none!important;
 background:linear-gradient(#fff,#fff) 8px 12px/calc(100% - 16px) 24px no-repeat,linear-gradient(var(--c),var(--c)) 0 6px/100% calc(100% - 12px) no-repeat!important}
:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) .ddf svg{display:none!important}
:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) .ddf:before{display:block!important;content:""!important;position:absolute;left:2px!important;right:auto!important;top:0!important;width:28px!important;height:14px!important;border-radius:6px 8px 0 0!important;background:var(--c)!important;inset-inline:auto!important}
:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) .ddf:after{display:block!important;content:""!important;position:absolute;left:-4px;right:-4px;top:20px;bottom:0;border-radius:12px;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 55%,#fff),var(--c));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 6px 14px rgba(0,0,0,.18)}
.gsar .gsrow :is(.sga,.gsroom){width:96px!important}
.gsroom{display:flex;flex-direction:column;align-items:center;gap:4px;border:0;background:none;color:var(--ink);font:inherit;cursor:pointer}.gsroom b{font-size:12.5px}.gsroom small{font-size:11px;color:var(--bd-acc);font-weight:600}
/* the bar at the bottom: a floating glass pill, the open tab as a soft glass bubble */
:root[data-bd] .nav.bdnav{left:auto!important;right:auto!important;bottom:auto!important;width:auto!important;box-sizing:border-box!important;margin:0 14px calc(env(safe-area-inset-bottom,0px) + 10px)!important;border-radius:34px!important;border:1px solid rgba(255,255,255,.75)!important;padding-bottom:6px!important;
 background:rgba(255,255,255,.42)!important;box-shadow:0 14px 34px rgba(10,40,30,.22),inset 1.5px 1.5px 0 rgba(255,255,255,.95),inset -1px -1px 0 rgba(255,255,255,.45),inset 0 0 18px rgba(255,255,255,.35)!important}
:root[data-bd="dunkel"] .nav.bdnav{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.2)!important;box-shadow:0 14px 34px rgba(0,0,0,.5),inset 1.5px 1.5px 0 rgba(255,255,255,.3)!important}
:root[data-bd] .nav.bdnav>button[data-act="ly6go"].on{background:rgba(18,58,46,.10);border-radius:28px;color:var(--bd-acc)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9)}
:root[data-bd="dunkel"] .nav.bdnav>button[data-act="ly6go"].on{background:rgba(255,255,255,.12)}
:root[data-bd] .nav.bdnav>button[data-act="ly6go"].on svg{padding:0!important;background:none!important;box-shadow:none!important;color:var(--bd-acc)!important;stroke:var(--bd-acc)!important}
/* Fristen: glass day strip */
.sglweek>*{-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5)}
`);
