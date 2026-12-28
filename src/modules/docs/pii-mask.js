/* ===== v170: personal data stays on the phone =====
   Every text that goes to Butler-KI (kiCall → /api/ai) is masked first, on the phone:
   IBAN, e-mail, phone, Steuer-ID, Sozialversicherungs-Nr., customer/contract numbers after their keyword, and the
   user's own name, birth date, street, postcode+city plus the names of his contacts → [IBAN_1], [NAME_1], [ADRESSE_1] …
   The map lives only in memory for that one call; the answer is unmasked before anybody uses it, so drafts and
   tool arguments get the real values back. Pictures (form scans) cannot be masked: fotoAsk() asks before every photo is sent (v172).
   piiLast keeps the last map's real values so the UI can highlight what Butler put back in. */
let piiLast=[];
const PII_RX=[
 ['IBAN',/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}(?:[ ]?[A-Z0-9]{1,3})?\b/g],
 ['EMAIL',/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g],
 ['SVNR',/\b\d{2}[ ]?\d{6}[ ]?[A-Z][ ]?\d{3}\b/g],
 ['STEUERID',/\b\d{2}[ ]?\d{3}[ ]?\d{3}[ ]?\d{3}\b/g],
 ['NR',/((?:Kunden|Vertrags|Versicherungs|Policen|Mitglieds|Kd\.?|Vers\.?|Steuer|Personal)[-\s]?(?:nummer|nr\.?|no\.?|schein-?nr\.?)|Aktenzeichen|Az\.|Kundennr\.?|BG-Nummer|Steuernummer)(\s*[:.]?\s*)([A-Z0-9][A-Z0-9\-\/ .]{3,24}[A-Z0-9])/gi],
 ['TEL',/(?:\+|00)\d{1,3}[\s\-\/]?(?:\(0\))?\d{2,5}[\s\-\/]?\d{3,}(?:[\s\-]?\d{2,})*|\b0\d{2,5}[\s\-\/]\d{3,}(?:[\s\-]?\d{2,})*\b/g]];
function piiWords(){const W=[];const add=(k,v2)=>{v2=String(v2||'').trim();if(v2.length>=3)W.push([k,v2])};
 let u={};try{u=n5()}catch{}try{const me=g.me||{};add('NAME',[me.first||u.first,me.last||u.last].filter(Boolean).join(' '));add('NAME',me.last||u.last);add('NAME',me.first||u.first)}catch{}
 try{add('NAME',u.name);add('GEBURT',u.birth);add('ADRESSE',[u.street,[u.zip,u.city].filter(Boolean).join(' ')].filter(Boolean).join(', '));add('ADRESSE',u.street);add('ADRESSE',[u.zip,u.city].filter(Boolean).join(' '));add('STEUERID',u.taxid);add('IBAN',u.iban)}catch{}
 try{String((brfD()||{}).name||'').split(/[._-]+/).filter(x=>x.length>=4&&!/^\d+$/.test(x)).forEach(x=>add('NAME',x))}catch{}
 try{(g.contacts||[]).slice(0,300).forEach(c=>{add('PERSON',[c.first,c.last].filter(Boolean).join(' '));if(c.last&&c.last.length>=4)add('PERSON',c.last)})}catch{}
 /* longest first, so «Aleksandr Scheffing» goes before «Scheffing» */
 return W.sort((a,b)=>b[1].length-a[1].length)}
function piiMask(text,map){if(typeof text!=='string'||!text)return text;let s=text;const put=(k,val)=>{val=String(val).trim();for(const[ph,v2]of map.e)if(v2===val)return ph;const n=(map.c[k]=(map.c[k]||0)+1),ph=`[${k}_${n}]`;map.e.push([ph,val]);return ph};
 for(const[k,v2]of map.w){const esc=v2.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');s=s.replace(new RegExp(esc,'gi'),m0=>put(k,m0))}
 for(const[k,rx]of PII_RX){s=s.replace(rx,(m0,a1,a2,a3)=>{if(k==='NR')return a1+a2+put('NR',a3);if(k==='STEUERID'&&/\[/.test(m0))return m0;if(k==='TEL'&&m0.replace(/\D/g,'').length<7)return m0;return put(k,m0)})}
 return s}
function piiUnmask(text,map){if(typeof text!=='string'||!map||!map.e.length)return text;let s=text;for(const[ph,v2]of map.e){s=s.split(ph).join(v2);const bare=ph.slice(1,-1);s=s.replace(new RegExp('\\['+bare.replace(/_/,'[_ ]')+'\\]','g'),v2)}return s}
const piiNew=()=>({w:piiWords(),c:{},e:[]});
/* the one door to the AI */
if(typeof kiCall==='function'){const _kc=kiCall;kiCall=async function(messages,o){if(g.piiOff===1)return _kc.apply(this,arguments);const map=piiNew();
 const M=(messages||[]).map(m0=>({...m0,content:typeof m0.content==='string'?piiMask(m0.content,map):m0.content}));
 if(M.length&&M[0].role==='system'&&map.e.length)M[0]={...M[0],content:M[0].content+'\nPlatzhalter wie [NAME_1], [IBAN_1], [ADRESSE_1] stehen für echte Daten des Nutzers: unverändert übernehmen, nie erfinden oder auflösen.'};
 const r=await _kc.call(this,M,o);const out=piiUnmask(r,map);piiLast=map.e.map(x=>x[1]);try{window.__piiN=map.e.length}catch{}return out}}
/* a line in the Butler-KI card */
Hooks.on('screen',h=>{try{if(typeof h==='string'&&m.route==='brfa'&&h.includes('class="brfnote"')&&!h.includes('piirow'))h=h.replace('<p class="brfnote"',`<div class="dhcard piirow"><b>🛡 ${i(cv5n(['Личные данные заменяются метками','Persönliche Angaben werden ersetzt','Personal details are replaced']))}</b><small>${i(cv5n(['Перед отправкой в ИИ телефон заменяет IBAN, налоговый номер, телефон, e-mail, имя и адрес на метки. Фото отправляются только после вашего согласия. Голос распознаётся на сервере Butler.','Vor dem Senden an die KI ersetzt das Telefon IBAN, Steuer-ID, Telefon, E-Mail, Name und Adresse durch Platzhalter. Fotos gehen nur nach Ihrer Zustimmung an die KI. Sprache wird auf dem Butler-Server erkannt.','Before sending to the AI the phone replaces IBAN, tax ID, phone, e-mail, name and address with placeholders. Photos go to the AI only after you agree. Speech is recognised on the Butler server.']))}</small></div><p class="brfnote"`)}catch(e){Hooks.err('piirow',e)}return h});
Hooks.css('docs-pii-mask','.piirow{padding:13px 15px!important;margin:10px 0!important;text-align:left}.piirow b{display:block;margin-bottom:4px}.piirow small{opacity:.75}');
/* v172: a photo cannot be masked, so Butler asks every time before it goes to the AI */
const FOTO_S={t:['Отправить фото в ИИ?','Foto an die KI senden?','Send the photo to the AI?'],s:['На фото видно всё, что на листе, включая имя и номера. Заменить это метками на фото нельзя.','Auf dem Foto ist alles zu sehen, was auf dem Blatt steht, auch Name und Nummern. Auf Fotos kann Butler das nicht ersetzen.','The photo shows everything on the sheet, including name and numbers. Butler cannot replace that in photos.'],y:['Да, отправить','Ja, senden','Yes, send'],n:['Нет','Nein','No']};
function fotoAsk(){return new Promise(res=>{let done=0;const fin=z=>{if(done)return;done=1;clearInterval(tm);res(z)};
 const el=H(cv5n(FOTO_S.t),`<p class="fotop">${i(cv5n(FOTO_S.s))}</p><button type="button" class="dcadd gold" data-fy="1">${i(cv5n(FOTO_S.y))}</button><button type="button" class="lnqno" data-fn="1">${i(cv5n(FOTO_S.n))}</button>`,e2=>{e2.classList.add('fotosh');e2.querySelector('[data-fy]').onclick=()=>{fin(!0);e2.remove()};e2.querySelector('[data-fn]').onclick=()=>{fin(!1);e2.remove()}});
 const tm=setInterval(()=>{if(!document.querySelector('.fotosh'))fin(!1)},300)})}
Hooks.css('docs-foto-ask','.fotop{font-size:15.5px;line-height:1.45;text-align:left;margin:0 0 14px}');
