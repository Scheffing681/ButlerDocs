/* ===== Butler Docs: line icons in a tinted square (v116) =====
   The look the user chose (canvas «Start neu», «Icons neu», variant A dark / D light):
   every .ddf (the coloured folder of ikonen.js – Start tiles, document areas, lists, offices, Eingang …) becomes
   a rounded square tinted in its category colour, the line symbol drawn in that colour – darker on the light design,
   lighter on the dark one. No folder tab, no white symbol, no shadow. One colour per area stays everywhere (IKN_K).
   Notizen: the folder emoji (💼 💶 🎓 ❤️ 🏃 ✈️ …) and the four quick buttons get the same icons. */
Object.assign(IKN_G,{run:'<circle cx="14" cy="4.5" r="1.8"/><path d="M6 20l3-5 3 2 1-5 3 3h3M9 9l3-2 2 1"/>',
 plane:'<path d="M10.5 13.5L3 11l1.5-1.5 8 .5 4-4c1-1 2.5-1 3 0s0 2-1 3l-4 4 .5 8L13.5 22l-2.5-7.5"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
 cart:'<path d="M3 4h2.5l2 11h10.5l2-8H7"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
 book:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
 music:'<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.5-3 4-3 7h3v11"/>',
 leaf:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>',gift:'<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-1.5-3-5-3.5-5-1.5S10 9 12 9zM12 9c1.5-3 5-3.5 5-1.5S14 9 12 9z"/>',
 note:'<path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4M15 4v4h4"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>'});
Object.assign(IKN_E,{'❤️':['heart','ges'],'❤':['heart','ges'],'🏃':['run','fin'],'✈️':['plane','stadt'],'✈':['plane','stadt'],'💡':['bulb','gold'],'🎯':['target','recht'],'🛒':['cart','arb'],
 '📚':['book','auto'],'🍽':['food','arb'],'🌱':['leaf','fin'],'🎁':['gift','ges'],'💶':['euro','fin'],'🎓':['cap','auto'],'👪':['ppl','wohn'],'🏠':['house','stadt'],'🚗':['car','auto'],'📁':['fld','weit'],'🎵':['music','bild']});
function ikl2Paint(){const sc=document.querySelector('.screen');if(!sc)return;
 const QA={'':['note','recht'],mic:['mic','stadt'],scan:['scan','auto'],photo:['camera','arb']};
 sc.querySelectorAll('.nzqqa button>b:not([data-ik])').forEach(el=>{el.dataset.ik=1;const e=QA[el.parentElement.dataset.m||''];if(e){el.innerHTML=iknF(e[0],e[1],'s');el.classList.add('ikw')}});
 sc.querySelectorAll('.nzqf>b:not([data-ik])').forEach(el=>{el.dataset.ik=1;const e=iknEmo(el.textContent)||['fld','weit'];el.innerHTML=iknF(e[0],e[1],'');el.classList.add('ikw');const t=el.closest('.nzqf');t&&t.style.removeProperty('background')})}
Hooks.on('render',()=>{try{setTimeout(ikl2Paint,0)}catch{}});
Hooks.css('docs-ikonen-linie',`:root[data-bd] .ddf{--ic:color-mix(in srgb,var(--c) 82%,#000);background:color-mix(in srgb,var(--c) 15%,transparent)!important;box-shadow:none!important;border-radius:13px!important;width:44px!important;height:44px!important;margin-top:0!important;margin-bottom:0!important}
:root[data-bd="dunkel"] .ddf{--ic:color-mix(in srgb,var(--c) 68%,#fff);background:color-mix(in srgb,var(--c) 22%,transparent)!important}
:root[data-bd] .ddf:before,:root[data-bd] .ddf:after{display:none!important}
:root[data-bd] .ddf svg,:root[data-bd] .sga .ddf svg,:root[data-bd] .brt .ddf svg,:root[data-bd] .screen .sga .ddf svg,:root[data-bd] .screen .brt .ddf svg{color:var(--ic)!important;stroke:var(--ic)!important;width:22px!important;height:22px!important;stroke-width:1.8}
:root[data-bd] .ddf.s,:root[data-bd] .ikf.s{width:40px!important;height:40px!important;border-radius:12px!important}:root[data-bd] .ddf.s svg,:root[data-bd] .ikf.s svg{width:20px!important;height:20px!important}
:root[data-bd] .ikf.m{width:44px!important;height:44px!important}
:root[data-bd] .sga .ddf{margin:2px auto 6px!important}
:root[data-bd] .nzqf>b.ikw,:root[data-bd] .nzqqa b.ikw{display:flex;justify-content:center;font-size:0;background:none!important;box-shadow:none!important;width:auto!important;height:auto!important}`);
