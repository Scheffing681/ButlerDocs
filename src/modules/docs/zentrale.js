/* ===== Butler Docs: Dokumente as the one central store (v95) — «Ein Original, viele Wege» =====
   Nothing is copied: every document stays once in «Dokumente»; the areas only show links to it.
   - Dokumente gets four views: Ordner (the folders as before) · Bereiche (14 areas of life, counted) ·
     Verknüpft (documents that are linked to something) · Verlauf (newest first).
   - An area (route zla): its documents with filters Alle · Neu · Aktiv · Abgelaufen · Verknüpft.
     The area comes from the document's folder, kind and words; the user can change it (d.zl) — a wrong guess is fixable.
   - Every document shows «Verknüpft mit»: contract, office, asset, Vorsorge paper, instruction, health entry, purchase,
     own Mappe … each a tap away — the links work both ways.
   - Gesundheit and Vorsorge show «Verknüpfte Dokumente (aus Dokumente)».
   Data: d.zl (chosen area). Nothing else is stored. */
const ZL_S={
 v_ord:['Папки','Ordner','Folders'],v_ber:['Разделы','Bereiche','Areas'],v_ver:['Связанные','Verknüpft','Linked'],v_hist:['Недавние','Verlauf','Recent'],
 a_pers:['Личные документы','Persönliche Dokumente','Personal documents'],a_ges:['Здоровье','Gesundheit','Health'],a_arb:['Работа и зарплата','Arbeit & Gehalt','Work & pay'],a_fin:['Финансы','Finanzen','Finance'],
 a_steu:['Налоги','Steuern','Taxes'],a_vers:['Страховки','Versicherungen','Insurance'],a_vtr:['Договоры','Verträge','Contracts'],a_immo:['Недвижимость','Immobilien','Property'],a_fz:['Транспорт','Fahrzeuge','Vehicles'],
 a_fam:['Семья','Familie','Family'],a_beh:['Ведомства и службы','Behörden & Dienste','Offices & services'],a_vors:['Распоряжения и наследство','Vorsorge & Nachlass','Provisions & estate'],a_bild:['Образование','Bildung','Education'],a_son:['Прочее','Sonstiges','Other'],
 orig:['Один оригинал — все разделы видят его по ссылке.','Ein Original – alle Bereiche sehen es über eine Verknüpfung.','One original – every area sees it through a link.'],
 f_all:['Все','Alle','All'],f_new:['Новые','Neu','New'],f_act:['Действующие','Aktiv','Active'],f_exp:['Истёк срок','Abgelaufen','Expired'],f_lnk:['Связанные','Verknüpft','Linked'],
 none:['Здесь пока нет документов.','Hier sind noch keine Dokumente.','No documents here yet.'],noneF:['Под этот фильтр ничего не подходит.','Zu diesem Filter passt nichts.','Nothing matches this filter.'],
 lnkT:['Связано с','Verknüpft mit','Linked with'],lnkNo:['Пока ни с чем не связано.','Noch mit nichts verknüpft.','Not linked to anything yet.'],
 area:['Раздел','Bereich','Area'],areaQ:['В какой раздел?','In welchen Bereich?','Which area?'],areaAuto:['подобран автоматически','automatisch zugeordnet','assigned automatically'],
 k_ctr:['Договор','Vertrag','Contract'],k_bsv:['Ведомство','Behörde','Office'],k_ast:['Имущество','Vermögen','Asset'],k_vors:['Распоряжение','Verfügung','Directive'],k_ins:['Указание','Anweisung','Instruction'],
 k_ges:['Здоровье','Gesundheit','Health'],k_kauf:['Покупка','Kauf','Purchase'],k_mp:['Папка-подборка','Mappe','Folder set'],k_car:['Всё об автомобиле','Alles zum Auto','All about the car'],k_home:['Всё о жилье','Alles zur Wohnung','All about the home'],k_vg:['Дело','Vorgang','Case'],
 linkedDocs:['Связанные документы','Verknüpfte Dokumente','Linked documents'],fromDok:['(из «Документов»)','(aus Dokumente)','(from Documents)'],
 t_doc:['Документы','Dokumente','Documents'],moreA:['Другие разделы','Weitere Bereiche','More areas'],qIn:['Поиск в «%k» …','In %k suchen …','Search in %k …'],sortT:['Сортировка и фильтр','Sortieren & filtern','Sort & filter'],sort:['Сортировка','Sortierung','Sort'],filter:['Фильтр','Filter','Filter'],s_new:['Сначала новые','Neueste zuerst','Newest first'],s_old:['Сначала старые','Älteste zuerst','Oldest first'],s_name:['По названию','Nach Name','By name'],add:['Добавить документ','Dokument hinzufügen','Add a document'],linkEx:['Связать имеющийся документ','Vorhandenes Dokument zuordnen','Link an existing document'],linkExS:['Оригинал остаётся один','Das Original bleibt eines','The original stays one'],main:['Основной раздел','Hauptbereich','Main area'],also:['Показывать также в','Auch zeigen in','Also show in'],alsoS:['также в','auch in','also in'],done:['Готово','Fertig','Done'],allDocs:['Все документы','Alle Dokumente','All documents'],locked:['Раздел «Здоровье» защищён кодом.','Der Bereich Gesundheit ist mit Code geschützt.','The health area is protected by a code.'],unlock:['Открыть кодом','Mit Code öffnen','Open with code'],nL:['связей: %n','%n Verknüpfungen','%n links'],mine:['Мои папки','Meine Mappen','My folders'],mineS:['Свои подборки документов','Eigene, selbst erstellte Ordner','Your own folders'],newMp:['Новая папка','Neue Mappe erstellen','Create a new folder'],dok:['док.','Dok.','docs'],post:['Почта','Post','Mail'],today:['сегодня','heute','today']};
const zlt=(k,o)=>{let s=cv5n(ZL_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const zlL=t=>t.split(' ').map(z=>z.split('|'));
const ZL_A=zlL('pers|id|#4A84D6 ges|heart|#D65A69 arb|brief|#E3873A fin|euro|#4E9E5F steu|coins|#E0A92E vers|shield|#8B6FD0 vtr|pen|#E3873A immo|house|#3F9FA3 fz|car|#4A84D6 fam|ppl|#E0A92E beh|amt|#5B7BB5 vors|dove|#4E9E5F bild|cap|#8B6FD0 son|grid|#8A93A0');
const ZL_RX=[['vors',/testament|vollmacht|patientenverf|betreuungsverf|bestattung|erbschein|nachlass/i],['steu',/steuer|lohnsteuerbesch|elster|finanzamt|einkommensteuer/i],
 ['ges',/arzt|ärzt|befund|labor|rezept|klinik|krankenhaus|attest|impf|diagnose|krankmeld/i],['fz',/kfz|fahrzeug|zulassung|tüv|hauptuntersuchung|führerschein|werkstatt/i],
 ['immo',/grundbuch|kaufvertrag.*(wohnung|haus|grundst)|bauantrag|baugenehm|notar.*kauf|eigentum/i],['vers',/versicherung|police|versicherungsschein|schadensmeld|beitragsrechnung/i],
 ['arb',/arbeitsvertrag|gehalt|lohnabrechnung|entgelt|arbeitszeugnis|arbeitgeber|kündigung.*arbeits/i],['beh',/bürgeramt|jobcenter|familienkasse|agentur für arbeit|ausländerbeh|gericht|landratsamt|stadtverwaltung|bescheid/i],
 ['vtr',/vertrag|mietvertrag|kündigung|vertragsbestät|tarif|mobilfunk|internet/i],['fin',/rechnung|quittung|kontoauszug|zahlung|überweisung|kredit|darlehen|mahnung|beleg/i],
 ['bild',/zeugnis|diplom|zertifikat|urkunde.*(abschluss|hochschul)|schule|studium|kurs/i],['fam',/geburtsurkunde|heiratsurkunde|kindergeld|kita|kinder|ehe|familie/i],['pers',/ausweis|reisepass|personalausweis|meldebesch|aufenthalt/i]];
const ZL_HO={personal:'pers',family:'fam',prop:'immo',work:'arb',trans:'fz',edu:'bild',med:'ges',law:'vtr',other:'son'};
const zlDocs=()=>{try{return Ke().items.filter(d=>d&&!d.type&&!d.del&&(!d.insId||Array.isArray(d.zlx)&&d.zlx.length||d.zl))}catch{return[]}};
const zlTxt=d=>[d.title,d.party,d.sender,d.dtype,d.kind,d.snip].filter(Boolean).join(' ');
function zlArea(d){if(d.zl&&ZL_A.some(a=>a[0]===d.zl))return d.zl;if(d.dtype==='will'||d.dtype==='poa')return'vors';
 const t=zlTxt(d);for(const[k,rx]of ZL_RX)if(rx.test(t))return k;let h='other';try{h=ho(d)}catch{}if(d.bsvL&&d.bsvL.it)return'beh';return ZL_HO[h]||'son'}
const zlA=k=>ZL_A.find(a=>a[0]===k)||ZL_A[13];
const zlIco=(k,sz)=>{const a=zlA(k);return iknF(a[1],a[2],sz)};
const zlEnd=d=>d.end||(d.f&&d.f.valid)||'';
const zlToday=()=>bdYmd(new Date());
/* every link that points to a document, from every area — the reverse direction */
function zlLinks(d){const L=[],add=(k,t,act)=>L.push({k,t,act});
 try{if(d.ctr){const c=(vaContracts()||[]).find(z=>z.id===d.ctr);if(c)add('ctr',c.title||c.co,`data-act="insopen" data-id="${i(c.id)}"`)}}catch{}
 try{if(d.bsvL&&d.bsvL.it){const it=bsvGet(d.bsvL.it);if(it)add('bsv',it.n,`data-act="bsvopen" data-id="${i(it.id)}"`)}}catch{}
 try{if(d.ast)add(d.ast==='car'?'car':'home','',`data-act="go" data-to="akw"`)}catch{}
 try{U().assets.filter(a=>(a.docs||[]).includes(d.id)).forEach(a=>add('ast',a.name,`data-act="vnxa" data-id="${i(a.id)}"`))}catch{}
 try{VNX_V.forEach(([k])=>{if(vnxVDocs(k).some(z=>z.id===d.id))add('vors',vnxVName(k),'data-act="go" data-to="dvors"')})}catch{}
 try{vnxD().ins.filter(x=>(x.docs||[]).includes(d.id)).forEach(x=>add('ins',x.t,`data-act="vnxinopen" data-id="${i(x.id)}"`))}catch{}
 try{const G=g.ges||{};['vis','med','imp','lab'].forEach(s=>(G[s]||[]).forEach(x=>{if((x.docs||[]).includes(d.id)||x.doc===d.id)add('ges',x.t||x.n||x.what||'','data-act="go" data-to="ges"')}))}catch{}
 try{(Array.isArray(g.kauf)?g.kauf:[]).forEach(x=>{if((x.docs||[]).includes(d.id)||x.doc===d.id)add('kauf',x.n||x.t||'',`data-act="go" data-to="kauf"`)})}catch{}
 try{((g.mpx&&g.mpx.list)||[]).forEach(x=>{const ids=[].concat(...Object.values(x.pk||{}),x.extra||[]).map(z=>typeof z==='object'?z.id||z.doc:z);if(ids.includes(d.id))add('mp',x.name||'',`data-act="go" data-to="mpx"`)})}catch{}
 try{(Array.isArray(g.vg)?g.vg:[]).forEach(x=>{if((x.docs||[]).includes(d.id)||(x.anl||[]).some(a=>a.doc===d.id))add('vg',x.t||'',`data-act="vgopen" data-id="${i(x.id)}"`)})}catch{}
 return L}
const zlLinked=d=>zlLinks(d).length>0;

/* --- Dokumente: the four views --- */
function zlRowDoc(d,extra){const k=zlArea(d),e=zlEnd(d),n=zlLinks(d).length;let dt='';try{dt=new Date(d.ts||0).toLocaleDateString(he(),{day:'2-digit',month:'2-digit',year:'numeric'})}catch{}
 return`<button type="button" class="odr zlr" data-act="dzopen" data-id="${i(d.id)}">${zlIco(k,'s')}<span><b>${i(d.title||'—')}</b><small>${i([extra||zlt('a_'+k),dt,e&&e<zlToday()?zlt('f_exp'):'',n?zlt('nL',{n}):''].filter(Boolean).join(' · '))}</small></span>${dhi('chev','sm')}</button>`}
function zlView(){const v=m.zlV||'ord',D=zlDocs();if(v==='ord')return'';
 if(v==='ber'){const c={};D.forEach(d=>{const k=zlArea(d);c[k]=(c[k]||0)+1});
  return`<p class="dnnote zlorig">🔒 ${i(zlt('orig'))}</p><div class="dhcard odl zlber">${ZL_A.map(([k])=>`<button type="button" class="odr zlr" data-act="zlopen" data-k="${k}">${zlIco(k,'s')}<span><b>${i(zlt('a_'+k))}</b></span><em class="zln">${c[k]||0}</em>${dhi('chev','sm')}</button>`).join('')}</div>`}
 if(v==='ver'){const L=D.filter(zlLinked).sort((a,b)=>zlLinks(b).length-zlLinks(a).length);return L.length?`<div class="dhcard odl">${L.slice(0,60).map(d=>zlRowDoc(d)).join('')}</div>`:`<div class="dhcard"><p class="dhnone">${i(zlt('lnkNo'))}</p></div>`}
 const L=D.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0,30);return L.length?`<div class="dhcard odl">${L.map(d=>zlRowDoc(d)).join('')}</div>`:`<div class="dhcard"><p class="dhnone">${i(zlt('none'))}</p></div>`}
const zlTabs=()=>`<div class="zltabs">${['ord','ber','ver','hist'].map(k=>`<button type="button" class="${(m.zlV||'ord')===k?'on':''}" data-act="zlv" data-k="${k}">${i(zlt('v_'+k))}</button>`).join('')}</div>`;
/* the body under the tabs: Ordner = own Mappen · Bereiche = one grid of areas · Verknüpft · Verlauf (no second grid) */
const ZL_MC=['#E0A92E','#3F9FA3','#8B6FD0','#4E9E5F','#E3873A','#4A84D6','#D65A69'];
function zlMappen(){let L=[];try{L=mpxD().list}catch{}const n=x=>{try{return[].concat(...Object.values(x.pk||{}),x.extra||[]).length}catch{return 0}};
 return`<div class="dhcard odl zlmp"><div class="odr zlr zlmph">${iknF('fld','#3E8E63','s')}<span><b>${i(zlt('mine'))}</b><small>${i(zlt('mineS'))}</small></span></div>
 ${L.map((x,j)=>`<button type="button" class="odr zlr" data-act="mpxopen" data-id="${i(x.id)}">${iknF('fld',ZL_MC[j%ZL_MC.length],'s')}<span><b>${i(x.name||'—')}</b>${n(x)?`<small>${i(ddt('nDok',{n:n(x)}))}</small>`:''}</span>${dhi('chev','sm')}</button>`).join('')}
 <button type="button" class="zlnew" data-act="mpxnew">＋ ${i(zlt('newMp'))}</button></div>`}
function zlGrid(){const c={},w={},t0=zlToday(),t30=bdYmd(new Date(Date.now()+30*864e5));zlDocs().forEach(d=>{const k=zlArea(d);c[k]=(c[k]||0)+1;const e=zlEnd(d);if(e&&e<=t30)w[k]=(w[k]||0)+1});
 const tile=(k,ic,col,lab,n,act)=>`<button type="button" class="zlt" data-zk="${k}" ${act}>${w[k]?`<em class="zlw">⚠ ${w[k]}</em>`:''}${iknF(ic,col,'m')}<b>${i(lab)}</b><small>${n} ${i(zlt('dok'))}</small></button>`;
 return`<div class="zlgrid">${ZL_A.map(([k,ic,col])=>tile(k,ic,col,zlt('a_'+k),c[k]||0,`data-act="zlopen" data-k="${k}"`)).join('')}${(()=>{let n=0;try{n=(g.post&&g.post.items||[]).length}catch{}return tile('post','mail','#3F9FA3',zlt('post'),n,'data-act="go" data-to="post"')})()}</div><p class="dnnote zlorig">🔒 ${i(zlt('orig'))}</p>`}
function zlBody(){const c={};zlDocs().forEach(d=>{const ks=new Set([zlArea(d),...(d.zlx||[])]);ks.forEach(k=>c[k]=(c[k]||0)+1)});const t30=bdYmd(new Date(Date.now()+30*864e5)),w={};zlDocs().forEach(d=>{const e=zlEnd(d);if(e&&e<=t30){const k=zlArea(d);w[k]=(w[k]||0)+1}});
 /* v110 – focus: the core areas (Behörden, Persönliche Dokumente, Steuern) and every area that holds documents stay in view;
   the empty rest folds into «Weitere Bereiche (n)» – fewer empty rows, the same places to file things. */
 const row=k=>`<button type="button" class="odr zlr" data-act="zlopen" data-k="${k}">${zlIco(k,'s')}<span><b>${i(zlt('a_'+k))}</b></span>${w[k]?`<em class="zlw2">⚠ ${w[k]}</em>`:''}<em class="zln2">${c[k]||0}</em>${dhi('chev','sm')}</button>`;
 const core=['beh','pers','steu'],K=ZL_A.map(a=>a[0]),top=[...core.filter(k=>K.includes(k)),...K.filter(k=>!core.includes(k)&&c[k])],rest=K.filter(k=>!top.includes(k));
 return`<h3 class="odh zlah">${i(zlt('allDocs'))}</h3><div class="dhcard odl zlcats">${top.map(row).join('')}</div>${rest.length?`<details class="zlmore"${m.zlMore?' open':''}><summary>${i(zlt('moreA'))} (${rest.length})</summary><div class="dhcard odl zlcats">${rest.map(row).join('')}</div></details>`:''}`}
Hooks.act('zlv',d=>{m.zlV=d.k;v()});

/* --- one area --- */
let zlSel='pers',zlF='all',zlT='doc',zlQ='',zlSort='new';
const zlIn=(d,k)=>zlArea(d)===k||(Array.isArray(d.zlx)&&d.zlx.includes(k));
const zlLocked=k=>{try{return k==='ges'&&kgG().pin&&!kgUnlocked}catch{return false}};
function zlScr(){const k=zlSel,t0=zlToday(),A0=zlDocs().filter(d=>zlIn(d,k));
 if(zlLocked(k))return`<div class="screen dhome zl">${bsvHdr(zlt('a_'+k),'bsvback')}<div class="bkxhd">${zlIco(k)}<div><h3>${i(zlt('a_'+k))}</h3><small>${i(ddt('nDok',{n:A0.length}))}</small></div></div>
  <div class="dhcard"><p class="dhnone">🔒 ${i(zlt('locked'))}</p><button type="button" class="dcadd gold" data-act="go" data-to="ges">${i(zlt('unlock'))}</button></div></div>`;
 const q=zlQ.trim().toLowerCase();let A=A0.filter(d=>!q||zlTxt(d).toLowerCase().includes(q));
 if(zlF==='act')A=A.filter(d=>{const e=zlEnd(d);return!e||e>=t0});else if(zlF==='exp')A=A.filter(d=>{const e=zlEnd(d);return e&&e<t0});
 const srt={new:(a,b)=>(b.ts||0)-(a.ts||0),old:(a,b)=>(a.ts||0)-(b.ts||0),name:(a,b)=>String(a.title||'').localeCompare(String(b.title||''),he())}[zlSort];
 let L=zlT==='lnk'?A.filter(zlLinked):A;L=zlT==='hist'?A.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0,40):L.slice().sort(srt);
 const tab=(id,lab,n)=>`<button type="button" class="${zlT===id?'on':''}" data-act="zlt" data-k="${id}">${i(lab)}${n!=null?' '+n:''}</button>`;
 const fOn=zlF!=='all'||zlSort!=='new';
 return`<div class="screen dhome zl">${bsvHdr(zlt('a_'+k),'bsvback')}
 <div class="bkxhd">${zlIco(k)}<div><h3>${i(zlt('a_'+k))}</h3><small>${i(ddt('nDok',{n:A0.length}))}</small></div></div>
 <div class="bkxtabs">${tab('doc',zlt('t_doc'))}${tab('lnk',zlt('f_lnk'),A0.filter(zlLinked).length)}${tab('hist',zlt('v_hist'))}</div>
 <div class="zlsr">${_('search')}<input type="search" data-zlq placeholder="${i(zlt('qIn',{k:zlt('a_'+k)}))}" value="${i(zlQ)}" autocomplete="off"><button type="button" class="zlfb${fOn?' on':''}" data-act="zlfs" aria-label="${i(zlt('sortT'))}">${dhi('layers')}</button></div>
 ${L.length?`<div class="dhcard odl zllist">${L.map(d=>zlRowDoc(d,'')).join('')}</div>`:`<div class="dhcard"><p class="dhnone">${i(A0.length?zlt('noneF'):zlt('none'))}</p></div>`}
 <p class="dnnote">🔒 ${i(zlt('orig'))}</p>
 <button type="button" class="zlfab" data-act="zladd" aria-label="${i(zlt('add'))}">＋</button></div>`}
Hooks.act('zlopen',d=>{if(zlSel!==d.k){zlQ='';zlF='all';zlSort='new'}zlSel=d.k||'son';zlT='doc';R('zla')});
Hooks.act('zlf',d=>{zlF=d.k;v()});
Hooks.act('zlt',d=>{zlT=d.k;v()});
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.matches||!t.matches('[data-zlq]'))return;zlQ=t.value;const L=document.querySelector('.zl .zllist');const q=zlQ.trim().toLowerCase();
 if(L)L.querySelectorAll('.zlr').forEach(r=>{r.hidden=!!q&&!r.textContent.toLowerCase().includes(q)})},!0);
Hooks.act('zlfs',()=>H(zlt('sortT'),`<div class="bsvys"><label class="bsvl">${i(zlt('sort'))}</label><div class="zlchips">${['new','old','name'].map(k=>`<button type="button" class="${zlSort===k?'on':''}" data-zs="${k}">${i(zlt('s_'+k))}</button>`).join('')}</div>
 <label class="bsvl">${i(zlt('filter'))}</label><div class="zlchips">${['all','act','exp'].map(k=>`<button type="button" class="${zlF===k?'on':''}" data-zf="${k}">${i(zlt('f_'+k))}</button>`).join('')}</div></div>`,
 el=>{el.classList.add('bsvsh');el.addEventListener('click',e=>{const a=e.target.closest('[data-zs]'),b=e.target.closest('[data-zf]');if(a)zlSort=a.dataset.zs;if(b)zlF=b.dataset.zf;if(a||b){el.remove();v()}})}));
Hooks.act('zladd',()=>{const k=zlSel;H(zlt('add'),`<div class="dhcard odl"><button type="button" class="odr zlr" data-za="scan">${iknF('camera','#4E9E5F','s')}<span><b>${i(ddt('qa_scan'))}</b></span>${dhi('chev','sm')}</button>
 <button type="button" class="odr zlr" data-za="file">${iknF('doc','#4A84D6','s')}<span><b>${i(ddt('qa_file'))}</b></span>${dhi('chev','sm')}</button>
 <button type="button" class="odr zlr" data-za="link">${iknF('link',zlA(k)[2],'s')}<span><b>${i(zlt('linkEx'))}</b><small>${i(zlt('linkExS'))}</small></span>${dhi('chev','sm')}</button></div>`,
 el=>{el.classList.add('bsvsh');el.addEventListener('click',e=>{const b=e.target.closest('[data-za]');if(!b)return;el.remove();const a=b.dataset.za;
  if(a==='scan')return R('sc9');if(a==='file'){try{stPick('.sc9fi')}catch{R('sc9')}return}
  /* v192: also papers that hang on a contract (insId) – they were offered, but dropped on saving; what is already here is not offered again */
  const has=new Set(zlDocs().filter(d=>zlIn(d,k)).map(d=>d.id));vnxPickDocs([],'',ids=>{let n=0;ids.forEach(id=>{const d=Ke().items.find(z=>z.id===id);if(d){d.zlx=Array.isArray(d.zlx)?d.zlx:[];if(!d.zlx.includes(k)){d.zlx.push(k);n++}}});$();v();if(n)T(cv5n(['Связано: %n','Verknüpft: %n','Linked: %n']).replace('%n',n))},d=>!has.has(d.id))})})});

/* --- on every document: area + «Verknüpft mit» --- */
function zlCard(){try{if(m.route!=='bdoc')return;const sc=document.querySelector('.screen');if(!sc)return;const d=zlDocs().find(z=>z.id===m.bdid);if(!d)return;
 const L=zlLinks(d),k=zlArea(d),key=d.id+'|'+k+'|'+(d.zlx||[]).join(',')+'|'+L.map(x=>x.k+x.t).join(',');const ex=sc.querySelector('.zlcard');if(ex&&ex.dataset.k===key)return;
 const html=`<div class="dhcard zlcard" data-k="${i(key)}"><button type="button" class="odr zlr" data-act="zlset" data-id="${i(d.id)}">${zlIco(k,'s')}<span><small>${i(zlt('area'))}</small><b>${i(zlt('a_'+k))}</b>${(d.zlx||[]).length?`<small>${i(zlt('alsoS'))}: ${i(d.zlx.map(x=>zlt('a_'+x)).join(', '))}</small>`:''}${d.zl?'':`<small>${i(zlt('areaAuto'))}</small>`}</span>${dhi('chev','sm')}</button>
 <div class="zllh">${i(zlt('lnkT'))}</div>${L.length?`<div class="zlchips zll">${L.map(x=>`<button type="button" ${x.act}><b>${i(zlt('k_'+x.k))}</b>${x.t?' · '+i(x.t):''} ›</button>`).join('')}</div>`:`<small class="zlno">${i(zlt('lnkNo'))}</small>`}</div>`;
 const w=document.createElement('div');w.innerHTML=html;const el=w.firstElementChild;if(ex){ex.replaceWith(el);return}
 const after=sc.querySelector('.bsvlb')||sc.querySelector('.sub-hdr');if(after)after.after(el);else sc.prepend(el)}catch(e){Hooks.err('zlcard',e)}}
Hooks.on('render',()=>{zlCard();setTimeout(zlCard,120)});
Hooks.act('zlset',d=>{const doc=zlDocs().find(z=>z.id===d.id);if(!doc)return;let cur=zlArea(doc);const X=new Set(doc.zlx||[]);
 const draw=()=>`<div class="bsvys"><label class="bsvl">${i(zlt('main'))}</label><div class="dhcard odl">${ZL_A.map(([k])=>`<button type="button" class="odr zlr${k===cur?' on':''}" data-zk="${k}">${zlIco(k,'s')}<span><b>${i(zlt('a_'+k))}</b></span>${k===cur?bsvi('ok'):''}</button>`).join('')}</div>
 <label class="bsvl">${i(zlt('also'))}</label>${ZL_A.filter(([k])=>k!==cur).map(([k])=>`<label class="bsvtog"><input type="checkbox" data-zx="${k}" ${X.has(k)?'checked':''}><span>${i(zlt('a_'+k))}</span></label>`).join('')}
 <button type="button" class="dcadd gold" data-zdone>${i(zlt('done'))}</button></div>`;
 H(zlt('areaQ'),draw(),el=>{el.classList.add('bsvsh');el.addEventListener('change',e=>{const c=e.target.closest('[data-zx]');if(c){c.checked?X.add(c.dataset.zx):X.delete(c.dataset.zx)}});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-zk]');if(b){cur=b.dataset.zk;X.delete(cur);const box=el.querySelector('.bsvys');if(box)box.outerHTML=draw();return}
   if(e.target.closest('[data-zdone]')){doc.zl=cur;doc.zlx=[...X].filter(k=>k!==cur);$();el.remove();const c=document.querySelector('.zlcard');if(c)c.dataset.k='';zlCard()}})})});

/* --- Gesundheit & Vorsorge: «Verknüpfte Dokumente (aus Dokumente)» --- */
const zlFrom=k=>{const n=zlDocs().filter(d=>zlIn(d,k)).length;return`<button type="button" class="dhcard odr zlr zlfrom" data-act="zlopen" data-k="${k}">${iknF('fld',zlA(k)[2],'s')}<span><b>${i(zlt('linkedDocs'))}</b><small>${i(zlt('fromDok'))}</small></span><em class="zln">${n}</em>${dhi('chev','sm')}</button>`};
Hooks.on('screen',h=>{try{if(typeof h!=='string')return h;if(m.route==='ges'&&h.includes('kgw')&&!(kgG().pin&&!kgUnlocked)&&!h.includes('zlfrom'))return h.replace(/<\/div>\s*$/,zlFrom('ges')+'</div>');
 if(m.route==='dnach'&&h.includes('vnxrows')&&!h.includes('zlfrom')&&(g.dnach||{}).tab!=='a')return h.replace('<button type="button" class="dhcard vnxst"',zlFrom('vors')+'<button type="button" class="dhcard vnxst"')}catch(e){Hooks.err('zlfrom',e)}return h});

/* --- routes --- */
try{OD_OK.add('zla');Te.includes('zla')||Te.push('zla');AG_R.push('zla')}catch{}
(Hooks.h.screen=Hooks.h.screen||[]).unshift(()=>{try{if(m.route==='zla')return zlScr()}catch(e){Hooks.err('zlscr',e)}});
/* two more symbols for the folder icons (contracts list) */
try{Object.assign(IKN_E,{'📶':['phone','auto'],'🏋':['heart','arb'],'🏋️':['heart','arb'],'🏋️‍♂️':['heart','arb'],'📱':['phone','auto'],'🌐':['link','auto'],'⚡':['bolt','wohn'],'🎬':['star','bild'],'🎵':['star','bild'],'🎶':['star','bild'],'🏡':['house','wohn'],'💳':['coins','fin'],'🚘':['car','auto']})}catch{}
Hooks.css('docs-zentrale',`.zlmore{margin:4px 0 16px}.zlmore>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:12px 4px;font-weight:600;color:var(--bd-acc,var(--green))}.zlmore>summary::-webkit-details-marker{display:none}.zlmore>summary::before{content:'›';display:inline-block;transition:transform .2s}.zlmore[open]>summary::before{transform:rotate(90deg)}
.zltabs{display:flex;background:var(--card,var(--surface,#fff));border-radius:14px;padding:4px;gap:4px;margin:6px 0 12px}.zltabs button{flex:1;border:0;background:none;border-radius:10px;padding:8px 2px;font-weight:600;font-size:13px;color:inherit}.zltabs button.on{background:var(--green);color:#fff}
.zlr{display:flex!important;align-items:center;gap:12px;width:100%}.zlr>span{flex:1;display:flex;flex-direction:column;min-width:0}.zlr small{opacity:.62;font-size:12.5px}.zln{font-style:normal;font-weight:700;font-size:13px;color:var(--green);background:color-mix(in srgb,var(--green) 13%,transparent);padding:2px 9px;border-radius:12px}
.zlchips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.zlchips button{border:1px solid var(--line);background:var(--card,var(--surface,#fff));border-radius:18px;padding:6px 11px;font-size:13px;color:inherit}.zlchips button.on{background:var(--green);border-color:var(--green);color:#fff}
.zlcard{margin:8px 0 12px}.zllh{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;opacity:.55;margin:10px 0 6px}.zll button{background:color-mix(in srgb,var(--green) 8%,var(--card,var(--surface,#fff)))}.zlno{opacity:.6}
.zlgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:0 0 10px}.zlt{background:var(--card,var(--surface,#fff));border:0;border-radius:16px;padding:6px 3px 9px;display:flex;flex-direction:column;align-items:center;gap:1px;color:inherit;box-shadow:0 3px 10px rgba(0,0,0,.05)}.zlt b{font-size:11.5px;line-height:1.15;text-align:center;font-weight:600;hyphens:auto}.zlt small{font-size:10.5px;opacity:.55}
.zlt{position:relative}.zlw{position:absolute;top:4px;right:4px;font-style:normal;font-size:10px;font-weight:700;color:#a5562a;background:#fbeee4;border-radius:8px;padding:1px 5px}
.zlmph{pointer-events:none}.zlnew{width:100%;border:0;border-radius:14px;background:color-mix(in srgb,var(--green) 10%,transparent);color:var(--green);font-weight:700;padding:12px;margin-top:6px}
.zlsr{display:flex;align-items:center;gap:8px;background:var(--card,var(--surface,#fff));border-radius:16px;padding:4px 6px 4px 14px;margin:0 0 10px;box-shadow:0 3px 10px rgba(0,0,0,.04)}.zlsr svg{width:18px;height:18px;opacity:.55}.zlsr input{flex:1;border:0;background:none;font:inherit;padding:10px 0;outline:none;min-width:0}
.zlfb{width:40px;height:40px;border:0;border-radius:12px;background:color-mix(in srgb,var(--green) 10%,transparent);color:var(--green);display:grid;place-items:center}.zlfb.on{background:var(--green);color:#fff}.zlfb svg{opacity:1}
.zlfab{position:fixed;right:20px;bottom:calc(96px + env(safe-area-inset-bottom));width:56px;height:56px;border-radius:50%;border:0;background:var(--green);color:#fff;font-size:28px;box-shadow:0 8px 22px rgba(30,80,50,.3);z-index:30}
.zln2{font-style:normal;font-weight:600;font-size:14px;opacity:.7;margin-right:4px}.zlw2{font-style:normal;font-size:11px;font-weight:700;color:#a5562a;background:#fbeee4;border-radius:8px;padding:1px 6px}.zlah{margin-top:14px}
.zlfrom{border:0;text-align:left;color:inherit;margin:10px 0}.zlorig{margin:0 0 8px}`);

/* v110: remember whether «Weitere Bereiche» is open while the app runs */
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&d.classList.contains('zlmore'))m.zlMore=d.open},!0);
