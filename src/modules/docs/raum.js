// v119 – Ein Bereich = ein Raum: vier Tabs Überblick · Dokumente · Fristen · Aktionen (Entwurf 4).
// The tabs scroll sideways and the panel follows a swipe left or right. «Dokumente» is the list that was there before.
const RM_S = {
  t_ueb: ['Обзор', 'Überblick', 'Overview'], t_dok: ['Документы', 'Dokumente', 'Documents'], t_fri: ['Сроки', 'Fristen', 'Deadlines'], t_akt: ['Действия', 'Aktionen', 'Actions'],
  rat: ['Butler советует:', 'Butler rät:', 'Butler suggests:'],
  r_exp: ['«%t» истекает %d.', '„%t“ läuft am %d ab.', '“%t” runs out on %d.'],
  r_old: ['«%t»: срок истёк %d. Обновить?', '„%t“ ist seit %d abgelaufen. Erneuern?', '“%t” expired on %d. Renew?'],
  r_none: ['Здесь пока пусто – отсканируйте первый документ.', 'Noch leer – scannen Sie das erste Dokument.', 'Still empty – scan the first document.'],
  r_ok: ['В этом разделе всё в порядке.', 'In diesem Bereich ist alles in Ordnung.', 'All is in order in this area.'],
  s_all: ['Документов', 'Dokumente', 'Documents'], s_act: ['Действуют', 'Aktiv', 'Active'], s_exp: ['Истекли', 'Abgelaufen', 'Expired'], s_new: ['Новые', 'Neu', 'New'],
  recent: ['Недавние', 'Zuletzt', 'Recent'], swipe: ['листайте ›', 'wischen ›', 'swipe ›'],
  f_none: ['Сроков нет. Срок появится, когда у документа есть дата окончания.', 'Keine Fristen. Eine Frist erscheint, sobald ein Dokument ein Ablaufdatum hat.', 'No deadlines. A deadline appears as soon as a document has an end date.'],
  in_d: ['через %n дн.', 'in %n Tagen', 'in %n days'], today: ['сегодня', 'heute', 'today'], past: ['истёк', 'abgelaufen', 'expired'],
  a_scan: ['Сканировать', 'Scannen', 'Scan'], a_frist: ['Срок', 'Frist', 'Deadline'], a_brief: ['Письмо', 'Brief', 'Letter'], a_ask: ['Спросить Butler', 'Butler fragen', 'Ask Butler'],
  a_search: ['Поиск', 'Suchen', 'Search'], a_all: ['Все разделы', 'Alle Bereiche', 'All areas'],
  hint: ['Всё для раздела «%k» – в одном месте.', 'Alles für „%k“ an einem Ort.', 'Everything for “%k” in one place.'],
};
const rmt = (k, o) => { let s = cv5n(RM_S[k] || [k]); if (o) for (const p in o) s = s.split('%' + p).join(o[p]); return s; };
const RM_TABS = ['ueb', 'dok', 'fri', 'akt'];
let rmTab = 'ueb', rmK = '';
if (typeof IKN_G === 'object' && !IKN_G.search) IKN_G.search = '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>';
const rmDate = s => { try { return new Date(s + 'T12:00:00').toLocaleDateString(he(), { day: '2-digit', month: '2-digit', year: 'numeric' }); } catch { return s; } };
const rmDays = s => Math.round((new Date(s + 'T12:00:00') - new Date(zlToday() + 'T12:00:00')) / 864e5);
function rmTabsHtml() {
  return `<div class="rmtabs" role="tablist">${RM_TABS.map(t => `<button type="button" role="tab" aria-selected="${rmTab === t}" class="${rmTab === t ? 'on' : ''}" data-act="rmtab" data-k="${t}">${i(rmt('t_' + t))}</button>`).join('')}</div>
<div class="rmdots" aria-hidden="true">${RM_TABS.map(t => `<i class="${rmTab === t ? 'on' : ''}"></i>`).join('')}</div>`;
}
function rmPanel(k) {
  const D = zlDocs().filter(d => zlIn(d, k)), t0 = zlToday(), col = zlA(k)[2];
  if (rmTab === 'ueb') {
    const ends = D.map(d => [d, zlEnd(d)]).filter(x => x[1]);
    const exp = ends.filter(x => x[1] < t0).sort((a, b) => b[1].localeCompare(a[1]));
    const soon = ends.filter(x => x[1] >= t0 && rmDays(x[1]) <= 90).sort((a, b) => a[1].localeCompare(b[1]));
    const tip = !D.length ? rmt('r_none') : soon.length ? rmt('r_exp', { t: soon[0][0].title || '—', d: rmDate(soon[0][1]) }) : exp.length ? rmt('r_old', { t: exp[0][0].title || '—', d: rmDate(exp[0][1]) }) : rmt('r_ok');
    const nNew = D.filter(d => (d.ts || 0) > Date.now() - 30 * 864e5).length;
    const st = (n, l, c) => `<div class="rmst"><b${c ? ` style="color:${c}"` : ''}>${n}</b><span>${i(l)}</span></div>`;
    const rec = D.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 8);
    const card = d => { let dt = ''; try { dt = new Date(d.ts || 0).toLocaleDateString(he(), { day: '2-digit', month: '2-digit' }); } catch { } const e = zlEnd(d);
      return `<button type="button" class="rmcard" data-act="dzopen" data-id="${i(d.id)}"><span class="rmpap" aria-hidden="true"><i style="background:${col}"></i><i></i><i></i><i></i></span><b>${i(d.title || '—')}</b><small>${i([dt, e && e < t0 ? rmt('past') : ''].filter(Boolean).join(' · '))}</small></button>`; };
    return `<div class="rmtip">${iknF('spark', '#2F8F72', 's')}<p><b>${i(rmt('rat'))}</b> ${i(tip)}</p></div>
<div class="rmstats">${st(D.length, rmt('s_all'))}${st(D.length - exp.length, rmt('s_act'), '#2F8F72')}${st(exp.length, rmt('s_exp'), exp.length ? '#C9482F' : '')}${st(nNew, rmt('s_new'))}</div>
${rec.length ? `<div class="rmh"><h3>${i(rmt('recent'))}</h3><span>${i(rmt('swipe'))}</span></div><div class="rmrow">${rec.map(card).join('')}</div>` : `<button type="button" class="rmfirst" data-act="zladd">${iknF('scan', '#1F7A60')}<b>${i(rmt('a_scan'))}</b></button>`}`;
  }
  if (rmTab === 'fri') {
    const F = D.map(d => [d, zlEnd(d)]).filter(x => x[1]).sort((a, b) => a[1].localeCompare(b[1]));
    if (!F.length) return `<div class="dhcard"><p class="dhnone">${i(rmt('f_none'))}</p></div>`;
    return `<div class="rmtl">${F.map(([d, e]) => { const n = rmDays(e), c = n < 0 ? '#C9482F' : n <= 30 ? '#E07A2B' : '#2F8F72';
      const p = n < 0 ? rmt('past') : n === 0 ? rmt('today') : rmt('in_d', { n });
      return `<div class="rmti"><i class="rmdot" style="--c:${c}"></i><button type="button" class="rmfr" data-act="dzopen" data-id="${i(d.id)}">${iknF('cal', c, 's')}<span><b>${i(d.title || '—')}</b><small>${i(rmDate(e))}</small></span><em style="color:${c}">${i(p)}</em></button></div>`; }).join('')}</div>`;
  }
  if (rmTab === 'akt') {
    const A = 'scan scan #1F7A60|frist cal #E07A2B|brief mail #8257C9|ask spark #2F8F72|search search #3D6FD0|all grid #2A93AE'.split('|').map(x => x.split(' '));
    return `<p class="rmhint">${i(rmt('hint', { k: zlt('a_' + k) }))}</p><div class="rmakt">${A.map(([a, g, c]) => `<button type="button" data-act="rmdo" data-k="${a}">${iknF(g, c)}<span>${i(rmt('a_' + a))}</span></button>`).join('')}</div>`;
  }
  return '';
}
Hooks.on('screen', h => {
  try {
    if (typeof h !== 'string' || m.route !== 'zla' || !h.includes('class="screen dhome zl"') || h.includes('class="rmtabs"')) return h;
    const k = zlSel; if (zlLocked(k)) return h;
    if (rmK !== k) { rmK = k; rmTab = 'ueb'; }
    const a = h.indexOf('<div class="bkxtabs">'); if (a < 0) return h;
    let out = h.slice(0, a) + rmTabsHtml();
    if (rmTab === 'dok') out += h.slice(a);
    else { const z = h.indexOf('<button type="button" class="zlfab"'); out += `<div class="rmpan">${rmPanel(k)}</div>` + (z > 0 ? h.slice(z) : '</div>'); }
    return out.replace('class="screen dhome zl"', `class="screen dhome zl rm rm-${rmTab}"`);
  } catch (e) { Hooks.err('raum', e); return h; }
});
Hooks.act('rmtab', d => { if (!RM_TABS.includes(d.k)) return; rmTab = d.k; v(); const sc = document.querySelector('.screen'); sc && (sc.scrollTop = 0); });
Hooks.act('rmdo', d => {
  try {
    if (d.k === 'scan') { const b = document.querySelector('.zlfab'); b ? b.click() : stPick(null); }
    else if (d.k === 'frist') L.remnew ? L.remnew() : R('dsrok');
    else if (d.k === 'brief') L.mlnew ? L.mlnew() : R('concierge');
    else if (d.k === 'ask') bdSheet();
    else if (d.k === 'search') R('search');
    else if (d.k === 'all') { m.zlV = 'ber'; R('archive'); }
  } catch (e) { Hooks.err('rmdo', e); }
});
// swipe the panel left / right = next / previous tab
let rmX = 0, rmY = 0;
// inside a row that scrolls sideways itself the finger moves that row, never the tab
const rmSide = t => { for (let e = t; e && !e.classList.contains('screen'); e = e.parentElement) if (e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return true; return false; };
document.addEventListener('touchstart', e => { const t = e.target.closest && e.target.closest('.screen.rm'); if (!t || e.touches.length > 1 || e.target.closest('.rmrow,.rmtabs,.pscs,.psre,.pspp,input') || rmSide(e.target)) { rmX = 0; return; } rmX = e.touches[0].clientX; rmY = e.touches[0].clientY; }, { passive: true });
document.addEventListener('touchcancel', () => { rmX = 0; }, { passive: true });
document.addEventListener('touchend', e => {
  if (!rmX || m.route !== 'zla') return; const dx = e.changedTouches[0].clientX - rmX, dy = e.changedTouches[0].clientY - rmY; rmX = 0;
  if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  const j = RM_TABS.indexOf(rmTab) + (dx < 0 ? 1 : -1); if (j < 0 || j >= RM_TABS.length) return;
  rmTab = RM_TABS[j]; v(); try { navigator.vibrate && navigator.vibrate(8); } catch { }
}, { passive: true });
Hooks.css('docs-raum', `
.rmtabs{display:flex;gap:2px;padding:5px;margin:4px 0 4px;border-radius:26px;background:var(--bd-glass,var(--surface));border:1px solid var(--bd-edge,var(--line));overflow-x:auto;scrollbar-width:none;-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}
.rmtabs::-webkit-scrollbar{display:none}
.rmtabs button{flex:1 1 auto;min-height:38px;padding:0 10px;border:0;border-radius:19px;background:none;color:var(--ink);font:500 14px var(--body);white-space:nowrap}
.rmtabs button.on{background:var(--bd-acc);color:#fff;font-weight:700;box-shadow:0 6px 14px color-mix(in srgb,var(--bd-acc) 35%,transparent),inset 0 1px 0 rgba(255,255,255,.35)}
:root[data-bd="dunkel"] .rmtabs button.on{color:#05201A}
.rmdots{display:flex;gap:5px;justify-content:center;margin:0 0 12px}.rmdots i{width:6px;height:6px;border-radius:3px;background:var(--muted);opacity:.45;transition:width .3s}.rmdots i.on{width:14px;background:var(--bd-acc);opacity:1}
.rmpan{display:flex;flex-direction:column;gap:12px;animation:rmin .3s ease}
@keyframes rmin{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.rmpan{animation:none}}
.rmtip{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:24px;background:var(--bd-glass,var(--surface));border:1px solid var(--bd-edge,var(--line))}
.rmtip p{margin:0;font-size:14px;line-height:1.35;color:var(--ink)}
.rmtip .ddf{margin:0!important;flex:none}
.rmstats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.rmst{display:flex;flex-direction:column;gap:2px;padding:12px 10px;border-radius:20px;background:var(--bd-glass,var(--surface));border:1px solid var(--bd-edge,var(--line))}
.rmst b{font:800 24px var(--display);letter-spacing:-.02em;color:var(--ink)}.rmst span{font-size:12px;color:var(--muted)}
.rmh{display:flex;justify-content:space-between;align-items:center}.rmh h3{margin:0;font-size:17px}.rmh span{font-size:13px;color:var(--muted)}
.rmrow{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:16px;margin:0 -16px;padding:2px 16px 10px;scrollbar-width:none}
.rmrow::-webkit-scrollbar{display:none}
.rmcard{flex:none;width:132px;scroll-snap-align:start;display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:22px;border:1px solid var(--bd-edge,var(--line));background:var(--bd-glass,var(--surface));text-align:left;color:var(--ink)}
.rmcard b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rmcard small{font-size:11.5px;color:var(--muted)}
.rmpap{height:96px;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1px #E3E8E5;padding:12px 10px;box-sizing:border-box;display:flex;flex-direction:column;gap:7px}
.rmpap i{height:5px;border-radius:3px;background:#E3E8E5}.rmpap i:first-child{width:16px;height:16px;border-radius:5px}.rmpap i:last-child{width:60%}
.rmfirst{display:flex;align-items:center;gap:12px;padding:14px;border-radius:22px;border:1px solid var(--bd-edge,var(--line));background:var(--bd-glass,var(--surface));color:var(--ink);font-size:15px}
.rmfirst .ddf{margin:0!important}
.rmtl{display:flex;flex-direction:column;gap:8px}
.rmti{display:flex;gap:10px;align-items:stretch}
.rmdot{flex:none;width:12px;height:12px;margin-top:24px;border-radius:50%;background:var(--c);box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 22%,transparent)}
.rmfr{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:62px;padding:8px 12px;border-radius:22px;border:1px solid var(--bd-edge,var(--line));background:var(--bd-glass,var(--surface));text-align:left;color:var(--ink)}
.rmfr .ddf{margin:0!important;flex:none}.rmfr span{flex:1;min-width:0;display:flex;flex-direction:column}.rmfr b{font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rmfr small{font-size:12px;color:var(--muted)}
.rmfr em{flex:none;font-style:normal;font-size:12px;font-weight:700}
.rmhint{margin:0;font-size:14px;color:var(--muted)}
.rmakt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 6px;padding:18px 8px;border-radius:28px;background:var(--bd-glass,var(--surface));border:1px solid var(--bd-edge,var(--line))}
.rmakt button{display:flex;flex-direction:column;align-items:center;gap:7px;border:0;background:none;padding:0;color:var(--ink);font:600 12.5px var(--body);text-align:center}
.rmakt .ddf{width:58px!important;height:58px!important;border-radius:19px!important;margin:0!important}.rmakt .ddf svg{width:26px!important;height:26px!important}
.screen.rm .bkxhd{margin-bottom:6px}
.screen.rm .rmtabs{position:relative;z-index:1;flex:none;overflow-y:hidden}
.screen.rm .bkxtabs{margin-top:2px!important}
.screen.zl .dnnote{background:none!important}
`);
