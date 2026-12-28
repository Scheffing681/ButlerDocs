/* ===== Butler Docs: Sicherheit & Datenschutzerklärung (v100) =====
   One screen «Sicherheit» (route bsxs, opened from «Sicherheit & Daten» in the profile) instead of scattered places:
   - traffic light: app code · storage protected · last backup (tap → act);
   - app code (SHA-256 on the phone) for the app start, auto-lock after 1/5/15 min, Face ID via a passkey where iOS allows it,
     «Gesundheit mit demselben Code»; the Tresor keeps its own password because that password encrypts it;
   - «Was das Telefon verlässt»: weather and exchange rates off by default; address search and read-aloud only when the user starts them (switchable);
     the requests are stopped in one place (fetch). The PDF reader is listed honestly (loaded from cdnjs when a PDF is opened);
   - backup now, security log, what Butler may do, delete all data (double confirmation), Datenschutzerklärung.
   Datenschutzerklärung (route dsx): German (binding) / Русский / English, version + date, «Verantwortlicher» from the
   profile and editable; after a change a card on Start says once that it was updated.
   Data: g.sec = {pin, lock, min, wa (passkey id), ges, ext:{wetter,kurse,adr,tts}, dsv (read version), vr:{name,addr,mail}} */
const BSX_DSV='2026-12-14';
const BSX_S={
 t:['Безопасность','Sicherheit','Security'],sub:['Всё в одном месте — данные остаются на этом телефоне.','Alles an einem Ort – Ihre Daten bleiben auf diesem Telefon.','All in one place – your data stays on this phone.'],
 l_code:['Код','Code','Code'],l_store:['Хранилище','Speicher','Storage'],l_bk:['Копия','Kopie','Backup'],on:['включён','aktiv','on'],off:['выключен','aus','off'],prot:['защищено','geschützt','protected'],
 unprot:['не подтверждено','nicht bestätigt','not confirmed'],never:['ещё нет','noch keine','none yet'],ago:['%n дн. назад','vor %n Tagen','%n days ago'],today:['сегодня','heute','today'],
 s_acc:['ДОСТУП','ZUGANG','ACCESS'],s_ext:['ЧТО УХОДИТ С ТЕЛЕФОНА','WAS DAS TELEFON VERLÄSST','WHAT LEAVES THE PHONE'],s_ctl:['КОНТРОЛЬ','KONTROLLE','CONTROL'],
 code:['Код приложения','App-Code','App code'],codeS:['спрашивается при запуске','wird beim Start abgefragt','asked when the app starts'],codeSet:['Задать код','Code festlegen','Set a code'],
 face:['Face ID','Face ID','Face ID'],faceS:['если iPhone позволяет — код остаётся запасным','wenn das iPhone es erlaubt – der Code bleibt als Ersatz','if the iPhone allows it – the code stays as fallback'],
 faceNo:['На этом устройстве Face ID для веб-приложения недоступен.','Face ID ist für Web-Apps auf diesem Gerät nicht verfügbar.','Face ID is not available for web apps on this device.'],
 auto:['Автоблокировка','Automatisch sperren','Auto-lock'],autoS:['через %n мин без действий','nach %n Minuten ohne Nutzung','after %n minutes idle'],autoNow:['сразу при выходе','sofort beim Verlassen','right when leaving'],
 ges:['Здоровье тем же кодом','Gesundheit mit demselben Code','Health with the same code'],gesS:['вместо отдельного PIN','statt einer eigenen PIN','instead of its own PIN'],
 tres:['Сейф — свой пароль','Tresor – eigenes Passwort','Safe – own password'],tresS:['им шифруется сейф, поэтому он отдельный','damit ist der Tresor verschlüsselt – daher getrennt','it encrypts the safe – so it stays separate'],
 e_wetter:['Погода','Wetter','Weather'],e_wetterS:['open-meteo.com · место, IP-адрес','open-meteo.com · Ort, IP-Adresse','open-meteo.com · place, IP address'],
 e_kurse:['Курсы валют','Wechselkurse','Exchange rates'],e_kurseS:['frankfurter.dev, er-api.com, coingecko.com · IP-адрес','frankfurter.dev, er-api.com, coingecko.com · IP-Adresse','frankfurter.dev, er-api.com, coingecko.com · IP address'],
 e_adr:['Поиск адреса','Adresssuche','Address search'],e_adrS:['OpenStreetMap, komoot · текст поиска, IP','OpenStreetMap, komoot · Suchtext, IP','OpenStreetMap, komoot · search text, IP'],
 e_tts:['Чтение вслух (Google)','Vorlesen (Google)','Read aloud (Google)'],e_ttsS:['texttospeech.googleapis.com · текст','texttospeech.googleapis.com · Text','texttospeech.googleapis.com · text'],
 e_pdf:['Просмотр PDF','PDF-Anzeige','PDF viewer'],e_pdfS:['встроен в приложение – ничего не уходит','in der App enthalten – nichts wird übertragen','built into the app – nothing is sent'],need:['нужно','nötig','needed'],loc:['на телефоне','auf dem Telefon','on the phone'],
 bk:['Сохранить копию сейчас','Sicherung jetzt speichern','Save a backup now'],bkS:['зашифрованный файл','verschlüsselte Datei','encrypted file'],
 log:['Журнал безопасности','Sicherheitsprotokoll','Security log'],logS:['последние события','letzte Ereignisse','recent events'],logNo:['Пока пусто.','Noch leer.','Empty so far.'],
 brx:['Что можно Butler','Was Butler darf','What Butler may do'],brxS:['разделы вкл / выкл','Bereiche ein / aus','areas on / off'],
 del:['Удалить все данные','Alle Daten löschen','Delete all data'],delS:['с двойным подтверждением','mit doppelter Bestätigung','with double confirmation'],
 delQ:['Все документы, сроки и настройки на этом телефоне будут удалены. Это нельзя отменить.','Alle Dokumente, Fristen und Einstellungen auf diesem Telefon werden gelöscht. Das lässt sich nicht rückgängig machen.','All documents, deadlines and settings on this phone will be deleted. This cannot be undone.'],
 delBk:['Сначала сохранить копию','Erst eine Sicherung speichern','Save a backup first'],delType:['Для подтверждения введите УДАЛИТЬ','Zur Bestätigung LÖSCHEN eingeben','Type DELETE to confirm'],delGo:['Удалить навсегда','Endgültig löschen','Delete for good'],
 ds:['Политика конфиденциальности','Datenschutzerklärung','Privacy policy'],dsS:['тестовая версия · %d','Testversion · Stand %d','test version · as of %d'],
 newCode:['Новый код (4–8 цифр)','Neuer Code (4–8 Ziffern)','New code (4–8 digits)'],again:['Ещё раз','Noch einmal','Again'],save:['Сохранить','Speichern','Save'],
 errLen:['4–8 цифр','4–8 Ziffern','4–8 digits'],errEq:['Коды не совпадают','Die Codes stimmen nicht überein','The codes do not match'],cur:['Текущий код','Aktueller Code','Current code'],
 offCode:['Выключить код','Code ausschalten','Turn the code off'],wrong:['Неверный код','Falscher Code','Wrong code'],codeOn:['Код включён','Code aktiv','Code on'],codeOff:['Код выключен','Code aus','Code off'],
 lockT:['Введите код','Code eingeben','Enter code'],unlock:['Открыть','Öffnen','Open'],useFace:['Face ID','Face ID','Face ID'],
 forgot:['Забыли код?','Code vergessen?','Forgot the code?'],forgotS:['Без кода данные открыть нельзя. Можно только удалить всё и восстановить из резервной копии.','Ohne Code lassen sich die Daten nicht öffnen. Möglich ist nur: alles löschen und aus einer Sicherung wiederherstellen.','Without the code the data cannot be opened. You can only delete everything and restore from a backup.'],
 hint:['Код защищает от посторонних глаз. Сами данные защищает блокировка iPhone; зашифрован только сейф.','Der Code schützt vor fremden Blicken. Die Daten selbst schützt die Sperre des iPhones; verschlüsselt ist nur der Tresor.','The code protects against prying eyes. The data itself is protected by the iPhone lock; only the safe is encrypted.'],
 upd:['Политика конфиденциальности обновлена','Datenschutzerklärung aktualisiert','Privacy policy updated'],updS:['Прочитайте, что изменилось (тестовая версия).','Bitte lesen Sie, was sich geändert hat (Testversion).','Please read what changed (test version).'],
 first:['Политика конфиденциальности','Datenschutzerklärung','Privacy policy'],firstS:['Коротко: всё остаётся на телефоне. Прочитать полностью ›','Kurz: alles bleibt auf dem Telefon. Ganz lesen ›','In short: everything stays on the phone. Read it all ›'],
 read:['Прочитано','Gelesen','Read'],vr:['Ответственный','Verantwortlicher','Controller'],vrEdit:['Изменить данные','Angaben ändern','Edit details'],vrName:['Имя','Name','Name'],vrAddr:['Адрес','Adresse','Address'],vrMail:['E-mail','E-Mail','E-mail'],
 goS:['код, Face ID, что уходит с телефона, удаление','Code, Face ID, was das Telefon verlässt, Löschen','code, Face ID, what leaves the phone, deletion'],blocked:['Выключено в «Безопасность → Что уходит с телефона»','In „Sicherheit → Was das Telefon verlässt“ ausgeschaltet','Switched off in “Security → What leaves the phone”'],min1:['1 мин','1 Min.','1 min'],min5:['5 мин','5 Min.','5 min'],min15:['15 мин','15 Min.','15 min'],min0:['сразу','sofort','at once']};
const bsxt=(k,o)=>{let s=cv5n(BSX_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const bsxD=()=>{const o=g.sec=g.sec&&typeof g.sec==='object'?g.sec:{};if(!o.ext)o.ext={wetter:0,kurse:0,adr:1,tts:1};if(o.min==null)o.min=5;if(!o.vr)o.vr={};return o};
const bsxHash=async s=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('bd-app|'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{return'x'+s}};
const bsxRow=(ic,c,t,s,right,act)=>`<${act?'button type="button"':'div'} class="odr zlr bsxr" ${act||''}>${iknF(ic,c,'s')}<span><b>${i(t)}</b>${s?`<small>${i(s)}</small>`:''}</span>${right||dhi('chev','sm')}</${act?'button':'div'}>`;
const bsxTg=(on,a)=>`<button type="button" class="bsxtg${on?' on':''}" ${a} aria-pressed="${on?'true':'false'}"></button>`;

/* --- stop what the user switched off: one place for all outgoing requests --- */
const BSX_HOSTS={wetter:/open-meteo\.com/i,kurse:/frankfurter\.dev|er-api\.com|coingecko\.com/i,adr:/nominatim\.openstreetmap\.org|photon\.komoot\.io/i,tts:/texttospeech\.googleapis\.com/i};
try{const _f=window.fetch.bind(window);window.fetch=function(u,o){try{const s=String(u&&u.url||u||''),e=bsxD().ext;for(const k in BSX_HOSTS)if(BSX_HOSTS[k].test(s)&&!e[k])return Promise.reject(new TypeError(bsxt('blocked')))}catch{}return _f(u,o)}}catch(e){Hooks.err('bsxfetch',e)}

/* --- the screen --- */
let bsxStore=null;try{navigator.storage&&navigator.storage.persisted&&navigator.storage.persisted().then(x=>{bsxStore=!!x})}catch{}
function bsxScr(){const o=bsxD(),last=g.bkLast||0,days=last?Math.floor((Date.now()-last)/864e5):-1;
 const lt=(ok,lab,val)=>`<div class="bsxl ${ok?'ok':'w'}"><b>${ok?'✓':'⚠'} ${i(lab)}</b><small>${i(val)}</small></div>`;
 const bkTxt=days<0?bsxt('never'):days===0?bsxt('today'):bsxt('ago',{n:days});
 const ext=['wetter','kurse','adr','tts'].map(k=>bsxRow({wetter:'cloud',kurse:'euro',adr:'pin',tts:'spark'}[k],{wetter:'#3F9FA3',kurse:'#4E9E5F',adr:'#A8714E',tts:'#8B6FD0'}[k],bsxt('e_'+k),bsxt('e_'+k+'S'),bsxTg(o.ext[k],`data-act="bsxext" data-k="${k}"`))).join('');
 return`<div class="screen dhome bsxs">${bsvHdr(bsxt('t'),'bsvback')}<div class="bkxhd">${iknF('shield','#3E8E63')}<div><h3>${i(bsxt('t'))}</h3><small>${i(bsxt('sub'))}</small></div></div>
 <div class="bsxlts"><button type="button" data-act="bsxcode">${lt(!!o.pin,bsxt('l_code'),o.pin?bsxt('on'):bsxt('off'))}</button><div>${lt(bsxStore!==false,bsxt('l_store'),bsxStore===false?bsxt('unprot'):bsxt('prot'))}</div><button type="button" data-act="pvbk">${lt(days>=0&&days<=14,bsxt('l_bk'),bkTxt)}</button></div>
 <h3 class="odh bsxh">${i(bsxt('s_acc'))}</h3><div class="dhcard odl">
  ${bsxRow('lock','#2F7A4E',bsxt('code'),o.pin?bsxt('codeS'):bsxt('codeSet'),bsxTg(!!o.pin,'data-act="bsxcode"'))}
  ${bsxRow('user','#4A84D6',bsxt('face'),bsxt('faceS'),bsxTg(!!o.wa,'data-act="bsxface"'))}
  ${bsxRow('clock','#8B6FD0',bsxt('auto'),o.min===0?bsxt('autoNow'):bsxt('autoS',{n:o.min}),'','data-act="bsxmin"')}
  ${bsxRow('heart','#D65A69',bsxt('ges'),bsxt('gesS'),bsxTg(!!o.ges,'data-act="bsxges"'))}
  ${bsxRow('safe','#E3873A',bsxt('tres'),bsxt('tresS'),'','data-act="dhvault"')}</div>
 <p class="dnnote">${i(bsxt('hint'))}</p>
 <h3 class="odh bsxh">${i(bsxt('s_ext'))}</h3><div class="dhcard odl">${ext}${bsxRow('doc','#8A93A0',bsxt('e_pdf'),bsxt('e_pdfS'),`<span class="bsxpill">${i(bsxt('loc'))}</span>`)}</div>
 <h3 class="odh bsxh">${i(bsxt('s_ctl'))}</h3><div class="dhcard odl">
  ${bsxRow('down','#2F7A4E',bsxt('bk'),bsxt('bkS'),'','data-act="pvbk"')}${bsxRow('list','#5B7BB5',bsxt('log'),bsxt('logS'),'','data-act="go" data-to="bsxl"')}
  ${bsxRow('spark','#8B6FD0',bsxt('brx'),bsxt('brxS'),'','data-act="go" data-to="brx"')}${bsxRow('trash','#D65A69',bsxt('del'),bsxt('delS'),'','data-act="bsxdel"')}</div>
 <div class="dhcard odl">${bsxRow('doc','#3F9FA3',bsxt('ds'),bsxt('dsS',{d:bsxDate(BSX_DSV)}),'','data-act="go" data-to="bsxds"')}</div></div>`}
const bsxDate=k=>{try{return new Date(k+'T00:00:00').toLocaleDateString(he(),{day:'2-digit',month:'2-digit',year:'numeric'})}catch{return k}};
function bsxLogScr(){const L=(g.secLog||[]).slice(0,40);let f=x=>{try{return new Date(x).toLocaleString(he(),{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}catch{return''}};
 return`<div class="screen dhome bsxs">${bsvHdr(bsxt('log'),'bsvback')}${L.length?`<div class="dhcard odl">${L.map(x=>`<div class="odr zlr">${iknF('list','#5B7BB5','s')}<span><b>${i(x.t||x.k)}</b><small>${i(f(x.ts))}</small></span></div>`).join('')}</div>`:`<div class="dhcard"><p class="dhnone">${i(bsxt('logNo'))}</p></div>`}</div>`}

/* --- actions --- */
Hooks.act('bsxext',d=>{const o=bsxD();o.ext[d.k]=o.ext[d.k]?0:1;try{tlxLog('ext',bsxt('e_'+d.k)+': '+(o.ext[d.k]?bsxt('on'):bsxt('off')))}catch{}$();v()});
Hooks.act('bsxmin',()=>{const o=bsxD();H(bsxt('auto'),`<div class="zlchips bsxmins">${[0,1,5,15].map(n=>`<button type="button" class="${o.min===n?'on':''}" data-mn="${n}">${i(bsxt('min'+n))}</button>`).join('')}</div>`,el=>{el.classList.add('bsvsh');el.addEventListener('click',e=>{const b=e.target.closest('[data-mn]');if(!b)return;o.min=+b.dataset.mn;$();el.remove();v()})})});
Hooks.act('bsxcode',()=>{const o=bsxD();
 if(o.pin){H(bsxt('offCode'),`<div class="bsvys"><label class="bsvl">${i(bsxt('cur'))}</label><input class="field" type="password" inputmode="numeric" data-c0 autocomplete="off"><small class="verr" data-ce></small><button type="button" class="dcadd gold" data-cs>${i(bsxt('offCode'))}</button></div>`,
  el=>{el.classList.add('bsvsh');el.querySelector('[data-cs]').onclick=async()=>{const h=await bsxHash(el.querySelector('[data-c0]').value.trim());if(h!==o.pin){el.querySelector('[data-ce]').textContent=bsxt('wrong');return}
   delete o.pin;delete o.wa;if(o.ges){try{delete kgG().pin}catch{}o.ges=0}try{tlxLog('code',bsxt('codeOff'))}catch{}$();el.remove();v();T(bsxt('codeOff'))}});return}
 H(bsxt('codeSet'),`<div class="bsvys"><label class="bsvl">${i(bsxt('newCode'))}</label><input class="field" type="password" inputmode="numeric" data-c1 autocomplete="off"><label class="bsvl">${i(bsxt('again'))}</label><input class="field" type="password" inputmode="numeric" data-c2 autocomplete="off">
 <p class="dnnote">${i(bsxt('forgotS'))}</p><small class="verr" data-ce></small><button type="button" class="dcadd gold" data-cs>${i(bsxt('save'))}</button></div>`,
 el=>{el.classList.add('bsvsh');el.querySelector('[data-cs]').onclick=async()=>{const a=el.querySelector('[data-c1]').value.trim(),b=el.querySelector('[data-c2]').value.trim(),e=el.querySelector('[data-ce]');
  if(!/^\d{4,8}$/.test(a)){e.textContent=bsxt('errLen');return}if(a!==b){e.textContent=bsxt('errEq');return}o.pin=await bsxHash(a);if(o.ges){try{kgG().pin=await kgHash(a)}catch{}}
  try{tlxLog('code',bsxt('codeOn'))}catch{}$();el.remove();v();T(bsxt('codeOn'))}})});
Hooks.act('bsxges',()=>{const o=bsxD();if(!o.pin){vnxRunAct('bsxcode');return}if(o.ges){o.ges=0;try{delete kgG().pin;kgUnlocked=!1}catch{}$();v();return}
 H(bsxt('ges'),`<div class="bsvys"><label class="bsvl">${i(bsxt('cur'))}</label><input class="field" type="password" inputmode="numeric" data-c0 autocomplete="off"><small class="verr" data-ce></small><button type="button" class="dcadd gold" data-cs>${i(bsxt('save'))}</button></div>`,
 el=>{el.classList.add('bsvsh');el.querySelector('[data-cs]').onclick=async()=>{const c=el.querySelector('[data-c0]').value.trim();if(await bsxHash(c)!==o.pin){el.querySelector('[data-ce]').textContent=bsxt('wrong');return}
  try{kgG().pin=await kgHash(c);kgUnlocked=!1}catch{}o.ges=1;$();el.remove();v()}})});
const bsxB64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),bsxU8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
Hooks.act('bsxface',async()=>{const o=bsxD();if(o.wa){delete o.wa;$();v();return}if(!o.pin){vnxRunAct('bsxcode');return}
 try{if(!window.PublicKeyCredential||!(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()))return T(bsxt('faceNo'));
  const c=await navigator.credentials.create({publicKey:{rp:{name:'Butler Docs'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'butler',displayName:'Butler Docs'},challenge:crypto.getRandomValues(new Uint8Array(32)),
   pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});
  if(c){o.wa=bsxB64(c.rawId);try{tlxLog('face','Face ID')}catch{}$();v()}}catch(e){T(bsxt('faceNo'))}});
Hooks.act('bsxdel',()=>{H(bsxt('del'),`<div class="bsvys"><p class="dnnote">⚠ ${i(bsxt('delQ'))}</p><button type="button" class="bsvplus" data-act="pvbk">${i(bsxt('delBk'))}</button>
 <label class="bsvl">${i(bsxt('delType'))}</label><input class="field" data-dq autocomplete="off"><button type="button" class="dcadd bsxred" data-dgo>${i(bsxt('delGo'))}</button></div>`,
 el=>{el.classList.add('bsvsh');el.querySelector('[data-dgo]').onclick=async()=>{if(!/^(LÖSCHEN|LOESCHEN|УДАЛИТЬ|ВИДАЛИТИ|DELETE|USUŃ|USUN|SİL|SIL|SUPPRIMER|ELIMINAR|ELIMINA|ȘTERGE|STERGE|ИЗТРИЙ|ОБРИШИ|OBRIŠI|OBRISI)$/.test(el.querySelector('[data-dq]').value.trim().toUpperCase())){el.querySelector('[data-dq]').focus();return}
  if(window.__bsxNoWipe){window.__bsxWiped=1;el.remove();return}
  try{localStorage.clear()}catch{}try{sessionStorage.clear()}catch{}for(const n of 'bdocs-assets bdocs-px bdocs-core'.split(' '))try{indexedDB.deleteDatabase(n)}catch{}setTimeout(()=>location.reload(),300)}})});

/* --- the lock --- */
let bsxHid=0,bsxOpen=!1;
function bsxLock(){const o=bsxD();if(!o.pin||bsxOpen||document.querySelector('.bsxlock'))return;bsxOpen=!0;const w=document.createElement('div');w.className='bsxlock';
 w.innerHTML=`<div class="bsxlk"><span class="sgwm">BUTLER</span><p>${i(bsxt('lockT'))}</p><input type="password" inputmode="numeric" autocomplete="off" data-lk><small class="verr" data-le></small>
 <button type="button" class="dcadd gold" data-lo>${i(bsxt('unlock'))}</button>${o.wa?`<button type="button" class="bsvplus" data-lf>${i(bsxt('useFace'))}</button>`:''}<button type="button" class="bsxfg" data-lg>${i(bsxt('forgot'))}</button><small class="bsxfgs" hidden>${i(bsxt('forgotS'))}</small></div>`;
 document.body.appendChild(w);const inp=w.querySelector('[data-lk]'),done=()=>{w.remove();bsxOpen=!1;try{tlxLog('open',bsxt('unlock'))}catch{}};
 const tryC=async()=>{if(await bsxHash(inp.value.trim())===o.pin)done();else{w.querySelector('[data-le]').textContent=bsxt('wrong');inp.value=''}};
 w.querySelector('[data-lo]').onclick=tryC;inp.addEventListener('keydown',e=>{if(e.key==='Enter')tryC()});
 const face=async()=>{try{const r=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:bsxU8(o.wa)}],userVerification:'required',timeout:60000}});if(r)done()}catch{}};
 const fb=w.querySelector('[data-lf]');if(fb){fb.onclick=face}w.querySelector('[data-lg]').onclick=()=>{w.querySelector('.bsxfgs').hidden=!1};setTimeout(()=>inp.focus(),50)}
document.addEventListener('visibilitychange',()=>{try{if(document.hidden){bsxHid=Date.now();return}const o=bsxD();if(o.pin&&bsxHid&&Date.now()-bsxHid>=o.min*60000)bsxLock()}catch(e){Hooks.err('bsxvis',e)}});
setTimeout(()=>{try{if(!window.__T&&!window.__MK&&!(window.__bdx&&window.__bdx.key))bsxLock()}catch{}},50);

/* --- Datenschutzerklärung --- */
let bsxLang=null;
function bsxVr(){const o=bsxD(),v2=o.vr||{};let me={};try{me=ja()||{}}catch{}const name=v2.name||[me.first,me.last].filter(Boolean).join(' '),addr=v2.addr||me.post||me.addr||'',mail=v2.mail||me.email||'';return{name,addr,mail}}
const BSX_DS={
de:{h:'Datenschutzerklärung',kurz:'Kurz gesagt',kurzT:'Ihre Daten bleiben auf diesem Telefon. Es gibt kein Konto und keinen Server von uns, keine Werbung, kein Tracking und keine Cookies. Sie entscheiden, was Sie teilen.',
 s:[['1. Verantwortlicher','%VR%'],
 ['2. Bereitstellung der App','Die App wird über GitHub Pages (GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, USA) ausgeliefert. Beim Laden verarbeitet GitHub technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit, um die Seite bereitzustellen und Missbrauch abzuwehren. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework.'],
 ['3. Speicherung auf Ihrem Gerät','Dokumente, Fotos, Fristen, Notizen und Einstellungen werden ausschließlich im Speicher Ihres Browsers auf diesem Gerät abgelegt. Wir haben keinen Zugriff darauf. Löschen: „Sicherheit → Alle Daten löschen“ oder die App vom Home-Bildschirm entfernen. Gesundheitsangaben und der Tresor lassen sich mit einem Code schützen; der Tresor ist verschlüsselt.'],
 ['4. Externe Dienste','Wetter (Open-Meteo, Schweiz: Ort) und Wechselkurse (Frankfurter, ExchangeRate-API, CoinGecko) fragt die App nur ab, wenn Sie sie in „Sicherheit“ einschalten. Adresssuche (OpenStreetMap Foundation, komoot: Suchtext) und Vorlesen (Google Cloud Text-to-Speech: vorzulesender Text) werden nur genutzt, wenn Sie die Funktion selbst auslösen; beide lassen sich in „Sicherheit“ ausschalten. Die Dienste erhalten dabei Ihre IP-Adresse und die jeweilige Anfrage. PDF-Dateien zeigt die App mit einer eingebauten Programmbibliothek an; dabei wird nichts übertragen. Rechtsgrundlage: Art. 6 Abs. 1 lit. a bzw. f DSGVO.'],
 ['5. Teilen, Sicherung, E-Mail','Daten verlassen das Gerät nur, wenn Sie selbst eine Datei teilen, eine Sicherung speichern oder eine E-Mail über Ihr eigenes Mail-Programm senden. Für diese Übertragung gelten die Bedingungen des von Ihnen gewählten Dienstes.'],
 ['6. Keine Cookies, kein Tracking','Die App setzt keine Cookies, nutzt keine Analyse- oder Werbedienste und erstellt keine Profile.'],
 ['7. Ihre Rechte','Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Da Ihre Daten nur auf Ihrem Gerät liegen, können Sie die meisten Rechte direkt in der App ausüben (Export unter „Daten & Speicher“, Löschen unter „Sicherheit“). Sie können sich bei einer Aufsichtsbehörde beschweren, z. B. beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.'],
 ['8. Testversion','Dies ist eine Testversion. Die Erklärung kann sich ändern; die App weist Sie darauf hin. Stand: %D.']],
 note:'Testversion – vor einer Veröffentlichung rechtlich prüfen lassen.'},
ru:{h:'Политика конфиденциальности',kurz:'Коротко',kurzT:'Ваши данные остаются на этом телефоне. Нет аккаунта и нашего сервера, нет рекламы, отслеживания и cookies. Вы сами решаете, чем делиться.',
 s:[['1. Ответственный','%VR%'],
 ['2. Как приложение доставляется','Приложение загружается с GitHub Pages (GitHub Inc., США). При загрузке GitHub обрабатывает технически необходимые данные, прежде всего IP-адрес, дату и время, чтобы показать страницу и защититься от злоупотреблений. Основание: ст. 6 (1) f DSGVO. Передача в США — по EU-US Data Privacy Framework.'],
 ['3. Хранение на Вашем устройстве','Документы, фото, сроки, заметки и настройки хранятся только в памяти браузера на этом устройстве. У нас к ним доступа нет. Удаление: «Безопасность → Удалить все данные» или удалить приложение с домашнего экрана. Здоровье и Tresor можно защитить кодом; Tresor зашифрован.'],
 ['4. Внешние сервисы','Погоду (Open-Meteo: место) и курсы валют (Frankfurter, ExchangeRate-API, CoinGecko) приложение запрашивает, только если Вы включите их в «Безопасность». Поиск адреса (OpenStreetMap, komoot: текст поиска) и чтение вслух (Google: текст) работают, только когда Вы сами их запускаете; их можно выключить в «Безопасность». Сервисы получают Ваш IP-адрес и запрос. PDF приложение показывает встроенной библиотекой, при этом ничего не передаётся.'],
 ['5. Передача, копии, e-mail','Данные покидают устройство только когда Вы сами делитесь файлом, сохраняете копию или отправляете письмо своей почтовой программой.'],
 ['6. Нет cookies и отслеживания','Приложение не ставит cookies, не использует аналитику и рекламу и не строит профили.'],
 ['7. Ваши права','Право на информацию, исправление, удаление, ограничение, перенос данных и возражение (ст. 15–21 DSGVO). Большую часть прав Вы осуществляете прямо в приложении (экспорт — «Данные и память», удаление — «Безопасность»). Жалоба — в надзорный орган, например BayLDA, Promenade 18, 91522 Ansbach.'],
 ['8. Тестовая версия','Это тестовая версия. Текст может меняться; приложение сообщит об этом. Редакция: %D.']],
 note:'Перевод для понимания. Юридически действует немецкий текст.'},
en:{h:'Privacy policy',kurz:'In short',kurzT:'Your data stays on this phone. No account and no server of ours, no ads, no tracking, no cookies. You decide what you share.',
 s:[['1. Controller','%VR%'],
 ['2. Delivering the app','The app is served by GitHub Pages (GitHub Inc., USA). When loading, GitHub processes technically necessary data, in particular your IP address, date and time, to provide the page and prevent abuse. Legal basis: Art. 6(1)(f) GDPR. Transfer to the USA under the EU-US Data Privacy Framework.'],
 ['3. Storage on your device','Documents, photos, deadlines, notes and settings are stored only in your browser’s storage on this device. We have no access. Delete: “Security → Delete all data” or remove the app from the home screen. Health and the safe can be protected by a code; the safe is encrypted.'],
 ['4. External services','Weather (Open-Meteo: place) and exchange rates (Frankfurter, ExchangeRate-API, CoinGecko) are only requested if you switch them on in “Security”. Address search (OpenStreetMap, komoot: search text) and read aloud (Google: text) are only used when you start them yourself; both can be switched off in “Security”. The services receive your IP address and the request. PDF files are shown with a library built into the app; nothing is transmitted.'],
 ['5. Sharing, backup, e-mail','Data leaves the device only when you share a file, save a backup or send an e-mail with your own mail app.'],
 ['6. No cookies, no tracking','The app sets no cookies, uses no analytics or advertising and builds no profiles.'],
 ['7. Your rights','Access, rectification, erasure, restriction, portability and objection (Art. 15–21 GDPR). Most of them you exercise directly in the app (export in “Data & storage”, deletion in “Security”). You may complain to a supervisory authority, e.g. BayLDA, Promenade 18, 91522 Ansbach, Germany.'],
 ['8. Test version','This is a test version. The text may change; the app will tell you. As of %D.']],
 note:'Translation for understanding. The German text is binding.'}};
function bsxDsScr(){const o=bsxD(),L=bsxLang||(g.lang==='de'?'de':he().startsWith('ru')?'ru':'en'),T2=BSX_DS[L],vr=bsxVr();
 const vrTxt=[vr.name,vr.addr,vr.mail].filter(Boolean).join('\n')||'—';
 return`<div class="screen dhome bsxs dsx">${bsvHdr(T2.h,'bsvback')}<p class="sub bsxds">${i(bsxt('dsS',{d:bsxDate(BSX_DSV)}))}</p>
 <div class="zlchips">${[['de','Deutsch'],['ru','Русский'],['en','English']].map(([k,n])=>`<button type="button" class="${L===k?'on':''}" data-act="bsxlang" data-k="${k}">${n}</button>`).join('')}</div>
 <div class="dhcard bsxk"><b>${i(T2.kurz)}</b><p>${i(T2.kurzT)}</p></div>
 <div class="dhcard bsxtext">${T2.s.map(([h,t])=>`<h4>${i(h)}</h4><p>${t==='%VR%'?i(vrTxt).replace(/\n/g,'<br>')+`<br><button type="button" class="bsxvr" data-act="bsxvr">${i(bsxt('vrEdit'))}</button>`:i(t.replace('%D',bsxDate(BSX_DSV)))}</p>`).join('')}
 <p class="bsxnote">${i(T2.note)}</p></div>
 <button type="button" class="dcadd gold" data-act="bsxread">${i(bsxt('read'))}</button></div>`}
Hooks.act('bsxlang',d=>{bsxLang=d.k;v()});
Hooks.act('bsxread',()=>{const o=bsxD();o.dsv=BSX_DSV;$();T(bsxt('read'));R('bsxs')});
Hooks.act('bsxvr',()=>{const o=bsxD(),vr=bsxVr();H(bsxt('vr'),`<div class="bsvys"><label class="bsvl">${i(bsxt('vrName'))}</label><input class="field" data-v="name" value="${i(vr.name)}"><label class="bsvl">${i(bsxt('vrAddr'))}</label><input class="field" data-v="addr" value="${i(vr.addr)}"><label class="bsvl">${i(bsxt('vrMail'))}</label><input class="field" data-v="mail" value="${i(vr.mail)}"><button type="button" class="dcadd gold" data-vs>${i(bsxt('save'))}</button></div>`,
 el=>{el.classList.add('bsvsh');el.querySelector('[data-vs]').onclick=()=>{el.querySelectorAll('[data-v]').forEach(x=>o.vr[x.dataset.v]=x.value.trim());$();el.remove();v()}})});

/* --- Start: a quiet card until it is read (first time or after an update) --- */
Hooks.on('screen',h=>{try{if(typeof h!=='string')return h;
 if(m.route==='home'&&h.includes('class="screen dhome stn sgs"')&&bsxD().dsv!==BSX_DSV&&!h.includes('bsxcard')){const o=bsxD(),up=!!o.dsv;
  h=h.replace('<button type="button" class="sgq"',`<button type="button" class="stcard odr zlr bsxcard" data-act="go" data-to="bsxds">${iknF('shield','#3E8E63','s')}<span><b>${i(up?bsxt('upd'):bsxt('first'))}</b><small>${i(up?bsxt('updS'):bsxt('firstS'))}</small></span>${dhi('chev','sm')}</button><button type="button" class="sgq"`)}
 if(m.route==='sich'&&!h.includes('bsxgo')){const c=`<div class="dhcard odl bsxgo">${bsxRow('shield','#3E8E63',bsxt('t'),bsxt('goS'),'','data-act="go" data-to="bsxs"')}${bsxRow('doc','#3F9FA3',bsxt('ds'),bsxt('dsS',{d:bsxDate(BSX_DSV)}),'','data-act="go" data-to="bsxds"')}</div>`;const j=h.indexOf('<h3');h=j>0?h.slice(0,j)+c+h.slice(j):h}}catch(e){Hooks.err('bsxscreen',e)}return h});
(Hooks.h.screen=Hooks.h.screen||[]).unshift(()=>{try{if(m.route==='bsxs')return bsxScr();if(m.route==='bsxl')return bsxLogScr();if(m.route==='bsxds')return bsxDsScr()}catch(e){Hooks.err('bsxscr2',e)}});
['bsxs','bsxl','bsxds'].forEach(r=>{try{OD_OK.add(r);Te.includes(r)||Te.push(r);AG_R.includes(r)||AG_R.push(r)}catch{}});
Hooks.css('docs-sicherheit',`.bsxlts{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 6px}.bsxlts>*{border:0;padding:0;background:none;color:inherit;text-align:center}
.bsxl{background:var(--card,var(--surface,#fff));border-radius:14px;padding:8px 4px;display:flex;flex-direction:column}.bsxl b{font-size:13px;font-weight:600;color:var(--green)}.bsxl.w b{color:#b26a1e}.bsxl small{font-size:11.5px;opacity:.65}
.bsxh{font-size:11.5px!important;letter-spacing:.06em;opacity:.6;margin:16px 4px 6px!important}.bsxr{display:flex!important;align-items:center;gap:12px;width:100%}.bsxr>span{flex:1;display:flex;flex-direction:column;min-width:0}.bsxr small{opacity:.62;font-size:12px}
.bsxtg{flex:none;width:44px;height:26px;border-radius:13px;border:0;background:#cfcabd;position:relative;padding:0}.bsxtg:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}.bsxtg.on{background:var(--green)}.bsxtg.on:after{left:21px}
.bsxpill{white-space:nowrap;font-size:11px;background:color-mix(in srgb,var(--green) 12%,transparent);color:var(--green);border-radius:8px;padding:2px 8px;flex:none}.bsxred{background:#b23b3b!important;color:#fff!important}
.bsxlock{position:fixed;inset:0;z-index:9999;background:var(--bg,#F4F1EA);display:flex;align-items:center;justify-content:center;padding:24px}.bsxlk{width:100%;max-width:320px;display:flex;flex-direction:column;gap:10px;text-align:center}.bsxlk p{font-size:18px;margin:14px 0 4px}
.bsxlk input{font-size:24px;letter-spacing:.4em;text-align:center;padding:12px;border-radius:14px;border:1px solid var(--line);background:var(--card,var(--surface,#fff))}.bsxfg{border:0;background:none;color:var(--green);font-size:13px;padding:8px}.bsxfgs{opacity:.7;font-size:12.5px}
.bsxds{opacity:.6;font-size:12.5px;margin:-4px 0 10px}.bsxk{background:color-mix(in srgb,var(--green) 8%,var(--card,var(--surface,#fff)))!important}.bsxk p{margin:4px 0 0;font-size:14px;line-height:1.5}
.bsxtext h4{font-size:14.5px;margin:14px 0 4px}.bsxtext h4:first-child{margin-top:0}.bsxtext p{font-size:13.5px;line-height:1.55;margin:0}.bsxnote{margin-top:14px!important;font-size:12px!important;color:#8a5a20;background:#fbeedc;border-radius:10px;padding:8px 10px}
.bsxvr{border:0;background:none;color:var(--green);font-weight:600;padding:6px 0 0;font-size:13px}.bsxcard{display:flex!important;align-items:center;gap:12px;width:100%;border:0;text-align:left;color:inherit;margin:0 0 10px}.bsxcard>span{flex:1;display:flex;flex-direction:column}.bsxcard small{opacity:.65;font-size:12.5px}`);
