/* ===== Butler Docs: new Start (v115) =====
   The layout the user chose (canvas «Start neu», variant A dark / D light):
   search on top · greeting with a ring «X % startklar» (the Startplan) · «Diese Woche» – three coloured cards from real data
   (orange: the next deadline, green: Steuer <year> x von N, violet: the next bill to pay, else new in the Eingang) ·
   «Wichtig für Sie» · «Butler rät» with the golden B · «Nächste Schritte» (scan the letter + the next open Startplan step) ·
   Eingang · «Ihre Bereiche» (the tiles, four in a row).
   Only arranges what start-glas, startplan, butler-rat and ueberblick already build; the empty-week card and the plan card
   give way to the ring and the steps. The light theme gets solid white cards (variant D). */
const SN_S={week:['Эта неделя','Diese Woche','This week'],all:['Все ›','Alle ›','All ›'],next:['Следующие шаги','Nächste Schritte','Next steps'],areas:['Ваши разделы','Ihre Bereiche','Your areas'],
 ready:['готово','startklar','set up'],dlIn:['Срок через %n дн.','Frist in %n Tagen','Deadline in %n days'],dl0:['Срок сегодня','Frist heute','Deadline today'],dl1:['Срок завтра','Frist morgen','Deadline tomorrow'],
 dlLate:['Срок просрочен','Frist überfällig','Deadline overdue'],noDl:['Сроков нет','Keine Fristen','No deadlines'],noDlS:['на 14 дней вперёд','in den nächsten 14 Tagen','in the next 14 days'],
 tax:['Налоги %y','Steuer %y','Tax %y'],taxS:['%a из %b документов','%a von %b Unterlagen','%a of %b papers'],
 pay:['Оплата','Zahlung','Payment'],payS:['%o %a до %d','%o %a bis %d','%o %a by %d'],inb:['Входящие','Eingang','Inbox'],inbS:['%n новых — проверить','%n neu – prüfen','%n new – check'],inb0:['Новых нет','Nichts Neues','Nothing new']};
const snt=(k,o)=>{let s=cv5n(SN_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const SN_IC={cal:'<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path>',doc:'<path d="M5 4h11l3 3v13H5z"></path><path d="M9 10h6M9 14h6"></path>',
 card:'<rect x="3" y="6" width="18" height="13" rx="2"></rect><path d="M3 10h18M7 15h4"></path>',inb:'<path d="M3 13h5l1 3h6l1-3h5"></path><path d="M5 5h14l2 8v6H3v-6z"></path>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>'};
const snIc=(k,c)=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SN_IC[k]}</svg>`;
function snPct(){try{const S=splSteps();if(S.every(s=>s.ok))return null;return Math.round(S.reduce((a,s)=>a+s.f,0)/S.length*100)}catch{return null}}
function snRing(p){if(p===null)return'';return`<button type="button" class="snring" data-act="stfull" style="--p:${p}" aria-label="${i(p+' % '+snt('ready'))}"><span><b>${p} %</b><small>${i(snt('ready'))}</small></span></button>`}
function snWeek(){const C=[];
 /* 1 – the next deadline */
 try{const L=stDlAll().filter(t=>t&&t.k&&stDays(t.k)<=60).sort((a,b)=>a.k<b.k?-1:1),t=L[0];
  if(t){const n=stDays(t.k);C.push({c:'o',ic:'cal',b:n<0?snt('dlLate'):n===0?snt('dl0'):n===1?snt('dl1'):snt('dlIn',{n}),s:t.t,a:t.act||'data-act="go" data-to="dsrok"'})}
  else C.push({c:'o',ic:'cal',b:snt('noDl'),s:snt('noDlS'),a:'data-act="go" data-to="dsrok"'})}catch{}
 /* 2 – tax year */
 try{const y=splYear(),R=szCheck(y).R;C.push({c:'g',ic:'doc',b:snt('tax',{y}),s:snt('taxS',{a:R.filter(x=>x.r==='ok').length,b:R.length}),a:`data-act="brszc" data-y="${y}"`})}catch{}
 /* 3 – the next bill, else the Eingang */
 try{const P=typeof ubPays==='function'?ubPays(14).sort((a,b)=>a.o.due<b.o.due?-1:1):[];
  if(P.length){const x=P[0],dd=new Date(x.o.due+'T12:00:00').toLocaleDateString(he(),{day:'numeric',month:'short'});C.push({c:'v',ic:'card',b:snt('pay'),s:snt('payS',{o:(x.o.org||x.d.title||'').slice(0,24),a:(typeof vaEur==='function'?vaEur(x.o.amt):String(x.o.amt)),d:dd}).trim(),a:`data-act="dzopen" data-id="${i(x.d.id)}"`})}
  else{let n=0;try{n=(typeof egList==='function'?egList():[]).filter(z=>z.s!=='ok').length}catch{}C.push({c:'v',ic:'inb',b:snt('inb'),s:n?snt('inbS',{n}):snt('inb0'),a:'data-act="go" data-to="eing"'})}}catch{}
 return`<div class="snsec"><div class="sgh"><b>${i(snt('week'))}</b><button type="button" data-act="go" data-to="ubl">${i(snt('all'))}</button></div>
 <div class="snwk">${C.map(x=>`<button type="button" class="snw ${x.c}" ${x.a}><span class="snwi">${snIc(x.ic)}</span><b>${i(x.b)}</b><small>${i(x.s)}</small></button>`).join('')}</div></div>`}
function snSteps(){let S=[];try{S=splSteps().filter(s=>!s.ok&&s.k!=='s1')}catch{}const st=S[0];
 return st?`<button type="button" class="stcard snstep" ${st.act}><span class="snsi">${i(String(['s1','s2','s3','s4'].indexOf(st.k)+1))}</span><span><b>${i(splt(st.k,{y:st.y||''}))}</b><small>${i(st.d)}</small></span><em aria-hidden="true">›</em></button>`:''}
const snCut=(h,start,end)=>{const a=h.indexOf(start);if(a<0)return[h,''];const e=h.indexOf(end,a);if(e<0)return[h,''];return[h.slice(0,a)+h.slice(e+end.length),h.slice(a,e+end.length)]};
Hooks.on('screen',h=>{try{if(typeof h!=='string'||m.route!=='home'||!h.includes('class="screen dhome stn sgs"')||h.includes('class="snhero"'))return h;
 let q,gr,dt;
 /* the Startplan card and an all-zero week give way to the ring and the steps */
 {const a=h.indexOf('<div class="stcard spcard">');if(a>=0){let k=a,last=-1;while((k=h.indexOf('class="spr',k+1))>0&&k<a+20000)last=k;const e=last>0?h.indexOf('</button></div>',last):-1;if(e>0)h=h.slice(0,a)+h.slice(e+15)}}
 h=h.replace(/<button type="button" class="stcard ubwk"[\s\S]*?class="ubg"[\s\S]*?<\/button>/,'');
 [h,q]=snCut(h,'<button type="button" class="sgq"','</button>');
 if(q)q=q.replace('</span></button>',`</span><i class="snmic" aria-hidden="true">${snIc('mic')}</i></button>`);
 [h,gr]=snCut(h,'<h1 class="sggr">','</h1>');[h,dt]=snCut(h,'<p class="sgdt">','</p>');
 const hero=`${q||''}<div class="snhero"><div>${gr}${dt}</div>${snRing(snPct())}</div>${snWeek()}`;
 const hd=h.indexOf('</div></div>',h.indexOf('class="sthd sghd"'));if(hd<0)return h;h=h.slice(0,hd+12)+hero+h.slice(hd+12);
 /* Nächste Schritte: the scan button and the next open step */
 const sc=h.indexOf('<button type="button" class="stcard brscan"');if(sc>=0){const e=h.indexOf('</button>',h.indexOf('</span></button>',sc)-1)+9;
  h=h.slice(0,sc)+`<div class="sgh snh"><b>${i(snt('next'))}</b></div>`+h.slice(sc,e)+snSteps()+h.slice(e)}
 const ar=h.indexOf('<div class="star sgar">');if(ar>=0)h=h.slice(0,ar)+`<div class="sgh snh"><b>${i(snt('areas'))}</b><button type="button" data-act="go" data-to="archive">${i(snt('all'))}</button></div>`+h.slice(ar);
 return h}catch(e){Hooks.err('snscreen',e);return h}});
Hooks.css('docs-start-neu',`.snhero{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:6px 0 4px}.snhero>div{min-width:0}.snhero .sggr{margin:0}
.snring{flex:none;width:108px;height:108px;border-radius:50%;border:0;padding:0;cursor:pointer;background:conic-gradient(var(--bd-acc,var(--green)) calc(var(--p)*1%),color-mix(in srgb,var(--ink) 12%,transparent) 0);display:flex;align-items:center;justify-content:center}
.snring>span{width:90px;height:90px;border-radius:50%;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center}.snring b{font-size:24px;color:var(--bd-acc,var(--green))}.snring small{font-size:12px;color:var(--muted)}
.sgq{position:relative}.snmic{margin-left:auto;display:flex;color:var(--muted)}
.snsec{display:flex;flex-direction:column;gap:10px}.snh{margin-top:6px}
.snwk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.snw{display:flex;flex-direction:column;align-items:flex-start;gap:7px;text-align:left;padding:13px 11px;border-radius:18px;font:inherit;cursor:pointer;min-width:0;box-sizing:border-box;border:1px solid}
.snw b{font-size:14.5px;line-height:1.2}.snw small{font-size:12.5px;line-height:1.35;color:var(--muted);overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.snwi{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center}
.snw.o{background:#FDF1E6;border-color:#F2D3B5}.snw.o b{color:#A85810}.snw.o .snwi{background:#FBE2CB;color:#C76A16}
.snw.g{background:#E8F6F1;border-color:#C3E6DA}.snw.g b{color:#17735D}.snw.g .snwi{background:#D3EFE6;color:#1F8A70}
.snw.v{background:#F1EDFD;border-color:#DAD1F7}.snw.v b{color:#5A3FB5}.snw.v .snwi{background:#E4DCFB;color:#6B4FC8}
:root[data-bd="dunkel"] .snw.o{background:#2A1E12;border-color:#4A3420}:root[data-bd="dunkel"] .snw.o b{color:#F6B676}:root[data-bd="dunkel"] .snw.o .snwi{background:#3A2918;color:#F0A35A}
:root[data-bd="dunkel"] .snw.g{background:#10261F;border-color:#1E4237}:root[data-bd="dunkel"] .snw.g b{color:#7BE3C9}:root[data-bd="dunkel"] .snw.g .snwi{background:#173A2F;color:#5FD9BC}
:root[data-bd="dunkel"] .snw.v{background:#1E1A2E;border-color:#352E52}:root[data-bd="dunkel"] .snw.v b{color:#C7B5FA}:root[data-bd="dunkel"] .snw.v .snwi{background:#2B2443;color:#B9A2F7}
.snstep{display:flex!important;align-items:center;gap:14px;width:100%;box-sizing:border-box;text-align:left;padding:15px 16px!important;font:inherit;cursor:pointer;color:var(--ink)}
.snstep>span:nth-child(2){flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.snstep b{font-size:16px}.snstep small{font-size:13px;color:var(--muted)}.snstep em{font-style:normal;font-size:22px;color:var(--muted)}
.snsi{flex:none;width:44px;height:44px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-weight:700;background:color-mix(in srgb,var(--bd-acc,var(--green)) 16%,transparent);color:var(--bd-acc,var(--green))}
.brcard .sgh b::before{content:'B';display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;margin-right:10px;border-radius:50%;border:1.5px solid #A8842F;color:#A8842F;font-family:Georgia,serif;font-weight:700}
.brcard{border-color:color-mix(in srgb,#A8842F 35%,transparent)!important}.brcard .sgh b{color:#A8842F;letter-spacing:.06em;text-transform:uppercase;font-size:13px}
:root[data-bd="dunkel"] .brcard .sgh b,:root[data-bd="dunkel"] .brcard .sgh b::before{color:#D6B25E;border-color:#D6B25E}
.sgs .sgar{grid-template-columns:repeat(4,minmax(0,1fr))!important}
:root[data-bd="hell"]{--surface:#FFFFFF!important}`);
