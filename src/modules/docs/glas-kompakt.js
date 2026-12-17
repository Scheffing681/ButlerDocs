// v121 – kompakter: Start ohne Suche und ohne Knopfreihe (beides lebt in «Dokumente»),
// «Dokumente» bekommt die runden Chrom-Knöpfe, der Butler-Knopf sitzt tiefer in der Leiste, ohne Beschriftung.
const GK_S = { frist: ['Срок', 'Frist', 'Deadline'], note: ['Заметка', 'Notiz', 'Note'] };
const GK_E = { b: ['Проверить %n', '%n prüfen', 'Check %n'], s: ['Входящие · новые документы', 'Eingang · neue Dokumente', 'Inbox · new documents'] };
const GK_D = { t: ['Ваши данные остаются у вас', 'Ihre Daten bleiben bei Ihnen', 'Your data stays with you'],
  p: ['Butler хранит документы только на этом телефоне. Ничего не отправляется без вашего действия. Полный текст – в «Ещё → Безопасность».', 'Butler speichert Ihre Dokumente nur auf diesem Telefon. Nichts wird ohne Ihr Zutun versendet. Den ganzen Text finden Sie unter «Mehr → Sicherheit».', 'Butler keeps your documents only on this phone. Nothing is sent without your action. The full text is under «More → Security».'],
  ok: ['Понятно', 'Verstanden', 'Got it'], all: ['Читать полностью', 'Ganz lesen', 'Read in full'] };
// once, on the first visit: the privacy note as a sheet; afterwards it lives in «Mehr → Sicherheit»
Hooks.on('render', () => {
  try {
    if (m.route !== 'home' || g.gkDsOk || window.__gkDs || document.querySelector('.gkds') || (navigator.webdriver && !window.__gkDsForce)) return; window.__gkDs = 1;
    H(cv5n(GK_D.t), `<div class="gkds">${iknF('shield', '#3E8E63')}<p>${i(cv5n(GK_D.p))}</p><button type="button" class="btn gkok">${i(cv5n(GK_D.ok))}</button><button type="button" class="linkbtn gkall">${i(cv5n(GK_D.all))}</button></div>`, sh => {
      const ok = () => { g.gkDsOk = 1; $(); };
      sh.querySelector('.gkok').onclick = () => { ok(); sh.remove(); };
      sh.querySelector('.gkall').onclick = () => { ok(); sh.remove(); R('bsxds'); };
    });
  } catch (e) { Hooks.err('gkds', e); }
});
const GK_T = { cam: ['Камера', 'Kamera', 'Camera'], file: ['Файл', 'Datei', 'File'], sw: ['Добавить документ', 'Dokument hinzufügen', 'Add a document'] };
const GK_CAM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a2 2 0 0 1 2-2h2l2-2h4l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/></svg>';
const GK_FILE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5M9 13h6M9 16.5h4"/></svg>';
Hooks.on('screen', h => {
  try {
    if (typeof h !== 'string') return h;
    if (m.route === 'home' && h.includes('class="snwk"') && !h.includes('gkeing')) {
      let E = []; try { E = typeof egList === 'function' ? egList() : []; } catch { }
      const n = E.filter(x => x.s !== 'ok').length;
      if (n) { const k = h.indexOf('class="snwk"'), e2 = h.indexOf('</div>', k);
        if (e2 > k) h = h.slice(0, e2) + `<button type="button" class="snw v gkeing" data-act="go" data-to="eing"><span class="snwi">${iknF('inbox', '#3F9FA3', 's')}</span><b>${i(cv5n(GK_E.b).replace('%n', n))}</b><small>${i(cv5n(GK_E.s))}</small></button>` + h.slice(e2); }
      return h;
    }
    if (m.route !== 'archive' || !h.includes('<div class="ddqa">') || h.includes('class="gkcf"')) return h;
    const a = h.indexOf('<div class="ddqa">'), e = h.indexOf('</div>', a);
    let q = h.slice(a, e);
    q = q.replace(/<button[^>]*data-to="sc9"[^>]*>[\s\S]*?<\/button>/, '').replace(/<button[^>]*data-act="ddfile"[^>]*>[\s\S]*?<\/button>/, '');
    const add = `<button type="button" data-act="go" data-to="dsrok" data-gk="1"><svg class="dhi" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg><span>${i(cv5n(GK_S.frist))}</span></button>`
      + `<button type="button" data-act="go" data-to="notiz" data-gk="1"><svg class="dhi" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/></svg><span>${i(cv5n(GK_S.note))}</span></button>`;
    const rooms = typeof gsRooms === 'function' ? `<div class="gsar gsdoc"><div class="gsrow">${gsRooms(1)}</div></div>` : '';
    const sw = `<div class="gkcf" role="group" aria-label="${i(cv5n(GK_T.sw))}"><span class="gkkn" aria-hidden="true"></span><button type="button" class="gkl on" data-gk="cam">${GK_CAM}<span>${i(cv5n(GK_T.cam))}</span></button><button type="button" class="gkr" data-gk="file">${GK_FILE}<span>${i(cv5n(GK_T.file))}</span></button></div>`;
    return h.slice(0, a) + rooms + sw + q + add + h.slice(e);
  } catch (er) { Hooks.err('gk', er); return h; }
});
// the glass catch: the knob slides to the side you tap, then the camera or the file picker opens
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('.gkcf [data-gk]'); if (!b) return;
  const w = b.parentElement, f = b.dataset.gk === 'file';
  w.classList.toggle('fi', f); w.querySelectorAll('[data-gk]').forEach(x => x.classList.toggle('on', x === b));
  try { navigator.vibrate && navigator.vibrate(10); } catch { }
  setTimeout(() => { try { f ? stPick('.sc9fi') : stPick(null); } catch (er) { Hooks.err('gkcf', er); } }, 380);
}, true);
Hooks.css('docs-glas-kompakt', `
/* Start: no search bar, no button rows, no privacy card, no second scan card, Eingang lives in «Diese Woche» */
.screen.sgs>.sgq,.screen.sgs .gsq,.screen.sgs .bsxcard,.screen.sgs .brscan,.screen.sgs .wkxe,.screen.sgs .wkxq{display:none!important}
.screen.sgs>.sgh.snh:not(#gkx),.screen.sgs .stcard.brscan:not(#gkx),.screen.sgs .bsxcard:not(#gkx),.screen.sgs .wkxe:not(#gkx){display:none!important}
.gkds{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:6px 4px 4px}
.gkds .ddf{width:64px!important;height:64px!important;border-radius:21px!important}.gkds .ddf svg{width:30px!important;height:30px!important}
.gkds p{margin:0;font-size:15px;line-height:1.45;color:var(--ink)}.gkds .btn:not(#gkx){width:100%;min-height:50px;border-radius:25px;background:var(--bd-acc)!important;color:#fff!important;border:0!important;font-weight:700}
/* Dokumente: the round chrome buttons, sideways */
:root[data-bd] .screen .ddqa{display:flex!important;grid-template-columns:none!important;gap:6px;overflow-x:auto;scroll-snap-type:x mandatory;padding:14px 10px 10px!important;border-radius:30px;scrollbar-width:none;
 background:rgba(255,255,255,.40);border:1px solid rgba(255,255,255,.75);box-shadow:0 14px 34px rgba(10,40,30,.14),inset 1.5px 1.5px 0 rgba(255,255,255,.95),inset 0 0 18px rgba(255,255,255,.35);-webkit-backdrop-filter:blur(16px) saturate(1.6);backdrop-filter:blur(16px) saturate(1.6)}
:root[data-bd="dunkel"] .screen .ddqa{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.18);box-shadow:0 14px 34px rgba(0,0,0,.45),inset 1.5px 1.5px 0 rgba(255,255,255,.25)}
.screen .ddqa::-webkit-scrollbar{display:none}
:root[data-bd] .screen .ddqa>button,:root[data-bd] .screen .ddqa>button.on{flex:1 0 62px;scroll-snap-align:start;display:flex!important;flex-direction:column;align-items:center;gap:7px;min-height:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;color:var(--ink)!important;font:600 12.5px var(--body)!important}
:root[data-bd] .screen .ddqa>button>svg{box-sizing:border-box;width:58px!important;height:58px!important;padding:16px;border-radius:50%;stroke:#1A2420!important;color:#1A2420!important;fill:none;stroke-width:1.9;
 border:1.5px solid #2E3532;background:linear-gradient(180deg,#F7F8F7,#D6D9D8);box-shadow:inset 0 1.5px 0 #fff,inset 0 -2px 0 rgba(0,0,0,.10),0 6px 14px rgba(0,0,0,.18)}
:root[data-bd] .screen .ddqa>button[data-to="sc9"]>svg{stroke:#fff!important;color:#fff!important;border:2.5px solid transparent;background:linear-gradient(#1F6F5A,#1F6F5A) padding-box,conic-gradient(from 200deg,#ffd27a,#ff6b9a,#8a7dff,#46c8ff,#5fd9bc,#ffd27a) border-box;box-shadow:0 0 22px rgba(95,217,188,.45),inset 0 1px 0 rgba(255,255,255,.35)}
:root[data-bd="dunkel"] .screen .ddqa>button:not([data-to="sc9"])>svg{border-color:#000;background:linear-gradient(180deg,#2A302E,#141917);stroke:#EEF4F1!important;color:#EEF4F1!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),0 6px 14px rgba(0,0,0,.4)}
.screen .ddqa>button:not(#gkx){color:var(--ink)!important;background:transparent!important;background-color:transparent!important;box-shadow:none!important}
/* Dokumente: folders on top, then the glass catch Kamera | Datei */
.gsar.gsdoc{padding:10px 0 8px;margin:0 0 12px}
.gkcf{position:relative;display:flex;height:64px;margin:0 0 12px;padding:5px;border-radius:32px;box-sizing:border-box;background:linear-gradient(180deg,#C3C8C6,#D3D7D5);box-shadow:inset 0 2px 5px rgba(0,0,0,.18),inset 0 -1px 0 rgba(255,255,255,.6),0 1px 0 rgba(255,255,255,.8)}
:root[data-bd="dunkel"] .gkcf{background:linear-gradient(180deg,#1B252C,#26323A)}
.gkcf .gkkn{position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:27px;background:radial-gradient(circle at 40% 25%,rgba(255,255,255,.95),rgba(232,236,234,.75));border:1px solid rgba(255,255,255,.85);
 box-shadow:inset 0 2px 2px #fff,inset 0 -6px 12px rgba(0,0,0,.10),0 8px 18px rgba(0,0,0,.18);transition:left .5s cubic-bezier(.3,1.35,.5,1)}
:root[data-bd="dunkel"] .gkcf .gkkn{background:radial-gradient(circle at 40% 25%,rgba(255,255,255,.28),rgba(60,80,90,.55));border-color:rgba(255,255,255,.3)}
.gkcf.fi .gkkn{left:50%}
.gkcf button{position:relative;flex:1;display:flex;align-items:center;justify-content:center;gap:8px;border:0;background:none;color:#5C6662;font:600 16px var(--body);cursor:pointer;transition:color .3s}
.gkcf button svg{width:22px;height:22px}
.gkcf button:not(#gkx){background:transparent!important;box-shadow:none!important;border:0!important;border-radius:27px!important;min-height:0!important;padding:0!important}
.gkcf button.on:not(#gkx){color:var(--bd-acc)!important}.gkcf button:not(.on):not(#gkx){color:#5C6662!important}:root[data-bd="dunkel"] .gkcf button:not(.on):not(#gkx){color:#AFC0B9!important}:root[data-bd="dunkel"] .gkcf button.on:not(#gkx){color:#fff!important}
@media (prefers-reduced-motion:reduce){.gkcf .gkkn{transition:none}}
/* Butler button: lower, inside the bar, no label */
:root[data-bd] .nav.bdnav .bdorb{margin-top:-6px!important;padding:0!important;align-self:center}
:root[data-bd] .nav.bdnav .bdorb>span{display:none!important}
`);
