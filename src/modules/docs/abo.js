/* ===== v171: Butler Plus (subscription) – built in, switched on later =====
   The server decides everything (plan, monthly counters, which AI). The app only shows it:
   «Ihr Abo» card in Profil, the Butler Plus sheet, and the card on a letter when the free letters are used up.
   Test phase (server var BILLING not "on"): nothing is blocked, the counters only run along.
   Free: Llama, 5 letters + 20 questions a month. Plus 4,99 €: Claude Haiku, 200 letters (first 3 months) then 150, drafts.
   Payment: Stripe Checkout as soon as the server has STRIPE_KEY + STRIPE_PRICE; Apple In-App Purchase comes with the App Store app. */
const AB_S={title:['Ваша подписка','Ihr Abo','Your plan'],free:['Бесплатно','Gratis','Free'],plus:['Plus','Plus','Plus'],test:['Тестовая фаза · всё бесплатно','Testphase · alles frei','Test phase · all free'],
 letters:['Прочитано писем','Briefe gelesen','Letters read'],asks:['Вопросов Butler','Fragen an Butler','Questions to Butler'],of:['%a из %b','%a von %b','%a of %b'],
 testNote:['Счётчик уже идёт (для теста). Лимиты начнут действовать, когда запустится подписка.','Zähler läuft schon mit (zum Testen). Grenzen gelten erst, wenn das Abo startet.','The counter already runs (for testing). Limits apply once the subscription starts.'],
 reset:['Обновится %d','Neu am %d','Resets on %d'],plusBtn:['Butler Plus · 4,99 €/мес.','Butler Plus · 4,99 €/Monat','Butler Plus · €4.99/month'],soon:['Butler Plus · скоро','Butler Plus · bald verfügbar','Butler Plus · coming soon'],
 manage:['Управлять подпиской','Abo verwalten','Manage subscription'],ends:['Plus до %d','Plus bis %d','Plus until %d'],model_claude:['ИИ: Claude Haiku','KI: Claude Haiku','AI: Claude Haiku'],model_llama:['ИИ: стандартный (Llama)','KI: Standard (Llama)','AI: standard (Llama)'],
 code:['Тест-код','Test-Code','Test code'],codeT:['Тест-код Plus','Test-Code für Plus','Plus test code'],codeS:['Код хранится только в Cloudflare. Не пересылайте его.','Der Code liegt nur in Cloudflare. Bitte nicht weitergeben.','The code lives only in Cloudflare. Please do not pass it on.'],codeOk:['Plus включён (тест)','Plus ist an (Test)','Plus is on (test)'],codeBad:['Код не подходит','Code passt nicht','Wrong code'],
 plusOff:['Выключить Plus (тест)','Plus ausschalten (Test)','Turn Plus off (test)'],
 pwSub:['Ваш Butler читает вашу почту','Ihr Butler liest Ihre Post','Your Butler reads your mail'],
 f1:['5 писем в месяц','5 Briefe / Monat','5 letters / month'],f2:['20 вопросов Butler','20 Fragen an Butler','20 questions to Butler'],f3:['Папки, сроки, скан','Ordner, Fristen, Scan','Folders, deadlines, scan'],f4:['Стандартный ИИ (Llama)','Standard-KI (Llama)','Standard AI (Llama)'],
 p1:['200 писем в месяц','200 Briefe / Monat','200 letters / month'],p1s:['первые 3 месяца, потом 150','erste 3 Monate, danach 150','first 3 months, then 150'],p2:['Черновики ответов','Antwort-Entwürfe','Reply drafts'],p3:['Claude Haiku – сильнее ИИ','Claude Haiku – stärkere KI','Claude Haiku – stronger AI'],
 perM:['в месяц · отменить в любой момент','pro Monat · jederzeit kündbar','per month · cancel anytime'],
 testBox:['Тестовая фаза: подписка ещё не активна. До запуска в App Store всё бесплатно.','Testphase: Abo noch nicht aktiv. Bis zum Start im App Store ist alles frei.','Test phase: the subscription is not active yet. Until the App Store launch everything is free.'],
 buy:['Оформить Butler Plus','Butler Plus abonnieren','Get Butler Plus'],soonBtn:['Скоро','Bald verfügbar','Coming soon'],
 foot:['Отмена одним касанием в «Профиль › Подписка».','Kündigen mit einem Tipp in „Profil › Abo“.','Cancel with one tap in “Profile › Plan”.'],
 privT:['Ваши данные','Ihre Daten','Your data'],priv:['Документы лежат на телефоне. В текстах для ИИ мы заменяем имя, адрес и IBAN метками. Фото отправляем, только если вы согласны.','Dokumente liegen auf dem Telefon. In Texten für die KI ersetzen wir Name, Adresse und IBAN durch Platzhalter. Fotos schicken wir nur, wenn Sie zustimmen.','Documents are stored on the phone. In texts for the AI we replace name, address and IBAN with placeholders. We send photos only if you agree.'],
 limT:['Бесплатные письма в этом месяце закончились','Ihre Gratis-Briefe für diesen Monat sind aufgebraucht','Your free letters for this month are used up'],
 limS:['Butler снова прочитает бесплатно %d – или сразу с Butler Plus.','Butler liest wieder kostenlos ab %d – oder sofort mit Butler Plus.','Butler reads for free again from %d – or right away with Butler Plus.'],
 askLim:['Бесплатные вопросы в этом месяце закончились','Ihre Gratis-Fragen für diesen Monat sind aufgebraucht','Your free questions for this month are used up'],draftPlus:['Черновики ответов – в Butler Plus','Antwort-Entwürfe gibt es mit Butler Plus','Reply drafts come with Butler Plus'],
 see:['Посмотреть Butler Plus','Butler Plus ansehen','See Butler Plus'],self:['Прочитаю сам','Selbst lesen','Read it myself'],welcome:['Добро пожаловать в Butler Plus','Willkommen bei Butler Plus','Welcome to Butler Plus'],fail:['Не получилось','Hat nicht geklappt','Did not work']};
const abot=(k,o)=>{let s=cv5n(AB_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const aboNext=()=>{const d=new Date();const n=new Date(d.getFullYear(),d.getMonth()+1,1);return String(n.getDate()).padStart(2,'0')+'.'+String(n.getMonth()+1).padStart(2,'0')+'.'};
async function aboFetch(path,body){const B=brfD();if(!B.tok)throw new Error('nobox');const r=await fetch((B.srv||'https://butlerx.de')+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-Box':B.name,Authorization:'Bearer '+B.tok},...(body?{body:JSON.stringify(body)}:{})});const j=await r.json().catch(()=>({}));j._st=r.status;return j}
let aboBusy=0;
async function aboLoad(force){const A=g.abo||{};if(aboBusy||(!force&&A.at&&Date.now()-A.at<6e5))return A;const B=brfD();if(!B.tok)return A;aboBusy=1;
 try{const j=await aboFetch('/api/me');if(j&&j.plan){g.abo={...j,at:Date.now()};delete g.abo._st;$();if(m.route==='profile')v()}}catch{}aboBusy=0;return g.abo||A}
function aboSeen(j){g.abo=Object.assign(g.abo||{},{use:j.use,lim:j.lim,plan:j.plan||((g.abo||{}).plan)});if(j.model)g.abo.model=j.model;try{$()}catch{}}
const aboBlocked=k=>{const A=g.abo||{};return!!(A.billing&&A.plan!=='plus'&&A.use&&A.lim&&(A.use[k]||0)>=(A.lim[k]||0))};
function aboHit(j){aboSeen(j);g.abo.billing=!0;const why=j.err==='plus'?'draftPlus':j.kind==='ask'?'askLim':'limT';setTimeout(()=>aboSheet(why),60)}
function aboLimCard(it){if(it&&it.axLimOk)return'';return`<div class="bpllim"><b>🎩 ${i(abot('limT'))}</b><p>${i(abot('limS',{d:aboNext()}))}</p><div class="bplbar"><i style="width:100%"></i></div><div class="bplrow"><button type="button" class="bplgold" data-act="aboshow">${i(abot('see'))}</button><button type="button" class="bplghost" data-act="aboself" data-id="${i(it?it.id:'')}">${i(abot('self'))}</button></div></div>`}
Hooks.act('aboshow',()=>aboSheet());
Hooks.act('aboself',d=>{const it=axItem(d.id||m.brfId);if(it){it.axLimOk=1;$();if(it.pap)xl(it.id);else v()}});
/* --- the Butler Plus sheet --- */
function aboSheet(why){const A=g.abo||{},on=!!A.billing,pay=!!A.pay&&A.plan!=='plus';
 H('',`<div class="bplpw">${why?`<div class="bplwhy">${i(abot(why))}</div>`:''}<div class="bplorb">B</div><div class="bplt">Butler Plus</div><div class="bpls">${i(abot('pwSub'))}</div>
 <div class="bplcols"><div class="bplc"><b>${i(abot('free'))}</b>✓ ${i(abot('f1'))}<br>✓ ${i(abot('f2'))}<br>✓ ${i(abot('f3'))}<br>· ${i(abot('f4'))}<span class="bplpr">0 €</span></div>
 <div class="bplc p"><b>Plus ⭐</b>✓ ${i(abot('p1'))}<small>${i(abot('p1s'))}</small>✓ ${i(abot('p2'))}<br>✓ ${i(abot('p3'))}<span class="bplpr">4,99 €</span><small>${i(abot('perM'))}</small></div></div>
 ${on?'':`<div class="bpltest">🧪 ${i(abot('testBox'))}</div>`}
 <div class="bpltest bplpriv">🛡 <b>${i(abot('privT'))}:</b> ${i(abot('priv'))}</div>
 <button type="button" class="bplmain" data-x="buy"${pay?'':' disabled'}>${i(pay?abot('buy'):A.plan==='plus'?abot('plus'):abot('soonBtn'))}</button>
 <div class="bplpay"><span>Apple Pay</span><span>Google Pay</span><span>${i(cv5n(['Карта','Karte','Card']))}</span><span>PayPal</span></div><p class="bplfoot">${i(abot('foot'))}</p></div>`,el=>{
 el.addEventListener('click',async e=>{const b=e.target.closest('[data-x=buy]');if(!b||b.disabled)return;b.disabled=!0;
  try{const j=await aboFetch('/api/checkout',{back:location.href.split('#')[0].split('?')[0]});if(j.url){location.href=j.url;return}T(abot('fail'))}catch{T(abot('fail'))}b.disabled=!1})})}
/* --- test code (secret PLUS_CODE in Cloudflare) --- */
function aboCode(){H(abot('codeT'),`<input class="field" id="abcode" type="password" autocomplete="off" placeholder="••••••"><p class="bplfoot" style="text-align:left">${i(abot('codeS'))}</p><button type="button" class="bplmain" data-x="ok">OK</button>`,el=>{
 el.querySelector('[data-x=ok]').onclick=async()=>{const c=el.querySelector('#abcode').value.trim();if(!c)return;try{const j=await aboFetch('/api/plus',{code:c});if(j.plan==='plus'){T(abot('codeOk'));m.sheet=null;el.closest('.sheet,.dtsheet')?.remove();await aboLoad(1);v()}else T(abot('codeBad'))}catch{T(abot('fail'))}}})}
Hooks.act('abocode',()=>aboCode());
Hooks.act('aboplusoff',async()=>{try{await aboFetch('/api/plus',{off:1});await aboLoad(1);v()}catch{T(abot('fail'))}});
Hooks.act('aboplus',()=>aboSheet());
Hooks.act('abomanage',async()=>{try{const j=await aboFetch('/api/portal',{back:location.href.split('#')[0].split('?')[0]});if(j.url){location.href=j.url;return}}catch{}T(abot('fail'))});
/* --- «Ihr Abo» in Profil --- */
function aboCard(){const A=g.abo||{},use=A.use||{brief:0,ask:0},lim=A.lim||{brief:5,ask:20},plus=A.plan==='plus',on=!!A.billing;
 const bar=(k,lab)=>{const n=use[k]||0,L=lim[k]||1,p=Math.min(100,Math.round(n/L*100));return`<div class="bplln">${i(lab)}<span>${i(abot('of',{a:n,b:L}))}</span><div class="bplbar"><i class="${p>=80?'o':''}" style="width:${Math.max(p,3)}%"></i></div></div>`};
 const tag=on?(plus?abot('plus'):abot('free')):abot('test');
 const btn=plus?(A.src==='stripe'?`<button type="button" class="bplmain" data-act="abomanage">${i(abot('manage'))}</button>`:''):`<button type="button" class="bplmain${A.pay?'':' dim'}" data-act="aboplus">${i(A.pay?abot('plusBtn'):abot('soon'))}</button>`;
 return`<div class="bplcard"><h4>${i(abot('title'))} <span class="bpltag${on?'':' t'}">${i(tag)}</span></h4>${bar('brief',abot('letters'))}${bar('ask',abot('asks'))}
 <small>${i(on?abot('reset',{d:aboNext()}):abot('testNote'))}${A.model?' · '+i(abot('model_'+A.model)):''}${plus&&A.until?' · '+i(abot('ends',{d:new Date(A.until).toLocaleDateString('de-DE')})):''}</small>${btn}
 <div class="bpllinks">${A.test&&!plus?`<button type="button" data-act="abocode">${i(abot('code'))}</button>`:''}${plus&&A.src==='test'?`<button type="button" data-act="aboplusoff">${i(abot('plusOff'))}</button>`:''}</div></div>`}
Hooks.on('render',()=>{try{if(m.route!=='profile')return;const sc=document.querySelector('.screen');if(!sc||sc.querySelector('.bplcard'))return;if(!brfD().tok)return;
 aboLoad();const c=document.createElement('div');c.innerHTML=aboCard();const h=[...sc.children].find(x=>/sub-hdr|hdr|ttl/.test(x.className))||sc.firstElementChild;h.after(c.firstElementChild)}catch(e){Hooks.err('abocard',e)}});
/* back from Stripe */
try{if(/[?&]abo=ok/.test(location.search)){setTimeout(async()=>{await aboLoad(1);T(abot('welcome'));try{history.replaceState(null,'',location.pathname+location.hash)}catch{}},1500)}}catch{}
setTimeout(()=>{try{aboLoad()}catch{}},4000);
Hooks.css('docs-abo',`.bplcard{border-radius:20px;padding:15px;background:rgba(255,255,255,.85);margin:0 0 14px;text-align:left;box-shadow:0 2px 10px rgba(0,0,0,.05)}.bplcard h4{margin:0 0 2px;font-size:17px}
.bpltag{display:inline-block;font-size:12px;font-weight:800;border-radius:99px;padding:2px 9px;background:#ECEBE6;margin-left:6px;vertical-align:2px}.bpltag.t{background:#E7F2EC;color:#1F7A5A}
.bplln{margin-top:11px;font-size:14px}.bplln span{float:right;font-weight:800}.bplbar{height:7px;border-radius:9px;background:rgba(0,0,0,.08);overflow:hidden;margin-top:5px}.bplbar i{display:block;height:100%;background:#1F7A5A}.bplbar i.o{background:#D9A93A}
.bplcard small{display:block;opacity:.6;margin-top:10px;font-size:13px}.bplmain{margin-top:12px;width:100%;border:0;border-radius:14px;padding:13px;font-family:inherit!important;font-weight:800!important;font-size:15.5px!important;background:linear-gradient(180deg,#F3DE9F,#E2BC5C);color:#3b2a00}.bplmain.dim,.bplmain[disabled]{opacity:.55}
.bpllinks{display:flex;gap:14px;justify-content:center}.bpllinks button{border:0;background:none;color:var(--green,#1F7A5A);font-weight:700;font-size:13px;padding:10px 0 0;font-family:inherit}
.bplpw{text-align:center}.bplwhy{background:#FFF6DC;color:#5a4108;border-radius:13px;padding:9px 12px;font-weight:700;font-size:14px;margin:0 0 12px}
.bplorb{width:74px;height:74px;border-radius:50%;margin:0 auto 10px;background:radial-gradient(circle at 35% 30%,#3f7a5f,#0f3b2a 70%);border:3px solid #E2BC5C;display:flex;align-items:center;justify-content:center;color:#F3DE9F;font:700 34px Georgia,serif;box-shadow:0 6px 18px rgba(0,0,0,.2)}
.bplt{font-size:24px;font-weight:800}.bpls{opacity:.7;font-size:14px;margin-top:4px}.bplcols{display:flex;gap:10px;margin:14px 0;text-align:left}
.bplc{flex:1;border-radius:18px;padding:13px;background:rgba(255,255,255,.75);border:1.5px solid rgba(0,0,0,.08);font-size:13.5px;line-height:1.55}.bplc.p{border:2px solid #E2BC5C;background:linear-gradient(180deg,#FFF9E8,#fff)}
.bplc b{display:block;font-size:15px;margin-bottom:6px}.bplc small{display:block;opacity:.65;font-size:12.5px}.bplpr{display:block;white-space:nowrap;font-size:21px;font-weight:800;margin:6px 0 2px}
.bpltest{background:#E7F2EC;border-radius:14px;padding:10px 12px;font-size:13.5px;margin:0 0 4px;text-align:left}.bplpriv{background:#fff;border:1.5px solid rgba(0,0,0,.08);margin-top:8px}.bplpay{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:10px 0 0;font-size:12.5px;opacity:.7}.bplpay span{border:1px solid rgba(0,0,0,.15);border-radius:8px;padding:3px 8px}
.bplfoot{font-size:12px;opacity:.6;text-align:center;margin:10px 0 0;line-height:1.45}
.bpllim{border-radius:18px;padding:15px;background:#FFF6DC;border:1.5px solid #EBCB7A;text-align:left;margin:0 0 12px}.bpllim b{display:block;font-size:16px;margin-bottom:4px}.bpllim p{margin:0 0 10px!important;font-size:14px}.bpllim .bplbar i{background:#D9A93A}
.bplrow{display:flex;gap:8px;margin-top:10px}.bplrow button{border:0;border-radius:13px;padding:10px 13px;font-family:inherit!important;font-weight:800!important;font-size:14px!important}.bplgold{background:linear-gradient(180deg,#F3DE9F,#E2BC5C);color:#3b2a00}.bplghost{background:rgba(255,255,255,.8);color:#1F7A5A}`);
