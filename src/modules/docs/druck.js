// v127 – Glas-Symbole mit Drück-Gefühl: die farbigen Symbole werden «farbiges Glas» (Variante 1 des Eskizes:
// getönter Kristall, heller Glasrand, Zeichen in dunkler Bereichsfarbe) und sinken beim Antippen ein und federn zurück.
// Dazu ein kurzes Vibrieren, wo das Gerät es erlaubt (abschaltbar über g.bdHapt === false).
Hooks.css('docs-druck', `
:root[data-bd] :not(.gsroom)>.ddf:not(#dkx){--ic:color-mix(in srgb,var(--c,#3C7BC4) 72%,#000);border:0!important;border-radius:30%!important;
 background:linear-gradient(165deg,rgba(255,255,255,.92),color-mix(in srgb,var(--c,#3C7BC4) 22%,rgba(255,255,255,.6)) 48%,color-mix(in srgb,var(--c,#3C7BC4) 46%,rgba(255,255,255,.45)))!important;
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 3px color-mix(in srgb,var(--c,#3C7BC4) 42%,#fff),inset 0 2px 0 #fff,inset 0 -7px 12px color-mix(in srgb,var(--c,#3C7BC4) 38%,transparent),0 9px 16px color-mix(in srgb,var(--c,#3C7BC4) 28%,transparent)!important;
 overflow:visible!important;transition:transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .16s,filter .16s!important;will-change:transform}
:root[data-bd] :not(.gsroom)>.ddf:not(#dkx)::before{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,0))!important;left:12%!important;right:12%!important;top:5%!important;height:38%!important;border-radius:40% 40% 50% 50%/60% 60% 40% 40%!important}
:root[data-bd] :not(.gsroom)>.ddf:not(#dkx)::after{display:none!important}
:root[data-bd] :not(.gsroom)>.ddf:not(#dkx) svg{color:var(--ic)!important;stroke:var(--ic)!important;filter:none!important;z-index:1}
:root[data-bd="dunkel"] :not(.gsroom)>.ddf:not(#dkx){--ic:#fff;
 background:linear-gradient(165deg,color-mix(in srgb,var(--c,#3C7BC4) 55%,rgba(255,255,255,.1)),color-mix(in srgb,var(--c,#3C7BC4) 22%,#0B111A) 60%,color-mix(in srgb,var(--c,#3C7BC4) 38%,#0B111A))!important;
 box-shadow:0 0 0 1.5px color-mix(in srgb,var(--c,#3C7BC4) 60%,#fff),0 0 18px color-mix(in srgb,var(--c,#3C7BC4) 50%,transparent),inset 0 1px 0 rgba(255,255,255,.4),inset 0 -6px 12px color-mix(in srgb,var(--c,#3C7BC4) 45%,transparent)!important}
:root[data-bd="dunkel"] :not(.gsroom)>.ddf:not(#dkx)::before{background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0))!important}
/* pressed */
:root[data-bd] :is(button,[data-act],a):active :not(.gsroom)>.ddf:not(#dkx),:root[data-bd] .ddf.dkp{transform:translateY(2px) scale(.92)!important;transition-duration:.06s!important;
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 3px color-mix(in srgb,var(--c,#3C7BC4) 42%,#fff),inset 0 5px 10px color-mix(in srgb,var(--c,#3C7BC4) 50%,rgba(0,0,0,.3)),0 2px 5px color-mix(in srgb,var(--c,#3C7BC4) 22%,transparent)!important}
:root[data-bd="dunkel"] :is(button,[data-act],a):active :not(.gsroom)>.ddf:not(#dkx),:root[data-bd="dunkel"] .ddf.dkp{box-shadow:0 0 0 1.5px color-mix(in srgb,var(--c,#3C7BC4) 60%,#fff),0 0 28px color-mix(in srgb,var(--c,#3C7BC4) 80%,transparent),inset 0 5px 12px rgba(0,0,0,.6)!important}
:root[data-bd] :is(button,[data-act],a):active :not(.gsroom)>.ddf:not(#dkx)::before,:root[data-bd] .ddf.dkp::before{opacity:.3}
:root[data-bd] .gsroom>.ddf{transition:transform .16s cubic-bezier(.34,1.56,.64,1)!important}:root[data-bd] .gsroom:active>.ddf,:root[data-bd] .gsroom>.ddf.dkp{transform:translateY(2px) scale(.92)!important;filter:brightness(.95)}
/* whole tiles and chrome buttons give way a little, too */
:root[data-bd] .screen :is(.brt,.gsroom,.krq,.sgi,.snw,.kb,.lbrei,.dht,.ly6row,.odr,.row):not(#dkx){transition:transform .16s cubic-bezier(.34,1.56,.64,1)}
:root[data-bd] .screen :is(.brt,.gsroom,.krq,.sgi,.snw,.kb,.lbrei,.dht,.ly6row,.odr,.row):active:not(#dkx),:root[data-bd] .screen .dkpt{transform:scale(.97);transition-duration:.06s}
:root[data-bd] :is(.chr,.iconbtn,.ddqa button,.gkcf button,.nav-btn,.tabbar button):active{transform:translateY(1.5px) scale(.94)}
`);
(() => {
  let last = 0;
  document.addEventListener('pointerdown', e => {
    try {
      if (g && g.bdHapt === false) return;
      const t = e.target.closest && e.target.closest('button,[data-act],a'); if (!t || !t.querySelector('.ddf,svg')) return;
      const n = Date.now(); if (n - last < 60) return; last = n;
      if (navigator.vibrate) navigator.vibrate(8);
    } catch { }
  }, { passive: true, capture: true });
})();
// v127b – the clear (uncoloured) symbols take the «Wasser-Glas» look of the profile sketch: ice-white glass, soft blue rim, rounded square
(() => {
  const SQ = ':is(.ddqa>button:not([data-to="sc9"])>svg,.fbcalm,.krc,.snwi,.ly6row .ic,.row .ic):not(#wg1):not(#wg2)';
  const RD = ':is(.bgcb,.stcb,.iconbtn,.cb):not(#wg1):not(#wg2)';
  Hooks.css('docs-wasserglas', `
:root[data-bd] .screen ${SQ},:root[data-bd] ${RD}{
 background:linear-gradient(165deg,rgba(255,255,255,.94),rgba(255,255,255,.5) 50%,rgba(212,234,252,.72))!important;
 border:0!important;color:#1A2A40!important;stroke:#1A2A40!important;
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 2.6px rgba(150,190,225,.6),inset 0 2px 0 #fff,inset 0 -4px 8px rgba(90,160,220,.24),0 6px 12px rgba(60,110,170,.16)!important;
 transition:transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .16s!important}
:root[data-bd] .screen ${SQ}{border-radius:30%!important}
:root[data-bd] .screen ${SQ} svg,:root[data-bd] ${RD} svg{color:#1A2A40!important;stroke:#1A2A40!important;filter:none!important}
:root[data-bd="dunkel"] .screen ${SQ},:root[data-bd="dunkel"] ${RD}{
 background:linear-gradient(165deg,rgba(255,255,255,.18),rgba(255,255,255,.03) 50%,rgba(80,170,255,.13))!important;color:#EAF6FF!important;stroke:#EAF6FF!important;
 box-shadow:0 0 0 1px rgba(150,210,255,.4),0 0 14px rgba(90,180,255,.35),inset 0 1px 0 rgba(255,255,255,.3)!important}
:root[data-bd="dunkel"] .screen ${SQ} svg,:root[data-bd="dunkel"] ${RD} svg{color:#EAF6FF!important;stroke:#EAF6FF!important}
/* pressed: sinks in, gloss goes matt */
:root[data-bd] :is(button,[data-act]):active>${SQ},:root[data-bd] :is(button,[data-act]):active ${SQ},:root[data-bd] ${RD}:active,:root[data-bd] .wgp{
 transform:translateY(2px) scale(.92)!important;transition-duration:.06s!important;
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 2.6px rgba(150,190,225,.6),inset 0 4px 9px rgba(60,100,150,.32),0 2px 4px rgba(60,110,170,.12)!important}
:root[data-bd="dunkel"] :is(button,[data-act]):active ${SQ},:root[data-bd="dunkel"] .wgp{box-shadow:inset 0 4px 12px rgba(0,0,0,.7),0 0 22px rgba(90,180,255,.55)!important}
`);
})();
