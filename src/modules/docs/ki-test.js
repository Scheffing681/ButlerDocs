/* ===== Butler Docs: Butler KI (test) through our own server (v157) =====
   In the downloaded app there is no host AI. If the Post address is set up, the app can ask our Cloudflare server
   (/api/ai, Workers AI, a free daily allowance, no training on the data). The rest of the app does not change:
   the same functions the host AI offered (chat with tools, .json with photos) are given to it here.
   Tools are run on the phone: the model answers with JSON {"actions":[…],"reply":"…"} and the app does the actions. */
const KI_S={t:['Butler-ИИ (тест)','Butler KI (Test)','Butler AI (test)'],
 s:['Бесплатный ИИ через наш сервер (Cloudflare Workers AI, данные не идут на обучение). Слабее платного – для проверки.','Kostenlose KI über unseren Server (Cloudflare Workers AI, Daten werden nicht zum Training genutzt). Schwächer als die bezahlte – zum Ausprobieren.','Free AI through our server (Cloudflare Workers AI, no training on your data). Weaker than the paid one – for trying out.'],
 on:['Включён','Eingeschaltet','On'],off:['Выключен','Ausgeschaltet','Off'],used:['Сегодня: %n из %m запросов','Heute: %n von %m Anfragen','Today: %n of %m requests'],
 lim:['Дневной лимит ИИ исчерпан – завтра снова','KI-Tageslimit erreicht – morgen wieder','Daily AI limit reached – again tomorrow'],
 nos:['ИИ на сервере ещё не подключён (Workers AI → привязка AI)','KI ist auf dem Server noch nicht eingerichtet (Workers AI → Bindung AI)','AI is not set up on the server yet (Workers AI → binding AI)'],
 err:['ИИ сейчас не отвечает','Die KI antwortet gerade nicht','The AI isn’t answering right now'],
 test:['Проверить ИИ','KI jetzt testen','Test the AI now'],testing:['Проверяю …','Teste …','Testing …'],okT:['✓ ИИ отвечает: «%t»','✓ KI antwortet: „%t“','✓ AI answers: “%t”'],
 eAuth:['Сервер не узнал адрес Post – проверьте адрес','Server kennt die Post-Adresse nicht – bitte Adresse prüfen','Server doesn’t know the Post address – please check it'],
 eOld:['На сервере ещё старый код – вставьте новый и нажмите «Bereitstellen»','Auf dem Server läuft noch der alte Code – neuen Code einfügen und «Bereitstellen» tippen','The server still runs the old code – paste the new code and tap «Deploy»'],
 eNet:['Нет связи с сервером butlerx.de','Keine Verbindung zu butlerx.de','No connection to butlerx.de'],
 tapOn:['Выключен – нажмите, чтобы включить','Aus – tippen zum Einschalten','Off – tap to switch on'],tapOff:['Включён – нажмите, чтобы выключить','An – tippen zum Ausschalten','On – tap to switch off'],
 need:['Нужен адрес Post – ИИ работает через тот же сервер','Erst die Post-Adresse einrichten – die KI läuft über denselben Server','Set up the Post address first – the AI runs through the same server']};
const kiT=(k,o)=>{let s=cv5n(KI_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const kiSt={used:0,max:0,err:'',test:''};
const kiReady=()=>{try{const B=brfD();return!!(B.tok&&B.name)&&g.kiOff!==1&&!g.pvOff}catch{return!1}};
let kiKind='';async function kiAs(kind,f){const k0=kiKind;kiKind=kind;try{return await f()}finally{kiKind=k0}}
async function kiCall(messages,o){o=o||{};const B=brfD();if(!B.tok)throw Object.assign(new Error('nobox'),{code:'not_granted'});
 const r=await fetch((B.srv||'https://butlerx.de')+'/api/ai',{method:'POST',headers:{'Content-Type':'application/json','X-Box':B.name,Authorization:'Bearer '+B.tok},body:JSON.stringify({messages,images:o.images||[],max:o.max||1200,kind:o.kind||kiKind||'ask'}),signal:o.signal});
 const j=await r.json().catch(()=>({}));if(j.used){kiSt.used=j.used;kiSt.max=j.max}if(j.use&&typeof aboSeen==='function')aboSeen(j);if(r.status===402&&typeof aboHit==='function'){kiSt.err=j.err;aboHit(j);throw Object.assign(new Error('abo'),{code:'ki_abo',abo:j})}
 if(!r.ok){kiSt.err=j.err||'http';const msg=j.err==='limit'?kiT('lim'):j.err==='noai'?kiT('nos'):kiT('err');try{T(msg)}catch{}throw Object.assign(new Error(msg),{code:j.err==='noai'?'capability_disabled':'ki_'+(j.err||r.status)})}
 kiSt.err='';return String(j.text||'')}
/* weak models sometimes break the JSON ("search_content","args":{…} without "tool":) – rebuild actions and reply from the pieces */
function kiRepair(t){t=String(t||'');if(!/"actions"|"reply"|"tool"|"args"/.test(t))return null;const A=[];const re=/"([a-z_]{3,40})"\s*,\s*"(?:args|arguments)"\s*:\s*(\{[^{}]*\})/g;let mm;
 while((mm=re.exec(t))){let a={};try{a=JSON.parse(mm[2])}catch{}if(!A.some(x=>x.tool===mm[1]&&JSON.stringify(x.args)===JSON.stringify(a)))A.push({tool:mm[1],args:a})}
 const rp=t.match(/"reply"\s*:\s*"((?:\\.|[^"\\])*)"/);let reply='';try{reply=rp?JSON.parse('"'+rp[1]+'"'):''}catch{reply=rp?rp[1]:''}
 return A.length||reply?{actions:A,reply,_rep:1}:null}
const kiLooksJson=t=>/^\s*[\[{]/.test(t)||/"actions"\s*:|"tool"\s*:|"args"\s*:/.test(t);
function kiParse(t){t=String(t||'').replace(/```(?:json)?/gi,'').trim();try{return JSON.parse(t)}catch{}
 for(const[op,cl]of[['{','}'],['[',']']]){const a=t.indexOf(op);if(a<0)continue;let d=0,q=!1,es=!1;for(let k=a;k<t.length;k++){const c=t[k];if(q){if(es)es=!1;else if(c==='\\')es=!0;else if(c==='"')q=!1;continue}if(c==='"')q=!0;else if(c===op)d++;else if(c===cl&&!--d){try{return JSON.parse(t.slice(a,k+1))}catch{break}}}}return null}
const kiB64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
async function kiImgs(L){const out=[];for(const b of(L||[]).slice(0,4)){try{if(typeof b==='string'){out.push(b);continue}let bb=b;if(b.size>1.4e6){try{const u=await zi(b,1400);bb=await(await fetch(u)).blob()}catch{}}out.push(await kiB64(bb))}catch(e){Hooks.err('kiimg',e)}}return out}
function kiToolText(tools){return(tools||[]).map(t=>{const P=(t.inputSchema&&t.inputSchema.properties)||{},req=(t.inputSchema&&t.inputSchema.required)||[];
 return`- ${t.name}: ${t.description||''}\n  args: {${Object.keys(P).map(k=>`"${k}"${req.includes(k)?'':'?'}: ${P[k].type||'string'}${P[k].enum?' ('+P[k].enum.join('|')+')':''}${P[k].description?' – '+P[k].description:''}`).join(', ')}}`}).join('\n')}
/* the chat function the app calls: fn(messages,{tools,signal,onText}) → {text} */
async function kiFn(messages,o){o=o||{};const tools=o.tools||[],sys={role:'system',content:`Du steuerst die App „Butler Docs“ für den Nutzer. Antworte AUSSCHLIESSLICH mit einem JSON-Objekt, ohne Text davor oder danach:
{"actions":[{"tool":"<Name>","args":{…}}],"reply":"<kurze Antwort an den Nutzer in seiner Sprache>"}
Nutze Werkzeuge nur, wenn der Nutzer etwas tun lassen will. Wenn nichts zu tun ist: "actions":[]. Erfinde keine Daten.
"reply": höchstens 2 kurze Sätze, in der SPRACHE DER LETZTEN NUTZERNACHRICHT (Russisch → Russisch, Deutsch → Deutsch …). Nie JSON oder Code im reply.
Zum Öffnen eines Bereichs oder Ordners nutze open_place (nicht open_area). E-Mails kannst du NICHT selbst senden: nutze email_compose – dann tippt der Nutzer in seiner Mail-App auf Senden. Sage nie „gesendet“.
Orte in der App: ${typeof bxpList==='function'?bxpList():''}
${typeof kiCtxText==='function'?kiCtxText():''}
Werkzeuge:
${kiToolText(tools)}`};
 let msgs=[sys].concat((messages||[]).map(x=>({role:x.role==='assistant'?'assistant':'user',content:String(x.content||'')})));let reply='';
 for(let round=0;round<3;round++){const raw=await kiCall(msgs,{signal:o.signal,max:900}),J0=kiParse(raw);
  let J2=J0;if(!J2||typeof J2!=='object'||Array.isArray(J2))J2=kiRepair(raw);
  if(!J2){if(kiLooksJson(raw)&&round<2){msgs=msgs.concat([{role:'assistant',content:raw.slice(0,2000)},{role:'user',content:'Das war kein gültiges JSON. Antworte NUR mit {"actions":[{"tool":"…","args":{…}}],"reply":"…"}.'}]);continue}reply=kiLooksJson(raw)?kiFallback():raw.trim();break}const J=J2;reply=String(J.reply||J.answer||J.text||'').trim();const A=Array.isArray(J.actions)?J.actions:[],res=[];
  for(const a of A.slice(0,6)){const t=tools.find(x=>x.name===(a&&(a.tool||a.name)));if(!t){res.push(`${a&&a.tool}: unbekanntes Werkzeug`);continue}
   try{const r=await t.execute((a.args||a.arguments||{}));res.push(`${t.name}: ${typeof r==='string'?r:JSON.stringify(r)}`.slice(0,1500))}catch(e){res.push(`${t.name}: Fehler – ${e&&e.message||e}`)}}
  const needMore=res.some(x=>!/: ok$/.test(x));if(!A.length||!needMore||round===2)break;
  msgs=msgs.concat([{role:'assistant',content:raw.slice(0,4000)},{role:'user',content:'Ergebnisse der Werkzeuge:\n'+res.join('\n')+'\nAntworte jetzt dem Nutzer im selben JSON-Format (actions nur, wenn noch etwas zu tun ist).'}])}
 if(!reply||kiLooksJson(reply))reply=reply&&kiRepair(reply)&&kiRepair(reply).reply||kiFallback();try{o.onText&&o.onText({text:reply})}catch{}return{text:reply}}
/* the structured call: fn.json(prompt,{images}) → object */
kiFn.json=async(prompt,o)=>{o=o||{};if((o.images||[]).length&&!o.fotoOk&&!(await fotoAsk()))throw Object.assign(new Error('foto'),{code:'ki_foto'});const imgs=await kiImgs(o.images);const raw=await kiCall([{role:'system',content:'Antworte ausschließlich mit gültigem JSON (ein Objekt), ohne Erklärung und ohne Markdown.'},{role:'user',content:String(prompt||'')}],{images:imgs,max:o.max||1600,signal:o.signal,kind:o.kind});
 const J=kiParse(raw);if(!J)throw Object.assign(new Error('nojson'),{code:'ki_json'});return J};
const kiFallback=()=>cv5n(['Готово.','Erledigt.','Done.']);
kiFn.images={maxCount:4};kiFn.ki=1;
function kiPlug(){try{if(sn.fn&&!sn.fn.ki)return;if(kiReady()){if(sn.fn!==kiFn){sn.fn=kiFn;sn.state='on'}}else if(sn.fn===kiFn){sn.fn=null;sn.state='off'}}catch(e){Hooks.err('kiplug',e)}}
try{(sn.ready||Promise.resolve(null)).then(e=>{if(!e)kiPlug()})}catch{}
setTimeout(kiPlug,1800);
Hooks.on('render',()=>{if(!sn.fn||sn.fn.ki)kiPlug()});
/* a card on the Post address screen: on/off, a test button that says exactly what is wrong, today's use */
function kiCard(){const B=brfD(),on=g.kiOff!==1;return`<div class="brfh">🤖 ${i(kiT('t'))}</div><p class="brfrule">${i(kiT('s'))}</p>${B.tok?`<button type="button" class="kitog${on?' on':''}" data-kia="tog"><span>${i(on?kiT('tapOff'):kiT('tapOn'))}</span><i></i></button>
 ${on?`<button type="button" class="brfbtn p kitest" data-kia="test"${kiSt.test==='…'?' disabled':''}>${i(kiSt.test==='…'?kiT('testing'):kiT('test'))}</button>`:''}${kiSt.test&&kiSt.test!=='…'?`<p class="kires${/^✓/.test(kiSt.test)?' ok':''}">${i(kiSt.test)}</p>`:''}
 ${kiSt.max?`<p class="brfrule">${i(kiT('used',{n:kiSt.used,m:kiSt.max}))}</p>`:''}`:`<p class="brfrule">${i(kiT('need'))}</p>`}`}
Hooks.on('render',()=>{try{if(m.route!=='brfa')return;const host=document.querySelector('.brfw .brfnote');if(!host)return;let d=document.getElementById('kicard');
 if(!d){d=document.createElement('div');d.id='kicard';d.className='brfcard brfpad brfw';host.parentNode.insertBefore(d,host)}d.innerHTML=kiCard()}catch(e){Hooks.err('kicard',e)}});
async function kiTest(){kiSt.test='…';const paint=()=>{const d=document.getElementById('kicard');if(d)d.innerHTML=kiCard()};paint();
 try{const B=brfD(),r=await fetch((B.srv||'https://butlerx.de')+'/api/ai',{method:'POST',headers:{'Content-Type':'application/json','X-Box':B.name,Authorization:'Bearer '+B.tok},body:JSON.stringify({messages:[{role:'user',content:'Antworte nur mit dem Wort: Bereit'}],max:20})});
  const j=await r.json().catch(()=>({}));if(j.used){kiSt.used=j.used;kiSt.max=j.max}if(j.use&&typeof aboSeen==='function')aboSeen(j);if(r.status===402&&typeof aboHit==='function'){kiSt.err=j.err;aboHit(j);throw Object.assign(new Error('abo'),{code:'ki_abo',abo:j})}
  kiSt.test=r.ok?kiT('okT',{t:String(j.text||'').trim().slice(0,60)}):j.err==='noai'?kiT('nos'):j.err==='auth'?kiT('eAuth'):j.err==='notfound'?kiT('eOld'):j.err==='limit'?kiT('lim'):kiT('err')+' ('+(j.err||r.status)+(j.msg?': '+j.msg:'')+')'}
 catch(e){kiSt.test=kiT('eNet')}if(/^✓/.test(kiSt.test))kiPlug();paint()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kia=test]');if(b)kiTest()});
Hooks.css('ki-test',`.kitog{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;border-radius:16px;background:rgba(120,140,130,.1);padding:13px 14px;margin:6px 0 8px;font:600 15px var(--body,inherit);color:inherit;text-align:left}
.kitog i{flex:none;width:50px;height:30px;border-radius:15px;background:#C9D1D6;position:relative}.kitog i:after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:left .15s}
.kitog.on i{background:#2E7D52}.kitog.on i:after{left:23px}.kitest{width:100%;margin:2px 0 6px}.kires{margin:6px 0;padding:10px 12px;border-radius:12px;background:#FDE3E0;color:#A12A1E;font-size:14px;font-weight:600}.kires.ok{background:#E3F1E8;color:#1F6B47}`);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kia=tog]');if(!b)return;g.kiOff=g.kiOff===1?0:1;$();kiPlug();v()});
