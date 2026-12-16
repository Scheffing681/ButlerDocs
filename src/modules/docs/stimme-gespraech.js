/* ===== Butler Docs: talk to Butler like to a person (v159) =====
   Tap B → speak → Butler (the AI) acts and answers aloud → listens again by itself, until «Danke, fertig» or ✕.
   · the voice screen stays open as a conversation (your words and Butler's answers as bubbles);
   · areas Butler opens are opened behind it; when you then say nothing, the screen closes and shows the area;
   · dictation: «Neuer Kontakt …», «Notiz …», «Aufgabe …» – contacts are shown as a card to confirm first;
   · letters: search, read the newest, delete (delete always asks «Ja / Nein» first, by voice or button);
   · if the phone refuses to start the microphone by itself, one calm «tap the circle» instead of the keyboard. */
const BXC_S={hint:['Скажите, например: «Открой календарь», «Новая задача …», «Покажи письма от AOK»','Sagen Sie z. B.: „Öffne meinen Kalender“, „Neue Aufgabe …“, „Zeig Briefe von der AOK“','Say e.g.: “Open my calendar”, “New task …”, “Show letters from AOK”'],
 again:['Слушаю снова …','Ich höre wieder zu …','Listening again …'],end:['«Спасибо, всё» или ✕ — закончить','„Danke, fertig“ oder ✕ beendet','“Thanks, done” or ✕ ends'],tapGo:['Нажмите на круг, чтобы говорить дальше','Tippen Sie auf den Kreis, um weiterzusprechen','Tap the circle to keep talking'],
 opened:['✓ Открыто: %a','✓ Geöffnet: %a','✓ Opened: %a'],think:['Думаю …','Ich überlege …','Thinking …'],yes:['Да','Ja','Yes'],no:['Нет','Nein','No'],
 sayYN:['Скажите «да» или «нет».','Sagen Sie „Ja“ oder „Nein“.','Say “yes” or “no”.'],done2:['Готово.','Erledigt.','Done.'],cancel:['Отменено.','Abgebrochen.','Cancelled.'],
 kT:['Новый контакт – проверьте','Neuer Kontakt – bitte prüfen','New contact – please check'],kQ:['Сохранить контакт %n?','Soll ich %n so speichern?','Shall I save %n like this?'],
 dT:['Удалить письмо?','Brief löschen?','Delete letter?'],dQ:['Удалить письмо «%s» от %f?','Den Brief „%s“ von %f löschen?','Delete the letter “%s” from %f?'],
 nm:['Имя','Name','Name'],ro:['Кто','Art','Role'],ph:['Телефон','Telefon','Phone'],em:['E-mail','E-Mail','E-mail'],
 voiceOn:['Ответы вслух: вкл.','Antworten laut: an','Answers aloud: on'],voiceOff:['Ответы вслух: выкл.','Antworten laut: aus','Answers aloud: off']};
const bxct=(k,o)=>{let s=cv5n(BXC_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const BXC_STOP=/^(danke[,!]?\s*)?(fertig|stopp?|ende|schluss|tschüss|das war'?s|danke)[.!]?$|^(спасибо[,!]?\s*)?(всё|все|хватит|стоп|готово|спасибо)[.!]?$|^(thanks[,!]?\s*)?(done|stop|that'?s all|thanks)[.!]?$/i;
const BXC_YES=/^(ja|jawohl|jo|ok(ay)?|genau|klar|mach( das)?|bitte|да|ага|конечно|yes|yep|sure)\b/i,BXC_NO=/^(nein|nee|nö|abbrechen|lieber nicht|нет|не надо|отмена|no|nope|cancel)\b/i;
let bxcPend=null,bxcOpened='',bxcConv=0;
function bxcChat(){const w=bxvEl;if(!w)return null;let c=w.querySelector('.bxcchat');if(!c){c=document.createElement('div');c.className='bxcchat';w.querySelector('.bxvtop').after(c)}w.classList.add('bxcon');return c}
function bxcAdd(cls,html){const c=bxcChat();if(!c)return null;const d=document.createElement('div');d.className='bxcb '+cls;d.innerHTML=html;c.appendChild(d);while(c.children.length>8)c.firstChild.remove();setTimeout(()=>{try{d.scrollIntoView({block:'end',behavior:'smooth'})}catch{}},30);return d}
function bxcState(txt,sub){const w=bxvEl;if(!w)return;const h=w.querySelector('.bxvh'),hint=w.querySelector('.bxvhint');if(h)h.textContent=txt;if(hint)hint.textContent=sub||''}
async function bxcSpoken(){for(let k=0;k<60;k++){try{if(!self.speechSynthesis||!speechSynthesis.speaking)break}catch{break}await new Promise(r=>setTimeout(r,250))}await new Promise(r=>setTimeout(r,300))}
function bxcListenAgain(){if(!bxvEl)return;window.bxcAuto=1;bxcState(bxct('again'),bxct('end'));try{bxvListen()}catch(e){Hooks.err('bxcagain',e)}}
/* called by the voice screen when a listening ended with nothing heard */
function bxcSilent(){if(!bxvEl||!bxcConv)return!1;if(bxcPend)return!1;if(bxcOpened){bxcOpened='';bxvClose();return!0}bxcState(bxct('tapGo'),bxct('end'));return!0}
/* ask Ja/Nein – in the voice screen by voice or button, otherwise in a sheet */
function bxcAsk(title,rows,question){return new Promise(res=>{const done=v2=>{if(!bxcPend)return;bxcPend=null;res(v2);if(card)card.querySelectorAll('button').forEach(b=>b.disabled=!0)};let card=null;
 if(bxvEl){card=bxcAdd('card',`<b>${i(title)}</b>${(rows||[]).map(([k,v2])=>`<div class="bxcf"><span>${i(k)}</span>${i(v2)}</div>`).join('')}<div class="bxcyn"><button type="button" data-y="0">${i(bxct('no'))}</button><button type="button" data-y="1" class="y">${i(bxct('yes'))}</button></div>`);
  card.addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(!b)return;try{bxvRec&&bxvRec.abort()}catch{}done(b.dataset.y==='1')});
  bxcPend={done};try{Cy(question+' '+bxct('sayYN'))}catch{}bxcSpoken().then(()=>{if(bxcPend)bxcListenAgain()});return}
 bxcPend={done};H(title,`<div class="brfw brfnf">${(rows||[]).map(([k,v2])=>`<p class="brfrule"><b>${i(k)}:</b> ${i(v2)}</p>`).join('')}<p class="brfrule">${i(question)}</p><div class="brfrowb"><button type="button" class="brfbtn s" data-y="0">${i(bxct('no'))}</button><button type="button" class="brfbtn p" data-y="1">${i(bxct('yes'))}</button></div></div>`,el=>{
  el.addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(!b)return;try{m.sheet=null;v()}catch{}done(b.dataset.y==='1')})})})}
/* the conversation */
const bxcOldGo=bxvGo;
bxvGo=async function(t){const w=bxvEl;if(!w)return;t=String(t||'').trim();if(!t)return;
 if(bxcPend){if(BXC_YES.test(t)){bxcAdd('me',i(t));return bxcPend.done(!0)}if(BXC_NO.test(t)){bxcAdd('me',i(t));return bxcPend.done(!1)}bxcAdd('me',i(t));bxcState(bxct('sayYN'),'');try{Cy(bxct('sayYN'))}catch{}await bxcSpoken();return bxcListenAgain()}
 if(BXC_STOP.test(t.replace(/\s+/g,' '))){bxvClose();return}
 let r=null;try{r=bxmCmd(t.replace(/[.!]+$/,''))}catch{}if(r&&r.run&&/Mappe|папк|подборк|folder|Folder/i.test(r.msg+' '+t))return bxcOldGo(t);
 bxcConv=1;w.querySelector('.bxvin').hidden=!0;w.querySelector('.bxvorb').classList.remove('on');const q=w.querySelector('.bxvq');if(q)q.hidden=!0;
 bxcAdd('me',i(t));const th=bxcAdd('bot think',i(bxct('think')));bxcState(bxct('think'),'');
 const n0=g.chat.length;if(m.route!=='concierge'&&!/^(brfo|brfr)$/.test(m.route))R('concierge');
 try{await gu(t)}catch(e){Hooks.err('bxcgu',e)}if(!bxvEl)return;
 const last=g.chat.length>n0?g.chat[g.chat.length-1]:null;th&&th.remove();
 if(last&&last.r==='bot'){const op=(last.acts||[]).filter(a=>a.open);bxcAdd('bot',i(last.t||'✓')+(op.length?`<div class="bxcok">${i(bxct('opened',{a:op.map(a=>a.l).join(', ')}))}</div>`:''));if(op.length)bxcOpened=op[0].id}
 await bxcSpoken();if(bxvEl)bxcListenAgain()};
/* the voice screen: a speaker switch, a general hint, conversation styles */
/* the voice screen opens outside a render – mark it right after it opens */
{const _open=bxvOpen;bxvOpen=function(){_open.apply(this,arguments);try{Hooks.run&&0}catch{}setTimeout(()=>{try{const w=bxvEl;if(!w||w.dataset.bxc)return;w.dataset.bxc=1;bxcConv=0;bxcOpened='';bxcPend=null;const hint=w.querySelector('.bxvhint');if(hint)hint.textContent=bxct('hint');
 const sp=w.querySelector('.bxvtop span:last-child');if(sp)sp.outerHTML=`<button type="button" class="bxvx bxcsp" data-c="sp" aria-label="voice">${g.voice===!1?'🔇':'🔊'}</button>`;
 w.addEventListener('click',e=>{const b=e.target.closest('[data-c=sp]');if(!b)return;g.voice=g.voice===!1?!0:!1;$();b.textContent=g.voice===!1?'🔇':'🔊';try{if(g.voice===!1)speechSynthesis.cancel()}catch{}T(g.voice===!1?bxct('voiceOff'):bxct('voiceOn'))})}catch(e){Hooks.err('bxcui',e)}},0)}}
{const _close=bxvClose;bxvClose=function(){if(bxcPend){const p=bxcPend;bxcPend=null;try{p.done&&p.done(!1)}catch{}}bxcConv=0;window.bxcAuto=0;try{speechSynthesis.cancel()}catch{}return _close.apply(this,arguments)}}
/* more tools for the AI: contacts, letters */
{const _is=is;is=function(s){const L=_is(s);try{L.push(
 {name:'add_contact',description:'Neuen Kontakt anlegen (Name, Art/Rolle z. B. Hausarzt, Telefon, E-Mail). Der Nutzer bestätigt vorher.',inputSchema:{type:'object',properties:{name:{type:'string'},role:{type:'string',description:'z. B. Hausarzt, Steuerberater'},phone:{type:'string'},email:{type:'string'}},required:['name']},
  execute:async a=>{const nm=String(a.name||'').trim();if(!nm)throw new Error('Name fehlt');const rows=[[bxct('nm'),nm]];if(a.role)rows.push([bxct('ro'),a.role]);if(a.phone)rows.push([bxct('ph'),a.phone]);if(a.email)rows.push([bxct('em'),a.email]);
   if(!await bxcAsk(bxct('kT'),rows,bxct('kQ',{n:nm})))return'abgebrochen – nicht gespeichert';Va();const P=nm.split(/\s+/),last=P.length>1?P.pop():'';
   g.contacts.push({id:V(),v2:1,first:P.join(' '),last,name:nm,role:String(a.role||''),phone:String(a.phone||''),email:String(a.email||''),cat:/arzt|ärzt|praxis|doktor|dr\.|zahn|врач|доктор/i.test(nm+' '+(a.role||''))?'med':'other',imp:'n',status:'active',notes:[],hist:[],files:[]});try{brfKp=null}catch{}$();s.push({l:nm,id:'people',open:!0});return'ok'}},
 {name:'letters_search',description:'Post (E-Mail-Briefe) öffnen und nach Absender oder Wort filtern.',inputSchema:{type:'object',properties:{query:{type:'string'}}},
  execute:a=>{const qq=String(a.query||'').trim();m.brfF='in';m.brfSub='';m.brfQ=qq;m.brfQOn=!!qq;s.push({l:'Post'+(qq?' · '+qq:''),id:'post',open:!0});const n=brfD().items.filter(it=>!qq||brfQs(it.fromN,it.from,it.subj,it.text).includes(brfLow(qq))).length;return'ok – '+n+' Briefe gefunden'}},
 {name:'letter_read',description:'Den neuesten Brief (oder den passenden zu einem Suchwort) lesen: Absender, Betreff, Text. Danach dem Nutzer kurz sagen, worum es geht.',inputSchema:{type:'object',properties:{query:{type:'string'}}},
  execute:a=>{const qq=brfLow(a.query||''),L=brfD().items.filter(it=>!it.bad&&(!qq||brfQs(it.fromN,it.from,it.subj,it.text).includes(qq))).sort((x,y)=>(y.at||0)-(x.at||0));const it=L[0];if(!it)return'kein passender Brief';
   it.read=1;it.readAt=it.readAt||Date.now();m.brfId=it.id;$();s.push({l:it.subj||brfName(it),id:'brfo',open:!0});return JSON.stringify({von:brfName(it),betreff:it.subj,datum:new Date(it.at||0).toLocaleDateString('de-DE'),frist:it.due||'',betrag:it.amt||'',text:brfSig(it.text).body.slice(0,1500)})}},
 {name:'letter_delete',description:'Einen Brief löschen (fragt den Nutzer vorher).',inputSchema:{type:'object',properties:{query:{type:'string',description:'Absender oder Betreff'}},required:['query']},
  execute:async a=>{const qq=brfLow(a.query||''),L=brfD().items.filter(it=>brfQs(it.fromN,it.from,it.subj).includes(qq)).sort((x,y)=>(y.at||0)-(x.at||0)),it=L[0];if(!it)return'kein passender Brief';
   if(!await bxcAsk(bxct('dT'),[[brfT('from'),brfName(it)],[brfT('subjL'),it.subj||'—']],bxct('dQ',{s:it.subj||'',f:brfName(it)})))return'abgebrochen – nicht gelöscht';brfDropKeys(['b:'+it.id]);return'ok – gelöscht'}}
 )}catch(e){Hooks.err('bxctools',e)}return L}}
/* the area ids «post» and «brfo» open through the usual way */
{const _qi=qi;qi=function(id){if(id==='post'||id==='brfo'){R(id);return}return _qi.apply(this,arguments)}}
Hooks.css('stimme-gespraech',`.bxv.bxcon{justify-content:flex-start}.bxv.bxcon .bxvorb{width:92px;height:92px;margin:8px 0 2px}.bxv.bxcon .bxvorb svg{width:34px;height:34px}.bxv.bxcon .bxvh{font-size:19px}
.bxcchat{width:100%;max-width:400px;display:flex;flex-direction:column;gap:8px;margin-top:6px;max-height:46vh;overflow:auto}
.bxcb{max-width:86%;border-radius:18px;padding:10px 13px;font-size:15px;line-height:1.42;white-space:pre-wrap;animation:bxvin .3s ease-out both}
.bxcb.me{align-self:flex-end;background:#F4F1EA;color:#1E3A2B}.bxcb.bot{align-self:flex-start;background:rgba(0,0,0,.28);color:#fff}.bxcb.think{opacity:.7;font-style:italic}
.bxcok{margin-top:8px;background:#fff;color:#1F6B47;border-radius:12px;padding:7px 10px;font-weight:700;font-size:13.5px}
.bxcb.card{align-self:stretch;max-width:none;background:#fff;color:#1E3A2B;border-radius:20px;padding:13px}.bxcb.card b{display:block;font-size:16px;margin-bottom:6px}
.bxcf{display:flex;justify-content:space-between;gap:10px;border-top:1px solid #EEF1EE;padding:7px 0;font-size:14.5px}.bxcf span{color:#6A7782}
.bxcyn{display:flex;gap:10px;margin-top:10px}.bxcyn button{flex:1;text-align:center;justify-content:center;display:flex;align-items:center;border:0;border-radius:16px;padding:14px 0;font:800 17px var(--body,inherit);background:#EEF1EE;color:#1E3A2B}.bxcyn button.y{background:#2E7D52;color:#fff}.bxcyn button:disabled{opacity:.5}
.bxcsp{font-size:17px;display:grid;place-items:center}`);

/* ===== v160: places map · open by voice · back · undo · context · chips · typed stays typed · language · e-mail draft ===== */
const BXC2={lang:['Язык распознавания','Sprache der Erkennung','Recognition language'],which:['Что именно открыть?','Was genau soll ich öffnen?','What exactly shall I open?'],
 back:['Назад','Zurück','Back'],undoN:['Нечего отменять','Nichts zum Rückgängigmachen','Nothing to undo'],undoD:['Отменено: %a','Rückgängig: %a','Undone: %a'],
 mail:['✉ Открыть в почте','✉ In Mail öffnen','✉ Open in Mail'],mailT:['Письмо готово – проверьте и нажмите «Отправить» в почте','Brief fertig – prüfen und in Mail auf „Senden“ tippen','Letter ready – check it and tap “Send” in Mail'],
 today:['Сегодня: %n новых писем, %f сроков на сегодня–завтра, %c встреч.','Heute: %n neue Briefe, %f Fristen bis morgen, %c Termine.','Today: %n new letters, %f deadlines until tomorrow, %c appointments.'],
 saved:['Сохранено','Gespeichert','Saved'],frist:['Срок','Frist','Deadline'],answer:['Ответить','Antworten','Reply'],remind:['Напомнить','Erinnerung','Reminder'],cal:['Календарь','Kalender','Calendar'],call:['Позвонить','Anrufen','Call'],open:['Открыть','Öffnen','Open']};
const bxc2=(k,o)=>{let s=cv5n(BXC2[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
/* --- the places: main screens and the 15 life areas, with words in all languages --- */
const BXP_MAIN=[['home','Start',['start','startseite','главн','домой','home','anasayfa','strona główna','accueil','inicio']],['archive','Dokumente',['dokument','документ','documents','belge','dokumenty','papiere','бумаг','архив','archiv']],
 ['fristen','Fristen',['frist','срок','deadline','termine frist']],['mycal','Kalender',['kalender','календар','calendar','takvim','kalendarz','calendrier','calendario']],['tasks','Aufgaben',['aufgabe','задач','task','to-do','todo','görev','zadani','tâche','tarea','дела']],
 ['people','Kontakte',['kontakt','контакт','contact','kişi','telefonbuch','адресн']],['post','Post',['post','почт','письм','mail','e-mail','briefe','posteingang','inbox','eingang']],['fin','Finanzen',['finanz','финанс','деньг','finance','money','geld','ausgaben','расход']],
 ['notiz','Notizen',['notiz','замет','note','notes']],['dall','Mehr',['mehr','ещё','еще','more','меню','menu']],['profile','Profil','profil|профил|profile'.split('|')],['sc9','Scanner',['scanner','scannen','скан','scan']],['reminders','Erinnerungen','erinnerung|напомин|reminder|hatırlat'.split('|')]];
const BXP_AREA={pers:['persönlich','ausweis','pass','личн','паспорт','удостовер','identity','ausweise'],ges:['gesundheit','здоров','health','arzt','ärzt','врач','медиц','krank','sağlık'],arb:['arbeit','работ','job','work','gehalt','зарплат','iş'],
 fin:['finanz','bank','банк','финанс','konto','счёт','счет'],steu:['steuer','налог','tax','finanzamt','vergi'],vers:['versicherung','страх','insurance','sigorta','ubezpiec','assurance','seguro'],vtr:['vertr','договор','contract','sözleşme','umow'],
 immo:['wohn','immobil','квартир','жиль','дом','miete','аренд','housing','ev '],fz:['fahrzeug','auto','kfz','машин','авто','car','araç'],fam:['famil','семь','kinder','дети','ребен','aile'],beh:['behörd','amt','ämter','ведомств','госорг','authorit','jobcenter','ausländer'],
 vors:['vorsorge','vollmacht','testament','завещ','доверен','patientenverf'],bild:['bildung','schule','zeugnis','образован','школ','education','diplom','uni'],son:['sonstig','прочее','разное','other']};
const bxpNorm=t=>' '+String(t||'').toLowerCase().replace(/[^\p{L}\p{N} -]+/gu,' ').replace(/\s+/g,' ')+' ';
function bxpAll(){const L=BXP_MAIN.map(([r,n,w])=>({key:'r:'+r,r,label:(()=>{try{return ly6lab(r)||n}catch{return n}})()||n,words:w}));
 try{ZL_A.forEach(([k])=>L.push({key:'zl:'+k,zl:k,label:'📁 '+(()=>{try{return zlt('a_'+k)}catch{return k}})(),words:(BXP_AREA[k]||[]).concat([(()=>{try{return String(zlt('a_'+k)||'').toLowerCase()}catch{return''}})()])}))}catch{}return L}
function bxpList(){try{return bxpAll().map(p=>p.key.replace(/^r:|^zl:/,'')+' = '+p.label+(p.zl?' (Lebensbereich in Dokumente)':'')).join('; ')}catch{return''}}
function bxpFind(text){const T=bxpNorm(text),docs=/dokument|документ|document|papier|бумаг|ordner|папк/i.test(T),out=[];
 for(const p of bxpAll()){let sc=0;for(const w of p.words){const ww=String(w||'').toLowerCase().trim();if(ww.length>1&&T.includes(ww))sc=Math.max(sc,ww.length+2)}{const lb=String(p.label||'').replace('📁 ','').toLowerCase();if(lb&&T.includes(' '+lb))sc=Math.max(sc,lb.length+3)}if(!sc)continue;if(p.zl&&docs)sc+=5;if(p.r==='archive'&&out.some(x=>x.zl))sc-=4;out.push({...p,sc})}
 out.sort((a,b)=>b.sc-a.sc);if(docs&&out.some(x=>x.zl))return out.filter(x=>x.r!=='archive');return out}
function bxpGo(p){if(!p)return;try{if(p.zl){try{zlQ='';zlF='all';zlSort='new'}catch{}zlSel=p.zl;try{zlT='doc'}catch{}R('zla');return}if(p.r==='post'){m.brfF='in';m.brfSub='';R('post');return}try{if(ly6EXT[p.r]&&ly6EXT[p.r].open){ly6EXT[p.r].open();return}}catch{}qi(p.r)}catch(e){Hooks.err('bxpgo',e);try{R(p.r||'home')}catch{}}}
/* --- undo: remember what Butler created --- */
const bxcUndoL=[];
function bxcSnap(){const S={};for(const k of Object.keys(g)){if(Array.isArray(g[k]))S[k]=new Set(g[k])}return S}
const BXC_NOUNDO=/^(chat|hist|log|brf|seen|kiLog)$/;
function bxcDiff(S,label){const ch=[];for(const k of Object.keys(g)){if(BXC_NOUNDO.test(k)||!Array.isArray(g[k])||!S[k])continue;const add=g[k].filter(x=>!S[k].has(x));if(add.length&&add.length<4)ch.push({k,items:add})}if(ch.length)bxcUndoL.push({ch,label:label||ch[0].k});while(bxcUndoL.length>10)bxcUndoL.shift()}
function bxcUndo(){const u=bxcUndoL.pop();if(!u)return bxc2('undoN');for(const c of u.ch)if(Array.isArray(g[c.k]))g[c.k]=g[c.k].filter(x=>!c.items.includes(x));$();v();return bxc2('undoD',{a:u.label})}
/* --- context: what we are talking about --- */
const kiCtx={letter:'',contact:'',made:''};
function kiCtxText(){const P=[];try{const id=m.route==='brfo'||m.route==='brfr'?m.brfId:kiCtx.letter,it=id&&brfD().items.find(q=>q.id===id);if(it)P.push(`Aktueller Brief (gemeint mit „ihn/es/ihm/den Brief“): „${it.subj||''}“ von ${brfName(it)}`)}catch{}
 if(kiCtx.contact)P.push('Zuletzt genannter Kontakt: '+kiCtx.contact);if(kiCtx.made)P.push('Zuletzt angelegt: '+kiCtx.made);try{P.push('Bildschirm gerade: '+m.route)}catch{}return P.length?'Kontext: '+P.join(' · '):''}
const bxcCurLetter=q=>{const B=brfD(),qq=brfLow(q||'');if(qq){const L=B.items.filter(it=>brfQs(it.fromN,it.from,it.subj,(it.text||'').slice(0,800)).includes(qq)).sort((x,y)=>(y.at||0)-(x.at||0));if(L[0])return L[0]}
 const id=m.route==='brfo'||m.route==='brfr'?m.brfId:kiCtx.letter;return id&&B.items.find(x=>x.id===id)||null};
/* wrap every AI tool: remember what it created (undo) and what it touched (context) */
{const _is2=is;is=function(s){const L=_is2(s);return L.map(t=>({...t,execute:async a=>{const S=bxcSnap(),r=await t.execute(a);try{bxcDiff(S,(a&&(a.title||a.name||a.text||'').toString().slice(0,40))||t.name);if(/add_|create_|contact/.test(t.name))kiCtx.made=t.name+': '+((a&&(a.title||a.name))||'')}catch{}return r}}))}}
/* more tools */
{const _is3=is;is=function(s){const L=_is3(s);try{L.push(
 {name:'open_place',description:'Einen Bereich oder Lebensbereich öffnen (z. B. „Versicherungen“, „Kalender“, „Post“). place = id oder Name aus „Orte in der App“.',inputSchema:{type:'object',properties:{place:{type:'string'}},required:['place']},
  execute:a=>{const P=bxpAll(),id=String(a.place||'').trim(),ex=P.find(p=>p.key==='r:'+id||p.key==='zl:'+id||p.key===id),L=ex?[ex]:bxpFind(id);if(!L.length)return'Ort nicht gefunden';
   if(L.length>1&&L[1].sc>=L[0].sc){s.push(...L.slice(0,3).map(p=>({l:p.label,id:'@'+p.key})));return'mehrdeutig – der Nutzer wählt per Taste: '+L.slice(0,3).map(p=>p.label).join(' / ')}
   s.push({l:L[0].label,id:'@'+L[0].key,open:!0});return'ok – geöffnet: '+L[0].label}},
 {name:'email_compose',description:'Eine E-Mail vorbereiten (Empfänger = E-Mail oder Kontaktname, Betreff, Text). Der Nutzer sendet sie selbst in seiner Mail-App.',inputSchema:{type:'object',properties:{to:{type:'string'},subject:{type:'string'},body:{type:'string'}},required:['body']},
  execute:a=>{let to=String(a.to||'').trim();if(to&&!/@/.test(to)){try{const c=kpAll().find(x=>brfLow(x.n).includes(brfLow(to))&&x.mail);if(c){kiCtx.contact=c.n;to=c.mail}}catch{}}
   const subj=String(a.subject||'').slice(0,160),body=String(a.body||'').slice(0,1800);g.drafts=g.drafts||[];g.drafts.unshift({id:V(),to,subj,text:body,at:Date.now(),sent:!1});g.drafts=g.drafts.slice(0,30);$();
   s.push({l:bxc2('mail'),id:'mailto:'+encodeURIComponent(to).replace('%40','@')+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body)});return'Entwurf bereit (auch unter Post › Entwürfe). NICHT gesendet – der Nutzer tippt auf „In Mail öffnen“ und dann auf Senden.'}},
 {name:'letter_save',description:'Den aktuellen (oder gesuchten) Brief in Dokumente ablegen, optional in einen Lebensbereich (z. B. Gesundheit, Versicherungen).',inputSchema:{type:'object',properties:{query:{type:'string'},area:{type:'string'}}},
  execute:async a=>{const it=bxcCurLetter(a.query);if(!it)return'kein Brief gefunden';let zl='';if(a.area){const L=bxpFind(a.area).filter(p=>p.zl);if(L[0])zl=L[0].zl}
   await brfSave(it,zl?{zl}:{});kiCtx.letter=it.id;s.push({l:it.subj||brfName(it),id:'brfo'});return'ok – gespeichert in '+brfSavedName(it)}},
 {name:'letter_deadline',description:'Für den aktuellen (oder gesuchten) Brief eine Aufgabe mit Frist anlegen.',inputSchema:{type:'object',properties:{query:{type:'string'},due:{type:'string',description:'YYYY-MM-DD'}}},
  execute:a=>{const it=bxcCurLetter(a.query);if(!it)return'kein Brief gefunden';const t=L.find(x=>x.name==='add_task');if(!t)return'nicht möglich';kiCtx.letter=it.id;return t.execute({title:(it.subj||brfName(it)).slice(0,80),due:a.due||it.due||''})}},
 {name:'go_back',description:'Zurück zum vorherigen Bildschirm.',inputSchema:{type:'object',properties:{}},execute:()=>{s.push({l:bxc2('back'),id:'@back',open:!0});return'ok'}},
 {name:'undo_last',description:'Das zuletzt von Butler Angelegte rückgängig machen.',inputSchema:{type:'object',properties:{}},execute:()=>bxcUndo()}
 )}catch(e){Hooks.err('bxctools2',e)}return L}}
/* the letter tools remember the letter they used */
{const _is4=is;is=function(s){const L=_is4(s);return L.map(t=>/^letter_/.test(t.name)?{...t,execute:async a=>{const r=await t.execute(a);try{if(m.brfId)kiCtx.letter=m.brfId}catch{}return r}}:t)}}
/* qi: our own ids */
{const _qi2=qi;qi=function(id){id=String(id||'');if(id==='@back'){const h=m.hist&&m.hist.pop();if(h)R(h.route,h.cat,1);return}if(id.startsWith('@')){const p=bxpAll().find(x=>x.key===id.slice(1));if(p)return bxpGo(p)}
 if(id.startsWith('mailto:')){const l=document.createElement('a');l.href=id;l.target='_top';document.body.appendChild(l);try{l.click()}catch{}l.remove();return}return _qi2.apply(this,arguments)}}
/* --- things Butler does himself, at once, without the AI --- */
const BXO=/(öffne|öffnen|zeig|zeige|geh |gehe|bring|schick|wechsel|navigier|открой|открыть|покажи|перейди|отправь меня|переключи|зайди|веди|open|show|go to|take me|aç|göster|otwórz|pokaż|ouvre|montre|abre|muestra|відкрий|покажи)/i;
function bxcLocal(t){const T=t.trim();
 if(/^(zurück|zurueck|назад|вернись|back|geri|wstecz|retour|atrás)\b/i.test(T)){const h=m.hist&&m.hist.pop();if(h){R(h.route,h.cat,1);return{say:'↩',close:1}}return null}
 if(/^(rückgängig|widerruf|mach das rückgängig|отмени|отменить|верни как было|undo)/i.test(T))return{say:bxcUndo()};
 if(/(was steht (heute )?an|tagesübersicht|was gibt'?s heute|что сегодня|сводк|what'?s (on|up) today|my day)/i.test(T)){let nNew=0,nF=0,nC=0;try{nNew=brfD().items.filter(x=>!x.read).length}catch{}
  try{const td=x(new Date()),tm=x(new Date(Date.now()+864e5));nF=(g.tasks||[]).filter(k=>k.due&&k.due<=tm&&!k.done).length;nC=(g.events||g.cal||[]).filter(e=>String(e.date||e.d||'').slice(0,10)===td).length}catch{}
  return{say:bxc2('today',{n:nNew,f:nF,c:nC}),chips:[[cv5n(['Почта','Post','Post']),'@r:post'],[bxc2('frist'),'@r:fristen'],[bxc2('cal'),'@r:mycal']]}}
 if(T.split(/\s+/).length<=2&&!BXO.test(T)&&!/(neu|new|нов|erstell|созда|add|anleg|schreib|напиш|lösch|удал)/i.test(T)){const L=bxpFind(T);if(L.length===1||(L.length>1&&L[0].sc>L[1].sc+1))return{go:L[0],say:'✓ '+L[0].label};if(L.length>1)return{say:bxc2('which'),chips:L.slice(0,3).map(p=>[p.label,'@'+p.key])}}
 if(BXO.test(T)){const L=bxpFind(T.replace(BXO,' '));if(L.length===1||(L.length>1&&L[0].sc>L[1].sc+1))return{go:L[0],say:'✓ '+L[0].label};if(L.length>1)return{say:bxc2('which'),chips:L.slice(0,3).map(p=>[p.label,'@'+p.key])}}
 return null}
/* --- the conversation, now: local first, AI second; typed stays typed; chips under answers --- */
function bxcChips(L){if(!L||!L.length)return'';return`<div class="bxcch">${L.map(([l,id])=>`<button type="button" data-qi="${i(id)}">${i(l)}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.bxv [data-qi]');if(!b)return;const id=b.dataset.qi;if(id.startsWith('say:')){bxvGo(id.slice(4));return}if(!id.startsWith('mailto:'))bxvClose();setTimeout(()=>qi(id),40)});
function bxcNext(L){const out=[];try{const id=m.route==='brfo'?m.brfId:kiCtx.letter;if(id&&(L||[]).some(a=>/brfo|post/.test(a.id||'')))out.push([bxc2('saved').replace(/.*/,cv5n(['Сохранить','Speichern','Save'])),'say:'+cv5n(['Сохрани его','Speichere den Brief','Save the letter'])],[bxc2('frist'),'say:'+cv5n(['Поставь срок по этому письму','Lege eine Frist für den Brief an','Add a deadline for the letter'])],[bxc2('answer'),'say:'+cv5n(['Ответь на это письмо','Beantworte den Brief','Reply to the letter'])])}catch{}return out}
const bxcGo2=bxvGo;
bxvGo=async function(t){const w=bxvEl;if(!w)return;t=String(t||'').trim();if(!t)return;const via=window.bxcVia||'v';window.bxcVia='';
 if(bxcPend||BXC_STOP.test(t.replace(/\s+/g,' ')))return bxcGo2(t);
 let r=null;try{r=bxmCmd(t.replace(/[.!]+$/,''))}catch{}if(r&&r.run&&/Mappe|папк|подборк|folder|Folder/i.test(r.msg+' '+t))return bxcGo2(t);
 const loc=bxcLocal(t);
 if(loc){bxcConv=1;w.querySelector('.bxvin').hidden=!0;const q=w.querySelector('.bxvq');if(q)q.hidden=!0;bxcAdd('me',i(t));bxcAdd('bot',i(loc.say||'✓')+bxcChips(loc.chips));
  if(loc.go){setTimeout(()=>{bxvClose();bxpGo(loc.go)},500);return}if(loc.close){setTimeout(bxvClose,400);return}
  try{if(via==='v')Cy(loc.say)}catch{}return bxcAfter(via)}
 bxcConv=1;w.querySelector('.bxvin').hidden=!0;w.querySelector('.bxvorb').classList.remove('on');const q=w.querySelector('.bxvq');if(q)q.hidden=!0;
 bxcAdd('me',i(t));const th=bxcAdd('bot think',i(bxct('think')));bxcState(bxct('think'),'');
 const n0=g.chat.length;for(let k=0;k<40&&m.busy;k++)await new Promise(z=>setTimeout(z,150));if(m.route!=='concierge'&&!/^(brfo|brfr)$/.test(m.route))R('concierge');
 const gv=g.voice;if(via!=='v')g.voice=!1;try{await gu(t)}catch(e){Hooks.err('bxcgu',e)}if(via!=='v')g.voice=gv;if(!bxvEl)return;th&&th.remove();
 const last=g.chat.length>n0?g.chat[g.chat.length-1]:null;let openP=null;
 if(last&&last.r==='bot'){const A=last.acts||[],op=A.filter(a=>a.open),ch=A.filter(a=>!a.open).map(a=>[a.l,a.id]).concat(bxcNext(A));
  bxcAdd('bot',i(String(last.t||'✓').replace(/^\s*[{\[][\s\S]*$/,'✓'))+(op.length?`<div class="bxcok">${i(bxct('opened',{a:op.map(a=>a.l).join(', ')}))}</div>`:'')+bxcChips(ch.slice(0,4)));if(op.length)openP=op[0]}
 else bxcState('','');
 if(openP){await bxcSpoken();if(!bxvEl)return;bxvClose();setTimeout(()=>qi(openP.id),60);return}
 bxcAfter(via)};
async function bxcAfter(via){if(via!=='v'){const w=bxvEl;if(!w)return;bxcState('✓',bxct('end'));const f=w.querySelector('.bxvin');f.hidden=!1;setTimeout(()=>{try{f.querySelector('input').focus()}catch{}},80);return}await bxcSpoken();if(bxvEl)bxcListenAgain()}
/* language of the speech recognition: a button on the voice screen */
const BXL=['auto','de','ru','en','tr','uk','pl','fr','es'];
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.bxv [data-c=lng]');if(!b)return;const cur=g.voiceLang||(typeof bxwOk==='function'&&bxwOk()?'auto':String(he()).slice(0,2)),n=BXL[(BXL.indexOf(cur)+1)%BXL.length]||'de';g.voiceLang=n;$();b.textContent=n==='auto'?'AUTO':n.toUpperCase();
 try{T(bxc2('lang')+': '+n.toUpperCase())}catch{}try{if(bxvRec){bxvRec.abort();setTimeout(()=>bxvListen(),400)}}catch{}});
{const _o2=bxvOpen;bxvOpen=function(){_o2.apply(this,arguments);setTimeout(()=>{try{const w=bxvEl;if(!w||w.querySelector('[data-c=lng]'))return;const sp=w.querySelector('.bxcsp');const b=document.createElement('button');b.type='button';b.className='bxvx bxclng';b.dataset.c='lng';b.textContent=(g.voiceLang||(typeof bxwOk==='function'&&bxwOk()?'auto':String(he()).slice(0,2))).toUpperCase();b.setAttribute('aria-label',bxc2('lang'));
 const box=document.createElement('span');box.className='bxctr';if(sp){sp.replaceWith(box);box.append(b,sp)}else{const top=w.querySelector('.bxvtop');top&&top.append(b)}
 const c=bxcChat();if(c&&!c.children.length)(g.chat||[]).filter(x=>x&&x.t&&!/^\s*[{\[]|"actions"\s*:/.test(String(x.t))).slice(-4).forEach(x=>{if(x&&x.t)bxcAdd(x.r==='me'?'me old':'bot old',i(String(x.t).slice(0,300)))})}catch(e){Hooks.err('bxclng',e)}},10)}}
Hooks.css('stimme-gespraech2',`.bxctr{display:flex;gap:8px}.bxclng{font:800 13px var(--body,inherit)!important;letter-spacing:.04em}.bxcch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.bxcch button{border:0;border-radius:12px;background:#fff;color:#1F6B47;font:700 13.5px var(--body,inherit);padding:8px 11px}
.bxcb.old{opacity:.55}`);
