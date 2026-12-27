/* ===== v170: a letter tells you what to do =====
   When a letter is opened and Butler-KI is on, Butler reads it once (masked, see pii-mask.js) and stores it.ax:
   {sum, todo, act: pay|cancel|dispute|reply|appointment|archive, fr:[{type,d,tm,amt,t}]}.
   The letter shows on top: «Kurz gesagt» in plain words, «Was Sie tun müssen», ONE main button + the others,
   and every deadline of the letter (type, date, amount, days left). Deadlines become tasks in «Fristen» at once
   (one per date, linked to the letter, no doubles) and go to the iPhone calendar as .ics with alarms 7, 3 and 1 day before.
   Reply / Kündigung / Widerspruch → a German draft from the letter and the user's data (masked on the way to the AI,
   real values put back and shown green); copy or open in Mail. Sending from @butlerx.de comes later. */
const AX_S={sum:['Коротко','Kurz gesagt','In short'],todo:['Что нужно сделать','Was Sie tun müssen','What you need to do'],read:['Butler читает письмо …','Butler liest den Brief …','Butler is reading the letter …'],
 pay:['Оплатить','Bezahlen','Pay'],cancel:['Расторгнуть','Kündigen','Cancel'],dispute:['Возразить','Widersprechen','Object'],reply:['Ответить','Antworten','Reply'],appointment:['В календарь','In den Kalender','To calendar'],archive:['Убрать в папку','Ablegen','File'],
 frH:['Сроки из этого письма','Fristen aus diesem Brief','Deadlines in this letter'],inD:['через %n дн.','in %n T.','in %n d'],today:['сегодня','heute','today'],over:['прошёл','vorbei','passed'],
 inFr:['✓ Уже в «Fristen» · напоминание за 7, 3 и 1 день в календаре','✓ Schon in „Fristen“ · Erinnerung 7, 3 und 1 Tag vorher im Kalender','✓ Already in “Deadlines” · reminder 7, 3 and 1 day before in the calendar'],
 allCal:['Все в календарь','Alle in den Kalender','All to calendar'],again:['Прочитать заново','Neu lesen','Read again'],
 t_Zahlung:['Оплата','Zahlung','Payment'],t_Widerspruch:['Возражение','Widerspruch','Objection'],t_Kündigung:['Расторжение','Kündigung','Cancellation'],t_Termin:['Встреча','Termin','Appointment'],t_Frist:['Срок','Frist','Deadline'],
 draftT:['Черновик','Entwurf','Draft'],drafting:['Butler пишет ответ …','Butler schreibt die Antwort …','Butler is writing …'],to:['Кому','An','To'],subj:['Тема','Betreff','Subject'],
 edit:['Изменить','Ändern','Edit'],copy:['Копировать','Kopieren','Copy'],mail:['Открыть в почте','In Mail öffnen','Open in Mail'],soon:['Отправка с @butlerx.de · скоро','Senden über @butlerx.de · bald','Send via @butlerx.de · soon'],
 safe:['Личные данные были заменены метками','Persönliche Angaben wurden ersetzt','Personal details were replaced'],safeS:['ИИ получил метки вроде [NAME_1]. Настоящие данные (зелёным) Butler вставил здесь.','Die KI bekam Platzhalter wie [NAME_1]. Die echten Angaben (grün) setzt Butler erst hier ein.','The AI got placeholders like [NAME_1]. Butler put the real data (green) in here.'],
 hint:['Подсказка, не юридическая консультация. Проверьте перед отправкой.','Ein Hinweis von Butler, keine Rechtsberatung. Bitte vor dem Senden prüfen.','A hint, not legal advice. Please check before sending.'],copied:['Скопировано','Kopiert','Copied'],fail:['Не получилось','Hat nicht geklappt','Did not work'],
 news:['Новое из ваших писем','Neu aus Ihren Briefen','New from your letters'],fromL:['из письма от %d','aus Brief vom %d','from letter of %d']};
const axt=(k,o)=>{let s=cv5n(AX_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const AX_ACT=['pay','cancel','dispute','reply','appointment','archive'],AX_TY=['Zahlung','Widerspruch','Kündigung','Termin','Frist'],AX_IC={Zahlung:'💶',Widerspruch:'⚖',Kündigung:'🔁',Termin:'📅',Frist:'⏰'};
const axToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const axDays=d=>Math.round((Date.parse(d+'T12:00:00')-Date.parse(axToday()+'T12:00:00'))/864e5);
const axDE=d=>d?d.slice(8,10)+'.'+d.slice(5,7)+'.'+d.slice(0,4):'';
const axEur=n=>{try{return new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(n)}catch{return(+n).toFixed(2)+' €'}};
const axBusy={};
/* v172: a photographed / pasted paper letter (g.mail) in the shape of an e-mail letter; ax… is stored on the letter itself */
const axPapC={};
function axPap(a){let o=axPapC[a.id];if(!o||o.raw!==a){o=axPapC[a.id]={id:a.id,pap:1,raw:a,att:[],from:''};for(const k of['ax','axLim','axFail','axLimOk','axOcr'])Object.defineProperty(o,k,{get:()=>a[k],set:z=>{a[k]=z},configurable:!0})}
 o.fromN=a.from||'';o.text=a.text||'';o.at=a.date?Date.parse(a.date+'T12:00:00'):a.ts;o.subj=a.ref?'Aktenzeichen '+a.ref:a.date?'Schreiben vom '+axDE(a.date):'Schreiben';o.due=a.due||'';o.term=a.appt&&a.appt.d||'';o.tm=a.appt&&a.appt.t||'';return o}
const axItem=id=>{const b=brfD().items.find(q=>q.id===id);if(b)return b;const a=(g.mail||[]).find(q=>q&&q.id===id);return a?axPap(a):null};
const axOpenPap=id=>!!document.querySelector('.dtsheet .mlv[data-axid="'+id+'"]');
const axShow=it=>{if(it.pap){if(axOpenPap(it.id))xl(it.id)}else if(m.route==='brfo'&&m.brfId===it.id)v();if(m.route==='pc'&&!document.querySelector('.dtsheet')&&!(document.activeElement&&document.activeElement.id==='pgin'))v()};
async function axRead(it,force){if(axBusy[it.id]||(!force&&it.ax))return;if(typeof kiReady!=='function'||!kiReady())return;axBusy[it.id]=1;axShow(it);
 let txt='';try{txt=(await brfFull(it))||''}catch{}txt=String(txt||it.text||'').slice(0,7000);const lg=String(he()).slice(0,2);
 const p=`Brief von ${brfName(it)}${it.at?', erhalten am '+axDE(new Date(it.at).toISOString().slice(0,10)):''}, Betreff: ${it.subj||''}\n---\n${txt}\n---\nHeute ist ${axDE(axToday())}. Antworte NUR mit JSON:
{"sum":"1–2 einfache Sätze in Sprache '${lg}': was der Brief will","todo":"was der Empfänger konkret tun muss, 1 Satz in '${lg}', leer wenn nichts","act":"eins von pay|cancel|dispute|reply|appointment|archive – die wichtigste Handlung","fr":[{"type":"Zahlung|Widerspruch|Kündigung|Termin|Frist","d":"YYYY-MM-DD","tm":"HH:MM oder leer","amt":Zahl oder null,"t":"kurze Bezeichnung auf Deutsch"}]}
Nur Fristen und Termine, die wirklich im Brief stehen (auch berechnete wie „innerhalb eines Monats“ ab Briefdatum). Keine erfinden.`;
 let J=null;try{J=await kiFn.json(p,{max:1200,kind:'brief'})}catch(e){if(e&&e.code==='ki_abo'){it.axLim=Date.now()}else Hooks.err('axread',e)}delete axBusy[it.id];if(it.axLim&&!J){$();axShow(it);return}
 if(!J||typeof J!=='object'){it.axFail=Date.now();$();axShow(it);return}
 const fr=(Array.isArray(J.fr)?J.fr:[]).map(f=>({type:AX_TY.includes(f.type)?f.type:'Frist',d:/^\d{4}-\d\d-\d\d$/.test(f.d||'')?f.d:'',tm:/^\d\d:\d\d$/.test(f.tm||'')?f.tm:'',amt:isFinite(+f.amt)&&+f.amt>0?+f.amt:null,t:String(f.t||'').slice(0,80)})).filter(f=>f.d).slice(0,6);
 it.ax={at:Date.now(),sum:String(J.sum||'').slice(0,400),todo:String(J.todo||'').slice(0,300),act:AX_ACT.includes(J.act)?J.act:(fr.some(f=>f.type==='Zahlung')?'pay':'archive'),fr,tk:(it.ax&&it.ax.tk)||{}};
 it.axFail=0;it.axLim=0;axTasks(it);try{bsvQuiet()}catch{}$();axShow(it)}
/* deadlines → tasks in «Fristen» (one per date and type, linked to the letter) */
function axTasks(it){const A=it.ax;if(!A)return;g.tasks=g.tasks||[];const nm=brfNm(it)||brfName(it)||'';
 for(const f of A.fr){if(axDays(f.d)<0)continue;const key=f.type+'|'+f.d;if(A.tk[key]&&g.tasks.some(t=>t.id===A.tk[key]))continue;
  /* a paper letter already has its own task from letter-to-task.js (t.ml): same day → take that one, no double */
  const own=it.pap&&g.tasks.find(q=>q.ml===it.id&&q.due===f.d&&!q.brf);if(own){own.brf=it.id;own.src='brief';own.t=`${nm} · ${f.t||f.type}${f.amt?' '+axEur(f.amt):''}`.slice(0,120);A.tk[key]=own.id;continue}
  const t={id:V(),t:`${nm} · ${f.t||f.type}${f.amt?' '+axEur(f.amt):''}`.slice(0,120),due:f.d,prio:axDays(f.d)<=14?1:2,proj:'',done:!1,brf:it.id,src:'brief'};g.tasks.push(t);A.tk[key]=t.id}}
/* the calendar file: one event per deadline, alarms 7, 3 and 1 day before */
function axIcs(list){const esc=s=>String(s||'').replace(/[\\;,]/g,m0=>'\\'+m0).replace(/\n/g,'\\n'),stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Butler Docs//DE','CALSCALE:GREGORIAN'];
 for(const e of list){const d=e.d.replace(/-/g,''),uid=(e.id||V())+'@butlerx.de';L.push('BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+stamp);
  if(e.tm){const t=e.tm.replace(':','')+'00',end=String(+e.tm.slice(0,2)+1).padStart(2,'0')+e.tm.slice(3)+'00';L.push('DTSTART;TZID=Europe/Berlin:'+d+'T'+t,'DTEND;TZID=Europe/Berlin:'+d+'T'+end)}
  else{const n=new Date(Date.parse(e.d+'T12:00:00')+864e5),d2=n.getFullYear()+String(n.getMonth()+1).padStart(2,'0')+String(n.getDate()).padStart(2,'0');L.push('DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+d2)}
  L.push('SUMMARY:'+esc(e.title),'DESCRIPTION:'+esc(e.desc||'Butler Docs'));for(const n of[7,3,1])L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc(e.title),'TRIGGER:-P'+n+'D','END:VALARM');L.push('END:VEVENT')}
 L.push('END:VCALENDAR');return L.join('\r\n')}
async function axCal(list,name){if(!list.length)return;const f=new File([axIcs(list)],(name||'Fristen')+'.ics',{type:'text/calendar'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch{}}const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
const axList=it=>(it.ax?it.ax.fr:[]).filter(f=>axDays(f.d)>=0).map(f=>({id:it.id+'-'+f.type+f.d,d:f.d,tm:f.tm,title:`${brfNm(it)||''}: ${f.t||f.type}${f.amt?' '+axEur(f.amt):''}`,desc:it.subj||''}));
/* --- the card on the letter --- */
function axCard(it){const A=it.ax;if(!A&&it.axLim&&typeof aboLimCard==='function')return aboLimCard(it);if(axBusy[it.id])return`<div class="brfsum axcard"><b>🎩 ${i(axt('read'))}</b></div>`;if(!A)return'';
 const acts=[A.act].concat(AX_ACT.filter(a=>a!==A.act&&(a!=='pay'||A.fr.some(f=>f.amt)||A.act==='pay')&&(a!=='appointment'||A.fr.some(f=>f.type==='Termin')))).slice(0,5);
 const pay=A.fr.find(f=>f.amt);const main=acts[0]==='pay'&&pay?`${axt('pay')} · ${axEur(pay.amt)}`:axt(acts[0]);
 const fr=A.fr.slice().sort((a,b)=>a.d.localeCompare(b.d)).map(f=>{const n=axDays(f.d);return`<div class="axfr${n<0?' gone':''}"><span class="axic">${AX_IC[f.type]||'⏰'}</span><span class="axft"><b>${i(f.t||axt('t_'+f.type))}</b><small>${i(axDE(f.d))}${f.tm?' · '+i(f.tm):''}${f.amt?` · <em>${i(axEur(f.amt))}</em>`:''}</small></span><span class="axdl${n>=0&&n<=14?' red':''}">${i(n<0?axt('over'):n===0?axt('today'):axt('inD',{n}))}</span></div>`}).join('');
 return`<div class="brfsum axcard"><b class="axh">🎩 ${i(axt('sum'))}</b><p class="axsum">${i(A.sum||brfSumOf(it))}</p>${A.todo?`<p class="axtodo"><b>${i(axt('todo'))}:</b> ${i(A.todo)}</p>`:''}
 <button type="button" class="axmain" data-act="axdo" data-id="${i(it.id)}" data-a="${acts[0]}">${i(main)}</button><div class="axacts">${acts.slice(1).map(a=>`<button type="button" class="axb" data-act="axdo" data-id="${i(it.id)}" data-a="${a}">${i(axt(a))}</button>`).join('')}</div></div>
 ${A.fr.length?`<div class="brfsum axfrs"><b class="axh">⏰ ${i(axt('frH'))} · ${A.fr.length}</b>${fr}${A.fr.some(f=>axDays(f.d)>=0)?`<p class="axok">${i(axt('inFr'))}</p><div class="axacts"><button type="button" class="axb p" data-act="axcal" data-id="${i(it.id)}">${i(axt('allCal'))}</button><button type="button" class="axb" data-act="axagain" data-id="${i(it.id)}">${i(axt('again'))}</button></div>`:''}</div>`:''}`}
Hooks.on('screen',h=>{try{if(typeof h!=='string'||m.route!=='brfo'||h.includes('axcard'))return h;const it=brfD().items.find(q=>q.id===m.brfId);if(!it||it.bad||it.mine)return h;
 if(!it.ax&&!axBusy[it.id]&&!(it.axLim&&typeof aboBlocked==='function'&&aboBlocked('brief'))&&!(it.axFail&&Date.now()-it.axFail<6e5)&&typeof kiReady==='function'&&kiReady())setTimeout(()=>axRead(it),50);
 const card=axCard(it);if(!card)return h;const rx=/<div class="brfsum">[\s\S]*?<\/p>(?:<p class="brffacts">[\s\S]*?<\/p>)?<\/div>/;
 if(rx.test(h))return h.replace(rx,card);return h.replace('<div class="brfcard brfbody">','<div class="brfcard brfbody">'+card)}catch(e){Hooks.err('axscreen',e)}return h});
/* --- actions --- */
Hooks.act('axcal',d=>{const it=axItem(d.id||m.brfId);if(it)axCal(axList(it),(brfNm(it)||'Brief').replace(/[^\p{L}\p{N} _-]+/gu,'').slice(0,40)||'Fristen')});
Hooks.act('axagain',d=>{const it=axItem(d.id||m.brfId);if(it)axRead(it,1)});
Hooks.act('axdo',d=>{const it=axItem(d.id||m.brfId);if(!it)return;const a=d.a;
 if(a==='pay'){try{brfPaySheet(it)}catch(e){Hooks.err('axpay',e)}return}
 if(a==='appointment'){try{brfCalSheet(it)}catch{axCal(axList(it),'Termin')}return}
 if(a==='archive'){try{if(typeof mkPickSheet==='function'){mkPickSheet(M=>mkFileTo(it.pap?'m':'b',it.id,M));return}}catch{}if(!it.pap)try{brfFoldSheet(it)}catch(e){Hooks.err('axarch',e)}return}
 axDraft(it,a)});
async function axDraft(it,kind){if(typeof kiReady!=='function'||!kiReady()){T(axt('fail'));return}
 H(axt('draftT'),`<p class="axwait">🎩 ${i(axt('drafting'))}</p>`,()=>{});let u={};try{u=n5()}catch{}
 let txt='';try{txt=(await brfFull(it))||''}catch{}txt=String(txt||it.text||'').slice(0,5000);
 const what={cancel:'eine Kündigung (fristgerecht, ggf. Sonderkündigung wenn der Brief einen Grund gibt)',dispute:'einen Widerspruch (sachlich, mit Bitte um Überprüfung)',reply:'eine kurze sachliche Antwort'}[kind]||'eine Antwort';
 const me={name:[u.first||(g.me||{}).first,u.last||(g.me||{}).last].filter(Boolean).join(' ')||u.name||'',street:u.street||'',city:[u.zip,u.city].filter(Boolean).join(' '),email:(brfD().addr||'')};
 const p=`Schreibe auf Deutsch ${what} an ${brfName(it)} als Antwort auf diesen Brief (Betreff: ${it.subj||''}):\n---\n${txt}\n---\nAbsender: ${me.name}, ${me.street}, ${me.city}. Übernimm Vertrags-/Kunden-/Aktennummern aus dem Brief. Höflich, kurz, korrekt. Antworte NUR mit JSON {"subj":"Betreff","body":"vollständiger Brieftext mit Anrede und Grußformel und Name des Absenders"}.`;
 let J=null;try{J=await kiFn.json(p,{max:1400,kind:'draft'})}catch(e){if(!(e&&e.code==='ki_abo'))Hooks.err('axdraft',e)}
 const sh=document.querySelector('.sheet:last-of-type, .dtsheet:last-of-type');if(!J||!J.body){if(sh){m.sheet=null;sh.remove()}T(axt('fail'));return}
 const subj=String(J.subj||('Re: '+(it.subj||''))).slice(0,160),body=String(J.body).slice(0,4000);g.drafts=g.drafts||[];const dr={id:V(),to:it.from||'',subj,text:body,at:Date.now(),sent:!1,brf:it.id,kind};g.drafts.unshift(dr);g.drafts=g.drafts.slice(0,40);$();
 if(sh){m.sheet=null;sh.remove()}axDraftSheet(it,dr)}
function axMark(text){let s=i(text);const V2=(piiLast||[]).filter(x=>x&&x.length>=3).sort((a,b)=>b.length-a.length);for(const val of V2){const e=i(val);if(e&&s.includes(e))s=s.split(e).join(`<mark class="axpii">${e}</mark>`)}return s}
function axDraftSheet(it,dr){H(dr.subj,`<div class="axmeta">${i(axt('to'))}: ${i(brfName(it))}${dr.to?' &lt;'+i(dr.to)+'&gt;':''}</div>${dr.said?`<p class="axsaid">🎤 ${i(pct('said'))}: „${i(dr.said)}“</p>`:''}<div class="dhcard axbody">${axMark(dr.text)}</div>
 ${(piiLast||[]).length?`<div class="dhcard axsafe"><b>🛡 ${i(axt('safe'))}</b><small>${i(axt('safeS'))}</small></div>`:''}
 <div class="axacts"><button type="button" class="axb" data-x="edit" data-keep="1">${i(axt('edit'))}</button><button type="button" class="axb" data-x="copy" data-keep="1">${i(axt('copy'))}</button></div>
 <div class="axacts"><button type="button" class="axb p" data-x="mail" data-keep="1">${i(axt('mail'))}</button><button type="button" class="axb" disabled>${i(axt('soon'))}</button></div><p class="axhint">${i(axt('hint'))}</p>`,el=>{
 el.addEventListener('click',async e=>{const b=e.target.closest('[data-x]');if(!b)return;const x2=b.dataset.x;const body=el.querySelector('.axbody');
  if(x2==='edit'){if(body.tagName!=='TEXTAREA'){const ta=document.createElement('textarea');ta.className='field axbody axta';ta.value=dr.text;ta.oninput=()=>{dr.text=ta.value;$()};body.replaceWith(ta);ta.focus()}return}
  if(x2==='copy'){try{await navigator.clipboard.writeText(dr.subj+'\n\n'+dr.text);T(axt('copied'))}catch{T('✕')}return}
  if(x2==='mail'){dr.sent=!0;dr.at=Date.now();$();if(m.route==='pc')setTimeout(()=>{el.remove();v()},400);const a=document.createElement('a');a.href='mailto:'+encodeURIComponent(dr.to||'').replace('%40','@')+'?subject='+encodeURIComponent(dr.subj)+'&body='+encodeURIComponent(dr.text);a.target='_top';document.body.appendChild(a);a.click();a.remove()}})})}
/* --- «Fristen»: new from your letters --- */
Hooks.on('render',()=>{try{if(m.route!=='dsrok')return;const sc=document.querySelector('.screen');if(!sc||sc.querySelector('.axnews'))return;
 const L=(g.tasks||[]).filter(t=>t.src==='brief'&&!t.done&&t.due&&axDays(t.due)>=0).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5);if(!L.length)return;
 const c=document.createElement('div');c.className='dhcard axnews';c.innerHTML=`<b class="axh">✉ ${i(axt('news'))}</b>${L.map(t=>{const it=axItem(t.brf),n=axDays(t.due);return`<button type="button" class="axfr" data-act="axopen" data-id="${i(t.brf||'')}"><span class="axic">⏰</span><span class="axft"><b>${i(t.t)}</b><small>${it&&it.at?i(axt('fromL',{d:axDE(new Date(it.at).toISOString().slice(0,10))})):''} · 🔔 7·3·1</small></span><span class="axdl${n<=14?' red':''}">${i(axDE(t.due).slice(0,6))}</span></button>`}).join('')}<div class="axacts"><button type="button" class="axb p" data-act="axcalall">${i(axt('allCal'))}</button></div>`;
 const lab=[...sc.querySelectorAll('div,h2,h3,p,span,b')].find(e=>!e.children.length&&e.textContent.trim().length>2&&getComputedStyle(e).textTransform==='uppercase'&&!e.closest('.axnews,button,header'));let at=lab;while(at&&at.parentElement&&at.parentElement!==sc&&!at.parentElement.querySelector(':scope>button,:scope>.dhcard'))at=at.parentElement;if(at&&at!==sc)at.before(c);else sc.appendChild(c)}catch(e){Hooks.err('axnews',e)}});
Hooks.act('axopen',d=>{if(!d.id)return;const it=axItem(d.id);if(it&&it.pap){xl(d.id);return}m.brfId=d.id;R('brfo')});
Hooks.act('axcalall',()=>{const L=[];for(const it of brfD().items)if(it.ax)L.push(...axList(it));for(const a of(g.mail||[]))if(a&&a.ax)L.push(...axList(axPap(a)));axCal(L,'Fristen')});
Hooks.css('docs-brief-aktion',`.axcard{padding:14px 15px!important}.axh{display:block;font-size:12px!important;letter-spacing:.12em;text-transform:uppercase;color:#A8842F;margin-bottom:6px}
.axsum{font-size:16.5px!important;font-weight:600;line-height:1.4;margin:0 0 10px!important}.axtodo{background:#FFF6DC;color:#5a4108;border-radius:13px;padding:9px 11px;font-size:14.5px;margin:0 0 10px!important}
.axmain{width:100%;display:block;text-align:center!important;justify-content:center;border:0;border-radius:15px;padding:13px;font-family:inherit!important;font-weight:800!important;font-size:16px!important;background:linear-gradient(180deg,#F3DE9F,#E2BC5C);color:#3b2a00;box-shadow:0 2px 8px rgba(160,120,20,.25)}
.axacts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.axb{border:0;border-radius:13px;padding:9px 12px;font-family:inherit!important;font-weight:700!important;font-size:14px!important;background:color-mix(in srgb,var(--green,#1F7A5A) 11%,#fff);color:var(--green,#1F7A5A)}.axb.p{background:var(--green,#1F7A5A);color:#fff}.axb[disabled]{opacity:.45}
.axfrs{padding:14px 15px!important;margin-top:10px!important}.axfr{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(0,0,0,.06);width:100%;border-left:0;border-right:0;border-top:0;background:none;text-align:left;color:inherit;font:inherit}.axfr.gone{opacity:.45}
.axic{font-size:19px;width:24px;text-align:center}.axft{flex:1;display:flex;flex-direction:column;min-width:0}.axft b{font-size:15px}.axft small{opacity:.7}.axft em{font-style:normal;font-weight:800;opacity:1}
.axdl{font-size:12px;font-weight:800;border-radius:99px;padding:3px 8px;background:#ECEBE6;color:#55605a;white-space:nowrap}.axdl.red{background:#FBE3DE;color:#A2372A}.axok{font-size:13px;color:var(--green,#1F7A5A);margin:8px 0 0!important}
.axnews{padding:14px 15px!important;margin:0 0 12px!important;text-align:left}.axmeta{font-size:13.5px;opacity:.7;margin:0 0 8px}.axbody{padding:14px!important;font-size:14.5px;line-height:1.45;white-space:pre-wrap;text-align:left;width:100%;box-sizing:border-box}.axta{min-height:300px!important;height:300px!important;font:inherit}
mark.axpii{background:#DDEFE3;color:inherit;border-radius:4px;padding:0 2px}.axsafe{box-sizing:border-box;width:100%;padding:12px 14px!important;margin:10px 0!important;text-align:left}.axsafe b{display:block}.axsafe small{display:block;opacity:.75;font-size:13px;hyphens:none}.axhint{font-size:12px;opacity:.6;margin:10px 0 0}.axwait{text-align:center;padding:30px 0}`);
/* ===== v172: paper letters — the same card on top of the letter sheet =====
   No text yet (only a photo)? The letter is read on the phone first (Tesseract, scOcr); sender, date, reference and
   deadline are filled in from it. Only when that finds nothing does Butler offer to send the PHOTO, and asks before (fotoAsk). */
const AX_P={ocr:['Butler читает фото на телефоне …','Butler liest das Foto auf dem Telefon …','Butler is reading the photo on the phone …'],
 noT:['Текст на фото не распознан.','Der Text auf dem Foto war nicht lesbar.','The text in the photo could not be read.'],foto:['Дать ИИ прочитать фото','Foto von der KI lesen lassen','Let the AI read the photo']};
async function axPapText(it){const a=it.raw;if((a.text||'').trim().length>=40||a.axOcr||!a.doc)return;const d=qe(a.doc);if(!d)return;
 let t='';try{t=(await vl(d))||''}catch{}
 if(t.trim().length<40&&(d.pages||[]).length){axBusy['o'+a.id]=1;axShow(it);try{const cvs=[];for(const p of d.pages.slice(0,4)){const u=await Ds(p);if(!u)continue;const im=await z1(u),w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=Math.min(1,2200/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cvs.push(c)}
   if(cvs.length)t=(await Hooks.scOcr(cvs)).map(o=>o.text).join('\n\n').trim()}catch(e){Hooks.err('axocr',e)}delete axBusy['o'+a.id]}
 a.axOcr=1;if(t.trim().length>=40){a.text=t.slice(0,2e4);try{const c=BK(a.text);for(const k of['from','ref','date','due','amount','appt'])if(!a[k]&&c[k]){a[k]=c[k];if(k==='due')a.dueA=c.dueA}if(!(a.kinds||[]).length)a.kinds=c.kinds;if(!(a.req||[]).length)a.req=c.req}catch{}
  try{Fa.text[d.id]=a.text;Km(d.id);d.hasText=!0}catch{}}$()}
async function axPapGo(it){if(axBusy['g'+it.id])return;axBusy['g'+it.id]=1;try{await axPapText(it);const w=axPap(it.raw);if((w.text||'').trim().length>=40)await axRead(w);else axShow(w)}finally{delete axBusy['g'+it.id]}}
function axPapCard(it){if(axBusy['o'+it.id])return`<div class="brfsum axcard"><b>🎩 ${i(cv5n(AX_P.ocr))}</b></div>`;const c=it.axLimOk&&!it.ax?'':axCard(it);if(c)return c;
 if(it.axOcr&&(it.text||'').trim().length<40&&it.raw.doc)return`<div class="brfsum axcard"><p class="axtodo">${i(cv5n(AX_P.noT))}</p><button type="button" class="axmain" data-act="axfoto" data-id="${i(it.id)}">${i(cv5n(AX_P.foto))}</button></div>`;return''}
Hooks.act('axfoto',async d=>{const it=axItem(d.id);if(!it||!it.pap)return;const dc=qe(it.raw.doc);if(!dc||!(await fotoAsk())){xl(it.id);return}T(axt('read'));
 try{const imgs=[];for(const p of(dc.pages||[]).slice(0,4)){const u=await Ds(p);if(u)imgs.push(await(await fetch(u)).blob())}
  const J=await kiFn.json('Lies den Brief auf den Bildern vollständig ab. Antworte NUR mit JSON {"text":"der ganze Brieftext"}',{images:imgs,max:2500,kind:'ask',fotoOk:1});const t=String(J&&J.text||'').trim();
  if(t.length>=40){it.raw.text=t.slice(0,2e4);try{const c=BK(t);for(const k of['from','ref','date','due'])if(!it.raw[k]&&c[k])it.raw[k]=c[k]}catch{}$();xl(it.id)}else{T(axt('fail'));xl(it.id)}}catch(e){if(!(e&&e.code==='ki_abo')){Hooks.err('axfoto',e);T(axt('fail'))}}});
{const _xl=xl;xl=function(e){const r=_xl.apply(this,arguments);try{const a=J1(e),el=document.querySelector('.dtsheet .mlv');if(!a||!el||a.brf)return r;el.dataset.axid=a.id;const it=axPap(a),ki=typeof kiReady==='function'&&kiReady();
  if(ki&&a.status!=='done'&&!it.ax&&!axBusy[a.id]&&!axBusy['g'+a.id]&&!it.axLimOk&&!(it.axLim&&typeof aboBlocked==='function'&&aboBlocked('brief'))&&!(it.axFail&&Date.now()-it.axFail<6e5)&&!(it.axOcr&&(it.text||'').trim().length<40))setTimeout(()=>axPapGo(it),60);
  const c=ki||it.ax?axPapCard(it):'';if(c){const d=document.createElement('div');d.className='axpap';d.innerHTML=c;const due=el.querySelector('.mldue');if(due&&it.ax&&it.ax.fr.length)due.replaceWith(d);else el.prepend(d);
   d.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b||!L[b.dataset.act])return;ev.stopPropagation();ev.preventDefault();L[b.dataset.act](b.dataset,b,ev)})}}catch(er){Hooks.err('axpap',er)}return r}}
Hooks.css('docs-brief-papier',`.axpap{text-align:left;margin:0 0 12px}.axpap .brfsum{background:#fff;border:1.5px solid rgba(0,0,0,.07)!important;border-radius:18px}.axpap .axsum{max-width:none!important;text-wrap:wrap!important}`);
