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
