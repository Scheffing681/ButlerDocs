// v124 – «Mehr» in einem Stil: Bereiche als Glas-Icons mit einem Wort in einer Glasfläche (ohne Beschreibungen),
// darunter «Weitere» als runde Chrom-Knöpfe; «Meine Mappen» und «Scanner» fallen hier weg (gibt es in «Dokumente»).
Hooks.css('docs-mehr-glas', `
.screen.brall .dhgrid.brg{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:16px 4px!important;padding:18px 6px 14px!important;border-radius:30px;
 background:var(--bd-glass,rgba(255,255,255,.84));border:1px solid var(--bd-edge,rgba(255,255,255,.9));-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 12px 30px rgba(10,40,30,.12),inset 0 1.5px 0 rgba(255,255,255,.8)}
.screen.brall .dhgrid.brg>.brt:not(#mgx){background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:0!important;min-height:0!important;display:flex!important;flex-direction:column;align-items:center;gap:8px;text-align:center}
.screen.brall .dhgrid.brg>.brt small{display:none!important}
.screen.brall .dhgrid.brg>.brt{position:relative!important}
.screen.brall .dhgrid.brg>.brt>:not(.ddf):not(b):not(small){position:absolute!important;top:-6px;left:calc(50% + 18px);min-width:20px;height:20px;padding:0 5px!important;margin:0!important;box-sizing:border-box;border-radius:10px!important;background:#E07A2B!important;color:#fff!important;font:700 11px var(--body)!important;display:grid!important;place-items:center;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.screen.brall .dhgrid.brg>.brt b{font-size:12.5px!important;line-height:1.2!important;font-weight:600!important;max-width:100px}
.screen.brall .dhgrid.brg>.brt .ddf{width:60px!important;height:60px!important;border-radius:20px!important;margin:0!important}.screen.brall .dhgrid.brg>.brt .ddf svg{width:27px!important;height:27px!important}
.screen.brall .brm{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:14px 4px!important;padding:16px 6px 12px!important;border-radius:30px;
 background:rgba(255,255,255,.40);border:1px solid rgba(255,255,255,.75);box-shadow:0 14px 34px rgba(10,40,30,.14),inset 1.5px 1.5px 0 rgba(255,255,255,.95),inset 0 0 18px rgba(255,255,255,.35);-webkit-backdrop-filter:blur(16px) saturate(1.6);backdrop-filter:blur(16px) saturate(1.6)}
:root[data-bd="dunkel"] .screen.brall .brm{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.18);box-shadow:0 14px 34px rgba(0,0,0,.45),inset 1.5px 1.5px 0 rgba(255,255,255,.25)}
.screen.brall .brm>[data-to="mpx"]:not(#mgx):not(#mgy),.screen.brall .brm>[data-to="sc9"]:not(#mgx):not(#mgy),.screen.brall .brm>[data-act="stcap"]:not(#mgx):not(#mgy){display:none!important}
.screen.brall .brm>.brw:not(#mgx){background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:0!important;min-height:0!important;display:flex!important;flex-direction:column;align-items:center;gap:7px;color:var(--ink)!important;font:600 12px var(--body)!important}
.screen.brall .brm>.brw .fbcalm{box-sizing:border-box;width:54px!important;height:54px!important;border-radius:50%!important;display:grid!important;place-items:center;
 border:1.5px solid #2E3532!important;background:linear-gradient(180deg,#F7F8F7,#D6D9D8)!important;box-shadow:inset 0 1.5px 0 #fff,inset 0 -2px 0 rgba(0,0,0,.10),0 6px 14px rgba(0,0,0,.18)!important}
.screen.brall .brm>.brw .fbcalm svg{width:24px!important;height:24px!important;color:#1A2420!important;stroke:#1A2420!important}
:root[data-bd="dunkel"] .screen.brall .brm>.brw .fbcalm{border-color:#000!important;background:linear-gradient(180deg,#2A302E,#141917)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),0 6px 14px rgba(0,0,0,.4)!important}
:root[data-bd="dunkel"] .screen.brall .brm>.brw .fbcalm svg{color:#EEF4F1!important;stroke:#EEF4F1!important}
`);
