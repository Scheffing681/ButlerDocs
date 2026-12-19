/* ===== v168: Passwörter – a small locked drawer for rarely used important passwords =====
   Tile «Passwörter» in «Alle Bereiche» (Mehr). Opens only with its own code (4–8 digits) or Face ID – every time.
   Crypto: a random data key DK (AES-256-GCM) encrypts the list. DK is stored twice, wrapped:
     · with a key from the code (PBKDF2-SHA-256, 310 000 rounds, own salt) – always;
     · with a non-extractable device key kept in IndexedDB, released only after Face ID (passkey of «Sicherheit», g.sec.wa).
   A forgotten code cannot be opened by anyone (Face ID still works on this phone). The list lives only in memory while open;
   it locks after 2 minutes without a touch, when the app is hidden and when the screen is left.
   Butler-KI, read-aloud, search and Mappen never see it (nothing outside this file reads g.pwbox). NB: g.pw is the app login – never touch it.
   Data: g.pwbox = {s:salt, wc:{iv,ct} (DK by code), wd:{iv,ct} (DK by device), enc:{iv,ct} (items), off, hide, face} */
const PW_S={t:['Пароли','Passwörter','Passwords'],lockS:['Откройте по Face ID или коду – каждый раз.','Bitte mit Face ID oder Code entsperren – jedes Mal.','Unlock with Face ID or code – every time.'],
 face:['Face ID','Face ID','Face ID'],code:['Код','Code','Code'],open:['Открыть','Öffnen','Open'],bad:['Неверный код','Falscher Code','Wrong code'],wait:['Слишком много попыток – подождите 30 с','Zu viele Versuche – 30 s warten','Too many tries – wait 30 s'],
 setT:['Защитить пароли','Passwörter schützen','Protect passwords'],setS:['Придумайте код из 4–8 цифр. Он шифрует пароли.','Wählen Sie einen Code mit 4–8 Ziffern. Er verschlüsselt die Passwörter.','Choose a 4–8 digit code. It encrypts the passwords.'],
 code2:['Повторите код','Code wiederholen','Repeat code'],warn:['Я понимаю: если забыть код, пароли не откроет никто (кроме Face ID на этом телефоне).','Ich weiß: Ist der Code vergessen, kann niemand die Passwörter öffnen (außer Face ID auf diesem Telefon).','I understand: if the code is forgotten nobody can open them (except Face ID on this phone).'],
 diff:['Коды не совпадают','Die Codes stimmen nicht überein','Codes do not match'],short:['4–8 цифр','4–8 Ziffern','4–8 digits'],faceOn:['Также открывать по Face ID','Auch mit Face ID öffnen','Also open with Face ID'],
 search:['Поиск …','Suchen …','Search …'],empty:['Пока пусто. Нажмите ＋ и добавьте, например, онлайн-банк или ELSTER.','Noch leer. Tippen Sie auf ＋, z. B. Online-Banking oder ELSTER.','Empty. Tap ＋, e.g. online banking or ELSTER.'],
 g_bank:['Банк','Bank','Bank'],g_beh:['Ведомства','Behörden','Authorities'],g_home:['Дом и компьютер','Zuhause & Computer','Home & computer'],g_misc:['Другое','Sonstiges','Other'],
 name:['Название','Name','Name'],user:['Логин','Benutzername','User name'],pass:['Пароль','Passwort','Password'],url:['Сайт','Webseite','Website'],note:['Заметка','Notiz','Note'],grp:['Группа','Gruppe','Group'],
 gen:['Создать','Erzeugen','Generate'],save:['Сохранить','Speichern','Save'],edit:['✎ Изменить','✎ Bearbeiten','✎ Edit'],del:['Удалить','Löschen','Delete'],delQ:['Удалить запись?','Eintrag löschen?','Delete entry?'],
 copy:['Копировать','Kopieren','Copy'],copied:['Скопировано','Kopiert','Copied'],goUrl:['Открыть','Öffnen','Open'],hideIn:['Скроется через %n с','Wird in %n s wieder versteckt','Hidden again in %n s'],
 noPin:['Без PIN и TAN','Keine PIN, keine TAN','No PIN, no TAN'],noPinS:['PIN карты и TAN сюда не записывайте.','Karten-PIN und TAN-Codes gehören nicht hierher.','Card PINs and TANs do not belong here.'],
 foot:['🔒 Зашифровано на этом телефоне · Butler-KI эти записи никогда не видит','🔒 Verschlüsselt auf diesem Telefon · Butler-KI sieht diese Einträge nie','🔒 Encrypted on this phone · Butler AI never sees these entries'],
 set:['Настройки паролей','Einstellungen Passwörter','Password settings'],showTile:['Показывать плитку в «Mehr»','Kachel unter „Mehr“ anzeigen','Show tile under “More”'],faceEach:['Face ID каждый раз','Jedes Mal Face ID','Face ID every time'],
 hideS:['Прятать пароль через','Passwort verstecken nach','Hide password after'],chg:['Сменить код','Code ändern','Change code'],lockNow:['Закрыть','Sperren','Lock'],wipe:['Удалить все пароли','Alle Passwörter löschen','Delete all passwords'],
 wipeQ:['Все пароли будут удалены навсегда. Удалить?','Alle Passwörter werden endgültig gelöscht. Löschen?','All passwords will be deleted for good. Delete?'],newCode:['Новый код','Neuer Code','New code'],chgOk:['Код изменён','Code geändert','Code changed'],
 secRow:['Пароли','Passwörter','Passwords'],secRowS:['Ящик для редких важных паролей – код или Face ID','Fach für seltene wichtige Passwörter – Code oder Face ID','Drawer for rare important passwords – code or Face ID'],on:['вкл.','an','on'],off:['выкл.','aus','off'],
 noFace:['Face ID не настроен в «Безопасности».','Face ID ist in „Sicherheit“ nicht eingerichtet.','Face ID is not set up in “Security”.']};
const pwt=(k,o)=>{let s=cv5n(PW_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
['pwx','pwxe'].forEach(r=>{try{Te.includes(r)||Te.push(r);OD_OK.add(r)}catch{}});
try{if(typeof IKN_G==='object')IKN_G.pwkey='<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>'}catch{}
const pwD=()=>{g.pwbox=g.pwbox&&typeof g.pwbox==='object'?g.pwbox:{};return g.pwbox};
const pwB64=u=>{let s='';for(let j=0;j<u.length;j+=32768)s+=String.fromCharCode.apply(null,u.subarray(j,j+32768));return btoa(s)};
const pwU8=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
async function pwCodeKey(code,salt){const b=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(code)),'PBKDF2',!1,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},b,{name:'AES-GCM',length:256},!1,['encrypt','decrypt'])}
async function pwEnc(key,u8){const iv=crypto.getRandomValues(new Uint8Array(12));return{iv:pwB64(iv),ct:pwB64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,u8)))}}
async function pwDec(key,o){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:pwU8(o.iv)},key,pwU8(o.ct)))}
/* device key in IndexedDB (non-extractable) */
const pwIdb=()=>new Promise((res,rej)=>{const r=indexedDB.open('butler-pw',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function pwDevKey(make){const db=await pwIdb();const get=()=>new Promise(res=>{const t=db.transaction('k').objectStore('k').get('dev');t.onsuccess=()=>res(t.result||null);t.onerror=()=>res(null)});let k=await get();
 if(!k&&make){k=await crypto.subtle.generateKey({name:'AES-GCM',length:256},!1,['encrypt','decrypt']);await new Promise(res=>{const t=db.transaction('k','readwrite');t.objectStore('k').put(k,'dev');t.oncomplete=res;t.onerror=res})}return k}
let pwDK=null,pwItems=null,pwIdle=0,pwFails=0,pwWait=0,pwShow={},pwShowT=0;
const pwOpen=()=>!!pwDK;
function pwLock(){pwDK=null;pwItems=null;pwShow={};clearTimeout(pwIdle)}
function pwTouch(){clearTimeout(pwIdle);pwIdle=setTimeout(()=>{pwLock();if(/^pwxe?$/.test(m.route))v()},120000)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&pwOpen()){pwLock();if(/^pwxe?$/.test(m.route))v()}});
document.addEventListener('pointerdown',()=>{if(pwOpen())pwTouch()},{passive:!0});
async function pwStore(){const o=pwD();o.enc=await pwEnc(pwDK,new TextEncoder().encode(JSON.stringify(pwItems||[])));$()}
async function pwSetup(code,face){const o=pwD();const salt=crypto.getRandomValues(new Uint8Array(16)),raw=crypto.getRandomValues(new Uint8Array(32));
 const ck=await pwCodeKey(code,salt);o.s=pwB64(salt);o.wc=await pwEnc(ck,raw);if(face){try{const dk=await pwDevKey(1);o.wd=await pwEnc(dk,raw);o.face=1}catch(e){Hooks.err('pwdev',e)}}
 pwDK=await crypto.subtle.importKey('raw',raw,'AES-GCM',!0,['encrypt','decrypt']);raw.fill(0);pwItems=[];o.hide=o.hide||30;await pwStore();pwTouch()}
async function pwByCode(code){if(Date.now()<pwWait)return'wait';const o=pwD();try{const ck=await pwCodeKey(code,pwU8(o.s));const raw=await pwDec(ck,o.wc);pwDK=await crypto.subtle.importKey('raw',raw,'AES-GCM',!0,['encrypt','decrypt']);raw.fill(0);
  pwItems=o.enc?JSON.parse(new TextDecoder().decode(await pwDec(pwDK,o.enc))):[];pwFails=0;pwTouch();return'ok'}catch{pwDK=null;if(++pwFails>=5){pwWait=Date.now()+3e4;pwFails=0;return'wait'}return'bad'}}
const pwFaceReady=()=>{try{return!!(pwD().face&&pwD().wd&&g.sec&&g.sec.wa&&window.PublicKeyCredential)}catch{return!1}};
async function pwByFace(){if(!pwFaceReady()){T(pwt('noFace'));return!1}try{const r=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:pwU8(g.sec.wa)}],userVerification:'required',timeout:60000}});if(!r)return!1;
 const dk=await pwDevKey(0);if(!dk)return!1;const raw=await pwDec(dk,pwD().wd);pwDK=await crypto.subtle.importKey('raw',raw,'AES-GCM',!0,['encrypt','decrypt']);raw.fill(0);const o=pwD();pwItems=o.enc?JSON.parse(new TextDecoder().decode(await pwDec(pwDK,o.enc))):[];pwTouch();return!0}catch(e){Hooks.err('pwface',e);return!1}}
const PW_G=['bank','beh','home','misc'],PW_GI={bank:['🏦','#DDEFE3'],beh:['🏛️','#E3E6F3'],home:['💻','#F3E7D6'],misc:['🔑','#ECE6F4']};
const pwIco=g2=>{const[e,c]=PW_GI[g2]||PW_GI.misc;return`<span class="pwic" style="--c:${c}">${e}</span>`};
const pwHdr=(t,back,right)=>`<div class="sub-hdr"><button class="iconbtn" data-act="${back}" aria-label="back">${_('back')}</button><div class="ttl"><h2>${i(t)}</h2></div>${right||'<span></span>'}</div>`;
function pwLockScreen(){const o=pwD(),fr=pwFaceReady();if(!o.wc)return`<div class="screen dhome pws">${pwHdr(pwt('t'),'pwback')}<div class="pwhero"><div class="pwbig">🔐</div><h2>${i(pwt('setT'))}</h2><p>${i(pwt('setS'))}</p></div>
 <div class="dhcard pwcard"><label class="asf"><span>${i(pwt('code'))}</span><input class="field pwc1" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off"></label><label class="asf"><span>${i(pwt('code2'))}</span><input class="field pwc2" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off"></label>
 <label class="pwchk"><input type="checkbox" class="pwok"> <span>${i(pwt('warn'))}</span></label>${g.sec&&g.sec.wa?`<label class="pwchk"><input type="checkbox" class="pwfc" checked> <span>${i(pwt('faceOn'))}</span></label>`:''}
 <button type="button" class="dcadd gold" data-act="pwsetup">${i(pwt('setT'))}</button></div></div>`;
 return`<div class="screen dhome pws">${pwHdr(pwt('t'),'pwback')}<div class="pwhero"><div class="pwbig">🔐</div><h2>${i(pwt('t'))}</h2><p>${i(pwt('lockS'))}</p></div>
 ${fr?`<button type="button" class="pwface" data-act="pwface"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1.5M15 9v1.5M12 9v4h-1M9.5 16a3.5 3.5 0 0 0 5 0"/></svg><b>${i(pwt('face'))}</b></button>`:''}
 <div class="dhcard pwcard pwcode"><input class="field pwcin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" placeholder="${i(pwt('code'))}" autocomplete="off"><button type="button" class="pwb p" data-act="pwcode">${i(pwt('open'))}</button></div></div>`}
function pwListScreen(){if(!pwOpen())return pwLockScreen();const q=String(m.pwQ||'').toLowerCase(),L=pwItems.filter(x=>!q||(x.t+' '+x.user+' '+x.url+' '+x.note).toLowerCase().includes(q));
 const right=`<span class="pwhr"><button class="iconbtn" data-act="pwset" aria-label="⚙">⚙</button></span>`;
 return`<div class="screen dhome pws">${pwHdr(pwt('t'),'pwback',right)}<input class="field pwq" type="search" placeholder="${i(pwt('search'))}" value="${i(m.pwQ||'')}" autocomplete="off">
 ${pwItems.length?`<button type="button" class="dcadd gold pwadd" data-act="pwnew">＋ ${i(pwt('t'))}</button>`:''}${pwItems.length?PW_G.map(gk=>{const G=L.filter(x=>(x.grp||'misc')===gk).sort((a,b)=>a.t.localeCompare(b.t));return G.length?`<div class="pwgh">${i(pwt('g_'+gk))}</div><div class="dhcard odl pwl">${G.map(x=>`<button type="button" class="odr pwr" data-act="pwopen" data-id="${x.id}">${pwIco(gk)}<span><b>${i(x.t)}</b><small>${i(x.user||x.url||'')}</small></span>${dhi('chev','sm')}</button>`).join('')}</div>`:''}).join(''):`<div class="dhcard pwcard"><p>${i(pwt('empty'))}</p><button type="button" class="dcadd gold" data-act="pwnew">＋ ${i(pwt('t'))}</button></div>`}
 <p class="pwfoot">${i(pwt('foot'))}</p></div>`}
function pwEntryScreen(){if(!pwOpen())return pwLockScreen();const x=pwItems.find(z=>z.id===m.pwId);if(!x){m.route='pwx';return pwListScreen()}const sh=pwShow[x.id];
 const f=(k,val,btns)=>`<div class="pwf"><small>${i(k)}</small><div><span class="pwv">${val}</span>${btns||''}</div></div>`;
 return`<div class="screen dhome pws">${pwHdr(x.t,'pwlist')}<div class="pwtop">${pwIco(x.grp)}<div><b>${i(x.t)}</b><small>${i(pwt('g_'+(x.grp||'misc')))}${x.at?' · '+new Date(x.at).toLocaleDateString():''}</small></div></div>
 <div class="dhcard pwcard pwfs">${x.user?f(pwt('user'),i(x.user),`<button type="button" class="pwb" data-act="pwcopy" data-f="user">${i(pwt('copy'))}</button>`):''}
 ${f(pwt('pass'),sh?`<code>${i(x.pw||'')}</code>`:'••••••••••',`<button type="button" class="pwb" data-act="pweye">${sh?'🙈':'👁'}</button><button type="button" class="pwb" data-act="pwcopy" data-f="pw">${i(pwt('copy'))}</button>`)}
 ${sh?`<div class="pwhid">● ${i(pwt('hideIn',{n:'§'})).replace('§','<i class="pwsec">'+(+(pwD().hide||30))+'</i>')}</div>`:''}
 ${x.url?f(pwt('url'),i(x.url),`<button type="button" class="pwb" data-act="pwurl">${i(pwt('goUrl'))}</button>`):''}${x.note?f(pwt('note'),i(x.note),''):''}</div>
 <div class="dhcard pwcard pwwarn"><b>⚠️ ${i(pwt('noPin'))}</b><small>${i(pwt('noPinS'))}</small></div>
 <div class="pwbtns"><button type="button" class="pwb" data-act="pwedit">${i(pwt('edit'))}</button><button type="button" class="pwb red" data-act="pwdel">${i(pwt('del'))}</button></div></div>`}
(Hooks.h.screen=Hooks.h.screen||[]).unshift(()=>{try{if(m.route==='pwx')return pwListScreen();if(m.route==='pwxe')return pwEntryScreen()}catch(e){Hooks.err('pwscreen',e)}});
/* leaving the drawer locks it */
let pwLastRoute='';Hooks.on('render',()=>{try{const r=m.route;if(/^pwxe?$/.test(pwLastRoute)&&!/^pwxe?$/.test(r))pwLock();pwLastRoute=r;
 if(r==='pwx'){const q=document.querySelector('.pwq');if(q&&!q.dataset.b){q.dataset.b=1;q.oninput=()=>{m.pwQ=q.value;const p=q.selectionStart;v();const q2=document.querySelector('.pwq');if(q2){q2.focus();try{q2.setSelectionRange(p,p)}catch{}}}}const c=document.querySelector('.pwcin');if(c&&!c.dataset.b){c.dataset.b=1;c.onkeydown=e=>{if(e.key==='Enter')document.querySelector('[data-act=pwcode]').click()}}}
 /* tile in «Alle Bereiche» */
 if(r==='dall'&&!pwD().off){const gr=document.querySelector('.screen.brall .dhgrid.brg');if(gr&&!gr.querySelector('.pwtile')){const b=document.createElement('button');b.type='button';b.className='dht brt pwtile';b.dataset.act='go';b.dataset.to='pwx';b.innerHTML=iknF('pwkey','#2F8F86')+`<b>${i(pwt('t'))}</b>`;gr.appendChild(b)}}
 /* a row in «Sicherheit» – also to bring the tile back */
 if(r==='bsxs'){const s=document.querySelector('.screen.bsxs:not(.dsx)');if(s&&!s.querySelector('.pwsecrow')){const b=document.createElement('button');b.type='button';b.className='dhcard odr pwsecrow';b.dataset.act='go';b.dataset.to='pwx';b.innerHTML=`${iknF('pwkey','#2F8F86','s')}<span><b>${i(pwt('secRow'))}</b><small>${i(pwt('secRowS'))} · ${i(pwD().off?pwt('off'):pwt('on'))}</small></span>${dhi('chev','sm')}`;const hd=s.querySelector('.bkxhd');(hd||s.firstElementChild).after(b)}}
 if(r==='pwxe'){const el=document.querySelector('.pwsec');clearInterval(pwShowT);if(el){let n=+el.textContent;pwShowT=setInterval(()=>{n--;const e2=document.querySelector('.pwsec');if(e2)e2.textContent=n;if(n<=0){clearInterval(pwShowT);pwShow={};if(m.route==='pwxe')v()}},1000)}}
}catch(e){Hooks.err('pwrender',e)}});
/* --- acts --- */
Hooks.act('pwback',()=>{pwLock();R('dall')});Hooks.act('pwlist',()=>{pwShow={};R('pwx')});
Hooks.act('pwsetup',async()=>{const a=(document.querySelector('.pwc1')||{}).value||'',b=(document.querySelector('.pwc2')||{}).value||'';if(!/^\d{4,8}$/.test(a)){T(pwt('short'));return}if(a!==b){T(pwt('diff'));return}if(!(document.querySelector('.pwok')||{}).checked){T(pwt('warn'));return}
 const fc=!!(document.querySelector('.pwfc')||{}).checked;await pwSetup(a,fc);v()});
Hooks.act('pwcode',async()=>{const c=document.querySelector('.pwcin');const r=await pwByCode(c?c.value:'');if(r==='ok'){v();return}if(c)c.value='';T(r==='wait'?pwt('wait'):pwt('bad'))});
Hooks.act('pwface',async()=>{if(await pwByFace())v()});
Hooks.act('pwopen',d=>{pwShow={};m.pwId=d.id;R('pwxe')});
Hooks.act('pweye',()=>{const id=m.pwId;pwShow={[id]:!pwShow[id]};v()});
Hooks.act('pwcopy',async d=>{const x=pwItems&&pwItems.find(z=>z.id===m.pwId);if(!x)return;try{await navigator.clipboard.writeText(d.f==='pw'?x.pw||'':x.user||'');T(pwt('copied'))}catch{T('✕')}});
Hooks.act('pwurl',()=>{const x=pwItems&&pwItems.find(z=>z.id===m.pwId);if(!x||!x.url)return;let u=x.url.trim();if(!/^https?:\/\//i.test(u))u='https://'+u;if(!/^https:\/\/[^\s"'<>]+$/i.test(u))return;window.open(u,'_blank','noopener')});
Hooks.act('pwnew',()=>pwEditSheet(null));Hooks.act('pwedit',()=>pwEditSheet(pwItems&&pwItems.find(z=>z.id===m.pwId)));
Hooks.act('pwdel',async()=>{if(!pwOpen()||!confirm(pwt('delQ')))return;pwItems=pwItems.filter(z=>z.id!==m.pwId);await pwStore();R('pwx')});
Hooks.act('pwset',()=>pwSetSheet());
function pwGen(){const A='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789',S='!#%+-?@_',r=crypto.getRandomValues(new Uint32Array(16));let s='';for(let k=0;k<16;k++)s+=(k===5||k===11?S:A)[r[k]%(k===5||k===11?S.length:A.length)];return s}
function pwEditSheet(x){if(!pwOpen())return;const e=x||{grp:'bank'};
 H(x?x.t:pwt('t'),`<div class="pwgrp">${PW_G.map(gk=>`<button type="button" class="pwb${(e.grp||'misc')===gk?' p':''}" data-g="${gk}">${PW_GI[gk][0]} ${i(pwt('g_'+gk))}</button>`).join('')}</div>
 <label class="asf"><span>${i(pwt('name'))}</span><input class="field pwn" maxlength="60" value="${i(e.t||'')}" placeholder="Sparkasse Online-Banking"></label>
 <label class="asf"><span>${i(pwt('user'))}</span><input class="field pwu" maxlength="120" value="${i(e.user||'')}" autocomplete="off" autocapitalize="off"></label>
 <label class="asf"><span>${i(pwt('pass'))}</span><div class="pwprow"><input class="field pwp" maxlength="200" value="${i(e.pw||'')}" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="pwb" data-gen="1">${i(pwt('gen'))}</button></div></label>
 <label class="asf"><span>${i(pwt('url'))}</span><input class="field pwl2" maxlength="200" value="${i(e.url||'')}" inputmode="url" autocapitalize="off"></label>
 <label class="asf"><span>${i(pwt('note'))}</span><input class="field pwno" maxlength="300" value="${i(e.note||'')}"></label>
 <p class="pwsmall">⚠️ ${i(pwt('noPinS'))}</p><button type="button" class="dcadd gold" data-ok="1">${i(pwt('save'))}</button>`,el=>{let grp=e.grp||'bank';el.classList.add('bsvsh');
 el.addEventListener('click',async ev=>{const gb=ev.target.closest('[data-g]');if(gb){grp=gb.dataset.g;el.querySelectorAll('[data-g]').forEach(b=>b.classList.toggle('p',b===gb));return}
  if(ev.target.closest('[data-gen]')){el.querySelector('.pwp').value=pwGen();return}
  if(!ev.target.closest('[data-ok]'))return;const t=el.querySelector('.pwn').value.trim();if(!t){el.querySelector('.pwn').focus();return}
  const o={id:x?x.id:V(),grp,t:t.slice(0,60),user:el.querySelector('.pwu').value.trim().slice(0,120),pw:el.querySelector('.pwp').value.slice(0,200),url:el.querySelector('.pwl2').value.trim().slice(0,200),note:el.querySelector('.pwno').value.trim().slice(0,300),at:Date.now()};
  pwItems=x?pwItems.map(z=>z.id===x.id?o:z):pwItems.concat(o);await pwStore();m.sheet=null;el.remove();if(!x){m.pwId=o.id;R('pwxe')}else v()})})}
function pwSetSheet(){const o=pwD(),tg=(k,on,lab)=>`<label class="pwtg"><span>${i(lab)}</span><input type="checkbox" data-k="${k}"${on?' checked':''}></label>`;
 H(pwt('set'),`<div class="dhcard pwcard">${tg('tile',!o.off,pwt('showTile'))}${g.sec&&g.sec.wa?tg('face',!!o.face,pwt('faceEach')):''}
 <div class="pwtg"><span>${i(pwt('hideS'))}</span><span class="pwgrp">${[15,30,60].map(n=>`<button type="button" class="pwb${(o.hide||30)===n?' p':''}" data-h="${n}">${n} s</button>`).join('')}</span></div></div>
 <label class="asf"><span>${i(pwt('newCode'))}</span><div class="pwprow"><input class="field pwnc" type="password" inputmode="numeric" maxlength="8" autocomplete="off"><button type="button" class="pwb" data-chg="1">${i(pwt('chg'))}</button></div></label>
 <div class="pwbtns"><button type="button" class="pwb" data-lock="1">🔒 ${i(pwt('lockNow'))}</button><button type="button" class="pwb red" data-wipe="1">${i(pwt('wipe'))}</button></div>`,el=>{el.classList.add('bsvsh');
 el.addEventListener('change',async ev=>{const c=ev.target.closest('[data-k]');if(!c)return;if(c.dataset.k==='tile'){o.off=c.checked?0:1;$()}
  if(c.dataset.k==='face'){if(c.checked&&pwDK){try{const raw=await pwRaw();const dk=await pwDevKey(1);o.wd=await pwEnc(dk,raw);raw.fill(0);o.face=1}catch(e){Hooks.err('pwface2',e);c.checked=!1}}else if(!c.checked){o.face=0;delete o.wd}$()}});
 el.addEventListener('click',async ev=>{const h=ev.target.closest('[data-h]');if(h){o.hide=+h.dataset.h;$();el.querySelectorAll('[data-h]').forEach(b=>b.classList.toggle('p',b===h));return}
  if(ev.target.closest('[data-lock]')){m.sheet=null;el.remove();pwLock();v();return}
  if(ev.target.closest('[data-wipe]')){if(!confirm(pwt('wipeQ')))return;g.pwbox={off:o.off};pwLock();$();m.sheet=null;el.remove();v();return}
  if(ev.target.closest('[data-chg]')){const nc=el.querySelector('.pwnc').value;if(!/^\d{4,8}$/.test(nc)){T(pwt('short'));return}if(!pwDK)return;const raw=await pwRaw();const salt=crypto.getRandomValues(new Uint8Array(16));o.s=pwB64(salt);o.wc=await pwEnc(await pwCodeKey(nc,salt),raw);raw.fill(0);$();el.querySelector('.pwnc').value='';T(pwt('chgOk'))}})})}
/* the data key lives only in memory while the drawer is open; to wrap it again (new code, Face ID on) it is exported briefly */
async function pwRaw(){return new Uint8Array(await crypto.subtle.exportKey('raw',pwDK))}
Hooks.css('docs-passwoerter',`.pws .pwhero{text-align:center;padding:26px 10px 14px}.pwbig{width:96px;height:96px;margin:0 auto;border-radius:30px;display:grid;place-items:center;font-size:46px;background:linear-gradient(180deg,#fff,#E9D9A8);box-shadow:inset 0 0 0 2px rgba(255,255,255,.9),0 10px 30px rgba(120,90,20,.22)}
.pwhero h2{margin:16px 0 6px}.pwhero p{opacity:.75;margin:0 18px}.pwface{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px auto 14px;border:0;background:rgba(255,255,255,.8);border-radius:22px;padding:14px 22px;box-shadow:0 4px 14px rgba(0,0,0,.1);color:var(--green,#1F7A5A)}.pwface svg{width:44px;height:44px}
.pwcard{padding:14px 15px!important;margin:0 0 12px!important;text-align:left}.pwcode{display:flex!important;gap:8px}.pwcode input{flex:1;min-width:0;font-size:20px;letter-spacing:.3em;text-align:center}
.pwchk{display:flex;gap:10px;align-items:flex-start;margin:10px 0;font-size:14px}.pwchk input{width:20px;height:20px;flex:none;margin-top:1px}
.pwb{border:0;border-radius:13px;padding:8px 12px;font:700 14px var(--body,inherit);background:color-mix(in srgb,var(--green,#1F7A5A) 11%,#fff);color:var(--green,#1F7A5A);white-space:nowrap}.pwb.p{background:var(--green,#1F7A5A);color:#fff}.pwb.red{color:#A2372A;background:#FBE3DE}
.pwhr{display:flex;gap:8px;flex:none}.pwhr .iconbtn{width:44px!important;height:44px!important;min-width:44px!important;flex:none!important;padding:0!important;font-size:18px}.pwr>.pwic,.pwtop>.pwic{width:42px!important;height:42px!important;min-width:42px!important;max-width:42px!important;flex:0 0 42px!important;padding:0!important}.pwq{width:100%;box-sizing:border-box;margin:0 0 10px}.pwadd{width:100%;margin:0 0 4px}.pwgh{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;opacity:.6;margin:12px 6px 6px}
.pwic{width:42px;height:42px;border-radius:14px;flex:none;display:grid;place-items:center;font-size:20px;background:linear-gradient(180deg,#fff,var(--c));box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.9),0 2px 6px rgba(0,0,0,.1)}
.pwr span{display:flex;flex-direction:column;flex:1;min-width:0}.pwr small{opacity:.65}.pwfoot{font-size:12.5px;opacity:.6;text-align:center;margin:10px 12px 0}
.pwtop{display:flex;gap:12px;align-items:center;margin:2px 4px 12px}.pwtop b{display:block;font-size:18px}.pwtop small{opacity:.65}
.pwf{padding:10px 0;border-bottom:1px solid rgba(0,0,0,.06)}.pwf:last-child{border-bottom:0}.pwf>small{font-weight:700;opacity:.65}.pwf>div{display:flex;align-items:center;gap:8px;margin-top:3px}.pwv{flex:1;min-width:0;font-size:17px;font-weight:700;overflow-wrap:anywhere}.pwv code{font:700 17px ui-monospace,Menlo,monospace}
.pwhid{font-size:12.5px;color:#A2372A;padding:4px 0}.pwhid i{font-style:normal}.pwwarn b{display:block}.pwwarn small{opacity:.75}.pwbtns{display:flex;gap:8px}.pwbtns .pwb{flex:1;padding:12px}
.pwgrp{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.pwprow{display:flex;gap:8px}.pwprow input{flex:1;min-width:0}.pwsmall{font-size:12.5px;opacity:.7}
.pwtg{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.06);font-size:15px}.pwtg:last-child{border-bottom:0}.pwtg input{width:22px;height:22px}
.pwsecrow{display:flex!important;gap:12px;align-items:center;width:100%;border:0;text-align:left;color:inherit;padding:13px 15px!important;margin:10px 0!important}.pwsecrow span{flex:1;display:flex;flex-direction:column}.pwsecrow small{opacity:.65}`);
