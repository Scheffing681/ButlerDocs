// v207 – Rundgang durch alle Bildschirme (31.12.): das Grundgerüst setzt button{text-align:inherit;padding:0}, dadurch klebte Text links;
// dazu zwei Namensgleichheiten (.krst) und Kästen, die in der Höhe zusammengedrückt wurden. Nur Aussehen, keine Funktion.
Hooks.css('docs-feinschliff', `
.bkxtabs button,.eitabs button,.egtabs button,.brftabs button,.dctabs button,.mktabs button,.zltabs button,.scgseg button,.bsvemos button,.ubmv,.ax5plus,.bnsv,.bsvaddb,.bsvplus,.vnxadd,.bkxacts button,.bkxacts button span,.nzqdue,.msx{text-align:center!important}
.ubmv,.ax5plus,.bsvemos button{display:inline-flex;align-items:center;justify-content:center;padding-left:0!important;padding-right:0!important}
.bkxtabs{flex:none!important;height:auto!important}.bkxtabs button{min-height:40px;padding-left:8px!important;padding-right:8px!important}
.banner.msdz{flex:none!important;height:auto!important;min-height:44px;overflow:visible!important}
.krslot .krst{display:block!important;width:auto!important;min-width:0;flex:1 1 0%!important;text-align:left!important}.krslot .krst b,.krslot .krst small{white-space:normal!important;overflow:visible!important;overflow-wrap:normal;word-break:normal;text-align:left!important;display:block;max-width:none!important}
.zlfrom.odr{padding:12px 16px!important}
.ax5lnk{flex-wrap:wrap;row-gap:4px}.ax5lnk b{flex:1 1 70%}.ax5lnk small{order:3;flex:1 1 100%;text-align:left!important}
:root:not(#z9) .ax5card.gold .ax5tx b{color:#fffdf6!important}:root:not(#z9) .ax5card.gold .ax5tx small{color:#dbe6cd!important}:root:not(#z9) .ax5card.gold .ax5tx .late{color:#ffc4b3!important}
:root[data-bd=hell] .ax5card:not(.gold) .late,:root[data-bd=hell] .lwtile small{color:#B23A1E!important}
:root:not(#z9) .wdcard.gold .pvp{color:#fffdf6!important}
:root[data-bd=hell] .envbtn:not(#z1):not(#z2){color:#1E4D0C!important}
:root[data-bd] .screen .vanote:not(#z1){background:none!important}
.fam>em{font-weight:700}
.fatx b{white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
:root[data-bd=hell] .fam>em[style*="E3963A"],:root[data-bd=hell] .fam>em[style*="227, 150"]{color:#96570A!important}
.banner.msdz{margin-left:16px!important;margin-right:16px!important}
.st29cb,.td9chk,.tick,.msx,.frck.fack,.zqmic{position:relative}.st29cb::before,.td9chk::before,.tick::before,.msx::before,.frck.fack::before,.zqmic::before{content:"";position:absolute;inset:-10px}
.nzqdue:not(#z1):not(#z2){display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:38px;padding:6px 12px!important;border-radius:19px!important;font:600 15px/1.2 var(--body)}
:root:not(#z9) .nzqdue.on:not(#z1):not(#z2){background:#E3EED6!important;color:#1E4D0C!important;box-shadow:none!important}:root[data-bd=dunkel]:not(#z9) .nzqdue.on:not(#z1):not(#z2){background:#2B4a22!important;color:#EAF2DE!important}
/* dark: light green buttons carry dark letters */
:root[data-bd=dunkel]:not(#z8):not(#z9) .btn.primary:not(#z1),:root[data-bd=dunkel]:not(#z8):not(#z9) .btn.primary:not(#z1) span,:root[data-bd=dunkel]:not(#z8):not(#z9) .mcgo:not(#z1),:root[data-bd=dunkel]:not(#z8):not(#z9) .vsetc:not(#z1),:root[data-bd=dunkel]:not(#z8):not(#z9) .brfbtn.p:not(#z1),:root[data-bd=dunkel]:not(#z8):not(#z9) .bned em:not(#z1){color:#14210c!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .ax5card.gold .ax5tx b:not(#z1),:root[data-bd=dunkel]:not(#z8):not(#z9) .wdcard.gold .pvp:not(#z1),:root[data-bd=dunkel]:not(#z8):not(#z9) .wdcard.gold .pvp b:not(#z1){color:#14210c!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .ax5card.gold .ax5tx small:not(#z1){color:#2c4020!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .ax5card.gold .ax5tx .late:not(#z1){color:#8A1F0A!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .ax5card.gold .st29cb{border-color:#14210c!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .st40pv small{color:#3b4a35!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .tvst b,:root[data-bd=dunkel]:not(#z8):not(#z9) .tvtabs small,:root[data-bd=dunkel]:not(#z8):not(#z9) .nzqf.add,:root[data-bd=dunkel]:not(#z8):not(#z9) .nzqf.add span{color:#E9C46A!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .tvtabs .on small{color:#14210c!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .dbc>b{color:#FF9B8A!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .vaadd.awsec{color:#CFE3B8!important;border-color:#5b7a48!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .fztip{background:#26331f!important;color:#EAF2DE!important}
:root[data-bd=dunkel]:not(#z8):not(#z9) .brfinp span{color:#55665f!important}
`);
