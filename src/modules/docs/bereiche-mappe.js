// v134/v135 – «Ihre Bereiche» (Eskiz Variante B): jede Kachel ist eine Glas-Mappe mit Reiter oben und dem Zeichen
// des Bereichs vorn (Brief, Euro, Koffer, Amt …) – in der Farbe des Bereichs, dunkler getönt; sinkt beim Antippen ein.
Hooks.css('docs-bereiche-mappe', `
:root[data-bd] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2){position:relative!important;display:grid!important;place-items:center!important;width:76px!important;height:60px!important;margin:12px auto 4px!important;padding:0!important;border:0!important;border-radius:18px!important;overflow:visible!important;
 color:color-mix(in srgb,var(--c) 72%,#000)!important;
 background:linear-gradient(170deg,rgba(255,255,255,.92),color-mix(in srgb,var(--c) 28%,rgba(255,255,255,.58)) 55%,color-mix(in srgb,var(--c) 48%,rgba(255,255,255,.42)))!important;
 box-shadow:0 0 0 1.5px rgba(255,255,255,.95),0 0 0 3px color-mix(in srgb,var(--c) 40%,#fff),inset 0 2px 0 #fff,inset 0 -7px 12px color-mix(in srgb,var(--c) 35%,transparent),0 10px 18px color-mix(in srgb,var(--c) 26%,transparent)!important;
 transition:transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .16s!important}
/* the tab of the folder */
:root[data-bd] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2)::before{content:""!important;display:block!important;position:absolute!important;left:8px!important;top:-11px!important;right:auto!important;bottom:auto!important;width:32px!important;height:14px!important;border-radius:8px 8px 0 0!important;z-index:-1!important;
 background:color-mix(in srgb,var(--c) 68%,#fff)!important;box-shadow:0 0 0 1.5px rgba(255,255,255,.9)!important;opacity:1!important;transform:none!important}
/* gloss on the front */
:root[data-bd] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2)::after{content:""!important;display:block!important;position:absolute!important;left:10%!important;right:10%!important;top:4px!important;bottom:auto!important;height:32%!important;border-radius:14px 14px 50% 50%!important;
 background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,0))!important;pointer-events:none;opacity:1!important;transform:none!important}
:root[data-bd] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2)>svg{display:block!important;position:relative;z-index:1;width:28px!important;height:28px!important;margin-top:3px;stroke-width:2.1!important;color:inherit!important;stroke:currentColor!important;opacity:1!important;visibility:visible!important;filter:drop-shadow(0 1px 0 rgba(255,255,255,.55))!important}
:root[data-bd] :is(.gsroom,.gsar .gsrow .sga):active>.ddf:not(#bm1):not(#bm2),:root[data-bd] :is(.gsroom,.gsar .gsrow .sga)>.ddf.dkp:not(#bm1):not(#bm2){transform:translateY(2px) scale(.93)!important;transition-duration:.06s!important;
 box-shadow:0 0 0 1.5px #fff,0 0 0 3px color-mix(in srgb,var(--c) 40%,#fff),inset 0 5px 10px color-mix(in srgb,var(--c) 50%,rgba(0,0,0,.25)),0 3px 6px color-mix(in srgb,var(--c) 20%,transparent)!important}
:root[data-bd="dunkel"] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2){color:#fff!important;
 background:linear-gradient(170deg,color-mix(in srgb,var(--c) 55%,rgba(255,255,255,.1)),color-mix(in srgb,var(--c) 25%,#0B111A))!important;
 box-shadow:0 0 0 1.5px color-mix(in srgb,var(--c) 60%,#fff),0 0 18px color-mix(in srgb,var(--c) 45%,transparent),inset 0 1px 0 rgba(255,255,255,.35)!important}
:root[data-bd="dunkel"] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2)::before{background:color-mix(in srgb,var(--c) 60%,#1A222C)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 50%,#fff)!important}
:root[data-bd="dunkel"] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2)::after{opacity:.3!important}
:root[data-bd="dunkel"] :is(.gsroom,.gsar .gsrow .sga)>.ddf:not(#bm1):not(#bm2)>svg{filter:none!important}
/* same size of the line under every tile («1 док.», «6 писем») */
:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) small:not(#bm1){font-size:13px!important;line-height:1.2!important;font-weight:800!important}
:root[data-bd] .gsar .gsrow :is(.sga,.gsroom) b:not(#bm1){font-size:13px!important}
`);
