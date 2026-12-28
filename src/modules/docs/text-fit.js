// v140 – überall geprüft: Seiten-Werkzeuge (Zusammenführen, Neue Version) und Reiter (Arbeit, Reisen) behalten Luft zum Rand; ein einzelnes langes Wort wird kleiner statt mitten im Wort umzubrechen.
// v131 – Text passt überall: Beschriftungen in Kacheln und Tasten werden etwas kleiner, wenn sie (in einer
// Sprache mit langen Wörtern, z. B. «всё проверено») bis an den Rand stoßen – mit etwas Luft zum Rand, höchstens
// auf 88 %, danach dürfen sie umbrechen. Dazu: der «✕» im Butler-Hörfenster ist eine Glas-Taste wie die übrigen,
// und das Fenster «Auch hier zeigen?» ist im Dunkel-Modus lesbar.
const TF_SEL = '.krq b,.krq small,.krq em,.brt b,.brt em,.brt small,.fak span,.fak small,.pgk b,.pgk small,.pgs b,.dkk b,.kw b,.sgi b,.sgi small,.snw b,.snw small,.dht b,.dht em,.lbrei b,.lbrei small,.ly6row b,.faseg button,.dkchip,.sglday small,.sptools button span,.fztabs>button,.tvmode>button';
const TF_BOX = '.krq,.brt,.fak,.pgk,.pgs,.dkk,.kw,.sgi,.snw,.dht,.lbrei,.ly6row,.faseg button,.dkchip,.sglday,.sptools button,.fztabs>button,.tvmode>button';
const TF_AIR = 6; // px of air on each side
function tfFit(root) {
  (root || document).querySelectorAll(TF_SEL).forEach(el => {
    try {
      if (el.dataset.tfit || document.documentElement.dataset.cr && el.closest('.dkk')) return; const box = el.matches(TF_BOX) ? el : el.closest(TF_BOX); if (!box) return;
      const bs = getComputedStyle(box), avail = box.clientWidth - (parseFloat(bs.paddingLeft) || 0) - (parseFloat(bs.paddingRight) || 0) - TF_AIR * 2;
      if (avail <= 20) return;
      const r = document.createRange(); r.selectNodeContents(el);
      let w = 0; [...r.getClientRects()].forEach(x => { w = Math.max(w, x.width); });
      const ws = getComputedStyle(el).whiteSpace; const lines = r.getClientRects().length;
      if (w <= avail && (lines <= 1 || ws !== 'nowrap')) { el.dataset.tfit = '1'; return; }
      const one = !/\s/.test(el.textContent.trim()); /* v140: a single long word shrinks further instead of breaking mid-word */
      const fs = parseFloat(getComputedStyle(el).fontSize) || 14, k = Math.min(1, Math.max(one ? .72 : .88, avail / w)); if (k > .995) { el.dataset.tfit = '1'; return; }
      el.style.setProperty('font-size', (fs * k).toFixed(1) + 'px', 'important');
      el.style.setProperty('max-width', '100%');
      if (avail / w < (one ? .72 : .88)) { el.style.setProperty('white-space', 'normal', 'important'); el.style.setProperty('overflow-wrap', 'anywhere'); el.style.setProperty('text-align', 'center'); el.style.setProperty('line-height', '1.15', 'important'); }
      el.dataset.tfit = '1';
    } catch (e) { }
  });
}
let tfT = 0;
Hooks.on('render', () => { clearTimeout(tfT); try { tfFit(); } catch (e) { Hooks.err('tffit', e); } tfT = setTimeout(() => { try { document.querySelectorAll('[data-tfit]').forEach(e => { if (!e.style.fontSize) delete e.dataset.tfit; }); tfFit(); } catch { } }, 400); });
/* v140: overlays (page editor and others) draw outside render – fit them when they change */
try { let tfM = 0; new MutationObserver(() => { clearTimeout(tfM); tfM = setTimeout(() => { try { tfFit(document.querySelector('.spov') || document) } catch { } }, 60); }).observe(document.body, { childList: true, subtree: true }); } catch { }
try { document.fonts && document.fonts.ready.then(() => { document.querySelectorAll('[data-tfit]').forEach(e => { if (!e.style.fontSize) delete e.dataset.tfit; }); tfFit(); }); } catch { }
Hooks.css('docs-text-fit', `
/* v165: tile labels get one fixed size from the start (no shrinking after they are shown = no jump): up to 2 lines, then «…» */
.gsroom b{font-size:14px!important;line-height:1.15!important;white-space:normal!important;text-align:center!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:break-word;max-width:100%;min-height:2.3em}
.gsroom em,.gsroom small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
/* v140: page tools and segment tabs keep air to the edge and centre their label */
.sptools button{padding-left:6px!important;padding-right:6px!important;min-width:0!important;overflow:hidden}
.sptools button span{display:block;max-width:100%;text-align:center}
.tvtabs>button{border-radius:999px!important;white-space:nowrap;font-size:14px!important;padding-left:5px!important;padding-right:5px!important;letter-spacing:-.1px;text-align:center!important}
.tvtabs>button small{margin-left:3px!important;padding:1px 6px!important;font-size:11.5px!important}
.tvtabs>button.on small{background:rgba(255,255,255,.24)!important;color:#fff!important}
.fztabs>button,.tvmode>button{padding-left:8px!important;padding-right:8px!important;text-align:center!important;justify-content:center!important;min-width:0!important}
/* small labels keep a little air to the rounded edge */
.krq{padding-left:8px!important;padding-right:8px!important}
.krq small,.krq em{display:block;max-width:100%;text-align:center}
/* «✕» in Butler's listening screen: a clear glass key, the cross in the middle */
.bxvx{width:46px!important;height:46px!important;padding:0!important;display:grid!important;place-items:center!important;border-radius:50%!important;font:500 20px/1 var(--body)!important;color:#fff!important;text-indent:0!important;
 background:radial-gradient(120% 90% at 30% 20%,rgba(255,255,255,.32),rgba(255,255,255,.08) 55%,rgba(255,255,255,.14))!important;border:0!important;
 box-shadow:0 0 0 1.5px rgba(255,255,255,.55),inset 0 1.5px 0 rgba(255,255,255,.5),inset 0 -4px 8px rgba(0,0,0,.12),0 6px 14px rgba(0,0,0,.18)!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:transform .16s cubic-bezier(.34,1.56,.64,1)!important}
.bxvx:active{transform:translateY(2px) scale(.92)}
/* «Auch hier zeigen?» readable in the dark */
:root[data-bd="dunkel"] .lnqdoc,:root[data-bd="dunkel"] .lnqopt{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.18)!important;color:#F2F5FA!important}
:root[data-bd="dunkel"] .lnqopt:has(input:checked){background:rgba(80,200,130,.14)!important;border-color:#4FBF82!important}
:root[data-bd="dunkel"] :is(.lnqdoc,.lnqopt) b{color:#fff!important}:root[data-bd="dunkel"] :is(.lnqdoc,.lnqopt) small{color:#AEB7C7!important}
`);
