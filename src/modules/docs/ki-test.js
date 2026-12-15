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
 need:['Нужен адрес Post – ИИ работает через тот же сервер','Erst die Post-Adresse einrichten – die KI läuft über denselben Server','Set up the Post address first – the AI runs through the same server']};
const kiT=(k,o)=>{let s=cv5n(KI_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const kiSt={used:0,max:0,err:''};
const kiReady=()=>{try{const B=brfD();return!!(B.tok&&B.name)&&g.kiOff!==1&&!g.pvOff}catch{return!1}};
async function kiCall(messages,o){o=o||{};const B=brfD();if(!B.tok)throw Object.assign(new Error('nobox'),{code:'not_granted'});
 const r=await fetch((B.srv||'https://butlerx.de')+'/api/ai',{method:'POST',headers:{'Content-Type':'application/json','X-Box':B.name,Authorization:'Bearer '+B.tok},body:JSON.stringify({messages,images:o.images||[],max:o.max||1200}),signal:o.signal});
 const j=await r.json().catch(()=>({}));if(j.used){kiSt.used=j.used;kiSt.max=j.max}
 if(!r.ok){kiSt.err=j.err||'http';const msg=j.err==='limit'?kiT('lim'):j.err==='noai'?kiT('nos'):kiT('err');try{T(msg)}catch{}throw Object.assign(new Error(msg),{code:j.err==='noai'?'capability_disabled':'ki_'+(j.err||r.status)})}
 kiSt.err='';return String(j.text||'')}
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
Werkzeuge:
${kiToolText(tools)}`};
 let msgs=[sys].concat((messages||[]).map(x=>({role:x.role==='assistant'?'assistant':'user',content:String(x.content||'')})));let reply='';
 for(let round=0;round<3;round++){const raw=await kiCall(msgs,{signal:o.signal,max:900}),J=kiParse(raw);
  if(!J||typeof J!=='object'){reply=raw.trim();break}reply=String(J.reply||J.answer||J.text||'').trim();const A=Array.isArray(J.actions)?J.actions:[],res=[];
  for(const a of A.slice(0,6)){const t=tools.find(x=>x.name===(a&&(a.tool||a.name)));if(!t){res.push(`${a&&a.tool}: unbekanntes Werkzeug`);continue}
   try{const r=await t.execute((a.args||a.arguments||{}));res.push(`${t.name}: ${typeof r==='string'?r:JSON.stringify(r)}`.slice(0,1500))}catch(e){res.push(`${t.name}: Fehler – ${e&&e.message||e}`)}}
  const needMore=res.some(x=>!/: ok$/.test(x));if(!A.length||!needMore||round===2)break;
  msgs=msgs.concat([{role:'assistant',content:raw.slice(0,4000)},{role:'user',content:'Ergebnisse der Werkzeuge:\n'+res.join('\n')+'\nAntworte jetzt dem Nutzer im selben JSON-Format (actions nur, wenn noch etwas zu tun ist).'}])}
 if(!reply)reply='✓';try{o.onText&&o.onText({text:reply})}catch{}return{text:reply}}
/* the structured call: fn.json(prompt,{images}) → object */
kiFn.json=async(prompt,o)=>{o=o||{};const imgs=await kiImgs(o.images);const raw=await kiCall([{role:'system',content:'Antworte ausschließlich mit gültigem JSON (ein Objekt), ohne Erklärung und ohne Markdown.'},{role:'user',content:String(prompt||'')}],{images:imgs,max:1600,signal:o.signal});
 const J=kiParse(raw);if(!J)throw Object.assign(new Error('nojson'),{code:'ki_json'});return J};
kiFn.images={maxCount:4};kiFn.ki=1;
function kiPlug(){try{if(sn.fn&&!sn.fn.ki)return;if(kiReady()){if(sn.fn!==kiFn){sn.fn=kiFn;sn.state='on'}}else if(sn.fn===kiFn){sn.fn=null;sn.state='off'}}catch(e){Hooks.err('kiplug',e)}}
try{(sn.ready||Promise.resolve(null)).then(e=>{if(!e)kiPlug()})}catch{}
setTimeout(kiPlug,1800);
Hooks.on('render',()=>{if(!sn.fn||sn.fn.ki)kiPlug()});
/* a card on the Post address screen: on/off and today's use */
Hooks.on('render',()=>{try{if(m.route!=='brfa')return;const host=document.querySelector('.brfw .brfnote');if(!host||document.getElementById('kicard'))return;const B=brfD();
 const d=document.createElement('div');d.id='kicard';d.className='brfcard brfpad brfw';
 d.innerHTML=`<div class="brfh">🤖 ${i(kiT('t'))}</div><p class="brfrule">${i(kiT('s'))}</p>${B.tok?`<button type="button" class="brfopt" data-kia="tog"><span>${i(g.kiOff===1?kiT('off'):kiT('on'))}</span><i class="brftg${g.kiOff===1?'':' on'}"></i></button>${kiSt.max?`<p class="brfrule">${i(kiT('used',{n:kiSt.used,m:kiSt.max}))}</p>`:''}${kiSt.err==='noai'?`<p class="brfrule warn">${i(kiT('nos'))}</p>`:''}`:`<p class="brfrule">${i(kiT('need'))}</p>`}`;
 host.parentNode.insertBefore(d,host)}catch(e){Hooks.err('kicard',e)}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kia=tog]');if(!b)return;g.kiOff=g.kiOff===1?0:1;$();kiPlug();v()});
