/* ===== Butler Docs: tap Butler = Butler listens (v103) =====
   Tap the green Butler button: a full screen in Butler green opens and listens at once («Ich höre zu …»), shows what it
   heard, then shows its steps (searched · found · not found · Mappe is made) and opens the result by itself.
   Anything that is not a Mappe command goes to the Butler chat as before. Long-press still scans.
   If the phone gives the web app no speech recognition (often in an app on the home screen), the same screen opens with a
   text field – the keyboard's own microphone dictates into it. «Mehr» opens the old Butler sheet. */
const BXV_S={listen:['Слушаю …','Ich höre zu …','Listening …'],hint:['Скажите, например: «Собери папку с паспортом и свидетельством о рождении»','Sagen Sie z. B.: „Sammle mir eine Mappe mit Pass und Geburtsurkunde“','Say e.g.: “Collect a folder with my passport and birth certificate”'],
 type:['Написать','Tippen','Type'],more:['Ещё','Mehr','More'],scan:['Сканировать','Scannen','Scan'],send:['Готово','Fertig','Done'],ph:['Скажите или напишите …','Sprechen oder tippen …','Speak or type …'],
 noSr:['Распознавание речи здесь недоступно — нажмите микрофон на клавиатуре и говорите.','Spracherkennung ist hier nicht verfügbar – tippen Sie auf das Mikrofon der Tastatur und sprechen Sie.','Speech recognition is not available here – tap the keyboard’s microphone and speak.'],
 again:['Ещё раз','Nochmal','Again'],busy:['Микрофон ещё занят. Нажмите на круг ещё раз — или напишите.','Das Mikrofon war noch belegt. Tippen Sie noch einmal auf den Kreis – oder schreiben Sie.','The microphone was still busy. Tap the circle again – or type.'],wait:['Минуточку …','Bitte einen Moment …','One moment …'],search:['Ищу во всех документах','Suche in allen Dokumenten','Searching all documents'],
 found:['найдено','gefunden','found'],nf:['не найдено','nicht gefunden','not found'],make:['Создаю подборку','Mappe wird erstellt','Making the folder'],ready:['Подборка готова','Mappe ist bereit','Folder is ready'],
 heard:['Не расслышал. Попробуйте ещё раз или напишите.','Nicht verstanden. Nochmal versuchen oder tippen.','Didn’t catch that. Try again or type.']};
const bxvt=k=>cv5n(BXV_S[k]||[k]);
let bxvRec=null,bxvEl=null;
const bxvLang=()=>{const l=String((g.voiceLang&&g.voiceLang!=='auto'?g.voiceLang:0)||he());return l.startsWith('ru')?'ru-RU':l.startsWith('en')?'en-US':l.startsWith('tr')?'tr-TR':l.startsWith('uk')?'uk-UA':l.startsWith('pl')?'pl-PL':l.startsWith('fr')?'fr-FR':l.startsWith('es')?'es-ES':'de-DE'};
function bxvClose(){try{bxvRec&&bxvRec.abort()}catch{}bxvRec=null;try{bxvClr()}catch{}if(bxvEl){bxvEl.remove();bxvEl=null}}
function bxvOpen(){bxvClose();const w=document.createElement('div');w.className='bxv';bxvEl=w;
 w.innerHTML=`<div class="bxvtop"><button type="button" class="bxvx" data-v="x" aria-label="close">✕</button><span class="bxvwm" role="img" aria-label="Butler Docs X – The Silentium">BUTLER</span><span style="width:40px"></span></div>
 <button type="button" class="bxvorb on" data-v="mic" aria-label="${i(bxvt('listen'))}"><i></i><i></i>${_('mic')}</button>
 <h2 class="bxvh">${i(bxvt('listen'))}</h2><p class="bxvhint">${i(bxvt('hint'))}</p>
 <div class="bxvq" hidden></div><div class="bxvsteps" hidden></div>
 <form class="bxvin" autocomplete="off" hidden><input name="q" enterkeyhint="send" placeholder="${i(bxvt('ph'))}"><button type="submit">${i(bxvt('send'))}</button></form>
 <div class="bxvbar"><button type="button" data-v="type">${_('edit')||'⌨'}<span>${i(bxvt('type'))}</span></button><button type="button" data-v="scan">${dhi('scan')}<span>${i(bxvt('scan'))}</span></button><button type="button" data-v="more">${dhi('grid')}<span>${i(bxvt('more'))}</span></button></div>`;
 document.body.appendChild(w);
 const q=w.querySelector('.bxvq'),f=w.querySelector('.bxvin'),inp=f.querySelector('input'),h=w.querySelector('.bxvh'),orb=w.querySelector('.bxvorb');
 const showType=msg=>{f.hidden=!1;if(msg){w.querySelector('.bxvhint').textContent=msg}orb.classList.remove('on');h.textContent=bxvt('ph');setTimeout(()=>inp.focus(),60)};
 w.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const a=b.dataset.v;
  if(a==='x')return bxvClose();if(a==='scan'){bxvClose();try{stPick(null)}catch{R('sc9')}return}if(a==='more'){bxvClose();try{bdSheet()}catch{}return}
  if(a==='type'){try{bxvRec&&bxvRec.abort()}catch{}bxvRec=null;bxvClr();return showType()}if(a==='mic'){if(bxvT3)return;bxvListen()}});
 f.onsubmit=ev=>{ev.preventDefault();const t=inp.value.trim();inp.value='';if(t){window.bxcVia='k';bxvGo(t)}};
 bxvListen()}
/* v107 – the microphone works again and again, not only once:
   · a tap while Butler listens ends the listening and uses what was heard (no second recognition on top of the first);
   · before a new start the old one is aborted and the phone gets ~350 ms to free the microphone (iPhone frees it late);
   · a start that fails because the microphone is still busy (InvalidStateError, service-not-allowed, audio-capture)
     is tried once more by itself; only after that a calm «tap the circle again» – the text field is offered, not forced;
   · only a real «not-allowed» (no permission) or no recognition at all switches to the keyboard microphone;
   · a watchdog stops listening after 10 s, so the microphone never stays taken when the phone forgets to end it. */
let bxvT1=0,bxvT2=0,bxvT3=0;
const bxvClr=()=>{clearTimeout(bxvT1);clearTimeout(bxvT2);clearTimeout(bxvT3);bxvT1=bxvT2=bxvT3=0};
function bxvListen(retry){const w=bxvEl;if(!w)return;const SR=window.SpeechRecognition||window.webkitSpeechRecognition,q=w.querySelector('.bxvq'),orb=w.querySelector('.bxvorb'),h=w.querySelector('.bxvh'),hint=w.querySelector('.bxvhint');
 const noSr=()=>{if(window.bxcAuto){window.bxcAuto=0;orb.classList.remove('on');h.textContent=cv5n(['Нажмите на круг, чтобы говорить дальше','Tippen Sie auf den Kreis, um weiterzusprechen','Tap the circle to keep talking']);hint.textContent='';return}const f=w.querySelector('.bxvin');f.hidden=!1;hint.textContent=bxvt('noSr');orb.classList.remove('on');h.textContent=bxvt('ph');setTimeout(()=>f.querySelector('input').focus(),60)};
 const busy=()=>{if(window.bxcAuto){window.bxcAuto=0;orb.classList.remove('on');h.textContent=cv5n(['Нажмите на круг, чтобы говорить дальше','Tippen Sie auf den Kreis, um weiterzusprechen','Tap the circle to keep talking']);hint.textContent='';return}orb.classList.remove('on');h.textContent=bxvt('again');hint.textContent=bxvt('busy');w.querySelector('.bxvin').hidden=!1};
 if(!SR||window.__bxvNoSR)return noSr();
 if(bxvRec){const old=bxvRec;if(!retry){try{old.stop()}catch{}orb.classList.remove('on');return}bxvRec=null;bxvClr();try{old.abort()}catch{}}
 const again=()=>{if(retry||!bxvEl)return busy();clearTimeout(bxvT3);orb.classList.add('on');h.textContent=bxvt('listen');bxvT3=setTimeout(()=>{bxvT3=0;if(bxvEl===w&&!bxvRec)bxvListen(1)},450)};
 let r;try{r=new SR()}catch(e){return noSr()}
 bxvRec=r;r.lang=bxvLang();r.interimResults=!0;/* v202: several things in one go: listen on through short pauses, stop 1.7 s after the last word (not for Ja/Nein; Android repeats words in this mode) */const lg=!(typeof bxcPend!=='undefined'&&bxcPend)&&!/Android/i.test(navigator.userAgent);let lt=0,all='';r.continuous=lg;let fin='',got=0,failed=0;orb.classList.add('on');h.textContent=bxvt('listen');
 r.onresult=e=>{if(bxvRec!==r)return;let s='';for(let k=0;k<e.results.length;k++){s+=e.results[k][0].transcript;if(e.results[k].isFinal)fin=s}all=s;got=1;window.bxcAuto=0;if(lg){clearTimeout(lt);lt=setTimeout(()=>{if(bxvRec===r)try{r.stop()}catch{}},1700)}q.hidden=!1;q.textContent='„'+s+'“'};
 r.onerror=e=>{if(bxvRec!==r)return;const c=(e&&e.error)||'';failed=1;bxvClr();orb.classList.remove('on');
  if(c==='no-speech'){bxvRec=null;bxvClr();try{if(typeof bxcSilent==='function'&&bxcSilent())return}catch{}}if(c==='not-allowed'&&!retry){bxvRec=null;try{r.abort()}catch{}return again()}
  if(c==='not-allowed'){bxvRec=null;return noSr()}
  if(/service-not-allowed|audio-capture|network/.test(c)){bxvRec=null;try{r.abort()}catch{}return again()}
  if(c!=='aborted')h.textContent=bxvt('heard')};
 r.onend=()=>{if(bxvRec!==r)return;bxvClr();orb.classList.remove('on');bxvRec=null;const t=(all.length>fin.length?all:fin).trim();if(t){window.bxcVia='v';return bxvGo(t)}try{if(typeof bxcSilent==='function'&&bxcSilent())return}catch{}if(!failed&&got===0&&!w.querySelector('.bxvin:not([hidden])'))h.textContent=bxvt('heard')};
 const cut=()=>{if(bxvRec===r)try{r.stop()}catch{}};bxvT1=setTimeout(()=>{if(lg&&got)bxvT1=setTimeout(cut,35000);else cut()},10000);
 bxvT2=setTimeout(()=>{if(bxvRec===r&&!(lg&&got)){try{r.abort()}catch{}bxvRec=null;orb.classList.remove('on');const t=(all||fin||'').trim();if(t)bxvGo(t);else h.textContent=bxvt('heard')}},13000);
 const go=()=>{try{r.start()}catch(e){if(bxvRec===r){bxvRec=null;bxvClr();again()}}};
 retry?setTimeout(()=>{if(bxvRec===r)go()},350):go()}
function bxvGo(t){const w=bxvEl;if(!w)return;const q=w.querySelector('.bxvq'),st=w.querySelector('.bxvsteps'),h=w.querySelector('.bxvh');w.querySelector('.bxvin').hidden=!0;w.querySelector('.bxvorb').classList.remove('on');
 q.hidden=!1;q.textContent='„'+t+'“';h.textContent=bxvt('wait');w.querySelector('.bxvhint').textContent='';
 let r=null;try{r=bxmCmd(t.replace(/[.!]+$/,''))}catch(e){Hooks.err('bxvcmd',e)}
 if(!r||!r.run||!/Mappe|папк|подборк|folder|Folder/i.test(r.msg+' '+t)){bxvClose();R('concierge');setTimeout(()=>{try{gu(t)}catch(e){Hooks.err('bxvask',e)}},60);return}
 const M=bxmLastM(),Q=(M&&M.bx&&M.bx.q)||[],rows=[[bxvt('search'),1]].concat(Q.map(x=>[x.term+' – '+(x.pick?bxvt('found'):bxvt('nf')),x.pick?1:2])).concat([[bxvt('make'),1]]);
 st.hidden=!1;st.innerHTML=rows.map(([l,s],k)=>`<div class="bxvs" style="animation-delay:${k*0.35}s"><span>${i(l)}</span><b class="${s===1?'ok':'w'}">${s===1?'✓':'!'}</b></div>`).join('');
 setTimeout(()=>{if(!bxvEl)return;h.textContent=bxvt('ready')},rows.length*350+200);
 setTimeout(()=>{bxvClose();try{r.run()}catch(e){Hooks.err('bxvrun',e)}},rows.length*350+900)}
Hooks.act('bdorb',()=>{try{if(bdLPdone&&Date.now()-bdLPdone<1200){bdLPdone=0;return}}catch{}document.querySelectorAll('.bdtip').forEach(x=>x.remove());try{if(!g.bdOrbSeen){g.bdOrbSeen=1;$()}}catch{}bxvOpen()},{replace:1});
Hooks.css('docs-butler-stimme',`.bxv{position:fixed;inset:0;z-index:9000;background:radial-gradient(120% 80% at 50% 25%,#3E6E55 0%,#24452F 55%,#17301F 100%);color:#F4F1EA;display:flex;flex-direction:column;align-items:center;padding:calc(14px + env(safe-area-inset-top)) 20px calc(18px + env(safe-area-inset-bottom));gap:12px;overflow:auto}
.bxvtop{width:100%;display:flex;align-items:center;justify-content:space-between}.bxvx{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:17px}
.bxvwm{font-family:'Cormorant Garamond',Georgia,serif;letter-spacing:.42em;color:#E0C27A;font-size:17px;font-weight:600}
.bxvorb{position:relative;width:128px;height:128px;border-radius:50%;border:0;margin:26px 0 8px;background:radial-gradient(circle at 35% 30%,#7FB394 0%,#2F7A4E 45%,#1E4D31 100%);box-shadow:0 0 0 6px rgba(255,255,255,.08),0 12px 40px rgba(0,0,0,.35);display:grid;place-items:center;color:#fff}
.bxvorb svg{width:46px;height:46px;stroke:#fff;color:#fff}.bxvorb i{position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(224,194,122,.55);opacity:0}
.bxvorb.on i{animation:bxvring 1.8s ease-out infinite}.bxvorb.on i+i{animation-delay:.9s}@keyframes bxvring{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.45)}}
.bxvh{font-size:24px;font-weight:600;margin:6px 0 0;color:#fff;text-align:center}.bxvhint{font-size:14px;opacity:.75;text-align:center;max-width:320px;margin:0}
.bxvq{width:100%;max-width:380px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:18px;padding:14px 16px;font-size:16px;line-height:1.45;text-align:center}
.bxvsteps{width:100%;max-width:380px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:18px;padding:6px 14px}
.bxvs{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid rgba(255,255,255,.12);font-size:15px;animation:bxvin .35s ease-out both}.bxvs:first-child{border-top:0}
.bxvs b{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:13px}.bxvs b.ok{background:#4E9E5F;color:#fff}.bxvs b.w{background:#E0A92E;color:#1E3A2B}@keyframes bxvin{from{opacity:0;transform:translateY(8px)}}
.bxvin{width:100%;max-width:380px;display:flex;gap:8px}.bxv [hidden]{display:none!important}.bxvin input{flex:1;min-width:0;border-radius:16px;border:0;padding:14px;font:inherit;font-size:16px;background:#F4F1EA;color:#1E3A2B}.bxvin button{border:0;border-radius:16px;padding:0 16px;background:#E0C27A;color:#1E3A2B;font-weight:700}
.bxvbar{margin-top:auto;width:100%;max-width:380px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-top:16px}.bxvbar button{border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;border-radius:16px;padding:10px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:13px}.bxvbar svg{width:22px;height:22px;stroke:#fff;color:#fff}`);
