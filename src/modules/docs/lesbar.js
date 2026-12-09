// v126 – Lesbar überall: Himmel oben, nach unten ein heller Milchglas-Schleier; nie Text direkt auf der Landschaft.
// Dunkle Flächen hinter Text werden hell, Hinweise und Leertexte dunkel und deutlich, Karten deckend.
Hooks.css('docs-lesbar', `
html[data-bd="hell"] .app::before{background:linear-gradient(180deg,rgba(242,246,249,0) 0%,rgba(242,246,249,.35) 18%,rgba(242,246,249,.82) 38%,rgba(242,246,249,.94) 60%,rgba(242,246,249,.97) 100%),#9CC0E6 url(img/bg-himmel.webp) center top/cover no-repeat!important}
html[data-bd="dunkel"] .app::before{background:linear-gradient(180deg,rgba(12,19,21,0) 0%,rgba(12,19,21,.45) 20%,rgba(12,19,21,.86) 40%,rgba(12,19,21,.95) 100%),#081216 url(img/bg-nacht.webp) center top/cover no-repeat!important}
:root[data-bd="hell"]{--bd-glass:rgba(255,255,255,.92);--bd-edge:rgba(255,255,255,.95);--surface:rgba(255,255,255,.93)!important;--tile-bg:rgba(255,255,255,.93)!important;--muted:#4E5D69}
:root[data-bd="dunkel"]{--bd-glass:rgba(24,32,34,.94);--bd-edge:rgba(255,255,255,.12);--surface:rgba(24,32,34,.94)!important;--tile-bg:rgba(24,32,34,.94)!important}
:root[data-bd="hell"] .screen .dhnone,:root[data-bd="hell"] .screen p.empty,:root[data-bd="hell"] .screen .fdsmall,:root[data-bd="hell"] .screen .rmhint{color:#3E4C57!important;opacity:1!important}
:root[data-bd="hell"] .screen p.empty,:root[data-bd="hell"] .screen>.fdsmall{background:rgba(255,255,255,.85);border-radius:18px;padding:12px 14px!important;font-style:normal!important}
/* the swipe bar: light glass instead of dark green */
:root[data-bd="hell"] .gssw:not(#lbx){background:linear-gradient(180deg,#FFFFFF,#EEF2F5)!important;border:1px solid #DCE4EA;box-shadow:inset 0 2px 5px rgba(20,40,60,.08),0 6px 16px rgba(20,40,60,.08)!important}
:root[data-bd="hell"] .gssw .t{color:#1E2A36!important;opacity:calc(1 - var(--p))}
:root[data-bd="hell"] .gssw .d{color:#1F7A5E!important}
:root[data-bd="hell"] .gssw .kn{color:#1A2420!important;background:linear-gradient(180deg,#fff,#D9DDDC) padding-box,linear-gradient(160deg,#ff6b6b,#ffd93d,#6bcb77,#4d96ff,#c77dff) border-box!important}
/* dark green notice boxes → light */
:root[data-bd="hell"] .screen [style*="#0F2A21"],:root[data-bd="hell"] .screen .dzempty,:root[data-bd="hell"] .screen .dvempty{background:rgba(255,255,255,.92)!important;color:#1E2A36!important}
/* section titles that sit on the background */
:root[data-bd="hell"] .screen h3.odh,:root[data-bd="hell"] .screen .sgh b,:root[data-bd="hell"] .screen .sub-hdr h2,:root[data-bd="hell"] .screen>h2,:root[data-bd="hell"] .screen>h3{color:#1A2420!important}
/* document view: every block on a light card */
:root[data-bd="hell"] .dcsw:not(#lbx),:root[data-bd="hell"] .dcsw.on:not(#lbx){background:#fff!important;color:#1A2420!important;border:1px solid #E3E9EE!important;box-shadow:0 6px 16px rgba(20,40,60,.08)!important}
:root[data-bd="hell"] .dcsw:not(#lbx) b{color:#1A2420!important}:root[data-bd="hell"] .dcsw:not(#lbx) small{color:#4E5D69!important;opacity:1!important}
:root[data-bd="hell"] .dcsw.on:not(#lbx) i{background:#2E8A5E!important}
:root[data-bd="hell"] .dchist:not(#lbx),:root[data-bd="hell"] .dcdocs:not(#lbx),:root[data-bd="hell"] .dcinfo:not(#lbx),:root[data-bd="hell"] .dcval:not(#lbx){background:#fff!important;border-radius:18px;padding:10px 14px!important;box-shadow:0 6px 16px rgba(20,40,60,.08)}
:root[data-bd="hell"] .dcnote:not(#lbx){background:#fff!important;border-radius:16px;padding:12px 14px!important;color:#3E4C57!important;margin:0!important;box-shadow:0 6px 16px rgba(20,40,60,.08)}
:root[data-bd="hell"] .dch4:not(#lbx){color:#1A2420!important;margin:14px 4px 8px!important}
:root[data-bd="hell"] .dcadd:not(#lbx){background:#fff!important;color:#1A2420!important;border:1.5px dashed #B9C7D2!important}
:root[data-bd="hell"] .dvempty:not(#lbx){background:#fff!important;border:1.5px dashed #B9C7D2!important;border-radius:22px!important;box-shadow:0 8px 20px rgba(20,40,60,.1)}
:root[data-bd="hell"] .dvempty:not(#lbx) b{color:#1A2420!important}:root[data-bd="hell"] .dvempty:not(#lbx) p,:root[data-bd="hell"] .dvempty:not(#lbx) small{color:#3E4C57!important;opacity:1!important}
:root[data-bd="hell"] .dvempty button:not(#lbx){background:linear-gradient(180deg,#fff,#E4E8E7)!important;border:1.5px solid #2E3532!important;color:#1A2420!important;box-shadow:inset 0 1px 0 #fff,0 4px 10px rgba(0,0,0,.12)!important}
:root[data-bd="hell"] .dtcard:not(#lbx),:root[data-bd="hell"] .mldocbar button:not(#lbx){background:#fff!important;color:#1A2420!important}
/* notes: the editor is a white sheet, the tool bar a solid light bar */
:root[data-bd="hell"] .screen.nzqed:not(#lbx){background:#FFFEFB!important;background-image:repeating-linear-gradient(transparent 0 33px,#EDF1F4 33px 34px)!important;background-attachment:local!important}
:root[data-bd="hell"] .screen.nzqed .nzqtt,:root[data-bd="hell"] .screen.nzqed .nzqbody,:root[data-bd="hell"] .screen.nzqed .nzqct{color:#1A2420!important;background:transparent!important;font-size:18px!important}
:root[data-bd="hell"] .screen.nzqed .nzqtt{font:700 24px Georgia,serif!important}
:root[data-bd="hell"] .screen.nzqed .nzqbody::placeholder,:root[data-bd="hell"] .screen.nzqed .nzqtt::placeholder{color:#8795A3!important}
:root[data-bd="hell"] .screen.nzqed .chip{background:#F1F4F6!important;color:#1A2420!important;border:1px solid #E1E7EC!important;opacity:1!important;filter:none!important}
:root[data-bd="hell"] .screen.nzqed .nzqnh,:root[data-bd="hell"] .screen.nzqed .nzqckadd{color:#1F6B52!important}
:root[data-bd="hell"] .screen.nzqed .nzqmeta{color:#5B6B7B!important}
:root[data-bd="hell"] .nzqtb:not(#lbx){background:#fff!important;border:1px solid #E3E9EE;box-shadow:0 8px 22px rgba(0,0,0,.14)!important}
:root[data-bd="dunkel"] .screen.nzqed:not(#lbx){background:#1B2224!important}
`);
// «Reisen» is part of the document app again: reachable from «Alle Bereiche», globe in light glass.
const LB_S = { rei: ['Путешествия', 'Reisen', 'Travel'] };
try { if (typeof IKN_G === 'object') IKN_G.lbplane = '<path d="M2.5 15.5l19-7.5-6.5 12-3-5.5z"/><path d="M12 14.5l3.5-3.5"/>'; OD_OK.add('trv'); } catch (e) { Hooks.err('lbtrv', e); }
Hooks.on('render', () => {
  try {
    if (m.route !== 'dall') return;
    const g = document.querySelector('.screen.brall .dhgrid.brg'); if (!g || g.querySelector('.lbrei')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'dht brt lbrei'; b.dataset.act = 'go'; b.dataset.to = 'trv';
    b.innerHTML = iknF('lbplane', '#2A93AE') + `<b>${i(cv5n(LB_S.rei))}</b>`; g.appendChild(b);
  } catch (e) { Hooks.err('lbrei', e); }
});
Hooks.css('docs-lesbar-reisen', `
:root[data-bd="hell"] .tvscr .tvglobewrap canvas,:root[data-bd="hell"] .tvscr .tvglobewrap svg{filter:hue-rotate(60deg) saturate(1.3) brightness(1.9) contrast(.85)}
:root[data-bd="hell"] .tvscr .tvstats>*{background:#fff!important;box-shadow:0 6px 16px rgba(20,40,60,.08)!important;border:0!important}
:root[data-bd="hell"] .tvscr .tvstats b{color:#1A4F7A!important}
:root[data-bd="hell"] .tvscr .tvtabs{background:#fff!important;border-radius:20px;padding:4px!important}
:root[data-bd="hell"] .tvscr .tvlist,:root[data-bd="hell"] .tvscr .row.dashed{background:#fff!important;border-radius:20px}
:root[data-bd="hell"] .tvscr .fxpill{background:#fff!important;color:#1A2420!important}
`);
