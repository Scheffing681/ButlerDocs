// v127 – Profil kompakt «Wasser-Glas» (Variante 1 des Eskizes): oben die Persönliche Akte, ein Hinweis nur
// wenn die Sicherung fehlt, darunter vier große Glas-Tasten (Aussehen · Sicherheit · Daten · Butler) und
// eine kleine Reihe (Sprache · Tarif · Einführung · Updates). Nichts geht verloren: jede Taste zeigt die
// bisherigen Einstellungen ihrer Gruppe. Dazu: «Alle ›» bei «Ihre Bereiche» öffnet wirklich alle Bereiche.
const PG_S = {
  prof: ['Профиль', 'Profil', 'Profile'],
  aus: ['Внешний вид', 'Aussehen', 'Appearance'], aus_s: ['Тема · порядок · темп · вибрация', 'Thema · Anordnung · Tempo · Vibration', 'Theme · layout · speed · vibration'],
  sich: ['Безопасность', 'Sicherheit', 'Security'], sich_s: ['Код · Face ID · быстрый доступ', 'Code · Face ID · Schnellzugriff', 'Code · Face ID · quick access'],
  dat: ['Данные', 'Daten', 'Data'], dat_s: ['Резервная копия · переезд · защита', 'Sicherung · Umzug · Datenschutz', 'Backup · move · privacy'],
  but: ['Батлер', 'Butler', 'Butler'], but_s: ['Права · журнал · правила', 'Rechte · Verlauf · Regeln', 'Rights · history · rules'],
  lang: ['Язык', 'Sprache', 'Language'], tarif: ['Тариф', 'Tarif', 'Plan'], tour: ['Введение', 'Einführung', 'Intro'], upd: ['Обновления', 'Updates', 'Updates'],
  meld: ['Уведомления', 'Meldungen', 'Notifications'],
  bk: ['Нет резервной копии', 'Sicherung fehlt', 'No backup yet'], bk_go: ['сохранить ›', 'jetzt sichern ›', 'back up ›'],
  out: ['Выйти', 'Abmelden', 'Sign out'],
  hapt: ['Вибрация при нажатии', 'Vibration beim Antippen', 'Vibrate on tap'],
  hapt_s: ['Короткий отклик пальцу. На iPhone браузер вибрацию не разрешает.', 'Kurzes Antippen-Gefühl. Auf dem iPhone erlaubt der Browser das nicht.', 'A short tap feel. On iPhone the browser does not allow it.'],
};
const pgt = k => cv5n(PG_S[k]);
const PG_G = {
  aus: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="16" cy="10" r="1.3"/><path d="M13 21c-1.5-1-1-3 .5-3.5S17 17 18 15"/>',
  sich: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  dat: '<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/>',
  but: '<path d="M12 3l2.2 6.3L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.7z"/>',
  lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  tarif: '<path d="M4 8l4 4 4-7 4 7 4-4-2 11H6z"/>',
  tour: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  upd: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>',
  meld: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.500a2 2 0 0 0 4 0"/>',
  warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
  out: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>',
};
const pgSv = (k, w) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PG_G[k]}</svg>`;
let pgTab = '';
const PG_SM = { meld: { a: 'pnsheet' }, lang: { a: 'sheet', s: 'lang' }, tarif: { a: 'plopen' }, tour: { a: 'td9help' }, upd: { a: 'upchk' } };
const PG_GRP = ['aus', 'sich', 'dat', 'but'];
/* which existing part belongs to which key */
const pgOf = e => {
  const c = e.classList, d = e.dataset || {};
  if (c.contains('sp8row') || c.contains('st39prow') || c.contains('st1sec') || c.contains('pghapt') || (c.contains('ly6row') && d.to === 'ly6') || c.contains('bd8row') || d.s === 'start') return 'aus';
  if (c.contains('br9qrow') || c.contains('st4sec') || d.to === 'sich' || d.s === 'privacy' || c.contains('pvrow')) return 'sich';
  if (c.contains('st53') || c.contains('mvcard') || c.contains('st3sec') || c.contains('savest') || d.to === 'tlxd' || d.to === 'tlxp') return 'dat';
  if (d.to === 'brx' || d.to === 'tlxr' || d.to === 'tlxh' || d.act === 'cmdlog' || c.contains('plprof')) return 'but';
  return '';
};
const pgBkMissing = () => { try { return !g.bkLast || Date.now() - g.bkLast > 30 * 864e5; } catch { return false; } };
function pgBuild(s) {
  if (s.dataset.pg) return; s.dataset.pg = '1';
  /* rows out of the shared lists into one card per group */
  const box = {}; PG_GRP.forEach(k => { const b = document.createElement('div'); b.className = 'list pglist'; b.dataset.pgk = k; box[k] = b; });
  [...s.querySelectorAll('.list>[data-act],.tlxents>[data-act]')].forEach(r => { const k = pgOf(r); if (k) box[k].appendChild(r); });
  const ha = document.createElement('button'); ha.type = 'button'; ha.className = 'row pghapt'; ha.dataset.act = 'pghapt';
  const on = !(g && g.bdHapt === false);
  ha.innerHTML = `<span class="ic">${pgSv('aus', 18).replace(PG_G.aus, '<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4 9v6M20 9v6"/>')}</span><span class="pghtx"><b>${i(pgt('hapt'))}</b><small>${i(pgt('hapt_s'))}</small></span><span class="pgtg${on ? ' on' : ''}"><i></i></span>`;
  box.aus.appendChild(ha);
  [...s.children].forEach(e => { const k = pgOf(e); if (k) e.dataset.pgk = k; });
  const sub = s.querySelector('.sub-hdr') || s.querySelector('.bgtitle');
  const anchor = s.querySelector('.pdcard');
  /* the compact overview */
  const ov = document.createElement('div'); ov.className = 'pgov';
  ov.innerHTML = (pgBkMissing() ? `<button type="button" class="pgbk" data-act="st53bk"><span class="pgbki">${pgSv('warn', 16)}</span><b>${i(pgt('bk'))}</b><em>${i(pgt('bk_go'))}</em></button>` : '')
    + `<div class="pgg">${PG_GRP.map(k => `<button type="button" class="pgk" data-act="pgopen" data-k="${k}"><span>${pgSv(k, 26)}</span><b>${i(pgt(k))}</b><small>${i(pgt(k + '_s'))}</small></button>`).join('')}</div>`
    + `<div class="pgsm">${Object.entries(PG_SM).map(([k, o]) => `<button type="button" class="pgs" data-act="${o.a}"${o.s ? ` data-s="${o.s}"` : ''}><span class="pgsi">${pgSv(k, 20)}</span><b>${i(pgt(k))}</b></button>`).join('')}</div>`
    + `<div class="pgft"><button type="button" class="pgout" data-act="logout">${pgSv('out', 16)}${i(pgt('out'))}</button><small>${i((s.querySelector('.appver') || {}).textContent || '')}</small></div>`;
  if (anchor) anchor.after(ov); else s.appendChild(ov);
  /* one card per group, shown when its key is open */
  PG_GRP.forEach(k => {
    const w = document.createElement('div'); w.className = 'pgsec'; w.dataset.pgk = k;
    w.innerHTML = `<div class="pghd"><button type="button" class="pgbk2" data-act="pgopen" data-k="">‹ ${i(pgt('prof'))}</button><span class="pghi">${pgSv(k, 20)}</span><b>${i(pgt(k))}</b></div>`;
    if (box[k].children.length) w.appendChild(box[k]);
    s.querySelectorAll(`:scope>[data-pgk="${k}"]`).forEach(e => w.appendChild(e));
    ov.after(w);
  });
  if (sub) { const t = s.querySelector('.bgtitle'); if (t) t.textContent = pgt('prof'); }
}
Hooks.on('render', () => {
  try {
    const s = document.querySelector('.screen.egpro'); if (!s || m.route !== 'profile') { if (m.route !== 'profile') pgTab = ''; return; }
    pgBuild(s); s.classList.add('pgon'); s.dataset.pgt = pgTab || '';
  } catch (e) { Hooks.err('pgprof', e); }
});
Hooks.act('pgopen', d => { pgTab = PG_GRP.includes(d.k) ? d.k : ''; const s = document.querySelector('.screen.egpro'); if (s) { s.dataset.pgt = pgTab; s.scrollTop = 0; } try { (document.scrollingElement || document.documentElement).scrollTop = 0; } catch { } });
Hooks.act('pghapt', () => { try { g.bdHapt = g.bdHapt === false ? true : false; $(); const t = document.querySelector('.pghapt .pgtg'); if (t) t.classList.toggle('on', g.bdHapt !== false); if (g.bdHapt !== false && navigator.vibrate) navigator.vibrate(12); } catch (e) { Hooks.err('pghapt', e); } });
try { const _pb = L.bgback; if (_pb && !_pb.__pg) { L.bgback = function (...a) { if (m.route === 'profile' && pgTab) { pgTab = ''; const s = document.querySelector('.screen.egpro'); if (s) s.dataset.pgt = ''; return; } return _pb.apply(this, a); }; L.bgback.__pg = 1; L.bgback.__bh = _pb.__bh; } } catch (e) { Hooks.err('pgback', e); }

/* «Ihre Bereiche · Alle ›» showed the document list – now it opens all areas */
Hooks.on('screen', h => {
  try { if (typeof h === 'string' && m.route === 'home') return h.replace(/(<div class="gsh"><b>[^<]*<\/b><button type="button" data-act="go" data-to=")archive"/, '$1dall"'); } catch (e) { Hooks.err('pgalle', e); }
  return h;
});

Hooks.css('docs-profil-glas', `
.screen.pgon:not([data-pgt=""]) .pgov,.screen.pgon:not([data-pgt=""]) .pdcard{display:none!important}
.screen.pgon>[data-pgk]:not(.pgsec),.screen.pgon>.list,.screen.pgon>.section-t,.screen.pgon>.vacard,.screen.pgon>.ly6row,.screen.pgon>.mrentry,.screen.pgon>.hint,.screen.pgon>.tbcopy,.screen.pgon>.upchk,.screen.pgon>.appver,.screen.pgon>.sub-hdr{display:none!important}
.screen.pgon .pgsec{display:none}
.screen.pgon[data-pgt="aus"] .pgsec[data-pgk="aus"],.screen.pgon[data-pgt="sich"] .pgsec[data-pgk="sich"],.screen.pgon[data-pgt="dat"] .pgsec[data-pgk="dat"],.screen.pgon[data-pgt="but"] .pgsec[data-pgk="but"]{display:flex;flex-direction:column;gap:12px}
.pgsec>*{margin:0!important}.pgsec>.ly6row,.pgsec>.row,.pgsec>.wdbodyrow{display:flex!important}
.pgov{display:flex;flex-direction:column;gap:12px;margin:12px 0 14px}
.pghd{display:flex;align-items:center;gap:10px;margin:6px 0 2px!important}.pghd b{font:700 20px var(--body);color:var(--ink)}
.pgbk2{border:0;padding:8px 14px;border-radius:18px;font:600 14px var(--body);color:var(--ink);background:linear-gradient(165deg,rgba(255,255,255,.95),rgba(212,234,252,.7));box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6),0 6px 12px rgba(60,110,170,.14)}
.pghi{width:34px;height:34px;display:grid;place-items:center;border-radius:30%;color:#1A2A40;background:linear-gradient(165deg,rgba(255,255,255,.94),rgba(255,255,255,.5) 50%,rgba(212,234,252,.72));box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6),inset 0 2px 0 #fff}
.pgbk{display:flex;align-items:center;gap:10px;width:100%;padding:8px 14px 8px 8px;border-radius:30px;border:1px solid #F5C990;background:linear-gradient(180deg,#FFF4E6,#FFE7CC);color:#1A2030;font:600 15px var(--body);text-align:left}
.pgbk b{flex:1}.pgbk em{font-style:normal;font-size:13.5px;font-weight:700;color:#B4561A}
.pgbki{width:30px;height:30px;border-radius:15px;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#FFB257,#F08A1E);box-shadow:inset 0 2px 0 rgba(255,255,255,.4)}
.pgg{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.pgk{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:132px;padding:16px 8px 14px;border:0;border-radius:26px;text-align:center;color:#1A2030;
 background:linear-gradient(165deg,rgba(255,255,255,.94),rgba(255,255,255,.55) 55%,rgba(222,238,252,.7));
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 3px rgba(160,190,220,.55),inset 0 2px 0 #fff,inset 0 -6px 12px rgba(90,150,210,.18),0 12px 22px rgba(60,90,140,.16);transition:transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .16s}
.pgk:before{content:"";position:absolute;left:10%;right:10%;top:5px;height:36%;border-radius:20px 20px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,0));pointer-events:none}
.pgk>*{position:relative}.pgk b{font:700 16px var(--body)}.pgk small{font:500 12px/1.3 var(--body);color:#4A5468}
.pgk:active{transform:translateY(3px) scale(.96);box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 3px rgba(160,190,220,.55),inset 0 4px 10px rgba(70,100,150,.28),0 4px 8px rgba(60,90,140,.12)}.pgk:active:before{opacity:.35}
.pgsm{display:flex;justify-content:space-around;padding:12px 6px;border-radius:24px;background:rgba(255,255,255,.7);border:1px solid #fff}
.pgs{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;padding:0;font:600 12.5px var(--body);color:#1F2633}
.pgsi{width:46px;height:46px;display:grid;place-items:center;border-radius:30%;color:#1A2A40;background:linear-gradient(165deg,rgba(255,255,255,.95),rgba(255,255,255,.5) 50%,rgba(212,234,252,.72));
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 2.6px rgba(150,190,225,.6),inset 0 2px 0 #fff,inset 0 -4px 8px rgba(90,160,220,.24),0 6px 12px rgba(60,110,170,.16);transition:transform .16s cubic-bezier(.34,1.56,.64,1)}
.pgs:active .pgsi{transform:translateY(2px) scale(.92);box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6),inset 0 4px 9px rgba(60,100,150,.32)}
.pgft{display:flex;justify-content:space-between;align-items:center;padding:2px 10px}
.pgout{display:flex;align-items:center;gap:6px;border:0;background:none;padding:6px 0;color:#D23A52;font:700 15px var(--body)}.pgft small{font-size:12.5px;color:#5B6475}
.pghapt{align-items:center;gap:12px}.pghtx{flex:1;display:flex;flex-direction:column;text-align:left}.pghtx small{font-size:12.5px;color:var(--muted)}
.pgtg{position:relative;flex:none;width:50px;height:30px;border-radius:15px;background:#CBD2DC;transition:background .2s}.pgtg i{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:12px;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.25);transition:left .2s}
.pgtg.on{background:linear-gradient(180deg,#7CC8FF,#3A9BF0)}.pgtg.on i{left:23px}
.pglist{border-radius:22px}
:root[data-bd="dunkel"] .pgk{color:#fff;background:linear-gradient(165deg,rgba(40,44,52,.95),rgba(12,14,18,.95));box-shadow:0 0 0 1.5px rgba(150,210,255,.3),0 0 18px rgba(80,170,255,.3),inset 0 1px 0 rgba(255,255,255,.18),0 12px 22px rgba(0,0,0,.5)}
:root[data-bd="dunkel"] .pgk:before{height:22%;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0))}:root[data-bd="dunkel"] .pgk small{color:#9AA3B5}
:root[data-bd="dunkel"] .pgk:active{box-shadow:inset 0 4px 12px rgba(0,0,0,.7),0 0 26px rgba(90,180,255,.5)}
:root[data-bd="dunkel"] .pgsm{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12)}:root[data-bd="dunkel"] .pgs{color:#D4DAE6}
:root[data-bd="dunkel"] :is(.pgsi,.pghi,.pgbk2){color:#EAF6FF;background:linear-gradient(165deg,rgba(255,255,255,.18),rgba(255,255,255,.03) 50%,rgba(80,170,255,.13));box-shadow:0 0 0 1px rgba(150,210,255,.4),0 0 14px rgba(90,180,255,.35),inset 0 1px 0 rgba(255,255,255,.3)}
:root[data-bd="dunkel"] .pgbk{background:rgba(255,160,70,.14);border-color:rgba(255,170,90,.35);color:#fff}:root[data-bd="dunkel"] .pgbk em{color:#FFB070}
:root[data-bd="dunkel"] .pghd b{color:#fff}:root[data-bd="dunkel"] .pgft small{color:#9AA3B5}:root[data-bd="dunkel"] .pgout{color:#FF6B80}
`);

/* v128 – the green «＋» in a Bereich started at the top and slid down: the screen's entry animation moved it
   (a moving parent carries fixed buttons along) and «transition: all» made the slide visible. The screens now only
   fade in, the button keeps its place from the first frame, and the «＋» sits in the middle of the circle. */
Hooks.css('docs-fab-fest', `
@keyframes abin{from{opacity:0}to{opacity:1}}
.zlfab:not(#fx){display:grid!important;place-items:center;padding:0!important;line-height:1!important;font-size:30px!important;font-weight:400;text-indent:0;
 transition:transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .16s!important;animation:pgfab .25s ease-out both}
.zlfab:not(#fx):active{transform:translateY(2px) scale(.92)}
@keyframes pgfab{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
`);

/* v129 – the «＋» button becomes a clear glass drop with a green cross (like the Profil keys, his reference picture). */
Hooks.css('docs-fab-glas', `
.zlfab:not(#fx):not(#fy){font-size:0!important;color:transparent!important;width:60px!important;height:60px!important;border-radius:50%!important;border:0!important;
 background:radial-gradient(120% 90% at 30% 20%,rgba(255,255,255,.98),rgba(255,255,255,.6) 45%,rgba(206,228,250,.75))!important;
 -webkit-backdrop-filter:blur(14px) saturate(1.5);backdrop-filter:blur(14px) saturate(1.5);
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 3px rgba(140,185,225,.65),inset 0 2px 0 #fff,inset 0 -6px 12px rgba(80,150,215,.25),0 12px 24px rgba(40,90,150,.22)!important}
.zlfab:not(#fx):not(#fy)::before,.zlfab:not(#fx):not(#fy)::after{content:"";position:absolute;left:50%;top:50%;width:24px;height:4.5px;margin:-2.25px 0 0 -12px;border-radius:3px;background:#1E9A3A;box-shadow:0 1px 2px rgba(20,90,40,.25)}
.zlfab:not(#fx):not(#fy)::after{transform:rotate(90deg)}
.zlfab:not(#fx):not(#fy):active{transform:translateY(2px) scale(.92);box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 3px rgba(140,185,225,.65),inset 0 4px 10px rgba(60,100,150,.3),0 4px 8px rgba(40,90,150,.14)!important}
:root[data-bd="dunkel"] .zlfab:not(#fx):not(#fy){background:radial-gradient(120% 90% at 30% 20%,rgba(255,255,255,.22),rgba(255,255,255,.05) 50%,rgba(80,170,255,.14))!important;
 box-shadow:0 0 0 1px rgba(150,210,255,.45),0 0 18px rgba(90,180,255,.4),inset 0 1px 0 rgba(255,255,255,.35),0 12px 24px rgba(0,0,0,.45)!important}
:root[data-bd="dunkel"] .zlfab:not(#fx):not(#fy)::before,:root[data-bd="dunkel"] .zlfab:not(#fx):not(#fy)::after{background:#4FD67A}
`);
