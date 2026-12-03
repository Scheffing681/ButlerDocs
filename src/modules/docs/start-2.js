/* ===== Butler Docs 2.0: Start shows the state of things (v99) =====
   Start: greeting · search · «Ihre Woche» (already from ueberblick.js) ·
   «Wichtig für Sie» · «Schnellaktionen» (Scannen, Datei, Brief, Mappe) · «Eingang» · the area tiles below (still choosable).
   Dokumente: no «Wichtige Papiere» ring any more (Start and Fristen show the state). Nothing new is stored. */
const WKX_S={qa:['Быстрые действия','Schnellaktionen','Quick actions'],
 scan:['Сканировать','Scannen','Scan'],file:['Файл','Datei','File'],brief:['Письмо','Brief','Letter'],mappe:['Папка','Mappe','Folder'],
 eing:['Входящие','Eingang','Inbox'],eingS:['Проверить новые документы','Neue Dokumente prüfen','Check new documents']};
const wkxt=k=>cv5n(WKX_S[k]||[k]);
function wkxQa(){const b=(ic,lab,a,on)=>`<button type="button" class="${on?'on':''}" ${a}>${ic}<span>${i(lab)}</span></button>`;let E=[];try{E=typeof egList==='function'?egList():[]}catch{}const chk=E.filter(x=>x.s!=='ok').length;
 return`<div class="stcard wkxq"><div class="sgh"><b>${i(wkxt('qa'))}</b></div><div class="ddqa">${b(dhi('scan'),wkxt('scan'),'data-act="stcap"',1)}${b(sti('file'),wkxt('file'),'data-act="ddfile"')}${b(_('mail'),wkxt('brief'),'data-act="mlnew"')}${b(sti('mpx'),wkxt('mappe'),'data-act="go" data-to="mpx"')}</div></div>
 <button type="button" class="stcard odr wkxe" data-act="go" data-to="eing">${iknF('inbox','#3F9FA3','s')}<span><b>${i(wkxt('eing'))}</b><small>${i(wkxt('eingS'))}</small></span>${chk?`<em class="zln">${chk}</em>`:''}${dhi('chev','sm')}</button>`}
Hooks.on('screen',h=>{try{if(typeof h!=='string')return h;
 if(m.route==='home'&&h.includes('class="screen dhome stn sgs"')&&!h.includes('class="stcard wkxq"')){
  h=h.replace(/<div class="sgtwo">[\s\S]*?<\/button><\/div>/,wkxQa())}
 if(m.route==='archive')h=h.replace(/<button type="button" class="sglring"[\s\S]*?<\/button>/,'')}catch(e){Hooks.err('wkxscreen',e)}return h});
Hooks.css('docs-start-2',`.wkxq .ddqa{margin:8px 0 2px}.wkxe{display:flex!important;align-items:center;gap:12px;width:100%;border:0;text-align:left;color:inherit}.wkxe>span{flex:1;display:flex;flex-direction:column}.wkxe small{opacity:.65;font-size:12.5px}`);
