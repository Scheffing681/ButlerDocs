// v118 – Liquid Glass (Entwurf 4): Himmel unter Glas, gläserne Icons, gläserne Leiste unten,
// ein Schalter Hell/Dunkel, die Suche steckt im grünen Butler-Knopf.
const GL_BG = { hell: 'img/bg-himmel.webp', dunkel: 'img/bg-nacht.webp' };
Hooks.css('docs-glas-look', `
html[data-bd="hell"] .app::before{background:#9CC0E6 url(${GL_BG.hell}) center top/cover no-repeat!important}
html[data-bd="dunkel"] .app::before{background:#081216 url(${GL_BG.dunkel}) center top/cover no-repeat!important}
html[data-bd="hell"] .app::after{background:linear-gradient(rgba(122,170,222,.85),rgba(122,170,222,0))!important}
html[data-bd="dunkel"] .app::after{background:linear-gradient(rgba(8,18,22,.85),rgba(8,18,22,0))!important}
:root[data-bd="hell"]{--bd-glass:rgba(255,255,255,.84);--bd-edge:rgba(255,255,255,.9);--surface:rgba(255,255,255,.86)!important;--tile-bg:rgba(255,255,255,.86)!important}
:root[data-bd="dunkel"]{--bd-glass:rgba(16,26,24,.72);--bd-edge:rgba(255,255,255,.12);--surface:rgba(16,26,24,.72)!important;--tile-bg:rgba(16,26,24,.72)!important}
@supports ((-webkit-backdrop-filter:blur(2px)) or (backdrop-filter:blur(2px))){
 :root[data-bd] .stcard,:root[data-bd] .sta,:root[data-bd] .ddt,:root[data-bd] .dht,:root[data-bd] .brw,:root[data-bd] .brt,:root[data-bd] .card,:root[data-bd] .snw,:root[data-bd] .snstep,:root[data-bd] .sgq{-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}}
:root[data-bd="hell"] .stcard,:root[data-bd="hell"] .sta,:root[data-bd="hell"] .ddt,:root[data-bd="hell"] .dht,:root[data-bd="hell"] .brw,:root[data-bd="hell"] .brt,:root[data-bd="hell"] .card{box-shadow:0 12px 30px rgba(10,40,30,.12),inset 0 1.5px 0 #fff!important}
/* glass icons: the area colour as tinted glass, white line symbol, a highlight on top */
:root[data-bd] .ddf{position:relative;overflow:hidden;--ic:#FFFFFF;background:linear-gradient(150deg,color-mix(in srgb,var(--c) 78%,#fff) 0%,var(--c) 55%,color-mix(in srgb,var(--c) 80%,#000) 100%)!important;
 border:1px solid rgba(255,255,255,.7);box-sizing:border-box;border-radius:15px!important;
 box-shadow:inset 0 1.5px 0 rgba(255,255,255,.8),inset 0 -6px 12px color-mix(in srgb,var(--c) 45%,transparent),0 6px 14px color-mix(in srgb,var(--c) 35%,transparent)!important}
:root[data-bd] .ddf:before{display:block!important;content:""!important;position:absolute;left:3px;right:3px;top:2px;height:46%;border-radius:12px 12px 40% 40%;background:linear-gradient(rgba(255,255,255,.6),rgba(255,255,255,0))!important;pointer-events:none;inset-inline:3px;width:auto!important;transform:none!important}
:root[data-bd] .ddf svg{position:relative;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25));stroke-width:2.1!important}
:root[data-bd="dunkel"] .ddf{border-color:rgba(255,255,255,.28)}
/* the bar at the bottom: frosted glass, the open tab as a small glass icon */
:root[data-bd] .nav.bdnav{background:rgba(255,255,255,.84)!important;border-top:1px solid rgba(255,255,255,.9)!important;border-radius:28px 28px 0 0;box-shadow:0 -10px 30px rgba(10,40,30,.12),inset 0 1.5px 0 #fff!important}
:root[data-bd="dunkel"] .nav.bdnav{background:rgba(14,24,22,.82)!important;border-top-color:rgba(255,255,255,.12)!important;box-shadow:0 -10px 30px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.12)!important}
@supports ((-webkit-backdrop-filter:blur(2px)) or (backdrop-filter:blur(2px))){:root[data-bd] .nav.bdnav{-webkit-backdrop-filter:blur(20px) saturate(1.6)!important;backdrop-filter:blur(20px) saturate(1.6)!important}}
:root[data-bd] .nav.bdnav>button[data-act="ly6go"].on{color:var(--ink)!important}
:root[data-bd] .nav.bdnav>button[data-act="ly6go"].on svg{box-sizing:content-box;padding:6px;border-radius:11px;color:#fff;stroke:#fff;background:linear-gradient(150deg,color-mix(in srgb,var(--bd-acc) 70%,#fff),var(--bd-acc) 60%,color-mix(in srgb,var(--bd-acc) 80%,#000));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.75),0 4px 10px color-mix(in srgb,var(--bd-acc) 40%,transparent)}
/* Start: the search lives in the Butler button now */
.screen.sgs>.sgq,.screen.sgs .sghd+.sgq{display:none!important}
.bdsrch{display:flex;align-items:center;gap:10px;width:100%;min-height:50px;padding:0 16px;margin:0 0 12px;border-radius:25px;border:1px solid var(--bd-edge,var(--line));background:var(--bd-glass,var(--surface));color:var(--muted);font:500 15px var(--body);text-align:left;box-sizing:border-box}
.bdsrch svg{width:20px;height:20px;color:var(--bd-acc);flex:none}
/* Hell / Dunkel: one glass switch */
.bdtog{position:relative;display:block;width:236px;height:84px;margin:6px auto 10px;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bdtog .tr{position:absolute;left:12px;right:12px;top:16px;height:52px;border-radius:26px;background:linear-gradient(180deg,#B9BEBC,#CDD1CF);box-shadow:inset 0 2px 4px rgba(0,0,0,.18),inset 0 -1px 0 rgba(255,255,255,.5),0 1px 0 rgba(255,255,255,.8);transition:background .5s}
.bdtog .tx{position:absolute;top:27px;left:118px;font:600 22px var(--display);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.2);transition:left .55s cubic-bezier(.3,1.3,.5,1),color .5s}
.bdtog .kn{position:absolute;top:0;left:0;width:84px;height:84px;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;
 background:radial-gradient(circle at 40% 28%,rgba(255,255,255,.75),rgba(205,210,208,.45));-webkit-backdrop-filter:blur(6px) saturate(1.6);backdrop-filter:blur(6px) saturate(1.6);border:1px solid rgba(255,255,255,.75);
 box-shadow:inset 0 2px 2px rgba(255,255,255,.95),inset 0 -8px 14px rgba(0,0,0,.14),0 14px 26px rgba(0,0,0,.25);transition:left .6s cubic-bezier(.3,1.4,.5,1),background .5s}
.bdtog .kn i{width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#A9AFAD,#BFC4C2);box-shadow:inset 0 2px 4px rgba(0,0,0,.25),0 1px 0 rgba(255,255,255,.6);color:#fff;filter:drop-shadow(0 0 6px rgba(255,255,255,.6));transition:background .5s}
.bdtog .kn svg{width:28px;height:28px}
.bdtog .mo{display:none}
.bdtog.dk .tr{background:linear-gradient(180deg,#1B252C,#2A363E)}
.bdtog.dk .tx{left:40px;color:rgba(255,255,255,.78)}
.bdtog.dk .kn{left:152px;background:radial-gradient(circle at 40% 28%,rgba(255,255,255,.30),rgba(40,58,68,.55))}
.bdtog.dk .kn i{background:linear-gradient(180deg,#23313A,#33434D)}
.bdtog.dk .su{display:none}.bdtog.dk .mo{display:block}
@media (prefers-reduced-motion:reduce){.bdtog .tx,.bdtog .kn{transition:none}}
.bdpick .bdseg.gl-hide,.bdpick .bdps.gl-hide{display:none!important}
`);
const GL_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const GL_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
function glTog() {
  const dk = typeof bdDark === 'function' && bdDark();
  return `<button type="button" class="bdtog${dk ? ' dk' : ''}" role="switch" aria-checked="${dk}" aria-label="${i(bdt('dunkel'))}"><span class="tr"></span><span class="tx">${i(bdt(dk ? 'dunkel' : 'hell'))}</span><span class="kn"><i><span class="su">${GL_SUN}</span><span class="mo">${GL_MOON}</span></i></span></button>`;
}
// the switch takes the place of «Hell · Dunkel · Automatisch»
Hooks.on('render', () => {
  try {
    document.querySelectorAll('.bdpick').forEach(p => {
      if (p.querySelector('.bdtog')) return;
      const seg = p.querySelector('.bdseg'); if (!seg) return;
      seg.classList.add('gl-hide'); const ps = p.querySelector('.bdps'); ps && ps.classList.add('gl-hide');
      const d = document.createElement('div'); d.innerHTML = glTog(); seg.after(d.firstElementChild);
    });
  } catch (e) { Hooks.err('gltog', e); }
});
let glBusy = 0;
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('.bdtog'); if (!t || glBusy) return;
  e.preventDefault(); glBusy = 1;
  const dk = !t.classList.contains('dk'); t.classList.toggle('dk', dk); t.setAttribute('aria-checked', String(dk));
  const tx = t.querySelector('.tx'); tx && (tx.textContent = bdt(dk ? 'dunkel' : 'hell'));
  try { navigator.vibrate && navigator.vibrate(10); } catch { }
  setTimeout(() => { glBusy = 0; try { g.bdTheme = dk ? 'dunkel' : 'hell'; $(); bdApply(); v(); } catch (er) { Hooks.err('glflip', er); } }, 520);
}, true);
const GL_SQ = () => `<button type="button" class="bdsrch" data-bq="search">${_('search') || ''}<span>${i(cv5n(['Поиск: документ, срок, ведомство …', 'Suchen: Dokument, Frist, Behörde …', 'Search: document, deadline, office …']))}</span></button>`;
