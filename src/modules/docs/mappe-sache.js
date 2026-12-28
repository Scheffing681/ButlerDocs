/* ===== v162: a Mappe is also «die Sache» – letters about one matter live inside it, Butler keeps track =====
   - Dokumente: under the important areas a glass row «Meine Mappen» (golden folders, deadline or number of letters).
   - In a Mappe: a Butler card (next deadline, what is there, what is missing), tabs «Was ich brauche» | «Schriftverkehr».
     Schriftverkehr = letters from Post (it.mp) and photographed paper letters (g.mail x.mp), newest on top.
     They stay only here (not in the areas) and are not deleted after 30 days while the Mappe exists.
   - A letter in Post: «Butler prüft» (what they want, deadline, which papers you have, which are missing and where to get them)
     and «In Mappe ablegen» (same sender → that Mappe is suggested).
   - «Sache abschließen»: Butler suggests what to keep (Bescheid, Vertrag …) → saved into Dokumente, the rest is deleted with the Mappe.
   - Start «Butler rät»: the nearest deadline of a Mappe or a missing paper.
   - Voice: «zeig mir mein Zeugnis» searches YOUR documents first; several → buttons, the last choice first;
     «Merk dir: Zeugnis ist mein Arbeitszeugnis» → opens it directly next time. List with ✕ under Butler-KI.
   Data: brf item .mp / .bk ; g.mail item .mp ; g.bxMem={last:{term:id},rule:{term:id}} */
const MK_S={mine:['Мои папки','Meine Mappen','My folders'],all:['Все','Alle','All'],neu:['Новая','Neu','New'],mappe:['папка','Mappe','folder'],
 nB:['%n писем','%n Briefe','%n letters'],nB1:['1 письмо','1 Brief','1 letter'],nD:['%n док.','%n Dok.','%n docs'],empty:['пусто','leer','empty'],
 need:['Что нужно','Was ich brauche','What I need'],sv:['Переписка','Schriftverkehr','Correspondence'],
 bk:['Butler · положение дел','Butler · Stand der Sache','Butler · status'],dueIn:['Срок %d – осталось %n дн.','Frist %d – noch %n Tage','Deadline %d – %n days left'],dueT:['Срок %d – сегодня!','Frist %d – heute!','Deadline %d – today!'],
 have:['Есть','Vorhanden','Available'],miss:['Не хватает','Fehlt','Missing'],ask:['🎙 Спросить Butler','🎙 Butler fragen','🎙 Ask Butler'],
 scan:['📷 Скан письма','📷 Brief scannen','📷 Scan letter'],fromPost:['＋ Из почты','＋ Aus Post','＋ From mail'],
 noSv:['Здесь будут письма по этому делу. Отсканируйте бумажное или добавьте из почты.','Hier landen die Briefe zu dieser Sache. Papierbrief scannen oder aus der Post holen.','Letters about this matter land here. Scan a paper letter or add one from your mail.'],
 file:['📂 Положить в папку','📂 In Mappe ablegen','📂 File in folder'],fileQ:['Положить в «%m»?','In „%m“ ablegen?','File in “%m”?'],yes:['Да','Ja','Yes'],
 inM:['📂 В папке «%m»','📂 In Mappe „%m“','📂 In folder “%m”'],filed:['Положено в «%m»','Abgelegt in „%m“','Filed in “%m”'],
 pick:['В какую папку?','In welche Mappe?','Which folder?'],newM:['＋ Новая папка …','＋ Neue Mappe …','＋ New folder …'],nameQ:['Название, напр. «Агентство по труду – пособие»','Name, z. B. „Arbeitsagentur – ALG I“','Name, e.g. “Employment agency”'],create:['Создать','Anlegen','Create'],
 chk:['🎩 Butler проверит: что нужно и чего не хватает','🎩 Butler prüft: Was wird verlangt, was fehlt?','🎩 Butler checks: what is asked, what is missing?'],chkRun:['Butler читает письмо …','Butler liest den Brief …','Butler is reading …'],
 chkH:['Butler проверил','Butler hat geprüft','Butler checked'],want:['Чего хотят','Was wollen sie','What they want'],noKi:['Включите Butler-ИИ в «Почта → адрес»','Butler-KI unter „Post → Adresse“ einschalten','Turn on Butler AI under “Mail → address”'],
 hint:['Подсказка, не юридическая консультация.','Ein Hinweis, keine Rechtsberatung.','A hint, not legal advice.'],
 close:['Закрыть дело …','Sache abschließen …','Close the matter …'],closeQ:['Закрыть дело?','Sache abschließen?','Close the matter?'],
 closeS:['%n писем будут удалены. Butler советует сохранить отмеченные в «Документы»:','%n Briefe werden gelöscht. Butler empfiehlt, die markierten in „Dokumente“ zu behalten:','%n letters will be deleted. Butler suggests keeping the marked ones in “Documents”:'],
 cancel:['Отмена','Abbrechen','Cancel'],closeGo:['Сохранить отмеченные, остальное удалить','Markierte behalten, Rest löschen','Keep marked, delete the rest'],closed:['Дело закрыто','Sache abgeschlossen','Matter closed'],
 addPost:['Письма из почты','Briefe aus der Post','Letters from your mail'],add:['Добавить','Hinzufügen','Add'],none:['Нет писем','Keine Briefe','No letters'],
 rat:['%m: срок %d. %x','%m: Frist %d. %x','%m: deadline %d. %x'],ratMiss:['Не хватает: %x.','Es fehlt: %x.','Missing: %x.'],open:['Открыть папку','Mappe öffnen','Open folder'],
 memH:['Что Butler запомнил','Was Butler sich gemerkt hat','What Butler remembers'],memNone:['Пока ничего. Скажите, напр.: «Запомни: договор — это мой договор аренды».','Noch nichts. Sagen Sie z. B.: „Merk dir: Zeugnis ist mein Arbeitszeugnis“.','Nothing yet. Say e.g. “Remember: contract is my rental agreement”.'],
 memOk:['🧠 Запомнил: «%t» → %d','🧠 Gemerkt: „%t“ → %d','🧠 Remembered: “%t” → %d'],memNo:['Не нашёл документ «%d»','Dokument „%d“ nicht gefunden','Document “%d” not found'],whichDoc:['Какой именно?','Welches meinen Sie?','Which one?'],
 scanGo:['Сфотографируйте письмо – оно попадёт в «%m»','Brief fotografieren – er landet in „%m“','Photograph the letter – it goes to “%m”']};
try{IKN_G.plus=IKN_G.plus||'<path d="M12 6.5v11M6.5 12h11"/>'}catch{}
const mkt=(k,o)=>{if(k==='nB'&&o&&+o.n===1)k='nB1';if(k==='closeS'&&o&&+o.n===1)return cv5n(['Письмо будет удалено. Отмеченное Butler сохранит в «Документы»:','Der Brief wird gelöscht. Markiertes behält Butler in „Dokumente“:','The letter will be deleted. Butler keeps the marked ones in “Documents”:']);let s=cv5n(MK_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const mkL=()=>{try{return mpxD().list}catch{return[]}};
const mkM=id=>mkL().find(z=>z.id===id);
const mkMail=()=>{try{return Bd()}catch{return g.mail||[]}};
const mkTs=v2=>{if(!v2)return 0;if(typeof v2==='number')return v2;const t=Date.parse(String(v2).slice(0,10));return isNaN(t)?0:t};
const mkDay=ts=>{try{return vA(new Date(ts).toISOString().slice(0,10))}catch{return new Date(ts).toLocaleDateString()}};
function mkSv(M){const L=[];try{brfD().items.forEach(it=>{if(it.mp===M.id)L.push({k:'b',id:it.id,at:it.at||0,t:it.subj||brfName(it),s:brfName(it),due:mkTs(it.due||it.term||(it.bk&&it.bk.due)),o:it})})}catch{}
 try{mkMail().forEach(x=>{if(x&&x.mp===M.id)L.push({k:'m',id:x.id,at:x.ts||0,t:x.ref||x.from||'Brief',s:x.from||'',due:mkTs(x.due),o:x})})}catch{}return L.sort((a,b)=>b.at-a.at)}
function mkState(M){const S=mkSv(M),now=Date.now()-864e5,dues=S.filter(x=>x.due&&x.due>=now).sort((a,b)=>a.due-b.due),have=[],miss=[];
 S.forEach(x=>{const bk=x.o&&x.o.bk;if(!bk)return;(bk.need||[]).forEach(n=>{const L=n.have?have:miss;if(!L.some(z=>z.n===n.n))L.push(n)})});return{S,due:dues[0]||null,have,miss}}
const mkDaysTo=ts=>Math.ceil((ts-Date.now())/864e5);
/* --- Dokumente: «Meine Mappen» in glass, right under the important areas --- */
function mkRow(){const L=mkL();const sc=M=>{const s=mkState(M);return(s.due?1e13-s.due:0)+(M.ts||0)};const top=L.slice().sort((a,b)=>sc(b)-sc(a)).slice(0,3);
 const tile=M=>{const s=mkState(M);let sub,red=0;if(s.due){sub='⏰ '+mkDay(s.due.due).replace(/\.\d{4}$/,'');red=1}else if(s.S.length)sub=mkt('nB',{n:s.S.length});else{let n=0;try{n=mpxSum(M).ok+(M.extra||[]).length}catch{}sub=n?mkt('nD',{n}):mkt('empty')}
  return`<button type="button" class="gsroom mkroom" data-act="mkopen" data-id="${i(M.id)}">${iknF('fld','#E0A92E')}<b>${i(typeof mpxShort==='function'?mpxShort(M):mpxName(M))}</b><small${red?' class="mkred"':''}>${i(sub)}</small></button>`};
 return`<div class="gsar gsdoc mkrow"><div class="gsh"><b>${i(mkt('mine'))}</b><button type="button" data-act="go" data-to="mpx">${i(mkt('all'))} ›</button></div><div class="gsrow">${top.map(tile).join('')}<button type="button" class="gsroom mkroom" data-act="mknew">${iknF('plus','#9AA8A1')}<b>${i(mkt('neu'))}</b><small>${i(mkt('mappe'))}</small></button></div></div>`}
/* v165: no big block any more – one golden tile «Meine Mappen» first in the row of areas */
function mkTile(){const L=mkL(),n=L.length;let due=null;for(const M of L){const st=mkState(M);if(st.due&&mkDaysTo(st.due.due)<=14&&(!due||st.due.due<due))due=st.due.due}
 const sub=due?'⏰ '+mkDay(due).replace(/\.\d{4}$/,''):n?cv5n(n===1?['1 папка','1 Mappe','1 folder']:['%n папок','%n Mappen','%n folders']).replace('%n',n):mkt('empty');
 return`<button type="button" class="gsroom mkroom mktile" data-act="mkall">${iknF('fld','#E0A92E')}<b>${i(mkt('mine'))}</b><small${due?' class="mkred"':''}>${i(sub)}</small></button>`}
Hooks.act('mkall',()=>R('mpx'));
/* --- the Mappe screen: Butler card, tabs, Schriftverkehr --- */
function mkSvList(M){const S=mkSv(M);if(!S.length)return`<div class="dhcard mknone">${i(mkt('noSv'))}</div>`;
 return S.map(x=>`<button type="button" class="dhcard mksvr" data-act="mksvopen" data-k="${x.k}" data-id="${i(x.id)}"><span class="mksvi">${x.k==='m'?'📷':'✉️'}</span><span class="mksvt"><small>${i(mkDay(x.at))} · ${i(x.s||'')}</small><b>${i(x.t)}</b>${x.due&&x.due>=Date.now()-864e5?`<em class="mkpill">⏰ ${i(mkDay(x.due))}</em>`:''}</span><span class="ch">›</span></button>`).join('')}
function mkCard(M){const st=mkState(M);if(!st.S.length&&!st.miss.length)return'';const L=[];
 if(st.due){const n=mkDaysTo(st.due.due);L.push(`<div class="mkl"><i>⏰</i><span><b>${i(n<=0?mkt('dueT',{d:mkDay(st.due.due)}):mkt('dueIn',{d:mkDay(st.due.due),n}))}</b><small>${i(st.due.t)}</small></span></div>`)}
 if(st.have.length)L.push(`<div class="mkl"><i>✅</i><span>${i(st.have.map(z=>z.n).join(', '))}</span></div>`);
 st.miss.forEach(z=>L.push(`<div class="mkl"><i>❌</i><span>${i(z.n)}${z.how?`<small>${i(z.how)}</small>`:''}</span></div>`));
 if(!L.length)return'';return`<div class="dhcard mkcard"><h4>🎩 ${i(mkt('bk'))}</h4>${L.join('')}<div class="mkbtns"><button type="button" class="mkb" data-act="mkask" data-id="${i(M.id)}">${i(mkt('ask'))}</button></div></div>`}
Hooks.on('screen',h=>{try{if(typeof h!=='string')return h;
 if(m.route==='archive'&&!h.includes('mktile')){h=h.replace(/<div class="dhcard odl bxmdok">[\s\S]*?<\/button><\/div>/,'');const k='<div class="gsar gsdoc"><div class="gsrow">';const a=h.indexOf(k);if(a>=0)h=h.slice(0,a+k.length)+mkTile()+h.slice(a+k.length)}
 if(m.route==='mpxd'&&h.includes('class="screen dhome mpx mpxd"')&&!h.includes('mktabs')){const M=mkM(mpxCur);if(!M)return h;const st=mkState(M),tab=m.mkTab==='need'?'need':(st.S.length||!(M.tpl)?'sv':'need');let need=0;try{need=mpxSum(M).need}catch{}
  if(!need&&st.S.length){const last=st.S[0];h=h.replace(/<div class="mpxhero">[\s\S]*?<\/small><\/div><\/div>/,`<div class="mpxhero mkhero"><div class="mpxring" style="--p:${st.due?Math.max(8,100-Math.min(100,mkDaysTo(st.due.due)*4)):100}%"><i>${st.S.length}</i></div><div><b>${i(st.due?'⏰ '+mkt('dueIn',{d:mkDay(st.due.due),n:Math.max(0,mkDaysTo(st.due.due))}):mpxName(M))}</b><small>${i(mkt('nB',{n:st.S.length})+' · '+mkDay(last.at))}</small></div></div>`)}
  const tabs=`<div class="mkbtns mktop"><button type="button" class="mkb p" data-act="mkscan" data-id="${i(M.id)}">${i(mkt('scan'))}</button><button type="button" class="mkb" data-act="mkfrompost" data-id="${i(M.id)}">${i(mkt('fromPost'))}</button></div>
  <div class="mktabs"><button type="button" data-act="mktab" data-t="need" class="${tab==='need'?'on':''}">${i(mkt('need'))}</button><button type="button" data-act="mktab" data-t="sv" class="${tab==='sv'?'on':''}">${i(mkt('sv'))} · ${st.S.length}</button></div>`;
  const a=h.indexOf('<div class="dhcard mpxrows">'),b=h.indexOf('<button type="button" class="mpxdel"');if(a<0||b<0)return h;
  const del=st.S.length?`<button type="button" class="mpxdel" data-act="mkclose" data-id="${i(M.id)}">${i(mkt('close'))}</button>`:h.slice(b,h.indexOf('</button>',b)+9);
  const mid=h.slice(a,b),m2=(mid.match(/<div class="mpx2">[\s\S]*?<\/div>/)||[''])[0];const body=tab==='sv'?mkSvList(M)+m2:mid;
  h=h.slice(0,a)+mkCard(M)+tabs+body+del+h.slice(h.indexOf('</button>',b)+9)}
 if(m.route==='brfo'&&h.includes('class="brfmg3"')&&!h.includes('mkfile')){const it=brfD().items.find(q=>q.id===m.brfId);if(it){const a=h.indexOf('<div class="brfmg3"');h=h.slice(0,a)+mkLetterBlock(it)+h.slice(a)}}
 if(m.route==='home'&&h.includes('class="stcard krcalm"')){const r=mkRat();if(r)h=h.replace(/(<div class="stcard krcalm">[\s\S]*?<\/div>)<p>[\s\S]*?<\/p>/,`$1${r}`)}
 if(m.route==='brfa'&&h.includes('class="brfnote"')&&!h.includes('mkmem'))h=h.replace('<p class="brfnote"',mkMemCard()+'<p class="brfnote"')
}catch(e){Hooks.err('mkscreen',e)}return h});
/* --- a letter: Butler check + file into a Mappe --- */
function mkSuggest(it){const nm=brfNm(it);try{const p=brfD().items.find(o=>o!==it&&o.mp&&brfNm(o)===nm&&mkM(o.mp));if(p)return mkM(p.mp)}catch{}return null}
function mkLetterBlock(it){let card='';const bk=it.bk;
 if(bk&&bk.run)card=`<div class="dhcard mkcard"><h4>🎩 ${i(mkt('chkRun'))}</h4></div>`;
 else if(bk){const L=[];if(bk.want)L.push(`<div class="mkl"><i>❓</i><span><b>${i(mkt('want'))}:</b> ${i(bk.want)}</span></div>`);if(bk.due)L.push(`<div class="mkl"><i>⏰</i><span><b>${i(mkDay(mkTs(bk.due)))}</b></span></div>`);
  (bk.need||[]).forEach(n=>L.push(`<div class="mkl"><i>${n.have?'✅':'❌'}</i><span>${i(n.n)}${n.have&&n.doc?` – <u data-act="dzopen" data-id="${i(n.doc)}">${i(mkt('have'))}</u>`:''}${!n.have&&n.how?`<small>${i(n.how)}</small>`:''}</span></div>`));
  card=`<div class="dhcard mkcard"><h4>🎩 ${i(mkt('chkH'))}</h4>${L.join('')}<small class="mkhint">${i(mkt('hint'))}</small></div>`}
 else card=`<button type="button" class="dhcard mkchk" data-act="mkcheck" data-id="${i(it.id)}">${i(mkt('chk'))}</button>`;
 let row;const M=it.mp&&mkM(it.mp);
 if(M)row=`<button type="button" class="dhcard mkfrow mkfile" data-act="mkopen" data-id="${i(M.id)}"><span>${i(mkt('inM',{m:mpxName(M)}))}</span><span class="ch">›</span></button>`;
 else{const S=mkSuggest(it);row=S?`<div class="dhcard mkfrow mkfile"><span>${i(mkt('fileQ',{m:mpxName(S)}))}</span><button type="button" class="mkb p" data-act="mkfileto" data-id="${i(it.id)}" data-m="${i(S.id)}">${i(mkt('yes'))}</button><button type="button" class="mkb" data-act="mkfile" data-id="${i(it.id)}">⋯</button></div>`
  :`<button type="button" class="dhcard mkfrow mkfile" data-act="mkfile" data-id="${i(it.id)}"><span>${i(mkt('file'))}</span><span class="ch">›</span></button>`}
 return card+row}
async function mkCheck(it){if(typeof kiReady!=='function'||!kiReady()||!kiFn||!kiFn.json){T(mkt('noKi'));return}
 it.bk={run:1};v();let docs=[];try{docs=Ke().items.slice(-200).map(d=>`${d.id}: ${d.title||d.dtname||''} (${(()=>{try{return zlt('a_'+zlArea(d))}catch{return''}})()})`)}catch{}
 let txt='';try{txt=(await brfFull(it))||''}catch{}txt=String(txt||it.text||'').slice(0,6000);
 const p=`Brief von ${brfName(it)}, Betreff: ${it.subj||''}\n---\n${txt}\n---\nDokumente des Nutzers (id: Titel (Bereich)):\n${docs.join('\n')||'(keine)'}\n\nAntworte NUR mit JSON: {"want":"was verlangt wird, 1 kurzer Satz, Sprache: ${String(he()).slice(0,2)}","due":"YYYY-MM-DD oder leer","need":[{"n":"Unterlage","doc":"id aus der Liste wenn vorhanden sonst leer","how":"wo man sie bekommt, kurz"}]}. Nur Unterlagen, die der Brief wirklich verlangt.`;
 let J=null;try{J=await kiFn.json(p)}catch(e){Hooks.err('mkcheck',e)}
 if(!J||typeof J!=='object'){delete it.bk;$();v();T(cv5n(['Не получилось','Hat nicht geklappt','Did not work']));return}
 const ids=new Set((()=>{try{return Ke().items.map(d=>d.id)}catch{return[]}})());
 it.bk={at:Date.now(),want:String(J.want||'').slice(0,200),due:/^\d{4}-\d\d-\d\d$/.test(J.due||'')?J.due:'',need:(Array.isArray(J.need)?J.need:[]).slice(0,8).map(n=>({n:String(n.n||n.name||'').slice(0,80),doc:ids.has(n.doc)?n.doc:'',have:ids.has(n.doc),how:String(n.how||'').slice(0,120)})).filter(n=>n.n)};
 if(it.bk.due&&!it.due)it.due=it.bk.due;$();v()}
function mkNewM(name){const M={id:V(),tpl:'',e:'📂',name:String(name||'').trim().slice(0,60)||mkt('mappe'),pk:{},skip:{},extra:[],ord:null,ts:Date.now(),sent:[]};mpxD().list.unshift(M);try{mpxSave()}catch{$()}return M}
function mkFileTo(kind,id,M){const o=kind==='m'?mkMail().find(x=>x.id===id):brfD().items.find(x=>x.id===id);if(!o||!M)return;o.mp=M.id;if(kind==='b'){o.read=1;o.readAt=o.readAt||Date.now()}$();T(mkt('filed',{m:mpxName(M)}));v()}
function mkPickSheet(cb){const L=mkL();H(mkt('pick'),`<div class="dhcard odl">${L.map(M=>`<button type="button" class="odr zlr" data-mk="${i(M.id)}">${iknF('fld','#E0A92E','s')}<span><b>${i(mpxName(M))}</b><small>${i(mkt('nB',{n:mkSv(M).length}))}</small></span></button>`).join('')}</div>
 <div class="mknew"><input type="text" maxlength="60" placeholder="${i(mkt('nameQ'))}"><button type="button" class="mkb p" data-mkn="1">${i(mkt('create'))}</button></div>`,el=>{
 el.addEventListener('click',e=>{const b=e.target.closest('[data-mk],[data-mkn]');if(!b)return;let M;if(b.dataset.mk)M=mkM(b.dataset.mk);else{const v2=el.querySelector('.mknew input').value.trim();if(!v2){el.querySelector('.mknew input').focus();return}M=mkNewM(v2)}
  m.sheet=null;el.remove();cb(M)})})}
/* --- scan a paper letter straight into a Mappe --- */
let mkTarget=null,mkTimer=0;
function mkScan(M){const known=new Set(mkMail().map(x=>x.id).concat(brfD().items.map(x=>x.id)));mkTarget={id:M.id,t:Date.now(),known};T(mkt('scanGo',{m:mpxName(M)}));
 clearInterval(mkTimer);mkTimer=setInterval(()=>{if(!mkTarget||Date.now()-mkTarget.t>15*60e3){clearInterval(mkTimer);mkTarget=null;return}
  const n=mkMail().filter(x=>x&&!mkTarget.known.has(x.id)&&!x.mp);if(n.length){const M2=mkM(mkTarget.id);n.forEach(x=>{x.mp=mkTarget.id;mkTarget.known.add(x.id)});$();if(M2)T(mkt('filed',{m:mpxName(M2)}))}},1500);
 try{L.mlnew()}catch(e){Hooks.err('mkscan',e)}}
function mkFromPost(M){const B=brfD().items.filter(x=>!x.mp).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,25).map(x=>({k:'b',id:x.id,t:x.subj||brfName(x),s:brfName(x),at:x.at}));
 const P=mkMail().filter(x=>x&&!x.mp).slice(0,15).map(x=>({k:'m',id:x.id,t:x.ref||x.from||'Brief',s:x.from||'',at:x.ts}));const A=B.concat(P).sort((a,b)=>(b.at||0)-(a.at||0));
 H(mkt('addPost'),A.length?`<div class="dhcard odl">${A.map(x=>`<label class="odr mkpk"><input type="checkbox" data-k="${x.k}" value="${i(x.id)}"><span><b>${i(x.t)}</b><small>${i(x.s)} · ${i(mkDay(x.at||Date.now()))}</small></span></label>`).join('')}</div><button type="button" class="dcadd gold" data-mkadd="1">${i(mkt('add'))}</button>`:`<p>${i(mkt('none'))}</p>`,el=>{
 el.addEventListener('click',e=>{if(!e.target.closest('[data-mkadd]'))return;el.querySelectorAll('input:checked').forEach(c=>{const o=c.dataset.k==='m'?mkMail().find(x=>x.id===c.value):brfD().items.find(x=>x.id===c.value);if(o)o.mp=M.id});$();m.sheet=null;el.remove();v()})})}
/* --- close the matter --- */
const MK_KEEP=/bescheid|bewilligung|vertrag|urkunde|zeugnis|kündigung|kuendigung|bestätigung der|nachweis|police|versicherungsschein/i;
function mkClose(M){const S=mkSv(M);H(mkt('closeQ'),`<p class="mkcs">${i(mkt('closeS',{n:S.length}))}</p><div class="dhcard odl">${S.map(x=>`<label class="odr mkpk"><input type="checkbox" data-k="${x.k}" value="${i(x.id)}"${MK_KEEP.test(x.t)?' checked':''}><span><b>${i(x.t)}</b><small>${i(x.s)} · ${i(mkDay(x.at))}</small></span></label>`).join('')}</div>
 <div class="mkbtns"><button type="button" class="mkb" data-mkc="0">${i(mkt('cancel'))}</button><button type="button" class="mkb red" data-mkc="1">${i(mkt('closeGo'))}</button></div>`,el=>{
 el.addEventListener('click',async e=>{const b=e.target.closest('[data-mkc]');if(!b)return;if(b.dataset.mkc==='0'){m.sheet=null;el.remove();v();return}
  const keep=new Set([...el.querySelectorAll('input:checked')].map(c=>c.value));
  for(const x of S){if(keep.has(x.id)){if(x.k==='b'){try{delete x.o.mp;await brfSave(x.o,{zl:brfArea(x.o)})}catch(er){Hooks.err('mkkeep',er)}}else delete x.o.mp}
   else if(x.k==='b'){try{brfFree(x.o)}catch{}brfD().items=brfD().items.filter(o=>o!==x.o)}else{try{g.mail=mkMail().filter(o=>o!==x.o)}catch{}}}
  mpxD().list=mkL().filter(z=>z!==M);try{mpxSave()}catch{}$();m.sheet=null;el.remove();T(mkt('closed'));R('mpx',void 0,!0)})})}
/* --- Start «Butler rät» --- */
function mkRat(){let best=null;for(const M of mkL()){const s=mkState(M);if(s.due&&mkDaysTo(s.due.due)<=21&&(!best||s.due.due<best.s.due.due))best={M,s};else if(!best&&s.miss.length)best={M,s}}
 if(!best)return'';const{M,s}=best;const x=s.miss.length?mkt('ratMiss',{x:s.miss.map(z=>z.n).slice(0,2).join(', ')}):(s.due?s.due.t:'');
 const head=s.due?mkt('rat',{m:mpxName(M),d:mkDay(s.due.due),x:''}).trim():mpxName(M)+':';
 return`<p><b>⏰ ${i(head)}</b> ${i(x)}</p><div class="brb"><button type="button" class="mkb g" data-act="mkopen" data-id="${i(M.id)}">${i(mkt('open'))}</button></div>`}
/* --- acts --- */
Hooks.act('mkopen',d=>{mpxCur=d.id;m.mkTab='';R('mpxd')});
Hooks.act('mknew',()=>mkPickSheet(M=>{mpxCur=M.id;m.mkTab='sv';R('mpxd')}));
Hooks.act('mktab',d=>{m.mkTab=d.t;v()});
Hooks.act('mksvopen',d=>{if(d.k==='m'){try{xl(d.id)}catch(e){Hooks.err('mkxl',e)}return}m.brfId=d.id;R('brfo')});
Hooks.act('mkscan',d=>{const M=mkM(d.id);if(M)mkScan(M)});
Hooks.act('mkfrompost',d=>{const M=mkM(d.id);if(M)mkFromPost(M)});
Hooks.act('mkclose',d=>{const M=mkM(d.id);if(M)mkClose(M)});
Hooks.act('mkcheck',d=>{const it=brfD().items.find(x=>x.id===d.id);if(it)mkCheck(it)});
Hooks.act('mkfile',d=>mkPickSheet(M=>mkFileTo('b',d.id,M)));
Hooks.act('mkfileto',d=>mkFileTo('b',d.id,mkM(d.m)));
Hooks.act('mkask',d=>{const M=mkM(d.id);try{kiCtx.made='Mappe '+(M?mpxName(M):'')}catch{}bxvOpen()});
/* ===== Butler voice: your documents first, memory of your choices ===== */
const mkMem=()=>{g.bxMem=g.bxMem||{last:{},rule:{}};g.bxMem.last=g.bxMem.last||{};g.bxMem.rule=g.bxMem.rule||{};return g.bxMem};
/* only what can really be opened: documents (bdoc) and insurance policies (insopen) – other items (bank, open questions …) are left out */
const mkDocsAll=()=>{try{return Ke().items.filter(d=>d&&!d.del&&!d.trash&&!d.insId&&(!d.type||d.type==='ins'))}catch{return[]}};
const MK_PER={m:12,q:4,h:2,y:1,j:1,w:52};
function mkInsYear(d){const P=(d.prices||[]).slice().sort((a,b)=>String(a.from||'').localeCompare(String(b.from||'')));const p=P[P.length-1];if(!p||!(+p.amt>0))return 0;return Math.round(+p.amt*(MK_PER[p.per||'m']||12))/100}
const mkEur=n=>{try{return new Intl.NumberFormat(String(he()).slice(0,2),{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n)}catch{return Math.round(n)+' €'}};
const mkInsAll=()=>mkDocsAll().filter(d=>d.type==='ins'&&!(d.end&&d.end<new Date().toISOString().slice(0,10)));
const mkDocText=d=>{let s=[d.title,d.dtname,d.note,d.notes,d.co,d.polno,d.cat,d.type==='ins'?'versicherung страховка insurance police':''].filter(Boolean).join(' ');try{for(const k in d.f||{}){const v2=d.f[k];if(typeof v2==='string')s+=' '+v2}}catch{}for(const k of['text','txt','ocr','body'])if(typeof d[k]==='string')s+=' '+d[k].slice(0,3000);return s.toLowerCase()};
const MK_FILL=/\b(mir|mich|mein|meine|meinen|meinem|meiner|den|die|das|der|dem|bitte|mal|doch|my|the|please|мне|мой|мою|моё|мое|мои|пожалуйста|benim|bana|lütfen|mój|moja|moje|mi|mon|ma|mes|mes|le|la|les|el|los|las)\b/gi;
function mkTerm(t){return String(t||'').replace(BXO,' ').replace(MK_FILL,' ').replace(/[^\p{L}\p{N} -]+/gu,' ').replace(/\s+/g,' ').trim().toLowerCase()}
function mkDocFind(term){if(!term||term.length<3)return[];const W=term.split(' ').filter(w=>w.length>2);if(!W.length)return[];const out=[];
 for(const d of mkDocsAll()){const T2=mkDocName(d).toLowerCase(),X=mkDocText(d);let sc=0;for(const w of W){if(T2.includes(w))sc+=10+(T2.startsWith(w)?2:0);else if(X.includes(w))sc+=3}if(sc>=W.length*3)out.push({d,sc})}
 return out.sort((a,b)=>b.sc-a.sc||(b.d.ts||0)-(a.d.ts||0)).map(x=>x.d)}
const mkDocName=d=>d.type==='ins'?[d.co,d.title].filter(Boolean).join(' – ')||'—':(d.title||d.dtname||'—');
const mkDocLab=d=>{if(d.type==='ins'){const y=mkInsYear(d);return mkDocName(d)+(y?' · '+mkEur(y)+'/'+cv5n(['год','Jahr','yr']):'')}let a='';try{a=zlt('a_'+zlArea(d))}catch{}return mkDocName(d)+(a?' · '+a:'')};
function mkOpenDoc(d){try{bxvClose()}catch{}if(d.type==='ins'){try{m.insid=d.id;m.insDraft=null;L.insopen({id:d.id});return}catch(e){Hooks.err('mkins',e)}}m.bdid=d.id;R('bdoc')}
{const _loc=bxcLocal;bxcLocal=function(t){const T=String(t||'').trim();
 const rm=T.match(/^(?:merk dir|merke dir|запомни|remember)[:,]?\s*(?:wenn ich|когда я (?:говорю|скажу)|when i say)?\s*[„"«]?(.+?)[“"»]?(?:\s+sage,?)?(?:\s*(?:=|—|→|-)\s*|\s+(?:meine ich|ist|это|значит|means|is)\s+)(.+)$/i);
 if(rm){const term=mkTerm(rm[1]),L=mkDocFind(mkTerm(rm[2]));if(!L.length)return{say:mkt('memNo',{d:rm[2]})};mkMem().rule[term]=L[0].id;$();return{say:mkt('memOk',{t:term,d:L[0].title||L[0].dtname||''})}}
 const sup=/(teuerst|höchst|am meisten|дорог|дороже|most expensive|en pahalı|najdroż|plus cher|más car)/i.test(T)?-1:/(billigst|günstigst|дешев|дешёв|cheapest|en ucuz|najtań|moins cher|más barat)/i.test(T)?1:0;
 if(sup&&/(versicher|страх|insur|sigort|ubezp|assur|segur|police|полис)/i.test(T)){const I=mkInsAll().map(d=>({d,y:mkInsYear(d)})).filter(x=>x.y>0).sort((a,b)=>sup<0?b.y-a.y:a.y-b.y);
  if(!I.length)return{say:cv5n(['У страховок пока не указаны взносы.','Bei Ihren Versicherungen sind noch keine Beiträge eingetragen.','No premiums are entered for your insurances yet.'])};
  const t=I[0];return{say:cv5n(sup<0?['Самая дорогая: %n – %y в год.','Am teuersten: %n – %y im Jahr.','Most expensive: %n – %y a year.']:['Самая дешёвая: %n – %y в год.','Am günstigsten: %n – %y im Jahr.','Cheapest: %n – %y a year.']).replace('%n',mkDocName(t.d)).replace('%y',mkEur(t.y)),chips:I.slice(0,3).map(x=>['📄 '+mkDocLab(x.d),'@doc:'+x.d.id])}}
 const isOpen=BXO.test(T)||T.split(/\s+/).length<=2;
 if(isOpen&&!/(neu|new|нов|erstell|созда|add|anleg|schreib|напиш|lösch|удал)/i.test(T)){const term=mkTerm(T),M=mkMem();
  if(term){const rid=M.rule[term];const rd=rid&&mkDocsAll().find(d=>d.id===rid);if(rd)return{godoc:rd,say:'✓ '+mkDocName(rd)};
   const L=mkDocFind(term);if(L.length===1&&String(mkDocName(L[0])).toLowerCase().includes(term.split(' ')[0]))return{godoc:L[0],say:'✓ '+mkDocName(L[0])};
   if(L.length>1){const lid=M.last[term];L.sort((a,b)=>(b.id===lid)-(a.id===lid));const pl=bxpFind(T.replace(BXO,' ')).filter(p=>p.zl).slice(0,1);
    return{say:mkt('whichDoc'),chips:L.slice(0,3).map(d=>['📄 '+mkDocLab(d),'@doc:'+d.id+'|'+term]).concat(pl.map(p=>[p.label,'@'+p.key]))}}}}
 return _loc.apply(this,arguments)}}
/* bxvGo knows {go}; teach it {godoc} without touching it: turn it into a place-like object */
{const _bpg=bxpGo;bxpGo=function(p){if(p&&p.doc)return mkOpenDoc(p.doc);return _bpg.apply(this,arguments)}}
{const _loc2=bxcLocal;bxcLocal=function(t){const r=_loc2.apply(this,arguments);if(r&&r.godoc){r.go={doc:r.godoc,label:mkDocName(r.godoc)};delete r.godoc}return r}}
{const _qi3=qi;qi=function(id){id=String(id||'');if(id.startsWith('@doc:')){const[did,term]=id.slice(5).split('|');const d=mkDocsAll().find(x=>x.id===did);if(term){mkMem().last[term]=did;$()}if(d)return mkOpenDoc(d);return}return _qi3.apply(this,arguments)}}
/* the AI gets the list of documents and two tools */
{const _ctx=kiCtxText;kiCtxText=function(){let s=_ctx();try{const D=mkDocsAll().slice(-80).map(d=>d.title||d.dtname).filter(Boolean);if(D.length)s+='\nDokumente des Nutzers: '+D.join('; ');const I=mkInsAll().map(d=>mkDocName(d)+(mkInsYear(d)?' ('+mkInsYear(d)+' €/Jahr)':''));if(I.length)s+='\nVersicherungen: '+I.join('; ');const M=mkL().map(z=>mpxName(z));if(M.length)s+='\nMappen: '+M.join('; ')}catch{}return s}}
{const _is5=is;is=function(s){const L=_is5(s);try{L.push(
 {name:'open_document',description:'Ein Dokument des Nutzers öffnen (Suche in Titeln und Text). Bei mehreren Treffern wählt der Nutzer per Taste.',inputSchema:{type:'object',properties:{query:{type:'string'}},required:['query']},
  execute:a=>{const term=mkTerm(a.query),L=mkDocFind(term);if(!L.length)return'nichts gefunden';const rid=mkMem().rule[term];const one=rid&&L.find(d=>d.id===rid)||(L.length===1?L[0]:null);
   if(one){s.push({l:one.title||'—',id:'@doc:'+one.id,open:!0});return'geöffnet: '+(one.title||'')}L.slice(0,3).forEach(d=>s.push({l:'📄 '+mkDocLab(d),id:'@doc:'+d.id+'|'+term}));return'mehrere Treffer – der Nutzer wählt: '+L.slice(0,3).map(mkDocLab).join(' / ')}},
 {name:'remember_rule',description:'Merken, welches Dokument ein Wort meint (z. B. „Zeugnis“ → Arbeitszeugnis).',inputSchema:{type:'object',properties:{term:{type:'string'},document:{type:'string'}},required:['term','document']},
  execute:a=>{const L=mkDocFind(mkTerm(a.document));if(!L.length)return'Dokument nicht gefunden';mkMem().rule[mkTerm(a.term)]=L[0].id;$();return'gemerkt'}},
 {name:'file_letter',description:'Den aktuellen Brief in eine Mappe (Sache) ablegen; mappe = Name, neue wird angelegt wenn nötig.',inputSchema:{type:'object',properties:{mappe:{type:'string'}},required:['mappe']},
  execute:a=>{const it=brfD().items.find(x=>x.id===(m.brfId||kiCtx.letter));if(!it)return'kein Brief offen';const q=String(a.mappe||'').toLowerCase();let M=mkL().find(z=>mpxName(z).toLowerCase().includes(q));if(!M)M=mkNewM(a.mappe);it.mp=M.id;$();return'abgelegt in '+mpxName(M)}}
 )}catch(e){Hooks.err('mktools',e)}return L}}
/* the memory list, under Butler-KI */
function mkMemCard(){const M=mkMem(),R2=Object.entries(M.rule);const D=mkDocsAll();
 return`<div class="dhcard mkmem"><h4>🧠 ${i(mkt('memH'))}</h4>${R2.length?R2.map(([t,id])=>{const d=D.find(x=>x.id===id);return`<div class="mkmr"><span>„${i(t)}“ → ${i(d?d.title||d.dtname||'—':'?')}</span><button type="button" data-act="mkmemdel" data-t="${i(t)}" aria-label="✕">✕</button></div>`}).join(''):`<small>${i(mkt('memNone'))}</small>`}</div>`}
Hooks.act('mkmemdel',d=>{const M=mkMem();delete M.rule[d.t];delete M.last[d.t];$();v()});
Hooks.css('docs-mappe-sache',`html:root .dvov,html:root .dvov .dvtt,html:root .dvov .dvx,html:root .dvov .dvtabs button,html:root .dvov .dvft button,html:root .dvov .dvpg,html:root .dvov .dvz{color:#F6EBCF!important}
html:root .dvov .dvtt{color:#fff!important}html:root .dvov .dvx,html:root .dvov .dvft button{background:rgba(255,255,255,.12)!important;border-color:rgba(232,205,145,.7)!important}html:root .dvov .dvtabs button{border-color:rgba(232,205,145,.55)!important}html:root .dvov .dvtabs button.on{background:#E8CD91!important;color:#1d1608!important;border-color:#E8CD91!important}html:root .dvov .dvpg,html:root .dvov .dvz{opacity:.9!important}
.mkrow{margin-top:12px}.mkrow .gsh{display:flex;justify-content:space-between;align-items:baseline;padding:2px 6px 8px}.mkrow .gsh b{font-size:17px}.mkrow .gsh button{border:0;background:none;color:var(--green,#1F7A5A);font-weight:700;font-size:14px}
.mkred{color:#B23A2B!important;font-weight:800!important}
.mkcard{padding:14px 15px!important;margin:0 0 10px!important;text-align:left}.mkcard h4{margin:0 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#A8842F}
.mkl{display:flex;gap:9px;align-items:flex-start;font-size:14.5px;line-height:1.35;margin:6px 0}.mkl i{font-style:normal;width:20px;flex:none;text-align:center}.mkl small{display:block;opacity:.7;font-size:12.5px}.mkl u{color:var(--green,#1F7A5A);font-weight:700;cursor:pointer}
.mkhint{display:block;opacity:.6;font-size:12px;margin-top:8px}
.mkbtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.mktop{margin:0 0 10px}.mkb{border:0;border-radius:14px;padding:9px 13px;font:700 14px var(--body,inherit);background:color-mix(in srgb,var(--green,#1F7A5A) 11%,#fff);color:var(--green,#1F7A5A);cursor:pointer}
.mkb.p{background:var(--green,#1F7A5A);color:#fff}.mkb.g{background:linear-gradient(180deg,#F3DE9F,#E2BC5C);color:#3b2a00}.mkb.red{background:#A2372A;color:#fff;flex:1}
.mktabs{display:flex;background:rgba(255,255,255,.5);border-radius:18px;padding:4px;margin:0 0 10px}.mktabs button{flex:1;border:0;background:none;padding:9px 6px;border-radius:14px;font:700 14px var(--body,inherit);color:#55635c}.mktabs button.on{background:#fff;color:var(--green,#1F7A5A);box-shadow:0 2px 8px rgba(0,0,0,.08)}
.mksvr{display:flex!important;gap:11px;align-items:center;width:100%;border:0;text-align:left;color:inherit;padding:12px 14px!important;margin:0 0 9px!important}.mksvi{font-size:21px}.mksvt{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.mksvt small{opacity:.65;font-size:12px;font-weight:700}.mksvt b{font-size:15px}
.mkpill{align-self:flex-start;font-style:normal;font-size:11.5px;font-weight:800;border-radius:99px;padding:2px 8px;background:#FBE3DE;color:#A2372A}
.mknone{padding:16px!important;font-size:14px;opacity:.8;margin:0 0 10px!important}
.mkchk{width:100%;border:0;text-align:left;font:700 14.5px var(--body,inherit);color:#8a6a1e;padding:13px 15px!important;margin:0 0 10px!important;cursor:pointer}
.mkfrow{display:flex!important;gap:8px;align-items:center;width:100%;border:0;text-align:left;color:inherit;padding:11px 14px!important;margin:0 0 12px!important;font-size:14.5px}.mkfrow>span:first-child{flex:1}
.mknew{display:flex;gap:8px;margin-top:10px}.mknew input{flex:1;min-width:0;border:1.5px solid #d6ddd8;border-radius:12px;padding:10px 12px;font:inherit}
.mkpk{display:flex!important;gap:10px;align-items:center}.mkpk input{width:20px;height:20px;flex:none}.mkpk span{display:flex;flex-direction:column}.mkcs{margin:0 0 10px;opacity:.8}
.mkmem{padding:14px 15px!important;margin:10px 0!important}.mkmem h4{margin:0 0 8px;font-size:14px}.mkmr{display:flex;gap:8px;align-items:center;font-size:14px;padding:6px 0;border-top:1px solid rgba(0,0,0,.06)}.mkmr span{flex:1}.mkmr button{border:0;background:none;font-size:16px;opacity:.6}`);
