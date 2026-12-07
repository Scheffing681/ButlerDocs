/* ===== Butler Docs: «Butler rät» – the Butler thinks ahead (v113) =====
   On Start, after «Wichtig für Sie», at most three hints the user did not ask for – each from data on the phone, each with one button:
   - a document that runs out within 90 days (Ausweis, Reisepass, Aufenthaltstitel, Versicherung … – «gültig bis» / end date):
     «… läuft am … ab – rechtzeitig verlängern» → opens the document;
   - a price rise found in a contract that has no cancellation yet: «Preiserhöhung bei … – Sonderkündigung prüfen» → Verträge;
   - tax season (January–July): the Lohnsteuerbescheinigung of last year is missing → «jetzt scannen»;
     the tax year is not marked «Eingereicht» → «Steuererklärung <year>: Abgabe bis 31. Juli» (without a Steuerberater) → Steuerzentrum.
   «Später» hides a hint for 30 days (g.brHide[key] = date). Nothing is guessed: no data, no hint.
   Start also gets one big «Brief oder Dokument scannen» instead of the four quick buttons (Datei, Brief, Mappe stay in Dokumente
   and on the Butler button) – one way, not two. */
const BR_S={t:['Батлер советует','Butler rät','Butler suggests'],later:['Позже','Später','Later'],
 exp:['«%t» истекает %d — продлите заранее.','«%t» läuft am %d ab – rechtzeitig verlängern.','«%t» runs out on %d – renew in time.'],
 rise:['Подорожание у %c — проверьте право на досрочное расторжение.','Preiserhöhung bei %c – Sonderkündigung prüfen.','Price rise at %c – check the special right to cancel.'],
 lst:['Справка о зарплатном налоге за %y пришла? Отсканируйте — она нужна для налогов.','Lohnsteuerbescheinigung %y da? Jetzt scannen – sie gehört in den Steuer-Check.','Wage tax certificate %y arrived? Scan it now – it belongs in the tax check.'],
 decl:['Налоговая декларация за %y: срок подачи — 31 июля %n (без консультанта).','Steuererklärung %y: Abgabe bis 31. Juli %n (ohne Steuerberater).','Tax return %y: due by 31 July %n (without a tax adviser).'],
 open:['Открыть','Öffnen','Open'],scan:['Сканировать','Scannen','Scan'],
 big:['Сканировать письмо или документ','Brief oder Dokument scannen','Scan a letter or document'],bigS:['Батлер прочтёт отправителя, сумму и срок','Butler liest Absender, Betrag und Frist','Butler reads sender, amount and deadline']};
const brrt=(k,o)=>{let s=cv5n(BR_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const brIso=n=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const brHid=()=>{if(!g.brHide||typeof g.brHide!=='object')g.brHide={};return g.brHide};
const brDate=k=>{try{return new Date(k+'T12:00:00').toLocaleDateString(he(),{day:'numeric',month:'long',year:'numeric'})}catch{return k}};
function brHints(){const H=[],t0=brIso(0),t90=brIso(90),hid=brHid();
 /* 1 – papers that run out */
 try{(typeof stDocs==='function'?stDocs():[]).forEach(d=>{const e=(d&&(d.end||(d.f&&d.f.valid)))||'';if(!e||e<t0||e>t90)return;H.push({k:'exp:'+d.id,o:'0'+e,t:brrt('exp',{t:d.title||'—',d:brDate(e)}),b:brrt('open'),a:`data-act="dzopen" data-id="${i(d.id)}"`})})}catch{}
 /* 2 – price rises without a cancellation */
 try{(typeof vaRises==='function'?vaRises():[]).slice(0,2).forEach(r=>{const c=r.e.co||r.e.title||'—';H.push({k:'rise:'+(r.e.id||c),o:'1',t:brrt('rise',{c}),b:brrt('open'),a:'data-act="fzkost"'})})}catch{}
 /* 3 – tax season */
 try{const now=new Date(),mo=now.getMonth(),y=String(now.getFullYear()-1);if(mo<=6&&typeof szCheck==='function'){const C=szCheck(y),lst=C.R.find(x=>x.k==='lst');
  if(mo<=4&&lst&&lst.r!=='ok')H.push({k:'lst:'+y,o:'2',t:brrt('lst',{y}),b:brrt('scan'),a:'data-act="spscan"'});
  const st=(typeof szY==='function'?szY(y).st:'')||'nb';if(mo>=1&&!['ei','ab'].includes(st))H.push({k:'decl:'+y,o:'3',t:brrt('decl',{y,n:+y+1}),b:brrt('open'),a:`data-act="brszc" data-y="${y}"`})}}catch{}
 return H.filter(x=>!(hid[x.k]&&hid[x.k]>t0)).sort((a,b)=>a.o<b.o?-1:1).slice(0,3)}
function brCard(){const H=brHints();if(!H.length)return'';
 return`<div class="stcard brcard"><div class="sgh"><b>${i(brrt('t'))}</b></div>${H.map(x=>`<div class="brr"><p>${i(x.t)}</p><div class="brb"><button type="button" class="brgo" ${x.a}>${i(x.b)}</button><button type="button" class="brl" data-act="brlater" data-k="${i(x.k)}">${i(brrt('later'))}</button></div></div>`).join('')}</div>`}
Hooks.act('brlater',d=>{brHid()[d.k]=brIso(30);try{$()}catch{}v()});
Hooks.act('brszc',d=>{m.szY=+d.y;R('szc')});
function brScanBtn(){return`<button type="button" class="stcard brscan" data-act="stcap">${dhi('scan')}<span><b>${i(brrt('big'))}</b><small>${i(brrt('bigS'))}</small></span></button>`}
Hooks.on('screen',h=>{try{if(typeof h!=='string'||m.route!=='home'||!h.includes('class="screen dhome stn sgs"'))return h;
 /* one scan button instead of the four quick buttons */
 h=h.replace(/<div class="stcard wkxq">[\s\S]*?<\/div><\/div>/,brScanBtn());
 if(!h.includes('brcard')){const c=brCard();if(c){const k=h.indexOf('<button type="button" class="stcard brscan"');h=k>=0?h.slice(0,k)+c+h.slice(k):h}}}catch(e){Hooks.err('brscreen',e)}return h});
Hooks.css('docs-butler-rat',`.brcard{display:block;padding:14px 16px!important;border:1px solid var(--bd-edge,var(--line))}
.brcard .sgh b{display:flex;align-items:center;gap:6px}.brcard .sgh svg{width:18px;height:18px;color:var(--gold,#d6b25e)}
.brr{padding:10px 0 4px;border-top:1px solid var(--bd-edge,var(--line));margin-top:8px}.brr p{margin:0 0 8px;font-size:15px;line-height:1.45}
.brb{display:flex;gap:8px}.brb button{border-radius:12px;padding:8px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.brgo{border:0;background:var(--bd-acc,var(--green))!important;color:#fff!important}:root[data-bd="dunkel"] .brgo{color:#05201A!important}
.brl{border:1px solid var(--bd-edge,var(--line));background:none!important;color:var(--ink)!important}
:root .screen .stcard.brscan,.brscan{display:flex!important;align-items:center;gap:14px;width:100%;box-sizing:border-box;text-align:left;padding:16px!important;border:0;background:var(--bd-acc,var(--green))!important;color:#fff!important;font:inherit;cursor:pointer}
.brscan>.dhi{width:30px;height:30px;flex:none}.brscan span{display:flex;flex-direction:column;gap:2px}.brscan b{font-size:17px}.brscan small{font-size:13px;opacity:.85}
:root .screen .stcard.brscan *{color:inherit!important}:root[data-bd="dunkel"] .screen .stcard.brscan,:root[data-bd="dunkel"] .brscan *{color:#05201A!important}:root[data-sm] .screen .stcard.brscan{color:#fff!important}`);
