/* ===== v166: Butler hilft beim Formular =====
   Scan or file (photo/PDF) of any form → Butler-KI reads it (fields, where they are, what they mean) and proposes values
   from the user's data (profile n5(), documents). Then field by field: the field is marked on the scan, a plain explanation
   in the chosen language, the proposal with its source, warnings at dangerous places, choices for tick boxes.
   At the end: the scan with the values written in (blue), a list page as help, signature, print / send / save to Dokumente.
   Butler only helps – the user checks, signs and sends. Data: g.ff.items[{id,at,title,iss,pages[dataURL],F[{n,pg,box,hint,val,src,own,warn,opts,ok}],lang,sig}] */
const FF_S={btn:['Бланк','Formular','Form'],newT:['Заполнить бланк с Butler','Formular mit Butler ausfüllen','Fill in a form with Butler'],
 cam:['📷 Сфотографировать','📷 Fotografieren','📷 Take photo'],file:['📄 Фото или PDF','📄 Foto oder PDF','📄 Photo or PDF'],newS:['Каждую страницу отдельно, ровно и при хорошем свете.','Jede Seite einzeln, gerade und bei gutem Licht.','Each page separately, straight and in good light.'],
 lang:['Язык объяснений','Sprache der Erklärungen','Language of explanations'],
 noKi:['Для бланков нужен Butler-KI: Почта → адрес → Butler-KI.','Für Formulare braucht es Butler-KI: Post → Adresse → Butler-KI.','Forms need Butler AI: Post → address → Butler AI.'],
 read:['Butler читает бланк …','Butler liest das Formular …','Butler is reading the form …'],readS:['Обычно 10–30 секунд.','Meist 10–30 Sekunden.','Usually 10–30 seconds.'],
 fail:['Не получилось прочитать. Сфотографируйте ровнее и светлее.','Konnte das Formular nicht lesen. Bitte gerader und heller fotografieren.','Could not read the form. Please take a straighter, brighter photo.'],again:['Ещё раз','Nochmal','Again'],
 known:['Распознан','Erkannt','Recognised'],nF:['%n полей','%n Felder','%n fields'],
 sum:['Что Butler уже знает','Was Butler schon weiß','What Butler already knows'],auto:['%n поле(й) Butler заполнит сам','%n Felder füllt Butler selbst aus','Butler fills %n fields'],
 chk:['%n поле(й) проверьте внимательно','%n Felder bitte genau prüfen','Check %n fields carefully'],own:['%n поле(й) – только вы','%n Felder nur Sie','%n fields only you'],
 start:['Поле за полем →','Feld für Feld starten →','Field by field →'],hint:['Подсказка, не юридическая консультация.','Ein Hinweis von Butler, keine Rechtsberatung.','A hint from Butler, not legal advice.'],
 fieldOf:['Поле %i из %n','Feld %i von %n','Field %i of %n'],from:['✓ из: %s','✓ aus: %s','✓ from: %s'],ownT:['Это знаете только вы.','Das wissen nur Sie.','Only you know this.'],
 back:['‹ Назад','‹ Zurück','‹ Back'],ok:['Верно · Дальше ›','Stimmt · Weiter ›','Correct · Next ›'],next:['Дальше ›','Weiter ›','Next ›'],skip:['Пропустить','Überspringen','Skip'],
 done:['Готово','Fertig ausgefüllt','Done'],sign:['✍ Подписать','✍ Unterschreiben','✍ Sign'],print:['🖨 Печать','🖨 Drucken','🖨 Print'],send:['✉ Отправить','✉ Senden','✉ Send'],save:['📂 В документы','📂 In Dokumente','📂 To Documents'],
 signT:['Подпись пальцем','Unterschrift mit dem Finger','Sign with your finger'],clear:['Стереть','Löschen','Clear'],use:['Готово','Übernehmen','Use'],
 signN:['Подпишите бланк – здесь или после печати.','Bitte unterschreiben – hier oder nach dem Ausdrucken.','Please sign – here or after printing.'],
 hand:['Вписать от руки (Butler не нашёл место на скане):','Von Hand eintragen (Platz auf dem Scan nicht gefunden):','Write by hand (place not found on the scan):'],
 help:['Помощь с бланком','Ausfüllhilfe','Filling help'],saved:['Сохранено в «Документы»','In „Dokumente“ gespeichert','Saved to “Documents”'],
 list:['Мои бланки','Meine Formulare','My forms'],del:['Удалить','Löschen','Delete'],cont:['Продолжить','Weiter ausfüllen','Continue'],
 relang:['Butler переводит объяснения …','Butler übersetzt die Erklärungen …','Butler translates the explanations …'],pages:['Страниц: %n','Seiten: %n','Pages: %n'],add:['＋ Ещё страница','＋ Weitere Seite','＋ Another page'],go:['Прочитать бланк','Formular lesen','Read the form']};
const fft=(k,o)=>{let s=cv5n(FF_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const FF_L={ru:'Русский',de:'Deutsch',en:'English',tr:'Türkçe',uk:'Українська',pl:'Polski',fr:'Français',es:'Español',ar:'العربية'};
['ff','ffl'].forEach(r=>{try{Te.includes(r)||Te.push(r);OD_OK.add(r)}catch{}});
const ffD=()=>{g.ff=g.ff||{items:[]};return g.ff};const ffCur=()=>ffD().items.find(x=>x.id===m.ffId);
let ffNewPages=[],ffBusy=0;
async function ffImg(file){const bmp=await createImageBitmap(file);const k=Math.min(1,1600/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}
async function ffPdf(file){const lib=await Td(),doc=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise,out=[];for(let n=1;n<=Math.min(doc.numPages,4);n++){const pg=await doc.getPage(n),vp0=pg.getViewport({scale:1}),sc=1500/Math.max(vp0.width,vp0.height),vp=pg.getViewport({scale:sc}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;const x2=c.getContext('2d');x2.fillStyle='#fff';x2.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:x2,viewport:vp}).promise;out.push(c.toDataURL('image/jpeg',.82))}return out}
async function ffAddFiles(files){for(const f of files){try{if(/pdf/i.test(f.type)||/\.pdf$/i.test(f.name))ffNewPages.push(...await ffPdf(f));else ffNewPages.push(await ffImg(f))}catch(e){Hooks.err('ffload',e)}}ffNewPages=ffNewPages.slice(0,4);ffNewSheet()}
function ffPick(cam){const inp=document.createElement('input');inp.type='file';inp.accept=cam?'image/*':'image/*,application/pdf';if(cam)inp.capture='environment';inp.multiple=!cam;inp.onchange=()=>{const F=[...inp.files||[]];if(F.length)ffAddFiles(F)};inp.click()}
function ffNewSheet(){if(typeof kiReady!=='function'||!kiReady()){T(fft('noKi'));return}const P=ffNewPages,lg=g.ffLang||String(he()).slice(0,2);
 H(fft('newT'),`${P.length?`<div class="ffthumbs">${P.map(u=>`<img src="${u}" alt="">`).join('')}</div><p class="ffs">${i(fft('pages',{n:P.length}))}</p>`:`<p class="ffs">${i(fft('newS'))}</p>`}
 <div class="ffbtns"><button type="button" class="ffb" data-ff="cam">${i(P.length?fft('add'):fft('cam'))}</button><button type="button" class="ffb" data-ff="file">${i(fft('file'))}</button></div>
 <div class="ffs" style="margin-top:12px"><b>${i(fft('lang'))}</b></div><div class="ffbtns">${Object.entries(FF_L).map(([k,n])=>`<button type="button" class="ffb${k===lg?' p':''}" data-fl="${k}">${n}</button>`).join('')}</div>
 ${P.length?`<button type="button" class="dcadd gold ffgo" data-ff="go">${i(fft('go'))}</button>`:''}`,el=>{el.addEventListener('click',e=>{const b=e.target.closest('[data-ff],[data-fl]');if(!b)return;
  if(b.dataset.fl){g.ffLang=b.dataset.fl;$();el.querySelectorAll('[data-fl]').forEach(x=>x.classList.toggle('p',x===b));return}
  const a=b.dataset.ff;if(a==='go'){m.sheet=null;el.remove();ffStart();return}m.sheet=null;el.remove();ffPick(a==='cam')})})}
function ffUser(){let u={};try{u=n5()}catch{}const o={};for(const k in u)if(u[k]&&typeof u[k]==='string')o[k]=u[k];try{const D=Ke().items.filter(d=>d&&!d.type&&!d.insId&&!d.del).slice(-120).map(d=>(d.title||d.dtname||'')+(d.f&&d.f.number?' Nr. '+d.f.number:'')).filter(Boolean);if(D.length)o.dokumente=D.join('; ')}catch{}
 try{const C=Ke().items.filter(d=>/vertrag|zeugnis|kündigung|bescheid|lohn|gehalt/i.test(d.title||'')&&!d.type).slice(-4);C.forEach(d=>{const t=(typeof Fa!=='undefined'&&Fa.text&&Fa.text[d.id])||'';if(t)o['text: '+(d.title||'')]=String(t).slice(0,1500)})}catch{}return o}
async function ffStart(){const P=ffNewPages.slice();if(!P.length)return;if(!(await fotoAsk()))return;ffNewPages=[];const it={id:V(),at:Date.now(),title:'',iss:'',pages:P,F:[],lang:g.ffLang||String(he()).slice(0,2),st:'read'};ffD().items.unshift(it);ffD().items=ffD().items.slice(0,6);m.ffId=it.id;m.ffI=0;$();R('ff');ffRead(it)}
async function ffRead(it){it.st='read';v();const lgN=FF_L[it.lang]||it.lang,U=ffUser();
 const p=`Du hilfst beim Ausfüllen eines deutschen Formulars. Bild(er) = Seiten des Formulars (Seite 1..${it.pages.length}).
Daten des Nutzers (nur diese verwenden, nichts erfinden): ${JSON.stringify(U).slice(0,7000)}
Aufgabe: Finde ALLE auszufüllenden Felder in Lesereihenfolge. Antworte NUR mit JSON:
{"title":"Name des Formulars","iss":"Behörde/Firma","F":[{"n":"Feldbezeichnung wie auf dem Formular","pg":1,"box":[x,y,b,h],"hint":"Erklärung in ${lgN}, 1–2 einfache Sätze, was hier gefragt ist","val":"Vorschlag aus den Nutzerdaten oder leer","src":"woher der Vorschlag kommt (z. B. Profil, Arbeitsvertrag) oder leer","own":false,"warn":"nur bei echten Risiken (z. B. Sperrzeit, Fristen, Unterschrift, Wahrheitspflicht) eine kurze Warnung in ${lgN}, sonst leer","opts":["Antwortmöglichkeiten bei Ankreuzfeldern, sonst leer"],"sig":false}]}
box = Schreibbereich des Feldes auf der Seite in Promille (0–1000) von links/oben: x,y,Breite,Höhe. own=true wenn nur der Nutzer es wissen kann. sig=true für Unterschrift. Höchstens 40 Felder.`;
 let J=null;try{J=await kiFn.json(p,{images:it.pages,max:2500,fotoOk:1})}catch(e){Hooks.err('ffread',e)}
 const F=J&&Array.isArray(J.F)?J.F:J&&Array.isArray(J.fields)?J.fields:null;
 if(!F||!F.length){Hooks.err('ffread0',(J?JSON.stringify(J):'null').slice(0,160));it.st='fail';$();v();return}
 it.title=String(J.title||'').slice(0,120);it.iss=String(J.iss||J.issuer||'').slice(0,80);
 it.F=F.slice(0,40).map(f=>{const b=Array.isArray(f.box)&&f.box.length===4&&f.box.every(z=>isFinite(+z))?f.box.map(z=>Math.max(0,Math.min(1000,+z))):null;return{n:String(f.n||f.name||'').slice(0,90),pg:Math.max(1,Math.min(it.pages.length,+f.pg||1)),box:b&&b[2]>8&&b[3]>4?b:null,hint:String(f.hint||'').slice(0,400),val:String(f.val??'').slice(0,200),src:String(f.src||'').slice(0,80),own:!!f.own,warn:String(f.warn||'').slice(0,300),opts:(Array.isArray(f.opts)?f.opts:[]).map(String).filter(Boolean).slice(0,8),sig:!!f.sig||/unterschrift/i.test(f.n||''),ok:0}}).filter(f=>f.n);
 it.st='sum';$();v()}
async function ffRelang(it,lg){it.lang=lg;g.ffLang=lg;$();if(!it.F.length)return;T(fft('relang'));let J=null;
 try{J=await kiFn.json(`Übersetze in ${FF_L[lg]||lg}. Antworte NUR mit JSON {"t":[["hint","warn"],…]} in derselben Reihenfolge:\n${JSON.stringify(it.F.map(f=>[f.hint,f.warn]))}`,{max:2500})}catch(e){Hooks.err('ffrelang',e)}
 if(J&&Array.isArray(J.t))J.t.forEach((p,k)=>{const f=it.F[k];if(f&&Array.isArray(p)){f.hint=String(p[0]||f.hint).slice(0,400);f.warn=String(p[1]||'').slice(0,300)}});$();v()}
/* --- screens --- */
const ffHdr=(t,back)=>`<div class="sub-hdr"><button class="iconbtn" data-act="${back}" aria-label="back">${_('back')}</button><div class="ttl"><h2>${i(t)}</h2></div><span></span></div>`;
function ffPageHtml(it,pg,cur,showVals){const F=it.F.filter(f=>f.pg===pg&&f.box);return`<div class="ffpg"><img src="${it.pages[pg-1]}" alt="">${F.map(f=>{const[x2,y,w,h]=f.box,on=f===cur;return`<span class="ffbx${on?' on':''}${f.ok?' ok':''}" style="left:${x2/10}%;top:${y/10}%;width:${w/10}%;height:${h/10}%">${showVals&&f.val&&!f.sig?`<em>${i(f.val)}</em>`:''}${showVals&&f.sig&&it.sig?`<img src="${it.sig}" alt="">`:''}</span>`}).join('')}</div>`}
function ffListScreen(){const L=ffD().items;return`<div class="screen dhome ffw">${ffHdr(fft('list'),'ffback')}<button type="button" class="dcadd gold" data-act="ffnew">＋ ${i(fft('newT'))}</button>
 ${L.map(it=>`<div class="dhcard ffrow"><img src="${it.pages[0]}" alt=""><div><b>${i(it.title||fft('btn'))}</b><small>${i(it.iss||'')} · ${new Date(it.at).toLocaleDateString()}</small><div class="ffbtns"><button type="button" class="ffb p" data-act="ffopen" data-id="${it.id}">${i(fft('cont'))}</button><button type="button" class="ffb" data-act="ffdel" data-id="${it.id}">${i(fft('del'))}</button></div></div></div>`).join('')}</div>`}
function ffScreen(){const it=ffCur();if(!it)return ffListScreen();
 if(it.st==='read')return`<div class="screen dhome ffw">${ffHdr(fft('btn'),'fflist')}<div class="ffread"><div class="ffpgs"><div class="ffpg"><img src="${it.pages[0]}" alt=""><span class="ffscan"></span></div></div><b>🎩 ${i(fft('read'))}</b><small>${i(fft('readS'))}</small></div></div>`;
 if(it.st==='fail')return`<div class="screen dhome ffw">${ffHdr(fft('btn'),'fflist')}<div class="dhcard ffcard"><p>${i(fft('fail'))}</p><div class="ffbtns"><button type="button" class="ffb p" data-act="ffretry">${i(fft('again'))}</button><button type="button" class="ffb" data-act="ffnew">${i(fft('cam'))}</button></div></div></div>`;
 const n=it.F.length;
 if(it.st==='sum'){const A=it.F.filter(f=>f.val&&!f.own&&!f.warn&&!f.sig).length,W=it.F.filter(f=>f.warn).length,O=it.F.filter(f=>(f.own||!f.val||f.sig)&&!f.warn).length;
  return`<div class="screen dhome ffw">${ffHdr(fft('btn'),'fflist')}<div class="fftop"><div class="ffmini">${ffPageHtml(it,1,null,!1)}</div><div class="dhcard ffcard"><h4>🎩 ${i(fft('known'))}</h4><b class="ffti">${i(it.title||fft('btn'))}</b><small>${i([it.iss,fft('nF',{n})].filter(Boolean).join(' · '))}</small></div></div>
  <div class="dhcard ffcard"><h4>${i(fft('sum'))}</h4>${A?`<div class="ffl"><i>✅</i><span>${i(fft('auto',{n:A}))}</span></div>`:''}${W?`<div class="ffl"><i>⚠️</i><span>${i(fft('chk',{n:W}))}</span></div>`:''}${O?`<div class="ffl"><i>✋</i><span>${i(fft('own',{n:O}))}</span></div>`:''}</div>
  <div class="dhcard ffcard"><h4>${i(fft('lang'))}</h4><div class="ffbtns">${Object.entries(FF_L).map(([k,nm])=>`<button type="button" class="ffb${k===it.lang?' p':''}" data-act="fflang" data-l="${k}">${nm}</button>`).join('')}</div></div>
  <button type="button" class="dcadd gold" data-act="ffgo" data-i="0">${i(fft('start'))}</button><p class="ffhint">${i(fft('hint'))}</p></div>`}
 if(it.st==='fld'){const k=Math.max(0,Math.min(n-1,m.ffI|0)),f=it.F[k];
  return`<div class="screen dhome ffw">${ffHdr(fft('fieldOf',{i:k+1,n}),'ffsum')}<div class="ffprog"><span style="width:${Math.round((k+1)/n*100)}%"></span></div>
  <div class="ffpgs ffzoom" data-fz="${f.box?f.box[1]:0}">${ffPageHtml(it,f.pg,f,!0)}</div>
  <div class="dhcard ffcard ffld${f.warn?' warn':''}"><div class="ffn">${f.warn?'⚠️ ':''}${i(f.n)}</div>${f.hint?`<p class="ffh">💬 ${i(f.hint)}</p>`:''}${f.warn?`<p class="ffwarn">${i(f.warn)}</p>`:''}
  ${f.sig?`<p class="ffh">${i(fft('signN'))}</p><div class="ffbtns"><button type="button" class="ffb g" data-act="ffsign">${i(fft('sign'))}</button>${it.sig?`<img class="ffsigp" src="${it.sig}" alt="">`:''}</div>`
   :f.opts.length?`<div class="ffopts">${f.opts.map(o=>`<button type="button" class="ffb${o===f.val?' p':''}" data-act="ffopt" data-v="${i(o)}">${o===f.val?'● ':'○ '}${i(o)}</button>`).join('')}</div>`
   :`<input class="field ffin" value="${i(f.val)}" placeholder="${i(f.own?fft('ownT'):'')}" autocomplete="off">`}
  ${f.src&&f.val?`<small class="ffsrc">${i(fft('from',{s:f.src}))}</small>`:''}
  <div class="ffbtns ffnav"><button type="button" class="ffb" data-act="ffgo" data-i="${k-1}"${k?'':' disabled'}>${i(fft('back'))}</button><button type="button" class="ffb p" data-act="ffgo" data-i="${k+1}" data-ok="1">${i(f.val&&!f.own?fft('ok'):fft('next'))}</button></div></div>
  <p class="ffhint">${i(fft('hint'))}</p></div>`}
 const miss=it.F.filter(f=>!f.box&&f.val&&!f.sig);
 return`<div class="screen dhome ffw">${ffHdr(fft('done'),'ffsum')}<div class="ffpgs">${it.pages.map((u,k)=>ffPageHtml(it,k+1,null,!0)).join('')}</div>
 ${miss.length?`<div class="dhcard ffcard"><h4>${i(fft('hand'))}</h4>${miss.map(f=>`<div class="ffl"><i>✍️</i><span><b>${i(f.n)}:</b> ${i(f.val)}</span></div>`).join('')}</div>`:''}
 <div class="dhcard ffcard">${it.F.some(f=>f.sig)&&!it.sig?`<div class="ffl"><i>✍️</i><span>${i(fft('signN'))}</span></div>`:''}<div class="ffbtns"><button type="button" class="ffb g" data-act="ffsign">${i(fft('sign'))}</button><button type="button" class="ffb" data-act="ffout" data-o="print">${i(fft('print'))}</button><button type="button" class="ffb" data-act="ffout" data-o="send">${i(fft('send'))}</button><button type="button" class="ffb p" data-act="ffout" data-o="save">${i(fft('save'))}</button></div><p class="ffhint">${i(fft('hint'))}</p></div></div>`}
(Hooks.h.screen=Hooks.h.screen||[]).unshift(()=>{try{if(m.route==='ff')return ffScreen();if(m.route==='ffl')return ffListScreen()}catch(e){Hooks.err('ffscreen',e)}});
/* keep the marked field in view */
Hooks.on('render',()=>{try{if(m.route!=='ff')return;const z=document.querySelector('.ffzoom .ffbx.on');if(z)requestAnimationFrame(()=>{const sc=document.querySelector('.ffzoom');if(sc)sc.scrollTop=Math.max(0,z.offsetTop-sc.clientHeight*.35)})}catch{}});
/* --- acts --- */
const ffSaveIn=()=>{const it=ffCur();if(!it||it.st!=='fld')return;const f=it.F[m.ffI|0],inp=document.querySelector('.ffin');if(f&&inp)f.val=inp.value.trim().slice(0,200)};
Hooks.act('ffnew',()=>{ffNewPages=[];ffNewSheet()});
Hooks.act('ffopen',d=>{m.ffId=d.id;const it=ffCur();if(it&&it.st==='read')it.st='fail';R('ff')});
Hooks.act('ffdel',d=>{ffD().items=ffD().items.filter(x=>x.id!==d.id);$();v()});
Hooks.act('fflist',()=>R('ffl'));Hooks.act('ffback',()=>R('archive'));
Hooks.act('ffsum',()=>{ffSaveIn();const it=ffCur();if(it){it.st='sum';$()}v()});
Hooks.act('ffretry',()=>{const it=ffCur();if(it)ffRead(it)});
Hooks.act('fflang',d=>{const it=ffCur();if(it)ffRelang(it,d.l)});
Hooks.act('ffgo',d=>{ffSaveIn();const it=ffCur();if(!it)return;const k=+d.i;if(d.ok){const f=it.F[m.ffI|0];if(f)f.ok=1}if(k>=it.F.length){it.st='out'}else{it.st='fld';m.ffI=Math.max(0,k)}$();v();try{document.querySelector('.screen').scrollTop=0}catch{}});
Hooks.act('ffopt',d=>{const it=ffCur();const f=it&&it.F[m.ffI|0];if(f){f.val=d.v;$();v()}});
Hooks.act('ffsign',()=>ffSignSheet());
Hooks.act('ffout',d=>ffOut(d.o));
function ffSignSheet(){H(fft('signT'),`<canvas class="ffsig" width="900" height="300"></canvas><div class="ffbtns"><button type="button" class="ffb" data-s="c">${i(fft('clear'))}</button><button type="button" class="ffb p" data-s="ok">${i(fft('use'))}</button></div>`,el=>{const c=el.querySelector('canvas'),x2=c.getContext('2d');x2.lineWidth=5;x2.lineCap='round';x2.lineJoin='round';x2.strokeStyle='#1b3fa3';let dr=0,any=0;
 const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.addEventListener('pointerdown',e=>{dr=1;any=1;c.setPointerCapture(e.pointerId);const[a,b]=pt(e);x2.beginPath();x2.moveTo(a,b)});c.addEventListener('pointermove',e=>{if(!dr)return;const[a,b]=pt(e);x2.lineTo(a,b);x2.stroke()});c.addEventListener('pointerup',()=>{dr=0});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;if(b.dataset.s==='c'){x2.clearRect(0,0,c.width,c.height);any=0;return}const it=ffCur();if(it&&any){it.sig=c.toDataURL('image/png');$()}m.sheet=null;el.remove();v()})})}
async function ffCanvases(it){const out=[];const ld=u=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=u});const sig=it.sig?await ld(it.sig):null;
 for(let k=0;k<it.pages.length;k++){const im=await ld(it.pages[k]),c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x2=c.getContext('2d');x2.drawImage(im,0,0);
  for(const f of it.F.filter(f=>f.pg===k+1&&f.box)){const[bx,by,bw,bh]=f.box.map(z=>z/1000),X=bx*c.width,Y=by*c.height,Wd=bw*c.width,Hd=bh*c.height;
   if(f.sig){if(sig){const r=Math.min(Wd/sig.width,Hd/sig.height);x2.drawImage(sig,X,Y+Hd-sig.height*r,sig.width*r,sig.height*r)}continue}if(!f.val)continue;
   let fs=Math.max(10,Math.min(Hd*.72,34));x2.font=`600 ${fs}px "Segoe Print","Bradley Hand","Comic Sans MS",cursive`;while(x2.measureText(f.val).width>Wd-6&&fs>9){fs-=1;x2.font=`600 ${fs}px "Segoe Print","Bradley Hand","Comic Sans MS",cursive`}
   x2.fillStyle='#1b3fa3';x2.textBaseline='bottom';x2.fillText(f.val,X+4,Y+Hd-Math.max(2,Hd*.12))}out.push(c)}
 /* the help page: every field with its value – for copying by hand or checking */
 const c=document.createElement('canvas');c.width=1240;c.height=1754;const x2=c.getContext('2d');x2.fillStyle='#fff';x2.fillRect(0,0,c.width,c.height);x2.fillStyle='#111';x2.font='700 40px Arial';x2.fillText(fft('help')+': '+(it.title||''),80,120);x2.font='24px Arial';x2.fillStyle='#555';x2.fillText(fft('hint'),80,165);
 let y=230;for(const f of it.F){if(y>1680)break;x2.fillStyle='#555';x2.font='22px Arial';x2.fillText(f.n.slice(0,80),80,y);x2.fillStyle='#1b3fa3';x2.font='600 28px Arial';x2.fillText((f.sig?'✍':f.val||'—').slice(0,70),80,y+36);y+=78}out.push(c);return out}
async function ffOut(o){const it=ffCur();if(!it||ffBusy)return;ffBusy=1;try{const C=await ffCanvases(it);const name=((it.title||'Formular').replace(/[\\/:*?"<>|#&']+/g,' ').replace(/\s+/g,' ').trim().slice(0,60)||'Formular')+'.pdf';
 if(o==='save'){const n=gt({id:V(),title:(it.title||'Formular').slice(0,100),kind:'other',party:it.iss||'',start:'',end:'',notice:'',note:'',files:[],pages:[],ts:Date.now()});n.date=x(new Date());n.src='formular';Ke().items.push(n);$();
  const files=[];for(let k=0;k<C.length;k++){const b=await new Promise(r=>C[k].toBlob(r,'image/jpeg',.85));files.push(new File([b],'formular-'+(k+1)+'.jpg',{type:'image/jpeg'}))}try{await xo(n,files,'orig','')}catch(e){Hooks.err('ffxo',e)}$();T(fft('saved'));return}
 const file=new File([new Blob([Kn(C)],{type:'application/pdf'})],name,{type:'application/pdf'});
 if(o==='send'&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name})}catch{}return}
 const u=URL.createObjectURL(file);if(o==='print'){const w=window.open(u,'_blank');if(!w){const a=document.createElement('a');a.href=u;a.download=name;a.click()}}else{const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove()}setTimeout(()=>URL.revokeObjectURL(u),60000)}
 catch(e){Hooks.err('ffout',e);T('✕')}finally{ffBusy=0}}
/* entry: a «Formular» button in Dokumente (next to Brief · Mappen · Frist · Notiz) */
const FF_IC='<svg class="dhi" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 12h6M10 16h4"/></svg>';
Hooks.on('screen',h=>{try{if(typeof h==='string'&&m.route==='archive'&&h.includes('data-to="notiz" data-gk="1"')&&!h.includes('data-act="ffstart"')){h=h.replace(/(<button type="button" data-act="go" data-to="notiz" data-gk="1">[\s\S]*?<\/button>)/,`$1<button type="button" data-act="ffstart" data-gk="1">${FF_IC}<span>${i(fft('btn'))}</span></button>`)}}catch(e){Hooks.err('ffbtn',e)}return h});
Hooks.act('ffstart',()=>{if(ffD().items.length)R('ffl');else{ffNewPages=[];ffNewSheet()}});
/* Butler voice: «Formular ausfüllen» */
try{const _loc4=bxcLocal;bxcLocal=function(t){if(/(formular|antrag|бланк|анкет|заявлени|form\b)/i.test(t)&&/(ausfüll|füll|заполн|fill|help|hilf|помог)/i.test(t)){setTimeout(()=>{try{bxvClose()}catch{}if(ffD().items.length)R('ffl');else{ffNewPages=[];ffNewSheet()}},500);return{say:'✍ '+fft('newT')}}return _loc4.apply(this,arguments)}}catch{}
Hooks.css('docs-formular',`.ddqa{grid-template-columns:repeat(5,minmax(0,1fr))!important}
.ffw .dcadd{width:100%;margin:6px 0 10px}.ffcard{padding:14px 15px!important;margin:0 0 10px!important;text-align:left}.ffcard h4{margin:0 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#A8842F}
.ffti{display:block;font-size:17px;line-height:1.25}.ffcard small{opacity:.7}.ffl{display:flex;gap:9px;font-size:14.5px;margin:6px 0}.ffl i{font-style:normal;width:20px;text-align:center;flex:none}
.ffbtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.ffb{border:0;border-radius:14px;padding:9px 13px;font:700 14px var(--body,inherit);background:color-mix(in srgb,var(--green,#1F7A5A) 11%,#fff);color:var(--green,#1F7A5A)}
.ffb.p{background:var(--green,#1F7A5A);color:#fff}.ffb.g{background:linear-gradient(180deg,#F3DE9F,#E2BC5C);color:#3b2a00}.ffb[disabled]{opacity:.4}
.ffs{margin:4px 0 8px;opacity:.85}.ffthumbs{display:flex;gap:8px;overflow-x:auto}.ffthumbs img{height:110px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.15)}.ffgo{width:100%;margin-top:14px}
.fftop{display:flex;gap:12px;align-items:flex-start}.ffmini{width:42%;flex:none}.fftop .ffcard{flex:1}
.ffpgs{display:flex;flex-direction:column;gap:12px;margin:0 0 12px}.ffzoom{max-height:44vh;overflow-y:auto;border-radius:10px}
.ffpg{flex:none;position:relative;background:#fff;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.16);overflow:hidden}.ffpg>img{display:block;width:100%}
.ffbx{position:absolute;border-radius:3px}.ffbx.on{outline:3px solid #E0A22B;background:rgba(255,214,102,.28);box-shadow:0 0 0 999px rgba(0,0,0,.08)}
.ffbx em{position:absolute;left:3%;bottom:6%;font:600 clamp(8px,2.2vw,13px) "Segoe Print","Bradley Hand","Comic Sans MS",cursive;color:#1b3fa3;white-space:nowrap;font-style:normal}.ffbx img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.ffprog{height:6px;border-radius:3px;background:rgba(255,255,255,.6);margin:0 0 12px}.ffprog span{display:block;height:100%;border-radius:3px;background:var(--green,#1F7A5A)}
.ffn{font-size:12.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;opacity:.7}.ffh{font-size:15px;margin:6px 0 10px}.ffwarn{font-size:14.5px;background:#FFF3D6;border-radius:12px;padding:9px 11px;margin:0 0 10px;color:#5a4108}
.ffld.warn{box-shadow:0 0 0 2px #E0A22B,0 8px 20px rgba(0,0,0,.06)!important}.ffin{width:100%;box-sizing:border-box;font-size:17px!important;font-weight:700}.ffsrc{display:block;color:var(--green,#1F7A5A);margin-top:6px;opacity:1!important}
.ffopts{display:flex;flex-direction:column;gap:8px}.ffopts .ffb{text-align:left;padding:12px 14px}.ffnav .ffb{flex:1}.ffnav .ffb.p{flex:1.6}
.ffhint{font-size:12.5px;opacity:.6;text-align:center;margin:6px 0 0}.ffsigp{height:44px;background:#fff;border-radius:8px;padding:2px 6px}
.ffsig{width:100%;height:auto;aspect-ratio:3/1;background:#fff;border:1.5px dashed #b9c5bd;border-radius:14px;touch-action:none}
.ffread{text-align:center;padding:10px 0}.ffread .ffpgs{width:62%;margin:0 auto 14px}.ffread b{display:block;font-size:17px}.ffread small{opacity:.65}
.ffscan{position:absolute;left:0;right:0;height:18%;background:linear-gradient(180deg,rgba(224,162,43,0),rgba(224,162,43,.35),rgba(224,162,43,0));animation:ffscan 1.6s ease-in-out infinite alternate}@keyframes ffscan{from{top:0}to{top:82%}}
.ffrow{display:flex!important;gap:12px;padding:12px!important;margin:0 0 10px!important;text-align:left}.ffrow>img{width:64px;height:84px;object-fit:cover;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,.12)}.ffrow b{display:block}.ffrow small{opacity:.65}`);
