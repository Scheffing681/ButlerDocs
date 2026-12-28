/* ===== Butler Docs: «Butler, sammle mir eine Mappe …» (v101) =====
   Spoken or typed in the Butler chat: «Sammle mir eine Mappe mit Geburtsurkunde und Heiratsurkunde, nenne sie Familienunterlagen»
   (also Russian / English). Butler searches all documents, takes the matching ones, makes an own Mappe (links only —
   the originals stay where they are) and opens the result at once: what was found, what is ambiguous («welche?»),
   what is missing («Jetzt scannen» / «Vorhandenes wählen»), and Öffnen · Ein PDF · Senden … · Rückgängig.
   So nobody has to look for it: the result opens by itself, Start shows «Neue Mappe» for 7 days, Dokumente shows
   «Meine Mappen» on top with the new one marked. Follow-ups refer to the last Mappe: füge … hinzu · nimm … raus ·
   benenne um in … · mach ein PDF · sende sie. Sending always goes through the PDF sheet (recipient and attachments seen).
   Data: an own Mappe in g.mpx.list with bx:{ts, q:[{term,ids,pick}]} ; g.bxLast = id of the last one. */
const BXM_S={
 ready:['Подборка готова','Mappe ist bereit','Folder is ready'],readyS:['Только ссылки — оригиналы остаются на своих местах.','Nur Verknüpfungen – die Originale bleiben, wo sie sind.','Links only – the originals stay where they are.'],
 nDoc:['%n док. · только что','%n Dokumente · gerade erstellt','%n documents · just created'],where:['Где найти: Документы → Подборки (вверху) и на главном экране.','Zu finden: Dokumente → Mappen (oben) und auf Start.','Where: Documents → Mappen (on top) and on Start.'],
 found:['найдено','gefunden','found'],two:['найдено %n — какой?','%n gefunden – welche?','%n found – which one?'],miss:['не найдено','nicht gefunden','not found'],
 scan:['Сканировать','Jetzt scannen','Scan now'],pick:['Выбрать имеющийся','Vorhandenes wählen','Choose existing'],which:['Какой документ?','Welches Dokument?','Which document?'],
 open:['Открыть','Öffnen','Open'],pdf:['Один PDF','Ein PDF','One PDF'],send:['Отправить …','Senden …','Send …'],undo:['Отменить','Rückgängig','Undo'],undone:['Подборка удалена — документы на месте','Mappe entfernt – die Dokumente bleiben','Folder removed – the documents stay'],
 more:['Дальше можно сказать: «добавь паспорт», «убери …», «переименуй в …», «сделай PDF».','Weiter geht z. B.: „füge den Pass hinzu“, „nimm … raus“, „benenne um in …“, „mach ein PDF“.','Next you can say: “add my passport”, “remove …”, “rename to …”, “make a PDF”.'],
 rDone:['Готово: подборка «%n» — %k док.%m Открываю.','Fertig: Mappe „%n“ mit %k Dokumenten.%m Ich öffne sie.','Done: folder “%n” with %k documents.%m Opening it.'],rMiss:[' Не нашёл: %l.',' Nicht gefunden: %l.',' Not found: %l.'],
 rNone:['Не нашёл ни одного из документов (%l). Подборку «%n» всё равно создал — добавьте их сканом или из списка.','Keines der Dokumente gefunden (%l). Die Mappe „%n“ ist trotzdem angelegt – fügen Sie sie per Scan oder aus der Liste hinzu.','None of the documents found (%l). Folder “%n” is created anyway – add them by scan or from the list.'],
 rAdd:['Добавил в «%n»: %l.','Zu „%n“ hinzugefügt: %l.','Added to “%n”: %l.'],rRm:['Убрал из «%n»: %l.','Aus „%n“ entfernt: %l.','Removed from “%n”: %l.'],rRen:['Переименовал в «%n».','Umbenannt in „%n“.','Renamed to “%n”.'],
 rPdf:['Собираю один PDF из «%n».','Ich erstelle ein PDF aus „%n“.','Making one PDF from “%n”.'],rSend:['Перед отправкой проверьте получателя и вложения.','Vor dem Senden prüfen Sie Empfänger und Anlagen.','Check recipient and attachments before sending.'],
 rNoLast:['Сначала соберите подборку: «собери папку с …».','Zuerst eine Mappe sammeln: „sammle eine Mappe mit …“.','First collect a folder: “collect a folder with …”.'],rNF:['Не нашёл: %l.','Nicht gefunden: %l.','Not found: %l.'],
 newM:['Новая подборка','Neue Mappe','New folder'],newS:['%n · %k док. — открыть','%n · %k Dokumente – öffnen','%n · %k documents – open'],mine:['Мои подборки','Meine Mappen','My folders'],neu:['новая','neu','new'],
 defName:['Подборка %d','Mappe %d','Folder %d'],
 p_bank:['для банка','für die Bank','for the bank'],p_amt:['для ведомства','für die Behörde','for the authority'],p_verm:['для арендодателя','für den Vermieter','for the landlord'],p_arb:['для работодателя','für den Arbeitgeber','for the employer'],
 to_bank:['Банк','Bank','Bank'],to_amt:['Ведомство','Behörde','Authority'],to_verm:['Арендодатель','Vermieter','Landlord'],to_arb:['Работодатель','Arbeitgeber','Employer'],
 rFor:['Подборка «%n» сохранена %p. В PDF это будет в теме письма.','Mappe „%n“ gespeichert %p. Im PDF steht es im Betreff.','Folder “%n” saved %p. The PDF subject will say so.'],
 share:['Поделиться','Teilen','Share'],shareS:['PDF → Файлы, iCloud, AirDrop','PDF → Dateien, iCloud, AirDrop','PDF → Files, iCloud, AirDrop'],
 locked:['🔒 %n в «Здоровье» — раздел закрыт кодом, не взял','🔒 %n in „Gesundheit“ – der Bereich ist mit Code geschützt, nicht übernommen','🔒 %n in “Health” – the area is locked with a code, not taken'],
 unlock:['Открыть кодом','Mit Code öffnen','Open with code'],
 lg_new:['Подборка создана','Mappe erstellt','Folder created'],lg_add:['Добавлено','Hinzugefügt','Added'],lg_rm:['Убрано','Entfernt','Removed'],lg_ren:['Переименовано','Umbenannt','Renamed'],lg_for:['Назначение','Zweck','Purpose'],lg_undo:['Подборка удалена','Mappe entfernt','Folder removed'],lg_pick:['Выбран документ','Dokument gewählt','Document chosen']};
const BXM_P=[['bank',/bank|банк/i],['amt',/behörde|\bamt\b|ведомств|authorit/i],['verm',/vermiet|арендодат|landlord/i],['arb',/arbeitgeber|bewerbung|работодат|employer/i]];
const bxmPurp=t=>{const m0=String(t).match(/(?:für|fuer|для|for)\s+(?:die\s+|den\s+|das\s+|the\s+)?(\S+(?:\s+\S+)?)/i);if(!m0)return null;const w=m0[1];const f=BXM_P.find(([k,rx])=>rx.test(w));return f?f[0]:null};
const bxmLog=(k,t)=>{try{tlxLog('mappe',bxmt('lg_'+k)+': '+t)}catch{}};
const bxmt=(k,o)=>{let s=cv5n(BXM_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
/* spoken names → words in the document titles (German papers, asked in any language) */
const BXM_SYN=[[/geburtsurkunde|свидетельств\S* о рождении|birth certificate|рождени/i,'geburtsurkunde|geburt'],[/heiratsurkunde|eheurkunde|свидетельств\S* о браке|marriage|брак/i,'heiratsurkunde|eheurkunde|heirat'],
 [/reisepass|\bpass\b|паспорт|passport/i,'reisepass|pass\\b|паспорт'],[/personalausweis|ausweis|удостоверени|id card|айди/i,'personalausweis|ausweis'],[/aufenthalt|вид на жительство|residence/i,'aufenthalt'],
 [/meldebescheinigung|anmeldung|прописк|регистрац|registration/i,'meldebesch|anmeldung'],[/arbeitsvertrag|трудов\S* договор|employment contract/i,'arbeitsvertrag'],[/gehalt|lohnabrechnung|зарплат|расчётн|payslip/i,'gehalt|lohnabrechnung|entgelt'],
 [/lohnsteuerbescheinigung/i,'lohnsteuerbesch'],[/steuerbescheid|налогов\S* решени|tax assessment/i,'steuerbescheid'],[/mietvertrag|договор аренды|lease|rental contract/i,'mietvertrag'],[/zeugnis|диплом|аттестат|certificate/i,'zeugnis|diplom|zertifikat'],
 [/führerschein|права|driving licen/i,'führerschein'],[/krankenversicherung|krankenkasse|страхов\S* карт|health insurance/i,'krankenversicherung|krankenkasse'],[/kontoauszug|выписк|bank statement/i,'kontoauszug'],
 [/schufa/i,'schufa'],[/impfpass|прививк|vaccination/i,'impf'],[/testament|завещани|will\b/i,'testament'],[/vollmacht|доверенност|power of attorney/i,'vollmacht'],[/kindergeld/i,'kindergeld']];
const BXM_CMD=/(sammle|sammel|stell\S*\s.*zusammen|erstell|mach|leg\S*\s.*an|собери|сбери|соберите|создай|сделай|составь|збери|collect|gather|make|create)(?=\s|$).*?(mappe|ordner|unterlagen|папк|подборк|folder|\bset\b)/i;
const BXM_NAME=/(?:nenne\s+(?:sie|ihn|es)|benenne\s+(?:sie|ihn)?\s*|name\s+it|call\s+it|called|mit\s+dem\s+namen|namens|назови(?:\s+(?:её|ее|его))?|под названием|с названием)\s+[„"«']?([^"“”»'.,;!?]+)/i;
const bxmLow=s=>String(s||'').toLowerCase();
function bxmTerms(t){let s=String(t).replace(BXM_NAME,' ');const mm=s.match(/\b(?:mit|aus|from|with|containing)\b\s+(.*)$|(?:\sс|\sиз|\sпро)\s+(.*)$/i);s=mm?(mm[1]||mm[2]):s;
 return s.split(/\s*(?:,|\bund\b|\bsowie\b|\band\b|\sи\s|\sи$|\+|;)\s*/i).map(x=>x.replace(/\b(meine[nmrs]?|mein|die|der|das|den|dem|my|the|bitte|please)\b/gi,' ').replace(/(^|\s)(мо[йеюиёя]\S*|мне|пожалуйста)(?=\s|$)/gi,' ').replace(/\s+/g,' ').trim()).filter(x=>x.length>=3)}
function bxmRx(term){for(const[rx,w]of BXM_SYN)if(rx.test(term))return new RegExp(w,'i');const W=bxmLow(term).split(/\s+/).filter(w=>w.length>=4).map(w=>w.slice(0,Math.max(4,w.length-2)).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));return W.length?new RegExp(W.join('.*'),'i'):null}
let bxmLk=0;
function bxmFind(term){bxmLk=0;const rx=bxmRx(term);if(!rx)return[];let D=[];try{D=zlDocs()}catch{}const lock=(()=>{try{return zlLocked('ges')}catch{return false}})();
 return D.filter(d=>{if(!rx.test([d.title,d.dtype,d.kind,d.snip].filter(Boolean).join(' ')))return false;if(lock&&zlIn(d,'ges')){bxmLk++;return false}return true}).sort((a,b)=>(b.ts||0)-(a.ts||0))}
const bxmM=id=>{try{return mpxD().list.find(x=>x.id===id)}catch{return null}};
const bxmLastM=()=>bxmM(g.bxLast);
const bxmNiceTerm=t=>t.charAt(0).toUpperCase()+t.slice(1);
function bxmCreate(text){const terms=bxmTerms(text),nm=(text.match(BXM_NAME)||[])[1];const q=terms.map(term=>{const L=bxmFind(term);return{term:bxmNiceTerm(term),ids:L.slice(0,6).map(d=>d.id),pick:L[0]?L[0].id:'',lk:bxmLk}});
 const extra=[...new Set(q.map(x=>x.pick).filter(Boolean))];let d='';try{d=new Date().toLocaleDateString(he(),{day:'2-digit',month:'2-digit'})}catch{}
 const M={id:V(),tpl:'',name:(nm||'').trim()||bxmt('defName',{d}),e:'📁',pk:{},skip:{},extra,ord:[],ts:Date.now(),sent:[],bx:{ts:Date.now(),q,for:bxmPurp(text.replace(BXM_NAME,' '))||''}};mpxD().list.unshift(M);g.bxLast=M.id;
 bxmLog('new',M.name+' ('+extra.length+')');$();return M}
function bxmCmd(t){const lt=bxmLow(t);
 if(BXM_CMD.test(lt)&&!/(напомн|erinner|remind)/.test(lt)){const M=bxmCreate(t),miss=M.bx.q.filter(x=>!x.pick).map(x=>x.term),n=M.extra.length;
  const msg=!n&&M.bx.q.length?bxmt('rNone',{l:miss.join(', '),n:M.name}):bxmt('rDone',{n:M.name,k:n,m:miss.length?bxmt('rMiss',{l:miss.join(', ')}):''});return{msg,run:()=>{bxmSel=M.id;R('bxm')}}}
 {const pk=bxmPurp(t);const M0=bxmLastM();if(pk&&/(сохран|speicher|save|leg|bewahr|для|für|for)/.test(lt)&&/(подборк|папк|mappe|ordner|folder|это|diese|this|сохрани|speicher|save)/.test(lt)){if(!M0)return{msg:bxmt('rNoLast')};M0.bx=M0.bx||{ts:Date.now(),q:[]};M0.bx.for=pk;bxmLog('for',M0.name+' – '+bxmt('p_'+pk));$();return{msg:bxmt('rFor',{n:M0.name,p:bxmt('p_'+pk)}),run:()=>{bxmSel=M0.id;R('bxm')}}}}
 const M=bxmLastM(),follow=/(füg|hinzu|dazu|добав|add\b|nimm .*raus|entfern|убер|удали из|remove|benenn|umbenenn|переимен|rename|pdf|send|schick|отправ|перешли)/.test(lt)&&/(mappe|ordner|папк|подборк|folder|pdf|hinzu|добав|raus|убер|переимен|benenn|send|отправ|schick)/.test(lt);
 if(!follow)return null;if(!M)return{msg:bxmt('rNoLast')};
 if(/(benenn|umbenenn|переимен|rename)/.test(lt)){const nn=(t.match(/\s(?:in|to|в|на)\s+[„"«']?([^"“”»']+)$/i)||[])[1];if(nn){const old=M.name;M.name=nn.trim().replace(/[.!]+$/,'');bxmLog('ren',old+' → '+M.name);$();return{msg:bxmt('rRen',{n:M.name}),run:()=>{bxmSel=M.id;R('bxm')}}}}
 if(/(pdf)/.test(lt)&&!/(send|schick|отправ)/.test(lt))return{msg:bxmt('rPdf',{n:M.name}),run:()=>bxmPdf(M)};
 if(/(send|schick|отправ|перешли)/.test(lt))return{msg:bxmt('rSend'),run:()=>bxmPdf(M)};
 const rm=/(nimm|entfern|убер|удали|remove)/.test(lt),terms=bxmTerms(t.replace(/^.*?\b(hinzu|dazu|raus|добавь|убери|удали|add|remove|füge|nimm)\b/i,m0=>' mit ').replace(/\b(hinzu|dazu|raus|noch|ещё|еще|сюда|отсюда|aus der mappe|from it)\b/gi,' '));
 if(!terms.length)return null;const done=[],nf=[];M.bx=M.bx||{ts:Date.now(),q:[]};
 terms.forEach(term=>{const L=bxmFind(term);if(rm){const before=M.extra.length;M.extra=M.extra.filter(id=>!L.some(d=>d.id===id));M.bx.q=M.bx.q.filter(x=>!(x.pick&&L.some(d=>d.id===x.pick)));if(M.extra.length<before)done.push(bxmNiceTerm(term));else nf.push(bxmNiceTerm(term))}
  else{M.bx.q.push({term:bxmNiceTerm(term),ids:L.slice(0,6).map(d=>d.id),pick:L[0]?L[0].id:''});if(L[0]){if(!M.extra.includes(L[0].id))M.extra.push(L[0].id);done.push(bxmNiceTerm(term))}else nf.push(bxmNiceTerm(term))}});
 if(done.length)bxmLog(rm?'rm':'add',M.name+': '+done.join(', '));$();const msg=(done.length?bxmt(rm?'rRm':'rAdd',{n:M.name,l:done.join(', ')}):'')+(nf.length?(done.length?' ':'')+bxmt('rNF',{l:nf.join(', ')}):'');return{msg:msg||bxmt('rNF',{l:terms.join(', ')}),run:()=>{bxmSel=M.id;R('bxm')}}}
try{const _bxmCmd=td9cmd;td9cmd=function(text){try{const r=bxmCmd(String(text||'').trim().replace(/[.!]+$/,''));if(r)return r}catch(e){Hooks.err('bxmcmd',e)}return _bxmCmd.apply(this,arguments)}}catch(e){Hooks.err('bxmwrap',e)}

/* --- the result screen --- */
let bxmSel=null;
const bxmSize=d=>{try{const b=(d.files||[]).concat(d.pages||[]).reduce((s,f)=>s+(+f.size||0),0);return b?(b/1048576).toLocaleString(he(),{maximumFractionDigits:1})+' MB':''}catch{return''}};
function bxmScr(){const M=bxmM(bxmSel);if(!M)return`<div class="screen"></div>`;let D=[];try{D=zlDocs()}catch{}const by=id=>D.find(d=>d.id===id);
 const q=(M.bx&&M.bx.q)||[],inQ=new Set(q.map(x=>x.pick).filter(Boolean)),rows=[];
 q.forEach((x,j)=>{const d=x.pick&&by(x.pick);if(d&&M.extra.includes(d.id)){const k=zlArea(d),many=x.ids.length>1;
   rows.push(`<div class="odr zlr bxmr">${zlIco(k,'s')}<span><b>${i(d.title||x.term)}</b><small>${i([zlt('a_'+k),bxmSize(d)].filter(Boolean).join(' · '))}</small>${many?`<button type="button" class="bxmchip" data-act="bxmwhich" data-j="${j}">${i(bxmt('two',{n:x.ids.length}))}</button>`:''}</span><button type="button" class="iconbtn bxmeye" data-act="dzopen" data-id="${i(d.id)}" aria-label="${i(bxmt('open'))}">${dhi('chev','sm')}</button></div>`)}
  else if(!x.pick)rows.push(`<div class="odr zlr bxmr bxmmiss">${iknF('warn','#B8B2A4','s')}<span><b>${i(x.term)}</b><small>${i(bxmt('miss'))}</small><span class="bxmacts"><button type="button" class="bxmchip" data-act="go" data-to="sc9">${i(bxmt('scan'))}</button><button type="button" class="bxmchip" data-act="bxmpick" data-j="${j}">${i(bxmt('pick'))}</button></span></span></div>`)});
 M.extra.filter(id=>!inQ.has(id)).forEach(id=>{const d=by(id);if(d){const k=zlArea(d);rows.push(`<div class="odr zlr bxmr">${zlIco(k,'s')}<span><b>${i(d.title||'—')}</b><small>${i([zlt('a_'+k),bxmSize(d)].filter(Boolean).join(' · '))}</small></span><button type="button" class="iconbtn bxmeye" data-act="dzopen" data-id="${i(d.id)}">${dhi('chev','sm')}</button></div>`)}});
 const n=M.extra.filter(by).length;
 return`<div class="screen dhome bxm">${bsvHdr(bxmt('ready'),'bsvback')}
 <p class="bxmok">✓ ${i(bxmt('readyS'))}</p>
 <div class="dhcard odl"><button type="button" class="odr zlr bxmhead" data-act="mpxopen" data-id="${i(M.id)}">${iknF('fld','#E0A92E','m')}<span><b>${i(M.name)}</b><small>${i(bxmt('nDoc',{n}))}</small>${M.bx&&M.bx.for?`<em class="bxmfor">${i(bxmt('p_'+M.bx.for))}</em>`:''}</span>${dhi('chev','sm')}</button>${rows.join('')}${(()=>{const lk=q.reduce((a,x)=>a+(x.lk||0),0);return lk?`<div class="odr zlr bxmr bxmmiss">${iknF('lock','#D65A69','s')}<span><small>${i(bxmt('locked',{n:lk}))}</small><span class="bxmacts"><button type="button" class="bxmchip" data-act="go" data-to="ges">${i(bxmt('unlock'))}</button></span></span></div>`:''})()}
  <button type="button" class="bsvplus" data-act="bxmpick" data-j="-1">＋ ${i(bxmt('pick'))}</button></div>
 <button type="button" class="dcadd gold" data-act="bxmsend">${i(bxmt('send'))}</button>
 <div class="bxmg"><button type="button" data-act="mpxopen" data-id="${i(M.id)}">${iknF('fld','#3F9FA3','s')}<span>${i(bxmt('open'))}</span></button><button type="button" data-act="bxmsend">${iknF('doc','#D65A69','s')}<span>${i(bxmt('pdf'))}</span></button><button type="button" data-act="bxmsend">${iknF('link','#4A84D6','s')}<span>${i(bxmt('share'))}</span><small>${i(bxmt('shareS'))}</small></button><button type="button" data-act="bxmundo">${iknF('repeat','#8A93A0','s')}<span>${i(bxmt('undo'))}</span></button></div>
 <p class="dnnote">📍 ${i(bxmt('where'))}</p><p class="dnnote">🎙 ${i(bxmt('more'))}</p></div>`}
function bxmPdf(M){try{mpxPdfSheet(M);const p=M.bx&&M.bx.for;if(p)setTimeout(()=>{const f=document.querySelector('.mpxpk');if(!f)return;if(f.to&&!f.to.value)f.to.value=BXM_S['to_'+p][1];if(f.sub)f.sub.value=M.name+' – Unterlagen '+BXM_S['p_'+p][1]},60)}catch(e){Hooks.err('bxmpdf',e)}}
Hooks.act('bxmsend',()=>{const M=bxmM(bxmSel);if(M)bxmPdf(M)});
Hooks.act('bxmundo',()=>{const L=mpxD().list,j=L.findIndex(x=>x.id===bxmSel);if(j>=0){bxmLog('undo',L[j].name);L.splice(j,1)}if(g.bxLast===bxmSel)delete g.bxLast;$();T(bxmt('undone'));R('home')});
Hooks.act('bxmwhich',d=>{const M=bxmM(bxmSel);if(!M)return;const x=M.bx.q[+d.j];if(!x)return;let D=[];try{D=zlDocs()}catch{}
 H(bxmt('which'),`<div class="dhcard odl">${x.ids.map(id=>D.find(z=>z.id===id)).filter(Boolean).map(z=>`<button type="button" class="odr zlr${z.id===x.pick?' on':''}" data-bw="${i(z.id)}">${zlIco(zlArea(z),'s')}<span><b>${i(z.title||'—')}</b><small>${i(zlt('a_'+zlArea(z)))}</small></span>${z.id===x.pick?bsvi('ok'):''}</button>`).join('')}</div>`,
 el=>{el.classList.add('bsvsh');el.addEventListener('click',e=>{const b=e.target.closest('[data-bw]');if(!b)return;M.extra=M.extra.filter(id=>id!==x.pick);x.pick=b.dataset.bw;if(!M.extra.includes(x.pick))M.extra.push(x.pick);bxmLog('pick',M.name+': '+x.term);$();el.remove();v()})})});
Hooks.act('bxmpick',d=>{const M=bxmM(bxmSel);if(!M)return;const j=+d.j;vnxPickDocs(M.extra.slice(),j>=0?M.bx.q[j].term:'',ids=>{M.extra=ids;if(j>=0){const x=M.bx.q[j];const nw=ids.find(id=>!x.ids.includes(id))||ids[ids.length-1];if(nw){x.pick=nw;x.ids.unshift(nw)}}$();v()})});

/* --- where it shows up: Start (7 days) and Dokumente (on top) --- */
function bxmRecent(){try{return mpxD().list.filter(x=>x.bx&&Date.now()-(x.bx.ts||0)<7*864e5).sort((a,b)=>b.bx.ts-a.bx.ts)[0]}catch{return null}}
Hooks.on('screen',h=>{try{if(typeof h!=='string')return h;
 if(m.route==='home'&&h.includes('class="screen dhome stn sgs"')&&!h.includes('bxmstart')){const M=bxmRecent();if(M){const card=`<button type="button" class="stcard odr zlr bxmstart" data-act="bxmgo" data-id="${i(M.id)}">${iknF('fld','#E0A92E','s')}<span><b>${i(bxmt('newM'))}</b><small>${i(bxmt('newS',{n:M.name,k:M.extra.length}))}</small></span>${dhi('chev','sm')}</button>`;
  h=h.includes('<div class="stcard sgimp">')?h.replace('<div class="stcard sgimp">',card+'<div class="stcard sgimp">'):h}}
 if(m.route==='archive'&&h.includes('zlcats')&&!h.includes('bxmdok')){let L=[];try{L=mpxD().list}catch{}if(L.length){const nw=bxmRecent();
  const row=`<div class="dhcard odl bxmdok"><button type="button" class="odr zlr" data-act="go" data-to="mpx">${iknF('fld','#E0A92E','s')}<span><b>${i(bxmt('mine'))}</b><small>${i(L.slice(0,3).map(x=>x.name).join(' · '))}</small></span>${nw?`<em class="bxmnew">${i(bxmt('neu'))}</em>`:''}<em class="zln2">${L.length}</em>${dhi('chev','sm')}</button></div>`;
  h=h.replace('<h3 class="odh zlah">',row+'<h3 class="odh zlah">')}}}catch(e){Hooks.err('bxmscreen',e)}return h});
Hooks.act('bxmgo',d=>{bxmSel=d.id;R('bxm')});
try{OD_OK.add('bxm');Te.includes('bxm')||Te.push('bxm');AG_R.includes('bxm')||AG_R.push('bxm')}catch{}
(Hooks.h.screen=Hooks.h.screen||[]).unshift(()=>{try{if(m.route==='bxm')return bxmScr()}catch(e){Hooks.err('bxmscr',e)}});
Hooks.css('docs-mappe-butler',`.bxmok{margin:-2px 0 12px;font-size:13.5px;color:var(--green);font-weight:600}.bxmhead .ddf{width:44px!important;height:34px!important;flex:none!important;margin:4px 0 0!important}
.bxmhead{background:color-mix(in srgb,#E0A92E 9%,transparent);border-radius:12px;padding:8px!important}.bxmhead b{font-size:16px}.bxmr>span{gap:2px}.bxmeye{flex:none;width:34px;height:34px}
.bxmchip{align-self:flex-start;border:0;border-radius:10px;padding:3px 9px;font-size:12px;font-weight:600;background:#fbeedc;color:#8a5a20;margin-top:3px}.bxmacts{display:flex;gap:6px;flex-wrap:wrap}.bxmmiss b{opacity:.75}
.bxmg{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:6px 0 10px}.bxmg button{background:var(--card,var(--surface,#fff));border:0;border-radius:14px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12.5px;font-weight:600;color:inherit;box-shadow:0 3px 10px rgba(0,0,0,.05)}
.bxmstart{display:flex!important;align-items:center;gap:12px;width:100%;border:0;text-align:left;color:inherit;margin:0 0 10px;background:color-mix(in srgb,#E0A92E 8%,var(--card,var(--surface,#fff)))!important}.bxmstart>span{flex:1;display:flex;flex-direction:column}.bxmstart small{opacity:.7;font-size:12.5px}
.bxmg small{font-size:10.5px;opacity:.6;font-weight:400}.bxmfor{align-self:flex-start;font-style:normal;font-size:11.5px;font-weight:700;color:#fff;background:#3F9FA3;border-radius:8px;padding:1px 8px;margin-top:3px}
.bxmdok{margin:10px 0 0}.bxmnew{font-style:normal;font-size:11px;font-weight:700;color:#fff;background:#E0A92E;border-radius:8px;padding:1px 7px;margin-right:4px}`);
