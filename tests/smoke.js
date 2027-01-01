/* Butler smoke test — run before every release:  node tests/smoke.js
   Serves a copy of the app (with a line that exposes its internals to the test), drives it in Chrome
   at iPhone size and fails loudly on anything that broke. Nothing here ships to users. */
const fs=require('fs'),path=require('path'),http=require('http'),os=require('os');
const ROOT=path.resolve(__dirname,'..');
const PW=process.env.PLAYWRIGHT||'/opt/npm-tools/node_modules/playwright';
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const {chromium}=require(PW);

/* ---------- a private copy of the app with a test hook ---------- */
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'butler-smoke-'));
const copy=(s,d)=>{for(const n of fs.readdirSync(s)){if(n==='.git'||n==='tests')continue;const a=path.join(s,n),b=path.join(d,n);fs.statSync(a).isDirectory()?(fs.mkdirSync(b),copy(a,b)):fs.copyFileSync(a,b)}};
copy(ROOT,TMP);
{const f=path.join(TMP,'app.js');let s=fs.readFileSync(f,'utf8');const end='v(),Sq()})();',i=s.trimEnd().lastIndexOf(end);
 if(i<0)throw new Error('app.js end marker not found');
 s=s.slice(0,i)+'try{window.__brh=()=>brHints();window.__Ke=()=>Ke();window.__spl=()=>splSteps();window.__ergCard=c=>ergCard(c);window.__cv5=a=>cv5n(a);window.__brf={parse:a=>brfParse(a),qr:t=>brfQr(t),term:t=>brfTermin(t),under:r=>brfUnderstand(r),save:(id,o)=>brfSave(brfD().items.find(q=>q.id===id),o),lab:id=>brfLab(brfD().items.find(q=>q.id===id)),area:id=>brfArea(brfD().items.find(q=>q.id===id))};window.__erk={imp:(r,t)=>erkImprove(r,t),cls:t=>{try{return scClassify(t)}catch(e){return{err:String(e)}}},apply:(id,t)=>erkApply(mpxDoc(id),t),ct:()=>Object.keys(Ct)};window.__mpx={parse:t=>mpxParse(t),cd:x=>mpxCd(x),sum:M=>mpxSum(M),sharp:(a,w,h)=>mpxSharpOf(a,w,h),date:d=>mpxDate(d),D:()=>mpxD(),open:id=>{mpxCur=id;R("mpxd")}};window.__i18=s=>i18Tr(s);window.__xl=()=>Xl.length;Object.defineProperty(window,"__i18n",{get:()=>window.I18N||{},configurable:true});window.__lnq={doc:id=>lnqDocHtml(id),open:id=>{m.bsec="doc";L.dzopen({id})}};window.__sqx={ein:d=>sqxEinspruch(d),way:y=>sqxWay(y),wk:y=>sqxWk_(y)};window.__bzx={sum:v=>bzxSum(v),est:()=>bzxEst(),csv:y=>bzxCsv(y),pages:v=>bzxInvPages(v).length,parse:t=>bzxParse(t),year:y=>bzxYear(y)};window.__krZs=t=>krZsScan(t);window.__krTasks=j=>krJobTasks(j);window.__tdRun=()=>tdRun();window.__rlA=o=>rlAnalyze(o);window.__rlOpen=(t,n)=>rlOpen(t,n);window.__ndSame=c=>bsvSame(c);window.__ndMerge=(a,b)=>bsvMerge(a,b);window.__T={vault:odV,fz:{D:()=>fzD(),banks:()=>fzBanks(),guess:t=>fzGuess(t),cents:v=>fzCents(v),pdf:()=>fzPdf()},bsv:{D:()=>bsvD(),hours:bsvHours,now:bsvNow,url:bsvUrl,fx:()=>bsvFxList(),up:()=>bsvUp(),dl:()=>bsvDl(),ask:t=>td9cmd(t),add:k=>bsvAddSrc(k,!1),parse:t=>bsvParse(t),letter:t=>bsvLetterData(t),call:o=>{bsvCallP=o;bsvAfterCall()}},Ke,nr,ni,fl,ao,bd8cfg,L,g:()=>g,m:()=>m,R:(...a)=>R(...a),v:()=>v(),save:()=>$(),x:()=>x_(),h9go:k=>h9go(k),hh:()=>hh(),vt,Ic,bd8C,BD8T,NT,ei:{read:d=>eiRead(d),match:d=>{const r=eiMatch(d);return r&&{id:r.c.id,why:r.why}}},aw:{dur:e=>awDur(e),work:(a,b)=>awWork(a,b),plan:d=>awPlan(d),left:()=>awUrLeft(awCur())},bp:{text:(id,l)=>bzpText(bzxD().inv.find(v=>v.id===id),l,"2026-12-01",0),rep:()=>bzpReport(bzpRange("y",0)).size,commit:()=>{const o=bzxCommit();return o&&o.id},open:(id,k)=>bzxInvOpen(id,k),cur:()=>bzxCur,year:y=>bzxYear(y).inc},bxm:{cmd:t=>{const r=td9cmd(t);if(r&&r.run)r.run();return r?r.msg:""},last:()=>{const M=bxmLastM();return M?{name:M.name,n:M.extra.length,q:M.bx.q.map(x=>x.term+":"+(x.pick?1:0)).join(",")}:null}},bsx:{D:()=>bsxD(),err:()=>JSON.stringify(Hooks.errors.slice(-4)),dl:async u=>{try{await fetch(u);return"ok"}catch(e){return"blocked"}}},skx:{arr:()=>orStart(document.querySelector(".screen .sgar"),"start"),stop:()=>orStop()},zl:{area:o=>zlArea(o),links:id=>zlLinks(Ke().items.find(d=>d.id===id)).map(x=>x.k).join(",")},vnx:{cat:o=>vnxCat(o),pass:(v,c)=>vnxPassBlocks(v,c),pk:(S,c)=>vnxPkBlocks(S,c),pdf:async(v)=>{window.__vnxNoShare=1;await vnxPdfMake("T",vnxPassBlocks(v,["immo","fz","kto","wert","bet","son"]));return window.__vnxPdf},dl:()=>stDlAll().filter(x=>x.src==="verm").length,ask:q=>{const r=Hooks.run("ask",undefined,q,q.toLowerCase());return r&&r.msg||""}},bkx:{auto:o=>bkxAuto(o),kat:o=>bkxKat(o),docs:k=>bkxDocs(k).length,subs:k=>bkxSubs(k,bkxDocs(k)).map(x=>x[0]).join(","),emo:e=>(iknEmo(e)||[]).join(",")},mp:{nw:t=>mpxNew(t),n:()=>mpxD().list.length,dd:()=>mpxDedupe(),push:()=>{const D=mpxD();D.list.unshift({id:"mpdup",tpl:"kredit",e:"🏦",name:"",pk:{},skip:{},extra:[],ord:null,ts:Date.now(),sent:[]});return D.list.length}},hol:()=>knHolidays(2026,"BY").map(x=>knHN(x[1])),ub:{rep:()=>ubReport(),pdf:()=>ubPdf().then(f=>f&&f.size||0)},brx:{cmd:t=>{const r=td9cmd(t);return r&&r.msg||""},log:()=>eiLogD().map(x=>x.id+"|"+x.k+"|"+((x.u&&x.u.col)||"")+"|"+(x.done?1:0)),tx:()=>U().tx.length},nz:{items:()=>nzItems().map(x=>x.key+"="+x.c),count:()=>nzCount()},kn:{hol:(y,b)=>knHolidays(y,b).map(x=>x[1]),parse:t=>knParse(t),nz:()=>nzItems().map(x=>x.key)},tlx:{zip:()=>tlxZip(),me:()=>bsvMe(),csv:k=>tlxCsv(k).txt,dups:()=>tlxDups().length,faq:q=>tlxFaq(q).map(x=>x.n),apply:()=>tlxApply()},kg:{gew:x=>kgGew(x),tab:x=>kgTab(x),dl:()=>stDlAll().filter(x=>x.src==="kauf"||x.src==="ges").map(x=>x.k),hash:p=>kgHash(p)},sz:{check:y=>szCheck(y).R.map(x=>x.k+"="+x.r)},kp:{all:()=>kpAll(),vcf:t=>kpParseVcf(t),imp:L=>kpImport(L),az:d=>kpAz(d),vgFor:d=>{const r=kpVgFor(d);return r&&{id:r.x.id,why:r.why}}},zq:{ans:q=>zqAnswer(q),per:q=>zqPeriod(q),terms:q=>zqTerms(q).T},va:{rise:e=>vaRise(e),csv:t=>vaCsvParse(t),rises:()=>vaRises()},Hooks,sc:{scDetect,scWarp,scClean,scSmooth,scHome}}}catch(e){}\n'+s.slice(i);fs.writeFileSync(f,s)}
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(TMP,u==='/'?'index.html':u);if(!f.startsWith(TMP)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});

/* ---------- checks ---------- */
const results=[];let failed=0;
const check=(name,ok,detail)=>{results.push([ok?'PASS':'FAIL',name,detail||'']);if(!ok)failed++};
/* no new wrapper layers: new code plugs into Hooks (src/modules/hooks/registry.js); the number may only go down */
{const order=fs.readFileSync(path.join(ROOT,'src','order.txt'),'utf8').split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('#')&&!l.startsWith('hooks/'));
 let n=0;for(const f of order)n+=(fs.readFileSync(path.join(ROOT,'src','modules',f),'utf8').match(/(?<![\w$.])[A-Za-z_$][\w$]*(?:\.[\w$]+)?=\((?:f|e)=>(?:async )?function/g)||[]).length;
 const base=+fs.readFileSync(path.join(__dirname,'wrappers-baseline.txt'),'utf8').trim();check('no new wrapper layers (use Hooks)',n<=base,`${n} wrappers, limit ${base}`);
 if(n<base)fs.writeFileSync(path.join(__dirname,'wrappers-baseline.txt'),String(n)+'\n')}
/* app.js must be exactly what src/ builds — nobody edits app.js by hand */
{const {execFileSync}=require('child_process');let ok=true;try{execFileSync(process.execPath,[path.join(ROOT,'build.js'),'--check'],{stdio:'pipe'})}catch{ok=false}check('app.js is built from src/',ok,ok?'':'run node build.js')}

/* v144 – the page's security rule (CSP) allows exactly the inline scripts that are there; zoom is not blocked outside the iPhone */
{const ix=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),cr=require('crypto');
 const meta=(ix.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/)||[])[1]||'';
 const hs=[...ix.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>"'sha256-"+cr.createHash('sha256').update(m[1],'utf8').digest('base64')+"'");
 check('v144: CSP is set and allows exactly the inline scripts of index.html (run node tools/csp.js after editing them)',!!meta&&hs.every(h=>meta.includes(h))&&(meta.match(/'sha256-/g)||[]).length===hs.length&&!/'unsafe-inline'[^;]*;/.test((meta.match(/script-src[^;]*;/)||[''])[0])&&/object-src 'none'/.test(meta),hs.length+' scripts');
 check('v144: the viewport does not forbid zooming (maximum-scale only set on the iPhone at runtime)',!/<meta name="viewport"[^>]*maximum-scale/.test(ix))}
(async()=>{await new Promise(r=>srv.listen(0,r));const URL0=`http://localhost:${srv.address().port}/index.html`;
 const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:393,height:852},locale:'ru-RU',serviceWorkers:'block',acceptDownloads:true});
 const p=await ctx.newPage();const errs=[];let where='start';
 p.on('pageerror',e=>errs.push(where+': '+e.message.slice(0,160)));
 p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_|net::/.test(m.text()))errs.push(where+': console '+m.text().slice(0,160))});
 await p.addInitScript(()=>{navigator.canShare=()=>true;navigator.share=async()=>{}});
 await p.addInitScript(()=>{window.__cspv=[];document.addEventListener('securitypolicyviolation',e=>{if(!window.__cspT)window.__cspv.push(e.violatedDirective+' '+(e.blockedURI||'inline')+' '+(e.sample||'').slice(0,50))})}); /* v144: collects every CSP violation of the whole run */
 await p.addInitScript(()=>{try{if(!sessionStorage.getItem('bkpT'))localStorage.setItem('bdocs:bd.bkpw','smoke-pass-1')}catch{}}); /* the app prefixes its keys with «bdocs:» */
 const T=(fn,arg)=>p.evaluate(fn,arg);
 const login=async()=>{for(let k=0;k<12;k++){let ok=false;try{ok=await T(()=>!!(window.__T&&window.__T.m().logged))}catch{await p.waitForTimeout(1200);continue}if(ok)break;try{await T(()=>document.querySelector('[data-act=face]')?.click())}catch{}await p.waitForTimeout(1600)}await T(()=>document.querySelectorAll('#td9tour').forEach(t=>t.remove()))};
 const kind=()=>T(()=>document.querySelector('.screen.bd8s')?'design':document.querySelector('.screen.home2')?'old-home':'screen');

 await p.goto(URL0);await p.waitForTimeout(2000);
 await p.locator('input:visible').last().fill('Тест');await p.getByText('Начать',{exact:true}).click();await p.waitForTimeout(1000);await login();
 check('sign in',await T(()=>window.__T.m().logged));
 /* v147: the extra languages are separate files – the tests use all of them, so load them all once */
 await T(async()=>{for(const l of ['tr','pl','fr','es','it','uk','ro','bg','sr','hr'])await window.__bdLang(l)});
 check('v147: every extra language file loads (i18n/<lang>.js)',await T(()=>['tr','pl','fr','es','it','uk','ro','bg','sr','hr'].every(l=>window.I18N&&window.I18N[l]&&Object.keys(window.I18N[l]).length>1000)&&!!window.I18N_AL));
 /* the older blocks test the previous look; the new look «Glas» has its own block at the end */
 await T(()=>{window.__T.g().bd57Off=1});
 /* the older blocks test the usual eight tiles; the v110 focus (four tiles) has its own check at the end */
 await T(()=>{window.__T.g().stTiles={f110:1,on:[],off:[]}});

 /* version numbers agree, so the «new version» banner cannot loop */
 const sw=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8').match(/bdocs-v(\d+)/)[1],idx=fs.readFileSync(path.join(ROOT,'index.html'),'utf8').match(/app\.js\?v=(\d+)/)[1],nt=String(await T(()=>window.__T.NT)).split(' ')[0];
 check('version numbers agree (sw / index / app)',sw===idx&&idx===nt,`sw ${sw} · index ${idx} · app ${nt}`);
 await p.waitForTimeout(4500);check('no update banner on a fresh start',!(await T(()=>!!document.querySelector('.upbar'))));

 /* every screen and every section opens without errors and never falls back to the old home */
 const routes=['home','search','stats','profile','bd9all','bd8','style','ly6','goals','mycal','tasks','notes','pv','td9today'];
 /* Butler Docs: the old home is tested with the new home switched off */
 await T(()=>{window.__T.g().dhOff=1;window.__T.g().stOld=1});
 for(const r of routes){where='route '+r;await T(r=>window.__T.R(r),r);await p.waitForTimeout(350);const k=await kind();if(r!=='home')check('screen '+r+' is not the old home',k!=='old-home',k)}
 await T(()=>window.__T.L.f12solo());await p.waitForTimeout(300);
 const keys=await T(()=>window.__T.x());check('sections listed',keys.length>=25,keys.length+' sections');
 for(const k of keys){where='section '+k;await T(k=>{window.__T.R('home');window.__T.h9go(k)},k);await p.waitForTimeout(300);
  const st=await T(()=>({old:!!document.querySelector('.screen.home2'),sc:!!document.querySelector('.sc9'),sheet:!!document.querySelector('.dtsheet')}));
  check('section '+k+' opens',!st.old||st.sc||st.sheet,st.old?'shows the old home':'');
  await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());window.__T.R('home')});await p.waitForTimeout(150)}
 where='after sections';check('scanner window closes when the screen changes',!(await T(()=>!!document.querySelector('.sc9'))));
 await T(()=>window.__T.L.f12grp&&(window.confirm=()=>true,window.__T.L.f12grp()));

 /* buttons on every visible screen have an action behind them */
 const dead=await T(()=>{const L=window.__T.L,out=new Set();document.querySelectorAll('[data-act]').forEach(e=>{if(typeof L[e.dataset.act]!=='function')out.add(e.dataset.act)});return[...out]});
 check('home buttons all have an action',!dead.length,dead.join(', '));

 /* scanner: its home page has every kind, and the image pipeline turns a photo of a sheet into a clean page */
 where='scanner';await T(()=>window.__T.sc.scHome());await p.waitForTimeout(500);
 const kinds=await T(()=>[...document.querySelectorAll('.sc9home [data-a]')].map(b=>b.dataset.a));check('scanner home offers every kind',['cam','book','board','files','id','bcard','arc'].every(k=>kinds.includes(k)),kinds.join(','));
 await T(()=>window.__T.R('home'));
 const pipe=await T(()=>{try{const c=document.createElement('canvas');c.width=900;c.height=1200;const x=c.getContext('2d');x.fillStyle='#2a3a4a';x.fillRect(0,0,900,1200);x.save();x.translate(450,600);x.rotate(.06);x.fillStyle='#e8e4dc';x.fillRect(-330,-460,660,920);x.fillStyle='#222';x.font='22px serif';for(let k=0;k<26;k++)x.fillText('Der Bescheid ist nach § 165 AO teilweise vorläufig '+k,-300,-420+k*34);x.restore();
  const S=window.__T.sc,det=S.scDetect(c,900,1200,640);if(!det)return'no sheet found';const q=det.q.map(p=>[p[0]*900,p[1]*1200]);const flat=S.scWarp(c,q,null),sm=S.scSmooth(flat),out=S.scClean(sm,'doc',true);
  const d=out.getContext('2d').getImageData(0,0,out.width,out.height).data;let w=0;for(let k=0;k<d.length;k+=4*37)if(d[k]>235&&d[k+1]>235&&d[k+2]>235)w++;return{w:out.width,h:out.height,white:w/(d.length/(4*37))}}catch(e){return'error: '+e.message}});
 check('scanner turns a photo of a sheet into a clean page',typeof pipe==='object'&&pipe.white>.6&&pipe.h>pipe.w,JSON.stringify(pipe));
 /* make entries, back up, change, restore, bring back */
 where='data';
 await T(()=>{const g=window.__T.g();g.tasks=g.tasks||[];g.tasks.push({id:'smk1',t:'Смоук: задача',due:'',prio:2,proj:'',done:false});g.notes=g.notes||[];g.notes.push({id:'smk2',t:'Смоук: заметка',x:'текст',ts:Date.now()});window.__T.save()});
 await T(()=>window.__T.hh());await p.waitForTimeout(500);await T(()=>document.querySelector('.dtsheet [data-x=no]')?.click());await p.waitForTimeout(2500);
 check('a copy is made',!!(await T(()=>window.__T.g().bkLast)));
 await T(()=>{const g=window.__T.g();g.tasks=[{id:'smk3',t:'Смоук: после копии',due:'',prio:2,proj:'',done:false}];window.__T.save();window.__T.R('profile')});await p.waitForTimeout(600);
 const card=await T(()=>document.querySelector('.card.st53')?.innerText||'');check('«Защита данных» card is shown',/Защита данных/.test(card));
 await T(()=>document.querySelector('.card.st53 [data-act=bkrestore]').click());await p.waitForTimeout(800);
 const hasIn=await T(()=>!!document.querySelector('.dtsheet [data-x=in]'));check('restore offers the copy kept on the phone',hasIn);
 if(hasIn){await T(()=>document.querySelector('.dtsheet [data-x=in]').click());await p.waitForTimeout(800);
  /* v55: copies are encrypted with the backup password — the restore asks for it */
  if(await T(()=>!!document.querySelector('.dtsheet form input[type=password]'))){await T(()=>{const f=document.querySelector('.dtsheet form');f.a.value='smoke-pass-1';f.requestSubmit()});await p.waitForTimeout(1200)}
  await Promise.all([p.waitForEvent('load',{timeout:15000}).catch(()=>null),T(()=>document.querySelector('.dtsheet [data-x=go]')?.click())]);await p.waitForTimeout(2200);await login();
  const t=await T(()=>window.__T.g().tasks.map(x=>x.t));check('restore brings the copy back',t.includes('Смоук: задача')&&!t.includes('Смоук: после копии'),t.join(' | '));
  await T(()=>window.__T.R('profile'));await p.waitForTimeout(600);
  const undo=await T(()=>!!document.querySelector('[data-act=st53undo]'));check('«Вернуть как было» is offered after a restore',undo);
  if(undo){p.once('dialog',d=>d.accept());await Promise.all([p.waitForEvent('load',{timeout:15000}).catch(()=>null),T(()=>document.querySelector('[data-act=st53undo]').click())]);await p.waitForTimeout(2200);await login();
   const t2=await T(()=>window.__T.g().tasks.map(x=>x.t));check('«Вернуть как было» brings the data back',t2.includes('Смоук: после копии'),t2.join(' | '))}}

 /* folders: make one by dropping a section on another, then undo */
 where='folders';await T(()=>{window.__T.R('bd9all')});await p.waitForTimeout(500);await T(()=>document.querySelector('[data-act=bd9edit]')?.click());await p.waitForTimeout(500);
 await T(()=>window.__T.L.f12solo());await p.waitForTimeout(500);
 const tiles=p.locator('.screen.bd9 .bd9b[data-f12k]');const n0=await tiles.count();
 if(n0>3){const a=await tiles.nth(2).boundingBox(),c=await tiles.nth(0).boundingBox();await p.mouse.move(a.x+a.width/2,a.y+a.height/2);await p.mouse.down();await p.waitForTimeout(400);
  for(let s=1;s<=10;s++){await p.mouse.move(a.x+a.width/2+(c.x-a.x)*s/10,a.y+a.height/2+(c.y-a.y)*s/10);await p.waitForTimeout(25)}await p.mouse.up();await p.waitForTimeout(700)}
 const n1=await tiles.count();check('drag a section onto another makes a folder',n1===n0-1,`${n0} → ${n1}`);
 await T(()=>document.querySelector('[data-act=f12undo]')?.click());await p.waitForTimeout(600);check('undo takes the folder apart',(await tiles.count())===n0);
 await T(()=>{window.confirm=()=>true;window.__T.L.f12grp()});

 /* projects inside tasks (v261); the finance checks are gone with the finance modules (Butler Docs) */
 where='projects';{await T(()=>window.__T.R('tasks'));await p.waitForTimeout(400);await T(()=>document.querySelector('.pj1chip').click());await p.waitForTimeout(400);check('Проекты open from Задачи',await T(()=>window.__T.m().route)==='projects')}
 /* no twin sections (v262) */
 where='no twins';{const ks=await T(()=>window.__T.x());check('no twin Контакты / Здоровье tiles',!ks.includes('c:contacts')&&!ks.includes('q:body'),ks.join(','));
 await T(()=>{window.__T.R('home');window.__T.h9go('c:health')});await p.waitForTimeout(500);await T(()=>document.querySelector('[data-act=gobody]').click());await p.waitForTimeout(900);await T(()=>document.querySelector('[data-act=tw1health]').click());await p.waitForTimeout(400);{const rr=await T(()=>window.__T.m().route+':'+window.__T.m().cat);check('Моё состояние goes back to Здоровье',rr==='cat:health',rr+' btn:'+await T(()=>!!document.querySelector('[data-act=tw1health]')))}
 await T(()=>window.__T.R('archive'));await p.waitForTimeout(400);await T(()=>document.querySelector('[data-act=tw1scan]').click());await p.waitForTimeout(500);check('Scanner opens from Документы',await T(()=>!!document.querySelector('.sc9')));await T(()=>document.querySelector('.sc9 [data-a=x]')?.click());await p.waitForTimeout(300);await T(()=>document.querySelectorAll('.sc9').forEach(x=>x.remove()))}
 /* letter with a deadline → task with a link (v263) */
 where='letter to task';{const id=await T(()=>{const g=window.__T.g();g.mail=g.mail||[];const d=((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date(Date.now()+5*864e5)));const l={id:'lk1test',ts:Date.now(),doc:'',text:'Test',status:'open',from:'Finanzamt',date:'',due:d,req:[],kinds:[]};g.mail.unshift(l);window.__T.save();return l.id});
 await p.waitForTimeout(300);const tk=await T(()=>window.__T.g().tasks.find(q=>q.ml==='lk1test'));check('letter with a deadline makes a task',!!tk&&!tk.done&&/Finanzamt/.test(tk.t),JSON.stringify(tk));
 await T(()=>{window.__T.m().tf='all';window.__T.R('tasks')});await p.waitForTimeout(400);check('task shows ✉ link to the letter',await T(()=>!!document.querySelector('[data-act=lk1open][data-id=lk1test]')));
 await T(()=>document.querySelector('[data-act=lk1open]').click());await p.waitForTimeout(500);check('✉ opens the letter',await T(()=>/Finanzamt|Налогов/.test(document.querySelector('.sheet,.sh,[class*=sheet]')?.innerText||document.body.innerText)));
 await T(()=>document.querySelectorAll('.sheet,.ovl,.sheet-bg').forEach(x=>x.remove()));
 await T(()=>{const g=window.__T.g();g.mail.find(l=>l.id==='lk1test').status='done';window.__T.save()});await p.waitForTimeout(200);check('closed letter → task done',await T(()=>!!window.__T.g().tasks.find(q=>q.ml==='lk1test'&&q.done)));
 await T(()=>{const g=window.__T.g();g.mail=g.mail.filter(l=>l.id!=='lk1test');g.tasks=g.tasks.filter(q=>q.ml!=='lk1test');window.__T.save();window.__T.R('home')});await p.waitForTimeout(300)}
 /* one search + undo (v264) */
 where='search and undo';{await T(()=>{const g=window.__T.g();g.mail=g.mail||[];g.mail.unshift({id:'os1m',ts:Date.now(),text:'Kfz Beitrag',status:'closed',from:'Allianz Versicherung',due:'',req:[],kinds:[]});g.projects=g.projects||[];window.__T.save()});
 await T(()=>window.__T.R('search'));await p.waitForTimeout(400);await p.locator('#sq').fill('Allianz');await p.waitForTimeout(700);
 check('search finds incoming letters',await T(()=>!!document.querySelector('#sres [data-act=lk1open][data-id=os1m]')));
 await T(()=>{const g=window.__T.g();g.mail=g.mail.filter(l=>l.id!=='os1m');window.__T.save()});await p.waitForTimeout(300);
 check('deleting shows «Вернуть»',await T(()=>!!document.querySelector('.un1 button')));
 await T(()=>document.querySelector('.un1 button').click());await p.waitForTimeout(300);check('«Вернуть» brings the record back',await T(()=>!!window.__T.g().mail.find(l=>l.id==='os1m')));
 await T(()=>{const g=window.__T.g();g.un1off=1;g.mail=g.mail.filter(l=>l.id!=='os1m');window.__T.save();g.un1off=0;document.querySelectorAll('.un1').forEach(x=>x.remove());window.__T.R('home')});await p.waitForTimeout(300)}
 /* quick input: Сканер instead of Фото (v265) */
 where='quick input scanner';{await T(()=>window.__T.L.st20());await p.waitForTimeout(600);const has=await T(()=>!!document.querySelector('.qi5three [data-sc1]')&&!document.querySelector('.qi5three [data-ph="0"]'));check('quick input has Сканер, not Фото',has);
 if(has){await T(()=>document.querySelector('.qi5three [data-sc1]').click());await p.waitForTimeout(600);check('Сканер from quick input opens the scanner',await T(()=>!!document.querySelector('.sc9')));}
 await T(()=>{document.querySelectorAll('.sc9,.dtsheet').forEach(x=>x.remove());document.documentElement.classList.remove('sc9on')});await p.waitForTimeout(200)}
 /* edit the home in place (v266) */
 where='home edit';{await T(()=>document.querySelectorAll('body>div:not([class]):not([id])').forEach(d=>{if(getComputedStyle(d).position==='fixed')d.remove()}));await T(()=>{window.__T.m().bd8d=window.__T.bd8cfg('plan');window.__T.m().bd8d.blocks=['greet','tiles','today','goal','acts'];window.__T.L.bd8apply()});await p.waitForTimeout(1000);await T(()=>document.querySelectorAll('#td9tour').forEach(t=>t.remove()));
 const r=await T(()=>{const e=document.querySelector('.screen.bd8s .bd8gr')?.getBoundingClientRect();return e?[e.left+40,e.top+30]:null});
 if(r){await p.mouse.move(r[0],r[1]);await p.mouse.down();await p.waitForTimeout(800);await p.mouse.up();await p.waitForTimeout(600)}
 check('holding a block opens edit mode',await T(()=>window.__T.m().he1===1&&document.querySelectorAll('.he1f').length>=4));
 check('header is locked in edit mode',await T(()=>!!document.querySelector('.he1lock')));
 const hd=await T(()=>{const f=document.querySelector('.he1f[data-k=goal] .he1h')?.getBoundingClientRect();return f?[f.left+15,f.top+15]:null}),td=await T(()=>document.querySelector('.he1f[data-k=today]')?.getBoundingClientRect().top+10);
 if(hd&&td){await p.mouse.move(hd[0],hd[1]);await p.mouse.down();for(let k=1;k<=10;k++){await p.mouse.move(hd[0],hd[1]+(td-hd[1])*k/10);await p.waitForTimeout(30)}await p.mouse.up();await p.waitForTimeout(600)}
 const ord=await T(()=>window.__T.bd8C().cfg.blocks.join(','));check('dragging ≡ moves a block',ord.indexOf('goal')<ord.indexOf('today'),ord);
 if(await T(()=>!document.querySelector('.he1f')))throw new Error('no edit mode');await T(()=>document.querySelector('.he1f[data-k=tiles]').click());await p.waitForTimeout(400);await T(()=>document.querySelector('.he1sheet [data-v=list]').click());await p.waitForTimeout(400);
 check('tile size can be changed',await T(()=>window.__T.bd8C().cfg.cols===1));await T(()=>document.querySelectorAll('.he1sheet').forEach(s=>s.remove()));
 await T(()=>document.querySelector('[data-he=undo]').click());await p.waitForTimeout(500);
 check('«Отменить» puts everything back',await T(()=>window.__T.bd8C().cfg.blocks.join(',')==='greet,tiles,today,goal,acts'&&window.__T.bd8C().cfg.cols===4&&!window.__T.m().he1));
 if(r){await p.mouse.move(r[0],r[1]);await p.mouse.down();await p.waitForTimeout(800);await p.mouse.up();await p.waitForTimeout(500)}
 await T(()=>document.querySelector('.he1f[data-k=goal] [data-he=rm]').click());await p.waitForTimeout(400);await T(()=>document.querySelector('[data-he=done]').click());await p.waitForTimeout(500);
 check('«Готово» keeps it as «Мой: …»',await T(()=>!window.__T.bd8C().cfg.blocks.includes('goal')&&window.__T.bd8C().saved.some(s=>s.he1&&/План/.test(s.n))))}
 /* Butler Docs: only the original plan (docs/only-docs.js) — the checks above run with the Butler shell (dhOff) */
 where='only docs';{await T(()=>{document.querySelectorAll('.he1sheet,.dtsheet').forEach(s=>s.remove());const g=window.__T.g();g.dhOff=0;g.st50Off=1;g.st50nav=1;g.nav6=['home','search','notiz','profile'];window.__T.m().he1=null;window.__T.R('home');window.__T.v()});await p.waitForTimeout(500);
 const go=async(r,c)=>{await T(([r,c])=>window.__T.R(r,c),[r,c]);await p.waitForTimeout(350);return T(()=>window.__T.m().route)};
 for(const r of ['wd','fin','body','kbshop','mira','lib','routine','cycle','food']){const to=await go(r);check('closed screen '+r+' leads away',to!=='wd'&&to===({fin:'fzm'}[r]||'home'),to)}
 check('Банки open Finanzen (old money accounts are gone)',(await go('cat','bank'))==='fzm');check('Законы stay',(await go('cat','law'))==='cat');check('Здоровье is closed',(await go('cat','health'))==='home');
 await T(()=>{delete window.__T.g().bsv});for(const n of [0,1,2,3,4,5,6,7,8]){await go('home');await T(n=>document.querySelectorAll('.dhgrid .dht')[n].click(),n);await p.waitForTimeout(500);const r=await T(()=>window.__T.m().route);check('home tile '+(n+1)+' opens its section',r!=='home',r);if(r==='bsv'){await p.waitForTimeout(400);check('Ведомства open empty, without emergency buttons',await T(()=>!document.querySelector('.bsv a[href="tel:110"]')&&!!document.querySelector('.bsv [data-act=bsvcat]')));await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()))}}
 await go('home');check('home has 10 tiles with «Kontakte», no separate «Versicherungen» (it is inside «Dokumente»)',await T(()=>document.querySelectorAll('.dhgrid .dht').length===10&&!!document.querySelector('.dhgrid .dht[data-to=people]')&&!document.querySelector('.dhgrid .dht[data-to=ins]')));check('the living sign is on top of home',await T(()=>!!document.querySelector('.odlogo canvas.hl9cv')&&/DOCS/.test(document.querySelector('.odlogo').innerText)));
 for(const n of [0,1]){await go('dall');await T(n=>document.querySelectorAll('.odall .dhgrid')[1].querySelectorAll('.dht')[n].click(),n);await p.waitForTimeout(500);const r=await T(()=>window.__T.m().route+(document.querySelector('.sc9')?':sc9':''));check('▦ extra tile '+(n+1)+' opens',r!=='home'&&r!=='dall',r);await T(()=>document.querySelectorAll('.sc9').forEach(x=>x.remove()))}
 check('Прогресс becomes Сроки',(await go('stats'))==='dsrok');check('Сроки screen is drawn',await T(()=>!!document.querySelector('.screen.odsrok')));
 check('▦ shows only document sections',(await go('bd9all'))==='dall'&&await T(()=>document.querySelectorAll('.odall .dht').length===12));
 await T(()=>document.querySelector('.odall [data-to=sc9]')?.click());await p.waitForTimeout(600);check('Сканер opens from ▦',await T(()=>!!document.querySelector('.sc9')));await T(()=>{document.querySelector('.sc9 [data-a=x]')?.click();document.querySelectorAll('.sc9').forEach(x=>x.remove())});
 for(const r of ['archive','ins','mycal','tasks','life','dnach','assets','people','letters','dossier','profile','search','concierge'])check('screen '+r+' stays open',(await go(r))===r);
 const ks=await T(()=>window.__T.x());check('no Butler-only sections in lists',!ks.some(k=>/^(c:(health|sport|wd|rest|travel|books|work|notes|bank|family)|q:(routine|report|fin|stats|goals|edu|body))$/.test(k)),ks.join(','));
 await go('home');check('the tab is called Butler Docs',await T(()=>document.title)==='Butler Docs');check('weather no longer opens the wardrobe',await T(()=>!document.querySelector('[data-to=wd]')));
 check('nav says Заметки (in place of Прогресс / Задачи, v33)',await T(()=>/Заметки|Notizen/.test(document.querySelector('nav.nav [data-k=notiz]')?.innerText||'')&&!document.querySelector('nav.nav [data-k=stats]')));
 await go('search');await T(()=>{const q=document.querySelector('.screen input');q.value='гардероб';q.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(600);
 check('search does not offer closed sections',await T(()=>![...document.querySelectorAll('#sres button')].some(b=>getComputedStyle(b).display!=='none'&&b.offsetParent)),await T(()=>document.getElementById('sres')?.innerText));
 await go('home');
 await T(()=>document.querySelector('[data-act=bd8plus]')?.click());await p.waitForTimeout(700);
 const pl=await T(()=>[...document.querySelectorAll('.bd8pm button')].filter(b=>getComputedStyle(b).display!=='none').map(b=>b.innerText.trim()).join(','));check('«+» offers only document actions',pl==='Документ,Задача,Событие,Сканер,Напоминание',pl);
 await T(()=>document.querySelector('.bd8sheet [data-x]')?.click());await p.waitForTimeout(300);await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()))}
 /* Butler Docs: the vault (docs/vault.js) */
 where='vault';{await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());window.__T.g().dhOff=0;window.__T.R('home')});
 const mk=await T(async()=>{const W=window.__T,c=document.createElement('canvas');c.width=40;c.height=30;const x=c.getContext('2d');x.fillStyle='#c33';x.fillRect(0,0,40,30);
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg'));const f=await W.nr(b);const b64=await W.ni({id:f.id,n:f.n});
  await W.ao('dtext','vt1doc',{t:'ПАСПОРТ ТЕКСТ 45 01 123456'});W.Ke().items.push({id:'vt1doc',title:'Паспорт ТЕСТ-СЕЙФ',kind:'other',party:'МВД',end:'2027-03-12',note:'серия 45',files:[],pages:[{id:f.id,n:f.n,type:'image/jpeg'}],ts:Date.now(),folder:'f1',dcat:'personal',dtype:'passport',f:{number:'45 01 123456'}});W.save();return{pid:f.id,b64}});
 await T(()=>{window.__T.m().bdid='vt1doc';window.__T.R('bdoc')});await p.waitForTimeout(500);check('a document offers «В сейф»',await T(()=>!!document.querySelector('[data-act=vin][data-id=vt1doc]')));
 await T(()=>document.querySelector('[data-act=vin][data-id=vt1doc]').click());await p.waitForTimeout(800);
 check('moved: out of the document list, into the vault',await T(()=>window.__T.m().route==='dsafe'&&!window.__T.Ke().items.some(d=>d.id==='vt1doc')&&window.__T.vault.list().some(d=>d.id==='vt1doc')));
 check('the vault screen lists it',await T(()=>/ТЕСТ-СЕЙФ/.test(document.querySelector('.screen').innerText)));
 check('without a code the vault is plain (no lock)',await T(()=>!window.__T.vault.has()&&!!document.querySelector('.vsafe [data-act=vcode]')));
 const ok=await T(()=>{const r=window.__T.vault.vSetCode('2468');const k=setInterval(()=>window.__T.vault.vLock(),5);return r.finally(()=>clearInterval(k))});check('a code can be set',ok===true);
 const st=await T(async([pid])=>{const W=window.__T,G=W.g();const plain=await W.ni({id:pid,n:1});const txt=await W.fl('dtext','vt1doc');const txs=await W.fl('vault','dtext:vt1doc');const h=await W.fl('vault',pid+'-0');return{txt,txs:!!(txs&&txs.iv&&!JSON.stringify(txs).includes('ПАСПОРТ')),plain,h:!!(h&&h.iv&&h.d),enc:!!(G.vault.enc&&G.vault.enc.ct),items:G.vault.items,where:Object.keys(G).filter(k=>{const t=JSON.stringify(G[k]);return t&&(t.includes('ТЕСТ-СЕЙФ')||t.includes('45 01 123456'))}).map(k=>k+':'+JSON.stringify(G[k]).slice(0,300)),leak:JSON.stringify(G).includes('ТЕСТ-СЕЙФ')||JSON.stringify(G).includes('45 01 123456')}},[mk.pid]);
 check('with the code: scanned text is encrypted too',!st.txt&&st.txs);
 await p.waitForTimeout(600);const px=await T(async()=>{const I=window.__T.Ic,out=[];for(const k of await I.keys()){const v=JSON.stringify(await I.get(k));if(/ПАСПОРТ|ТЕСТ-СЕЙФ|45 01 123456/.test(v))out.push(k)}let ls=[];for(let j=0;j<localStorage.length;j++){const k=localStorage.key(j),v=localStorage.getItem(k)||'';if(/ПАСПОРТ|ТЕСТ-СЕЙФ|45 01 123456/.test(v))ls.push(k)}const core=await new Promise(res=>{const r=indexedDB.open('bdocs-core',1);r.onsuccess=()=>{try{const q=r.result.transaction('kv','readonly').objectStore('kv').get('S');q.onsuccess=()=>res(q.result&&q.result.json||'');q.onerror=()=>res('')}catch{res('')}};r.onerror=()=>res('')});if(/ТЕСТ-СЕЙФ|45 01 123456/.test(core))out.push('bdocs-core:S');return out.concat(ls)});
 check('with the code: nothing readable left anywhere on the phone',!px.length,px.join(','));check('with the code: page is encrypted, plain copy deleted',st.h&&!st.plain,JSON.stringify(st).slice(0,200));check('with the code: no name or number left in the saved data',st.enc&&!st.items&&!st.leak,JSON.stringify(st.where).slice(0,600));
 await T(()=>{window.__T.vault.vLock();window.__T.R('dsafe')});await p.waitForTimeout(400);
 check('locked: the list is gone from memory and the lock screen shows',await T(()=>!window.__T.vault.open()&&window.__T.vault.list().length===0&&!!document.querySelector('.vlk #vcode')));
 check('a wrong code does not open it',(await T(()=>window.__T.vault.vUnlock('1111')))==='bad');
 await T(()=>{const c=document.getElementById('vcode');c.value='2468';c.form.requestSubmit()});await p.waitForTimeout(2500);
 check('the right code opens it',await T(()=>window.__T.vault.open()&&/ТЕСТ-СЕЙФ/.test(document.querySelector('.screen').innerText)));
 await T(()=>document.querySelector('[data-act=vsel][data-id=vt1doc]').click());await p.waitForTimeout(1200);
 check('an opened document shows its decrypted page',await T(()=>/^data:image/.test(document.querySelector('img[data-vimg]')?.src||'')));
 check('«Сроки» show the date but not the name',await T(()=>{window.__T.R('dsrok');const t=document.querySelector('.screen').innerText;return /в сейфе/i.test(t)&&!/ТЕСТ-СЕЙФ/.test(t)}));
 await T(()=>window.__T.vault.vOut('vt1doc'));await p.waitForTimeout(500);
 const back=await T(async([pid])=>{const W=window.__T;return{inList:W.Ke().items.some(d=>d.id==='vt1doc'),b64:await W.ni({id:pid,n:1}),h:await W.fl('vault',pid+'-0'),txt:await W.fl('dtext','vt1doc')}},[mk.pid]);
 check('back to documents: the page is plain again and identical',back.inList&&back.b64===mk.b64&&!back.h);check('back to documents: the scanned text is back',(back.txt&&back.txt.t)==='ПАСПОРТ ТЕКСТ 45 01 123456');
 await T(()=>window.__T.vault.vIn('vt1doc'));await p.waitForTimeout(700);check('a locked vault still takes documents after the code',await T(()=>window.__T.vault.list().some(d=>d.id==='vt1doc')));
 const off=await T(()=>window.__T.vault.vClearCode());const st2=await T(async([pid])=>{const W=window.__T;return{has:W.vault.has(),b64:await W.ni({id:pid,n:1})}},[mk.pid]);
 check('the code can be removed, files come back',off===true&&!st2.has&&st2.b64===mk.b64);
 await T(()=>{const W=window.__T;W.vault.vOut('vt1doc')});await p.waitForTimeout(400);await T(()=>{const W=window.__T,A=W.Ke().items,k=A.findIndex(d=>d.id==='vt1doc');k>=0&&A.splice(k,1);W.save();W.R('home')})}
 /* Butler Docs: the entrance (docs/entrance.js) */
 where='entrance';{const out=async()=>{await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());const m=window.__T.m();m.logged=false;m.pw=false;window.__T.v()});await p.waitForTimeout(600)};
 const waitIn=async()=>{for(let k=0;k<20;k++){if(await T(()=>window.__T.m().logged))break;await p.waitForTimeout(300)}await p.waitForTimeout(700)};
 await out();check('v122 entrance «Regler»: logo, greeting, dial with the glass ball, colour circle, language and ⚙ up top, no clock',await T(()=>{const lg=document.querySelector('.login.rg');const w=lg&&lg.querySelector('.en-w');return !!lg&&!!lg.querySelector('.rg-logo')&&!!lg.querySelector('.rg-hi')&&!!lg.querySelector('.rg-dial .rg-ball')&&!!lg.querySelector('.rg-tr .rg-sw')&&!!lg.querySelector('.rg-tr .lg9lang')&&!!lg.querySelector('.rg-tr .en-gear')&&(!w||getComputedStyle(w).display==='none')}));
 check('the working parts stay: sign-in action, Passwort festlegen, language',await T(()=>!!document.querySelector('.login [data-act=face]')&&!!document.querySelector('.login [data-act=pw]')&&!!document.querySelector('.login .lg9lang')));
 const G0=await T(()=>window.__T.g().bdTheme);
 await T(()=>document.querySelector('.login .en-gear').click());await p.waitForTimeout(400);check('⚙ opens the entrance colours (Blau · Hell)',await T(()=>document.querySelectorAll('.rg-pick [data-rgc]').length===2));
 await T(()=>document.querySelector('.rg-pick [data-rgc=hell]').click());await p.waitForTimeout(700);check('choosing «Hell» makes the entrance light and the app light',await T(()=>document.querySelector('.login.rg').dataset.rg==='hell'&&window.__T.g().bdTheme==='hell'));
 await T(()=>document.querySelector('.login .rg-sw').click());await p.waitForTimeout(700);check('the small colour circle switches back to blue (= dark)',await T(()=>document.querySelector('.login.rg').dataset.rg==='blau'&&window.__T.g().bdTheme==='dunkel'));
 {const bx=await p.locator('.login .rg-ball').boundingBox();await p.mouse.move(bx.x+25,bx.y+25);await p.mouse.down();await p.mouse.up();await p.waitForTimeout(500);
  check('a tap on the ball alone does not sign in',await T(()=>!window.__T.m().logged&&!!document.querySelector('.login.rg')));
  const d=await T(()=>{const r=document.querySelector('.login .rg-dial').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}});
  await p.mouse.move(bx.x+25,bx.y+25);await p.mouse.down();for(let a=140;a>=45;a-=5){const r=a*Math.PI/180;await p.mouse.move(d.x+197*Math.sin(r),d.y-197*Math.cos(r));await p.waitForTimeout(15)}await p.mouse.up()}
 await waitIn();check('pulling the ball up along the dial signs in',await T(()=>window.__T.m().logged));
 await T(G0=>{const G=window.__T.g();G.bdTheme=G0;window.__T.save&&window.__T.save()},G0);}
 /* Butler Docs: own city with postal code (docs/my-city.js) */
 where='my city';{await p.route('**/nominatim.openstreetmap.org/**',r=>r.fulfill({contentType:'application/json',body:JSON.stringify([{lat:'50.1106',lon:'8.6820',display_name:'60311, Frankfurt am Main',address:{postcode:'60311',city:'Frankfurt am Main',state:'Hessen',country_code:'de'}}])}));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());window.__T.R('mycal');window.__T.L.cv5set()});await p.waitForTimeout(700);
 check('the region step has a city/postal-code field instead of the list',await T(()=>!!document.getElementById('mcq')&&!document.querySelector('select[data-cv5=city]')));
 await T(()=>{const q=document.getElementById('mcq');q.value='60311 Frankfurt';q.form.requestSubmit()});await p.waitForTimeout(800);
 check('typed place is found',await T(()=>/60311 Frankfurt am Main/.test(document.querySelector('.mcres').innerText)));
 await T(()=>document.querySelector('.mchit').click());await p.waitForTimeout(600);
 check('the chosen place becomes the city of the app',await T(()=>{const G=window.__T.g();return G.city==='my'&&G.cityX.zip==='60311'&&Math.abs(G.cityX.lat-50.1106)<1e-3}));
 await T(()=>{window.__T.L.cv5close();window.__T.R('home')});await p.unroute('**/nominatim.openstreetmap.org/**')}
 /* Butler Docs: steady screen (docs/steady-screen.js) — sheets never fade, the keyboard never leaves the app short */
 where='steady screen';{const open=async t=>{await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());window.__T.m().sheet=null;window.__T.R('home')});await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=bd8plus]').click());await p.waitForTimeout(400);await T(t=>[...document.querySelectorAll('.bd8pm button')].find(b=>b.innerText.includes(t)).click(),t)};
 for(const t of ['Задача','Событие']){await open(t);await p.waitForTimeout(30);const op=await T(()=>{const s=document.querySelector('.sheet-wrap .sheet');return s?+getComputedStyle(s).opacity:-1});check('«'+t+'» opens solid at once (no half see-through)',op>.99,String(op));await T(()=>{window.__T.m().sheet=null;window.__T.v()})}
 await T(()=>{window.__T.R('dsafe')});await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=vcode]').click());await p.waitForTimeout(30);
 await T(()=>{window.__T.R('dossier')});await p.waitForTimeout(300);await T(()=>window.__T.L.mesheet());await p.waitForTimeout(30);
 check('«Meine Angaben / Unterschriften» opens solid at once',await T(()=>{const s=document.querySelector('.sheet-wrap .sheet');return!!s&&+getComputedStyle(s).opacity>.99}));await T(()=>{window.__T.m().sheet=null;window.__T.v()});
 await T(()=>{window.__T.R('dsafe')});await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=vcode]').click());await p.waitForTimeout(30);
 check('a drawn sheet (vault code) opens solid at once',await T(()=>{const s=document.querySelector('.dtsheet');return!!s&&+getComputedStyle(s).opacity>.99}));await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));
 const q=await ctx.newPage();await q.addInitScript(()=>{Object.defineProperty(navigator,'standalone',{get:()=>true});const mm=window.matchMedia.bind(window);window.matchMedia=x=>/standalone/.test(x)?{matches:true,media:x,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:mm(x);Object.defineProperty(screen,'height',{get:()=>878,configurable:true})});
 await q.goto(URL0);await q.waitForTimeout(1500);await q.evaluate(()=>{const m=window.__T.m();m.logged=true;window.__T.R('mycal')});await q.waitForTimeout(500);
 await q.setViewportSize({width:393,height:470});await q.evaluate(()=>window.__T.v());await q.waitForTimeout(300);
 await q.setViewportSize({width:393,height:852});await q.evaluate(()=>{Object.defineProperty(window,'innerHeight',{get:()=>470,configurable:true});window.__T.v()});await q.waitForTimeout(300);
 const bh=await q.evaluate(()=>Math.round(document.body.getBoundingClientRect().height));check('after the keyboard the app keeps its full height (iPhone app mode)',bh>=848,bh+' of 852');
 const one=await q.evaluate(()=>{const R=document.documentElement,c=getComputedStyle(R),v=n=>c.getPropertyValue(n).trim();return [v('--ssvh'),v('--h10vh'),v('--h236vh'),v('--h236gap'),R.classList.contains('h236')]});
 check('one height for all old helpers (v26: ssvh = h10vh = h236vh, gap = real screen − page)',one[0]==='852px'&&one[1]==='852px'&&one[2]==='852px'&&one[3]==='26px'&&one[4]===true,JSON.stringify(one));await q.close()}
 /* Butler Docs: Behörden & Services (docs/behoerden.js) */
 where='behoerden';{await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());const g=window.__T.g();g.dhOff=0;g.me=Object.assign(g.me||{},{first:'Alexander',last:'Scheffing',addr:'Tannenweg 11, 63741 Aschaffenburg',email:'alex@example.de'});
  g.bsv={items:[{id:'old115',n:'Behördennummer 115',e:'☎️',grp:'nf',src:'b115',tel:'115',links:[],nums:[]},{id:'oldfa',n:'Mein Steuerberater',e:'🧾',grp:'amt',src:'',tel:'06021 1',links:[],nums:[]}],grp:['nf','amt'],ppl:['Я'],nf:{},setup:1};window.__T.m().sheet=null;window.__T.R('home')});await p.waitForTimeout(400);
 const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||400)};
 const fill=(sel,v)=>T(([sel,v])=>{const x=document.querySelector(sel);x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))},[sel,v]);
 check('home tile «Ведомства и службы» replaces «Задачи»',await T(()=>!!document.querySelector('.dhgrid .dht[data-to=bsv]')&&!document.querySelector('.dhgrid .dht[data-to=tasks]')));
 await clk('.dhgrid .dht[data-to=bsv]',700);check('the tile opens the section',await rt()==='bsv');
 check('no emergency buttons, no 115, no «Notfalldaten»',await T(()=>!document.querySelector('.bsv a[href^="tel:11"]')&&!document.querySelector('[data-act=bsvnf]')&&!/115/.test(document.querySelector('.screen').innerText)));
 check('the old emergency entries are gone, own entries stay',await T(()=>{const D=window.__T.bsv.D();return!D.items.some(x=>x.id==='old115')&&D.items.some(x=>x.id==='oldfa')&&!D.grp.includes('nf')}));
 check('no questions, no ready-made sets',await T(()=>!document.querySelector('.bsvwzs')));
 await clk('[data-act=bsvcat]',400);check('«Добавить» offers: from a letter · a link · by hand',await T(()=>['l','u','m'].every(k=>document.querySelector(`.dtsheet [data-a3=${k}]`))));
 /* from a letter */
 await T(async()=>{const W=window.__T;await W.ao('dtext','bsl0',{t:'Finanzamt Aschaffenburg Auhofstraße 13 63741 Aschaffenburg Telefon 06021 492-0 poststelle@fa-ab.bayern.de Herrn Alexander Scheffing Tannenweg 11 63741 Aschaffenburg Steuernummer 204/123/45678 Aschaffenburg, 10.11.2026 Bescheid für 2025 über Einkommensteuer. Rechtsbehelfsbelehrung: Der Einspruch ist innerhalb eines Monats nach Bekanntgabe einzulegen.'});
  W.Ke().items.push({id:'bsl0',title:'Bescheid ТЕСТ0',kind:'other',files:[],pages:[],ts:Date.now()+5,folder:'f1',dcat:'other'});W.save()});
 await clk('.dtsheet [data-a3=l]',400);check('«Из письма» lists the scans',await T(()=>!!document.querySelector('.dtsheet [data-pld=bsl0]')&&!!document.querySelector('.dtsheet [data-pls]')));
 await clk('.dtsheet [data-pld=bsl0]',900);const fl=await T(()=>document.querySelector('.bsvfl')?.innerText||'');
 check('the letterhead gives office, address (not mine), phone and number',await rt()==='bsvfl'&&await T(()=>document.querySelector('[data-fln]').value==='Finanzamt Aschaffenburg')&&/Auhofstraße 13, 63741 Aschaffenburg/.test(fl)&&!/Tannenweg/.test(fl)&&/06021 492-0/.test(fl)&&/204\/123\/45678/.test(fl),fl.slice(0,300));
 check('the deadline is only suggested',/14\.12\.2026/.test(fl)&&await T(()=>!!document.querySelector('[data-act=bsvfld][data-k=no]')));
 await clk('[data-act=bsvfld][data-k=no]',300);await clk('[data-act=bsvflsave]',700);
 const fa0=await T(()=>{const W=window.__T,it=W.bsv.D().items.find(x=>x.n==='Finanzamt Aschaffenburg'),d=W.Ke().items.find(z=>z.id==='bsl0');return{it,L:d.bsvL,ev:W.g().events.some(e=>e.bsvD==='bsl0')}});
 check('card made from the letter, nothing put into the calendar on its own',await rt()==='bsvi'&&fa0.it&&fa0.it.src==='fa'&&/Auhofstraße 13/.test(fa0.it.addr)&&fa0.it.tel==='06021 492-0'&&fa0.it.nums[0].v==='204/123/45678'&&fa0.L.it===fa0.it.id&&!fa0.ev,JSON.stringify(fa0));
 check('the card shows only what is filled, plus «＋ ещё»',await T(()=>!!document.querySelector('.bsvmorer')&&!/Мои заявления|Звонки и доказательства/.test(document.querySelector('.screen').innerText)));
 /* a new letter with another address */
 await T(async()=>{const W=window.__T;await W.ao('dtext','bsl0',{t:'Finanzamt Aschaffenburg Neue Straße 5 63739 Aschaffenburg Telefon 06021 492-0 Herrn Alexander Scheffing Tannenweg 11 63741 Aschaffenburg Steuernummer 204/123/45678 Aschaffenburg, 10.11.2026 Schreiben.'});W.m().bdid='bsl0';W.R('bdoc')});await p.waitForTimeout(1200);await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));await p.waitForTimeout(400);
 check('a letter with a new address offers «обновить»',await T(()=>!!document.querySelector('.bsvlb [data-act=bsvltie].on')));
 await clk('.bsvlb [data-act=bsvltie]',900);await clk('[data-act=bsvflsave]',700);check('…and updates the card',await T(id=>/Neue Straße 5/.test(window.__T.bsv.D().items.find(x=>x.id===id).addr),fa0.it.id));
 /* by hand: one smart field */
 await T(()=>window.__T.R('bsv'));await p.waitForTimeout(300);await clk('[data-act=bsvcat]',300);await clk('.dtsheet [data-a3=m]',500);check('«Вручную» opens the short form',await rt()==='bsve');
 await fill('[data-bf=n]','Dr. Müller');await fill('[data-bct="0"]','06021 12345');await clk('[data-act=bsvctadd]',300);await fill('[data-bct="1"]','doctolib.de/praxis');await clk('[data-act=bsvctadd]',300);await fill('[data-bct="2"]','xyz');
 check('it tells what it understood',await T(()=>/Телефон|телефон/i.test(document.querySelector('[data-bkh="0"]').textContent)&&/Termin|Запись|при[её]м/i.test(document.querySelector('[data-bkh="1"]').textContent)&&document.querySelector('[data-bkh="2"]').classList.contains('no')));
 await clk('[data-act=bsvsave]',300);check('something not understood is refused',await rt()==='bsve');
 await clk('[data-act=bsvctrm][data-j="2"]',300);await fill('[data-bct="2"]','praxis@mueller.de').catch(()=>{});await clk('[data-act=bsvsave]',500);
 const mu=await T(()=>window.__T.bsv.D().items.find(x=>x.n==='Dr. Müller'));check('phone, link (→ Termin) and e-mail land in the right places',await rt()==='bsvi'&&mu.tel==='06021 12345'&&mu.term==='doctolib.de/praxis'&&await T(()=>!!document.querySelector('.bsvact.main[href="https://doctolib.de/praxis"]')),JSON.stringify(mu));
 await clk('[data-act=bsvedit]',400);check('editing shows the contacts again',await T(()=>document.querySelector('[data-bct="0"]').value==='06021 12345'&&document.querySelector('[data-bct="1"]').value==='doctolib.de/praxis'));
 /* secret number, pin and home — under «Дополнительно» */
 await clk('[data-act=bsvnadd]',300);await fill('[data-bn="0"][data-k=t]','Versichertennummer');await fill('[data-bn="0"][data-k=v]','A123456789');await T(()=>{const c=document.querySelector('[data-bn="0"][data-k=s]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});
 await T(()=>{for(const k of ['pin','home']){const c=document.querySelector(`[data-bf=${k}]`);c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))}});await clk('[data-act=bsvsave]',500);
 check('a secret number is masked on the card',await T(()=>/•••• 89/.test(document.querySelector('.screen').innerText)&&!/A123456789/.test(document.querySelector('.screen').innerText)));
 /* paste a link */
 await T(()=>window.__T.R('bsv'));await p.waitForTimeout(300);await clk('[data-act=bsvcat]',300);await clk('.dtsheet [data-a3=u]',400);
 await fill('[data-lk=u]','javascript:alert(1)');await clk('[data-lks]',300);check('a bad link is refused',await T(()=>!!document.querySelector('[data-lkerr]').textContent));
 await fill('[data-lk=u]','https://termine.aschaffenburg.de/buergeramt');check('the name comes from the link',await T(()=>document.querySelector('[data-lk=n]').value==='termine.aschaffenburg.de'));
 await clk('[data-lks]',500);check('a link to a place that looks known asks first (v23)',await T(()=>!!document.querySelector('.dtsheet [data-dn]')));await clk('.dtsheet [data-dn]',500);check('a pasted link becomes an entry with a Termin button',await rt()==='bsvi'&&await T(()=>!!document.querySelector('.bsvact.main[href="https://termine.aschaffenburg.de/buergeramt"]')));
 /* list: pinned, search */
 await T(()=>window.__T.R('bsv'));await p.waitForTimeout(400);check('pinned entry is on top',await T(()=>/★/.test(document.querySelector('.bsv>.odh')?.innerText||'')&&/Dr\. Müller/.test(document.querySelector('.bsv>.dhcard.odl').innerText)));
 await fill('[data-bsvsr]','204/123');check('search in the list',await T(()=>{const v=[...document.querySelectorAll('.bsvrow')].filter(r=>!r.hidden&&!r.closest('.bkxhide')).map(r=>r.innerText);return v.length===1&&/Finanzamt|[Нн]алогов/.test(v[0])}));
 await T(()=>window.__T.R('home'));await p.waitForTimeout(400);check('«Auf die Startseite» shows it on home',await T(()=>/Dr\. Müller/.test(document.querySelector('.bsvhome')?.innerText||'')));
 /* hours, links */
 const H=await T(()=>{const B=window.__T.bsv,h=B.hours('Mo–Mi 8:30–13, Do 8:30–17, Fr 8:30–12');const at=(dd,hh,mm)=>B.now('Mo–Mi 8:30–13, Do 8:30–17, Fr 8:30–12',new Date(2026,10,dd,hh,mm));
  return{mo:JSON.stringify(h[0]),th:JSON.stringify(h[3]),sa:h[5].length,a:at(16,10,0),b:at(19,16,30),c:at(20,13,0),d:at(21,9,0),e:B.hours('Nur mit Termin'),f:JSON.stringify(B.hours('Mo, Mi 8–12 / 14–16 Uhr')),g:JSON.stringify(B.hours('täglich 9.00 - 18.00'))}});
 check('hours are read (Mo–Mi 8:30–13 …)',H.mo==='[[510,780]]'&&H.th==='[[510,1020]]'&&H.sa===0,JSON.stringify(H));
 check('open now / closed / opens next',H.a.open&&/13:00/.test(H.a.txt)&&H.b.open&&/17:00/.test(H.b.txt)&&!H.c.open&&!H.d.open&&/8:30/.test(H.d.txt),JSON.stringify([H.a,H.b,H.c,H.d]));
 check('«Nur mit Termin» is not taken for Mittwoch',H.e===null);check('day lists, two ranges, «täglich», dots',H.f==='[[[480,720],[840,960]],[],[[480,720],[840,960]],[],[],[],[]]'&&JSON.parse(H.g).every(x=>x[0]&&x[0][0]===540&&x[0][1]===1080),H.f+' '+H.g);
 check('links: only web, phone and mail',await T(()=>{const u=window.__T.bsv.url;return u('elster.de')==='https://elster.de'&&u('javascript:alert(1)')===''&&u('0800 123 456')==='tel:0800123456'&&u('a@b.de')==='mailto:a@b.de'&&u('data:text/html,x')===''}));
 /* the vault code encrypts secret numbers */
 const mid=mu.id;const had=await T(()=>window.__T.vault.has());
 if(!had){await T(()=>window.__T.vault.vSetCode('2468'));await p.waitForTimeout(300);
  const sx=await T(id=>{const n=window.__T.bsv.D().items.find(x=>x.id===id).nums[0];return{x:!!n.x,v:'v' in n,raw:JSON.stringify(window.__T.g().bsv)}},mid);check('with a vault code the secret number is encrypted',sx.x&&!sx.v&&!/A123456789/.test(sx.raw));
  await T(()=>window.__T.vault.vLock());await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));
  await T(id=>window.__T.L.bsvopen({id}),mid);await p.waitForTimeout(300);await clk('[data-act=bsvshow]',300);check('showing it asks for the vault code',await T(()=>!!document.querySelector('.dtsheet form[data-vform=ask]')));
  await T(()=>{const f=document.querySelector('.dtsheet form[data-vform=ask]');f.querySelector('[data-c1]').value='2468';f.requestSubmit()});await p.waitForTimeout(1500);
  check('…and then shows it',await T(()=>/A123456789/.test(document.querySelector('.dtsheet .bsvbig')?.innerText||'')));await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));
  await T(()=>window.__T.vault.vClearCode());await p.waitForTimeout(300);check('removing the vault code gives it back readable',await T(id=>window.__T.bsv.D().items.find(x=>x.id===id).nums[0].v==='A123456789',mid))}
 /* delete */
 await T(id=>window.__T.L.bsvopen({id}),'oldfa');await p.waitForTimeout(300);await clk('[data-act=bsvdel]',200);check('delete asks once more',await T(()=>!!document.querySelector('.bsvdel.on')));await clk('[data-act=bsvdel]',400);check('…and then deletes',await rt()==='bsv'&&await T(()=>!window.__T.bsv.D().items.some(x=>x.id==='oldfa')));
 await clk('nav.nav [data-k=notiz]',400);check('bottom bar «Notizen» opens the notes (v33, was «Aufgaben»)',await rt()==='notiz');await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>d.id!=='bsl0');W.save();W.R('home')})}
 /* Behörden stage 2 (docs/behoerden-termine.js): Frist → Termin, Termin-Mappe, yearly duties, search, Butler AI, Nachlass */
 where='behoerden 2';{const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||400)};
 const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(d))};
 await T(([e])=>{const W=window.__T;document.querySelectorAll('.dtsheet').forEach(s=>s.remove());W.Ke().items.push({id:'bsfx1',title:'Aufenthaltstitel ТЕСТ',kind:'other',end:e,files:[],pages:[],ts:Date.now(),folder:'f1',dcat:'personal'});W.Ke().items.push({id:'bsfx2',title:'Reisepass fern',kind:'other',end:'2031-01-01',files:[],pages:[],ts:Date.now(),folder:'f1',dcat:'personal',dtype:'passport'});W.save();W.R('bsv')},[iso(40)]);await p.waitForTimeout(500);
 check('a residence title running out shows «Ausländerbehörde» with a Termin button',await T(()=>{const f=window.__T.bsv.fx();return f.length===1&&f[0].src==='ausl'&&!!document.querySelector('.bsvfx [data-act=bsvfxhave][data-k=ausl]')}));
 await clk('.bsvfx [data-act=bsvfxhave]',500);check('«Термин уже есть» opens the Termin form with the right checklist',await rt()==='bsvtf'&&await T(()=>document.querySelector('[data-tf=what]').value==='Aufenthaltstitel ТЕСТ'&&/Aufenthaltstitel|Вид на жительство/.test(document.querySelector('.bsvbr').innerText)));
 await T(()=>{document.querySelector('[data-act=bsvtsave]').click()});await p.waitForTimeout(200);check('a Termin needs a date',await rt()==='bsvtf'&&await T(()=>!!document.querySelector('[data-bsvterr]').textContent));
 await T(([d])=>{const f=(s,v)=>{const x=document.querySelector(s);x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))};f('[data-tf=date]',d);f('[data-tf=time]','09:30');const c=document.querySelector('[data-tb="0"]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}));const k=document.querySelector('[data-td=bsfx1]');k.checked=true;k.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('[data-act=bsvtsave]').click()},[iso(9)]);await p.waitForTimeout(600);
 const tm=await T(()=>{const W=window.__T,t=W.bsv.D().terms[0],G=W.g();return{t,ev:G.events.find(e=>e.id===t.ev),tk:G.tasks.find(k=>k.id===t.tk)}});
 check('saved Termin opens as Termin-Mappe',await rt()==='bsvtv'&&tm.t.docs[0]==='bsfx1'&&tm.t.bring[0].ok===true);
 check('…it is in the calendar',!!tm.ev&&tm.ev.date===iso(9)&&tm.ev.time==='09:30'&&/Ausländerbehörde/.test(tm.ev.title),JSON.stringify(tm.ev));
 check('…and a reminder the day before',!!tm.tk&&tm.tk.due===iso(8)&&!tm.tk.done,JSON.stringify(tm.tk));
 check('no «saved · open» bar left behind',await T(()=>!document.querySelector('.bd8sv')));
 check('the deadline banner is gone once a Termin exists',await T(()=>window.__T.bsv.fx().length===0));
 check('Mappe shows the document to bring',await T(()=>!!document.querySelector('.bsvtv [data-act=dzopen][data-id=bsfx1]')));
 await T(()=>{const c=document.querySelector('[data-tvb="1"]');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))});check('ticking «Mitbringen» is kept',await T(()=>window.__T.bsv.D().terms[0].bring[1].ok===true&&/2 /.test(document.querySelector('.bsvrd').innerText)));
 await T(()=>window.__T.R('dsrok'));await p.waitForTimeout(400);check('«Сроки» show the Termin',await T(()=>/(Termin|Приём): .*(Ausländerbehörde|иностран)/.test(document.querySelector('.screen').innerText)));
 await T(()=>window.__T.R('home'));await p.waitForTimeout(400);check('home shows the coming Termin',await T(()=>!!document.querySelector('.bsvhm2 [data-act=bsvtopen]')));
 const tid=tm.t.id;await T(id=>window.__T.L.bsvtopen({id}),tid);await p.waitForTimeout(400);await clk('[data-act=bsvtdone]',400);
 check('«Erledigt» takes it out of the calendar and tasks',await T(id=>{const W=window.__T,G=W.g(),t=W.bsv.D().terms.find(z=>z.id===id);return t.done&&!G.events.some(e=>e.bsvT===id)&&!G.tasks.some(k=>k.bsvT===id)},tid));
 await clk('[data-act=bsvtdel]',200);await clk('[data-act=bsvtdel]',400);check('delete a Termin',await T(id=>!window.__T.bsv.D().terms.some(z=>z.id===id),tid)&&await rt()==='bsvi');
 /* yearly duties */
 await T(()=>window.__T.R('bsv'));await p.waitForTimeout(400);await T(()=>window.__T.L.bsvyadd({}));await p.waitForTimeout(400);await clk('[data-yt=kfzv]',200);await clk('[data-ysave]',400);
 const y=await T(()=>{const W=window.__T,y=W.bsv.D().yr[0];return{y,ev:W.g().events.find(e=>e.id===y.ev)}});check('a yearly duty gets its next date and a yearly calendar entry',!!y.y&&/-11-30$/.test(y.y.next)&&y.ev&&y.ev.yearly===true,JSON.stringify(y));
 const n0=y.y.next;await T(id=>window.__T.L.bsvydone({id}),y.y.id);await p.waitForTimeout(300);check('«✓» moves it one year on',await T(([id,n])=>{const z=window.__T.bsv.D().yr.find(q=>q.id===id);return z.next===String(+n.slice(0,4)+1)+n.slice(4)},[y.y.id,n0]));
 /* search and Butler AI */
 await T(()=>{const it=window.__T.bsv.D().items.find(x=>x.src==='ausl');it.nums=[{id:'nq1',t:'Aktenzeichen',v:'AZ-77/26',s:false,m:'26'},{id:'nq2',t:'Kundennummer',v:'SECRET-99',s:true,m:'99'}];window.__T.save()});
 await T(()=>window.__T.R('search'));await p.waitForTimeout(300);await T(()=>{const q=document.querySelector('.screen input');q.value='Aktenzeichen';q.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(600);
 check('search finds own numbers in the offices',await T(()=>/AZ-77\/26/.test(document.getElementById('sres')?.innerText||'')));
 await T(()=>{const q=document.querySelector('.screen input');q.value='SECRET';q.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(500);check('search never shows secret numbers',await T(()=>!/SECRET-99/.test(document.getElementById('sres')?.innerText||'')));
 const a=await T(()=>{const f=window.__T.bsv.ask;return[f('Aktenzeichen?'),f('Kundennummer?'),f('телефон Finanzamt'),f('напомни завтра позвонить в Finanzamt')].map(r=>r&&r.msg)});
 check('Butler AI answers «Aktenzeichen?»',/AZ-77\/26/.test(a[0]||''),a[0]);check('…never says a secret number',!!a[1]&&!/SECRET-99/.test(a[1]),a[1]);check('…knows the phone of an office',/492/.test(a[2]||''),a[2]);check('…leaves «напомни …» to the tasks',!/492/.test(a[3]||''),a[3]);
 await T(()=>window.__T.R('dnach'));await p.waitForTimeout(400);check('Nachlass has no «Persönliche Akte» and no «Behörden & Dienste» rows',await T(()=>!document.querySelector('.dnr[data-to=bsv]')&&!document.querySelector('.dnr[data-to=dossier]')));
 await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>!/^bsfx/.test(d.id));W.save();W.R('home')});await p.waitForTimeout(300)}
 /* Behörden stage 3 (docs/behoerden-briefe.js): scanned letter → deadline, German letters, Anträge, journal */
 where='behoerden 3';{const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||400)};
 const P=await T(()=>{const f=window.__T.bsv.parse;return{
  a:f('Finanzamt Aschaffenburg Steuernummer 204/123/45678 Aschaffenburg, 10.11.2026 Bescheid für 2025 über Einkommensteuer. Rechtsbehelfsbelehrung: Der Einspruch ist innerhalb eines Monats nach Bekanntgabe einzulegen.'),
  b:f('Jobcenter Stadt Aschaffenburg Datum: 15.11.2026 Bescheid über Leistungen. Gegen diesen Bescheid kann innerhalb eines Monats nach Bekanntgabe Widerspruch erhoben werden.'),
  c:f('Stadt Aschaffenburg Bürgeramt Anhörung vom 02.11.2026. Sie können sich bis zum 05.12.2027 äußern. Mit freundlichen Grüßen'),
  d:f('Rezept: 200 g Mehl, 2 Eier, eine Prise Salz, alles gut verrühren und backen.')}});
 check('a scanned Bescheid: office, kind, date, Einspruch deadline (+4 days +1 month)',P.a&&P.a.src==='fa'&&P.a.kind==='Bescheid'&&P.a.date==='2026-11-10'&&P.a.frist==='2026-12-14'&&P.a.obj==='Einspruch',JSON.stringify(P.a));
 check('Widerspruch, and a deadline on Saturday moves to Monday',P.b&&P.b.src==='jc'&&P.b.obj==='Widerspruch'&&P.b.frist==='2026-12-21',JSON.stringify(P.b));
 check('«bis zum …» in the letter is taken as it stands',P.c&&P.c.kind==='Anhörung'&&P.c.dl==='2027-12-05'&&!P.c.frist,JSON.stringify(P.c));check('not every text is a letter',P.d===null,JSON.stringify(P.d));
 await T(async()=>{const W=window.__T;await W.ao('dtext','bsl1',{t:'Finanzamt Aschaffenburg Aschaffenburg, 10.11.2026 Bescheid für 2025 über Einkommensteuer. Rechtsbehelfsbelehrung: Der Einspruch ist innerhalb eines Monats nach Bekanntgabe einzulegen.'});
  W.Ke().items.push({id:'bsl1',title:'Steuerbescheid ТЕСТ',kind:'other',files:[],pages:[],ts:Date.now(),folder:'f1',dcat:'other'});const fa=W.bsv.D().items.find(z=>z.src==='fa');fa.mail='poststelle@fa-ab.bayern.de';fa.nums=[{id:'q9',t:'Steuernummer',v:'204/123/45678',s:false,m:'78'}];W.save();W.m().bdid='bsl1';W.R('bdoc')});
 await p.waitForTimeout(1200);await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));await p.waitForTimeout(400);
 check('the scanned letter shows its office and deadline',await T(()=>{const b=document.querySelector('.bsvlb');return!!b&&/Finanzamt|[Нн]алогов/.test(b.innerText)&&/14\.12\.2026/.test(b.innerText)}));
 await clk('.bsvlb [data-act=bsvlcal]',700);const L1=await T(()=>{const W=window.__T,d=W.Ke().items.find(z=>z.id==='bsl1'),G=W.g();return{L:d.bsvL,ev:G.events.find(e=>e.id===d.bsvL.ev),tk:G.tasks.find(k=>k.id===d.bsvL.tk)}});
 check('«Срок в календарь»: calendar + reminder a week before, tied to the office',!!L1.ev&&L1.ev.date==='2026-12-14'&&/Einspruch/.test(L1.ev.title)&&(new Date()>=new Date('2026-12-08T00:00:00')?!L1.tk:(!!L1.tk&&L1.tk.due==='2026-12-07'))&&!!L1.L.it,JSON.stringify(L1)); /* the week-before reminder is only made while that day is still ahead */
 check('no «saved · open» bar after it',await T(()=>!document.querySelector('.bd8sv')));
 await T(()=>window.__T.R('dsrok'));await p.waitForTimeout(400);check('«Сроки» show the Einspruch deadline',await T(()=>/(Einspruch|Возражение): (Finanzamt|[Нн]алогов)/.test(document.querySelector('.screen').innerText)),await T(()=>(document.querySelector('.screen').innerText.match(/.*(Einspruch|озражен).*/g)||[]).join('|')));
 await T(()=>{window.__T.m().bdid='bsl1';window.__T.R('bdoc')});await p.waitForTimeout(900);await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));await p.waitForTimeout(300);
 await clk('.bsvlb [data-act=bsvlobj]',900);const LT=await T(()=>JSON.parse(JSON.stringify(window.__T.m().letter||{})));const tx=(LT.subj||'')+'\n'+(LT.body||'');
 check('«Einspruch» opens my own «Briefe» editor, filled in',await rt()==='letters'&&/Einspruch gegen den Bescheid vom 10\.11\.2026/.test(LT.subj||'')&&/Steuernummer: 204\/123\/45678/.test(LT.body||'')&&/Sehr geehrte Damen und Herren/.test(LT.body||'')&&LT.to==='poststelle@fa-ab.bayern.de'&&/Finanzamt/.test(LT.toName||''),JSON.stringify(LT).slice(0,300));
 check('the letter is German only',!/[а-яё]/i.test(tx));check('my own editor keeps its own design (official letter with my letterhead)',await T(()=>{const d=window.__T.m().letter.des||{};return d.mode==='official'}));
 await T(()=>document.querySelector('.screen > .sub-hdr > button:first-child')?.click());await p.waitForTimeout(500);check('back from «Briefe» returns to the letter',await rt()==='bdoc');
 const fid0=await T(()=>window.__T.bsv.D().items.find(z=>z.src==='fa').id);await T(id=>window.__T.L.bsvopen({id}),fid0);await p.waitForTimeout(400);
 check('the card has one «Schreiben», no separate E-Mail / Brief',await T(()=>!!document.querySelector('.bsvact[data-act=bsvwrite]')&&!document.querySelector('.bsvact[href^="mailto:"]')&&!document.querySelector('[data-act=bsvbrnew]')));
 await clk('.bsvact[data-act=bsvwrite]',400);check('«Schreiben» offers an empty letter and the templates',await T(()=>['frei','obj','frist','nach','stand','adr'].every(k=>document.querySelector(`.dtsheet [data-wr=${k}]`))));
 await clk('.dtsheet [data-wr=frist]',700);check('a template opens «Briefe» with the text',await rt()==='letters'&&await T(()=>/Fristverlängerung/.test(window.__T.m().letter.subj)&&/Verlängerung der Frist/.test(window.__T.m().letter.body)));
 await T(()=>{const G=window.__T.g();G.drafts=G.drafts||[];G.drafts.unshift({id:'smkd1',to:'poststelle@fa-ab.bayern.de',subj:'Einspruch ТЕСТ-ПИСЬМО',text:'x',at:Date.now(),sent:true});window.__T.save()});
 await T(id=>window.__T.L.bsvopen({id}),fid0);await p.waitForTimeout(400);check('letters sent from «Briefe» show on the card',await T(()=>/Einspruch ТЕСТ-ПИСЬМО/.test(document.querySelector('.screen').innerText)));
 await T(id=>window.__T.L.bsvlog({id,k:'sent'}),fid0);await p.waitForTimeout(400);await T(()=>{document.querySelector('[data-lf=txt]').value='Einspruch per Einschreiben';document.querySelector('[data-lf=trk]').value='RR 1234 5678 9DE';document.querySelector('[data-lsave]').click()});await p.waitForTimeout(500);
 check('the card lists the scanned letter and the Einschreiben in the journal',await T(()=>/(Steuerbescheid|Налоговое решение( \(Steuerbescheid\))?( ·)?) ТЕСТ/.test(document.querySelector('.screen').innerText)&&!!document.querySelector('[data-act=bsvtrack]')),await T(()=>(document.querySelector('.screen').innerText.match(/.{0,40}ТЕСТ.{0,30}/g)||[]).join('|')+!!document.querySelector('[data-act=bsvtrack]')));
 /* Anträge */
 const fid=await T(()=>window.__T.bsv.D().items.find(z=>z.src==='fa').id);await T(id=>window.__T.L.bsvantadd({id}),fid);await p.waitForTimeout(400);
 await T(()=>{document.querySelector('[data-af=t]').value='Antrag ТЕСТ';document.querySelector('[data-af=az]').value='AZ-1';document.querySelector('[data-asave]').click()});await p.waitForTimeout(400);
 let an=await T(()=>{const W=window.__T,a=W.bsv.D().ant.find(z=>z.t==='Antrag ТЕСТ');return{a,tk:a&&W.g().tasks.find(k=>k.id===a.tk)}});
 const d28=await T(()=>{const d=new Date();d.setDate(d.getDate()+28);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(d))});
 check('an Antrag gets «ask after 4 weeks»',!!an.a&&an.a.st===1&&!!an.tk&&an.tk.due===d28,JSON.stringify(an));
 await T(id=>window.__T.L.bsvantnx({id}),an.a.id);await T(id=>window.__T.L.bsvantnx({id}),an.a.id);await p.waitForTimeout(300);
 an=await T(id=>{const W=window.__T,a=W.bsv.D().ant.find(z=>z.id===id);return{a,tk:W.g().tasks.some(k=>k.bsvA===id)}},an.a.id);check('decision received closes the reminder',an.a.st===3&&!!an.a.d3&&!an.tk);
 await T(id=>window.__T.L.bsvantask({id}),an.a.id);await p.waitForTimeout(400);check('«Спросить статус» = Sachstandsanfrage with the number',await rt()==='letters'&&await T(()=>/Sachstandsanfrage – Antrag ТЕСТ/.test(window.__T.m().letter.subj)&&/Aktenzeichen: AZ-1/.test(window.__T.m().letter.body)));
 await T(()=>document.querySelector('.screen > .sub-hdr > button:first-child').click());await p.waitForTimeout(400);check('back from the letter',await rt()==='bsvi');
 /* after a call */
 await T(id=>window.__T.bsv.call({it:id,at:Date.now()-60000}),fid);await p.waitForTimeout(300);check('coming back after «Позвонить» asks who it was',await T(()=>!!document.querySelector('.dtsheet [data-lf=who]')));
 await T(()=>{document.querySelector('[data-lf=who]').value='Frau Weber';document.querySelector('[data-lsave]').click()});await p.waitForTimeout(500);check('the call is in the journal',await T(()=>window.__T.bsv.D().log.some(l=>l.k==='call'&&l.who==='Frau Weber')));
 await T(()=>{window.__T.m().bdid='bsl1';window.__T.R('bdoc')});await p.waitForTimeout(900);await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));await p.waitForTimeout(300);
 await clk('.bsvlb [data-act=bsvlno]',300);check('× hides the letter banner for good',await T(()=>!document.querySelector('.bsvlb')&&window.__T.Ke().items.find(z=>z.id==='bsl1').bsvL.no===1));
 await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>d.id!=='bsl1');W.save();W.R('home')});await p.waitForTimeout(300)}
 /* Butler Docs: Finanzen (docs/finanzen.js) — Steuer-Mappe; banks become cards in «Behörden & Dienste» */
 where='finanzen';{const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||400)};
 await T(()=>{const W=window.__T,g=W.g();document.querySelectorAll('.dtsheet').forEach(s=>s.remove());g.dhOff=0;delete g.fzm;g.fin=g.fin||{};g.fin.accounts=(g.fin.accounts||[]).concat([{id:'fzacc1',name:'Girokonto',bank:'Sparkasse ТЕСТ',type:'bank',cur:'EUR',start:0,iban:'DE89370400440532013000',bic:'COBADEFFXXX',last4:'1234',url:'https://www.sparkasse.de',block:'116 116'},{id:'fzacc2',name:'Bargeld',type:'cash',cur:'EUR',start:0}]);W.save();W.fz.banks();W.R('home')});await p.waitForTimeout(500);
 check('home: «Finanzen» in place of «Banken»',await T(()=>!!document.querySelector('.dhgrid .dht[data-to=fzm]')&&!document.querySelector('.dhgrid .dht[data-act=dhbank]')));
 const bk=await T(()=>{const it=window.__T.bsv.D().items.find(x=>x.n==='Sparkasse ТЕСТ');return it&&{n:it.nums.map(z=>z.t+'='+z.v).join('|'),l:it.links.map(z=>z.u).join('|'),cash:window.__T.bsv.D().items.some(x=>/Bargeld/.test(x.n))}});
 check('a bank becomes a card in «Behörden & Dienste» (IBAN, BIC, card, online banking, block number)',!!bk&&/IBAN=DE89 3704 0044 0532 0130 00/.test(bk.n)&&/BIC=COBADEFFXXX/.test(bk.n)&&/•• 1234/.test(bk.n)&&/sparkasse\.de/.test(bk.l)&&/tel:116116/.test(bk.l)&&!bk.cash,JSON.stringify(bk));
 await T(()=>window.__T.fz.banks());check('…only once',await T(()=>window.__T.bsv.D().items.filter(x=>x.n==='Sparkasse ТЕСТ').length===1));
 check('the bank data itself stays',await T(()=>window.__T.g().fin.accounts.some(a=>a.id==='fzacc1'&&a.iban)));
 await clk('.dhgrid .dht[data-to=fzm]',500);check('the tile opens the Steuer-Mappe',await rt()==='fzm'&&await T(()=>/Steuer-Mappe|Налоговая папка|Steuererklärung|Декларация/.test(document.querySelector('.screen').innerText)));
 check('amounts and categories are read',await T(()=>{const F=window.__T.fz;return F.cents('1.234,56')===123456&&F.cents('12,5')===1250&&F.cents('abc')===null&&F.guess('Brille Fielmann')==='ges'&&F.guess('Maler Rechnung')==='hand'&&F.guess('Kita Beitrag')==='kind'&&F.guess('Spende UNICEF')==='spend'}));
 await clk('[data-act=fzadd]',400);await T(()=>{const t=document.querySelector('[data-fzf=t]');t.value='Zahnarzt Rechnung';t.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-fzf=amt]').value='abc';document.querySelector('[data-fzsave]').click()});await p.waitForTimeout(200);
 check('a receipt needs an amount',await T(()=>!!document.querySelector('[data-fzerr]').textContent));
 check('the category is suggested from the text',await T(()=>document.querySelector('[data-fzc=ges]').classList.contains('on')));
 await T(()=>{document.querySelector('[data-fzf=amt]').value='120,50';document.querySelector('[data-fzf=d]').value=new Date().getFullYear()+'-05-12';document.querySelector('[data-fzsave]').click()});await p.waitForTimeout(500);
 const y0=String(new Date().getFullYear());check('the receipt is in this year\'s folder with its sum',await T(y=>{const L=window.__T.fz.D().y[y]||[];return L.length===1&&L[0].amt===12050&&L[0].cat==='ges'},y0)&&await T(()=>/120,50/.test(document.querySelector('.fzsum').textContent)));
 await clk('[data-act=fzcat][data-k=ges]',400);check('a category shows its receipts and «Gut zu wissen»',await T(()=>/Zahnarzt Rechnung/.test(document.querySelector('.screen').innerText)&&!!document.querySelector('.fztip')));
 await clk('[data-act=fzed]',400);await T(()=>{document.querySelector('[data-fzf=d]').value=(new Date().getFullYear()-1)+'-12-30';document.querySelector('[data-fzsave]').click()});await p.waitForTimeout(500);
 check('changing the date moves it to that year',await T(y=>{const D=window.__T.fz.D().y;return!(D[y]||[]).length&&(D[String(+y-1)]||[]).length===1},y0));
 await T(()=>{navigator.canShare=()=>true;navigator.share=async o=>{window.__fzsh=o.files[0].name+'|'+o.files[0].type+'|'+o.files[0].size}});await T(()=>window.__T.fz.pdf());await p.waitForTimeout(1200);
 check('the year\'s PDF goes to the phone\'s share menu',await T(y=>new RegExp('Steuererklärung '+(+y-1)+'\\.pdf\\|application/pdf\\|\\d{4,}').test(window.__fzsh||''),y0),await T(()=>window.__fzsh));
 await T(()=>{const W=window.__T;W.g().fin.accounts=W.g().fin.accounts.filter(a=>!/^fzacc/.test(a.id));W.bsv.D().items=W.bsv.D().items.filter(x=>x.n!=='Sparkasse ТЕСТ');W.save();W.R('home')});await p.waitForTimeout(300)}
 /* Butler Docs: «Anordnung und Farbe» for Docs (docs/layout-docs.js) */
 where='layout docs';{const rt=()=>T(()=>window.__T.m().route);await T(()=>{const W=window.__T,g=W.g();g.dhOff=0;g.nav6=['home','search','stats','notes'];delete g.dhOrd;delete g.dhHid;delete g.dhBlk;W.save();W.R('ly6')});await p.waitForTimeout(600);
 check('the bar keeps only Docs places (Прогресс → Notizen, old ones replaced by the v50 places)',await T(()=>JSON.stringify(window.__T.g().nav6))==='["home","search","notiz","archive"]',await T(()=>JSON.stringify(window.__T.g().nav6)));
 check('no old quick access, no Butler sections, no «one screen»',await T(()=>{const t=document.querySelector('.screen.ly6').innerText;return!/Schnellzugriff|Быстрый доступ|Meine Bereiche|Мои разделы/.test(t)&&![...document.querySelectorAll('.ly7tg')].some(x=>x.offsetParent)}));
 check('the pool offers only Docs places',await T(()=>[...document.querySelectorAll('.ly6pool [data-k]')].map(b=>b.dataset.k).join(','))==='home,search,notiz,tasks,mycal,archive,letters,bsv,fzm,dsafe,sc9,kar,profile,fristen,butler');
 await T(()=>{const L=window.__T.L;L.ly6sel({i:3});L.ly6put({k:'bsv'})});await p.waitForTimeout(300);await T(()=>window.__T.R('home'));await p.waitForTimeout(400);
 check('«Behörden» can be put into the bottom bar and opens',await T(()=>!!document.querySelector('nav.nav [data-k=bsv]'))&&await T(()=>{document.querySelector('nav.nav [data-k=bsv]').click();return 1})&&(await p.waitForTimeout(300),await rt())==='bsv');
 await T(()=>{const L=window.__T.L;L.lydhide({k:'life'});L.lydmv({k:'fin',d:'-1'});window.__T.g().dhBlk={quick:1};window.__T.R('home')});await p.waitForTimeout(400);
 check('home follows: tile hidden, order changed, block off',await T(()=>{const k=[...document.querySelectorAll('.dhgrid .dht')].map(b=>b.innerText.split('\n')[0]);return!document.querySelector('.dhgrid .dht[data-to=life]')&&k.indexOf(window.__T.g().lang==='ru'?'Финансы':'Finanzen')<k.findIndex(t=>/Ведомства|Behörden/.test(t))&&!document.querySelector('.dhq')}));
 await T(()=>window.__T.L.lydreset());await p.waitForTimeout(300);check('reset brings everything back (bar of v50: Start · Dokumente · Fristen · Butler)',await T(()=>{const g=window.__T.g();return JSON.stringify(g.nav6)==='["home","archive","fristen","butler"]'&&!g.dhOrd&&!g.dhHid&&!g.dhBlk}));await T(()=>window.__T.R('home'))}
 /* Finanzen stage 2 (docs/finanzen2.js): Verträge & Kosten, Arbeit & Karriere */
 where='finanzen 2';{const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||400)};
 await T(()=>{const W=window.__T,K=W.Ke().items,y=new Date().getFullYear(),s=new Date();s.setDate(s.getDate()+40);const md=String(s.getMonth()+1).padStart(2,'0')+'-'+String(s.getDate()).padStart(2,'0');
  K.push({id:'krc1',type:'ins',co:'KfzТЕСТ',title:'Kfz',cat:'ins_car',start:(y-3)+'-'+md,per:'y',prices:[{from:(y-3)+'-01-01',amt:69600,per:'y'}],noticeM:1,files:[],pages:[],ts:1});
  K.push({id:'krc2',type:'ins',co:'HaftA',cat:'ins_liab',start:'2021-03-01',per:'y',prices:[{from:'2021-03-01',amt:8900,per:'y'}],files:[],pages:[],ts:1});
  K.push({id:'krc3',type:'ins',co:'HaftB',cat:'ins_liab',start:'2023-05-01',per:'m',prices:[{from:'2023-05-01',amt:650,per:'m'}],files:[],pages:[],ts:1});
  K.push({id:'krc4',type:'ins',co:'StromТЕСТ',cat:'energy',start:'2024-01-01',per:'m',prices:[],files:[],pages:[],ts:1});
  K.push({id:'krd1',title:'Arbeitszeugnis ТЕСТ AG',party:'ТЕСТ AG',files:[],pages:[],ts:2});W.fz.D().tab='kost';delete W.g().kar;W.save();W.R('fzm')});await p.waitForTimeout(600);
 const kt=await T(()=>document.querySelector('.screen').innerText);
 check('«Verträge & Kosten»: per month and per year from the contracts',/Verträge|Договоры/.test(kt)&&/Versicherungen|Страховки/.test(kt)&&/Monat|мес/.test(kt)&&/\d+,\d\d\s*€/.test(kt),kt.slice(0,500));
 check('…notice soon, double contracts, missing amounts',await T(()=>[...document.querySelectorAll('.valist .varow')].some(b=>/KfzТЕСТ/.test(b.textContent)&&/kündbar bis|расторгнуть до/.test(b.textContent)))&&/2/.test(await T(()=>[...document.querySelectorAll('.vawarn')][0]?.innerText||''))&&/StromТЕСТ/.test(await T(()=>[...document.querySelectorAll('.vawarn')].map(x=>x.innerText).join('|'))));
 await clk('.fzc[data-act=insopen][data-id=krc1]',500);check('a contract opens its own card',await rt()==='insedit'||await rt()==='ins'||await T(()=>window.__T.m().insid==='krc1'),await rt());
 await T(()=>{window.__T.fz.D().tab='stm';window.__T.R('fzm')});await p.waitForTimeout(400);check('the Steuer-Mappe tab is still there',await T(()=>!!document.querySelector('.fzsum')&&!!document.querySelector('[data-act=fzcat]')));
 /* Arbeit & Karriere */
 await T(()=>window.__T.R('home'));await p.waitForTimeout(400);await clk('.dhgrid .dht[data-to=kar]',500);check('the 9th tile opens «Arbeit & Business»',await rt()==='kar');
 await clk('[data-act=krjobed]',400);await T(()=>{document.querySelector('[data-ksave]').click()});await p.waitForTimeout(200);check('an employer needs a name',await T(()=>!!document.querySelector('[data-kerr]').textContent));
 await T(()=>{const f=(k,v)=>{document.querySelector(`[data-kf=${k}]`).value=v};f('co','ТЕСТ AG');f('role','Techniker');f('from','2015-08');f('to','2021-02');document.querySelector('[data-ksave]').click()});await p.waitForTimeout(500);
 check('saving opens the employer',await rt()==='karj'&&await T(()=>/08\/2015 – 02\/2021/.test(document.querySelector('.screen').innerText)));
 await clk('[data-act=krslot][data-k=zeugnis]',400);check('a place «Arbeitszeugnis» offers scan, file and fitting documents (v30)',await T(()=>!!document.querySelector('.kradd [data-ko=cam]')&&!!document.querySelector('.kradd [data-ko=file]')&&/passt|подходит|fits/.test(document.querySelector('.kradd [data-kh=krd1]')?.innerText||'')));
 await T(()=>document.querySelector('[data-kh=krd1]').click());await p.waitForTimeout(400);check('…one tap links it to the place, no copy',await T(()=>{const j=window.__T.g().kar.jobs[0];return j.dk&&j.dk.krd1==='zeugnis'&&window.__T.Ke().items.filter(d=>d.id==='krd1').length===1&&/✓/.test(document.querySelector('[data-act=krslot][data-k=zeugnis]').innerText)}));
 await clk('[data-act=krproj]',400);await T(()=>{const f=(k,v)=>{document.querySelector(`[data-pf=${k}]`).value=v};f('t','Halle 4');f('y','2019');f('what','Umbau');f('res','12 % unter Budget');document.querySelector('[data-psave]').click()});await p.waitForTimeout(400);
 check('a project with its result',await T(()=>/Halle 4 \(2019\)/.test(document.querySelector('.screen').innerText)&&/12 % unter Budget/.test(document.querySelector('.screen').innerText)));
 await T(()=>document.querySelector('.screen > .sub-hdr > button:first-child').click());await p.waitForTimeout(400);check('back goes to the list of employers',await rt()==='kar');
 await T(()=>{navigator.canShare=()=>true;navigator.share=async o=>{window.__krsh=o.files[0].name+'|'+o.files[0].size}});await clk('[data-act=krmappe]',500);check('Bewerbungsmappe lets one choose (CV ticked)',await T(()=>!!document.querySelector('[data-km=cv]:checked')));await clk('[data-mgo]',1500);check('…and makes one PDF',await T(()=>/\.pdf\|\d{4,}/.test(window.__krsh||'')),await T(()=>window.__krsh));
 await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>!/^kr/.test(d.id));delete W.g().kar;W.save();W.R('home')});await p.waitForTimeout(300)}
 /* v23 no doubles: Behörden, Karriere, documents */
 where='no doubles';{const rt=()=>T(()=>window.__T.m().route);
 const r1=await T(()=>{const o=window.__T.bsv.D();o.items.push({id:'ndf1',n:'Finanzamt ТЕСТ-Mitte',e:'🏛️',grp:'',who:[],tel:'030 1111 222',mail:'post@fa-test.de',addr:'',hrs:'',term:'',links:[],nums:[],ts:1});window.__T.save();
  const S=window.__ndSame;return [S({n:'FA',mail:'POST@fa-test.de ',links:[]})?.w,S({n:'Hotline',tel:'+49 30 1111222',links:[]})?.w,S({n:'Finanzamt ТЕСТ-Mitte',links:[]})?.w,S({n:'Finanzamt Neukölln',links:[]})]});
 check('same e-mail / phone / name find the card that is already there',r1[0]==='wM'&&r1[1]==='wT'&&r1[2]==='wN',JSON.stringify(r1));
 check('…a different Finanzamt is not taken for the same one',r1[3]==null,JSON.stringify(r1));
 const r2=await T(()=>{const it=window.__T.bsv.D().items.find(x=>x.id==='ndf1');window.__ndMerge(it,{tel:'030 999',mail:'',links:[{t:'Portal',u:'https://fa-test.de'}],nums:[{t:'StNr',v:'12/345'}]});return [it.tel,it.links.length,it.nums.length,(it.links||[]).some(l=>/tel:030999/.test(l.u))]});
 check('«add to the card» keeps both numbers and adds links and numbers',r2[0]==='030 1111 222'&&r2[1]===2&&r2[2]===1&&r2[3],JSON.stringify(r2));
 await T(()=>{const W=window.__T;W.bsv.D().items=W.bsv.D().items.filter(x=>x.id!=='ndf1');W.g().kar={jobs:[{id:'ndj',co:'ТЕСТ GmbH',from:'2015-01',to:'2016-01',docs:[],proj:[]}]};W.save();W.R('kar')});await p.waitForTimeout(300);
 await T(()=>document.querySelector('[data-act=krjobed]').click());await p.waitForTimeout(300);
 await T(()=>{document.querySelector('[data-kf=co]').value='ТЕСТ';document.querySelector('[data-ksave]').click()});await p.waitForTimeout(300);
 check('the same employer again asks first',await T(()=>!!document.querySelector('.krdup')&&window.__T.g().kar.jobs.length===1));
 await T(()=>document.querySelector('[data-kdn]').click());await p.waitForTimeout(400);check('…«I worked there again» makes a second entry',await T(()=>window.__T.g().kar.jobs.length===2)&&await rt()==='karj');
 await T(()=>{const W=window.__T;delete W.g().kar;const K=W.Ke().items;K.push({id:'ndd1',title:'Mietvertrag ТЕСТ',files:[],pages:[],ts:Date.now()-5e3});W.save();K.push({id:'ndd2',title:'Mietvertrag – ТЕСТ (Kopie)',files:[],pages:[],ts:Date.now()});W.save()});await p.waitForTimeout(300);
 check('a second copy of a document is pointed out',await T(()=>!!document.querySelector('.ndbar [data-id=ndd1]')));
 await T(()=>document.querySelector('.ndbar [data-ndk]').click());await p.waitForTimeout(200);check('…«keep both» closes it and remembers',await T(()=>!document.querySelector('.ndbar')&&window.__T.Ke().items.find(d=>d.id==='ndd2').ndOk===1));
 await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>!/^ndd/.test(d.id));W.save();W.R('home')});await p.waitForTimeout(300)}
 /* v24: the page follows the real screen height (bottom bar never below the edge); quick-action words are not cut */
 where='steady bottom';{const vp=p.viewportSize();await T(()=>window.__T.R('home'));await p.waitForTimeout(300);
 await p.setViewportSize({width:vp.width,height:vp.height-70});await p.waitForTimeout(800);
 check('a shorter screen makes the page shorter too (bottom bar stays on screen)',await T(()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ssvh'))===innerHeight));
 await p.setViewportSize(vp);await p.waitForTimeout(800);check('…and back to full height',await T(()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ssvh'))===innerHeight));
 check('quick-action labels fit without cutting a word',await T(()=>[...document.querySelectorAll('.dhqr span')].every(x=>x.scrollWidth<=x.clientWidth+1)))}
 /* v27: backup reminder on home */
 where='backup reminder';{await T(()=>{const W=window.__T,G=W.g();G.bkLast=Date.now()-40*864e5;delete G.bkrHide;W.Ke().items.push({id:'bkd1',title:'ТЕСТ Ausweis',files:[],pages:[],ts:Date.now()-9*864e5});W.save();W.R('home')});await p.waitForTimeout(500);
 check('an old backup (40 days) is reminded on home',await T(()=>/40/.test(document.querySelector('.bkrcard')?.innerText||'')&&!!document.querySelector('.bkrcard [data-act=bkrgo]')));
 await T(()=>document.querySelector('.bkrcard [data-act=bkrlater]').click());await p.waitForTimeout(400);check('«Später» hides it for a week',await T(()=>!document.querySelector('.bkrcard')&&!!window.__T.g().bkrHide));
 await T(()=>{const W=window.__T,G=W.g();delete G.bkrHide;G.bkLast=Date.now()-3*864e5;W.save();W.R('home')});await p.waitForTimeout(400);check('a fresh backup shows no reminder',await T(()=>!document.querySelector('.bkrcard')));
 await T(()=>{const W=window.__T,G=W.g();delete G.bkLast;W.save();W.R('home')});await p.waitForTimeout(400);check('no backup at all, documents older than 2 days → reminder',await T(()=>!!document.querySelector('.bkrcard')));
 await T(()=>{const W=window.__T,G=W.g();G.bkLast=Date.now();W.Ke().items=W.Ke().items.filter(d=>d.id!=='bkd1');W.save();W.R('home')});await p.waitForTimeout(300)}
 /* v28: reliability — check a backup, readable update bar, one error report */
 where='reliability';{await T(()=>{window.__T.R('profile')});await p.waitForTimeout(600);
 check('«Sicherung prüfen» sits next to «Sicherung erstellen»',await T(()=>!!document.querySelector('.st53 [data-act=rlcheck]')));
 const ra=await T(()=>{const G=JSON.parse(JSON.stringify(window.__T.g()));G.v=1;G.arc={items:[{id:'r1',title:'Pass',pages:[{id:'p1'},{id:'p2'}],files:[]},{id:'r2',type:'ins',co:'X'}]};G._ph={p1:'data:image/jpeg;base64,'+'A'.repeat(200)};G.bsv={items:[{},{}]};G.events=[{},{},{}];G.vault={enc:'xyz'};
  const r=window.__rlA(G),ok=window.__rlA(Object.assign({},G,{_ph:{p1:G._ph.p1,p2:G._ph.p1}})),bad=window.__rlA({x:1});return [r.docs,r.ctr,r.ph,r.miss,r.bsv,r.ev,r.vault,ok.miss,bad.bad]});
 check('a backup is counted: documents, contracts, photos, Behörden, Termine, Tresor',ra[0]===1&&ra[1]===1&&ra[2]===1&&ra[4]===2&&ra[5]===3&&ra[6]==='enc',JSON.stringify(ra));
 check('…a missing photo is found, a complete one is fine, a foreign file is refused',ra[3]===1&&ra[7]===0&&ra[8]===1,JSON.stringify(ra));
 await T(()=>{const G=JSON.parse(JSON.stringify(window.__T.g()));G.v=1;G._ph={};window.__rlOpen(JSON.stringify(G),'silentium-test.json')});await p.waitForTimeout(400);
 check('the result says «nur geprüft» and changes nothing',await T(()=>!!document.querySelector('.dtsheet .rlres')&&/geprüft|проверено|checked/i.test(document.querySelector('.dtsheet').innerText)));await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));
 await T(()=>window.__rlOpen('not json','x.json'));await p.waitForTimeout(300);check('a broken file is said plainly',await T(()=>!!document.querySelector('.dtsheet .rlres.bad')));await T(()=>document.querySelector('.dtsheet [data-kgo=st53bk]').click());await p.waitForTimeout(400);await p.waitForTimeout(1800);check('…its «Neue Sicherung speichern» really starts a backup (v31: taps inside sheets; v55: with the stored password, no question)',await T(()=>new Promise(res=>{const r=indexedDB.open('bdocs-core',1);r.onsuccess=()=>{try{const q=r.result.transaction('kv').objectStore('kv').get('K');q.onsuccess=()=>res(!!q.result&&q.result.enc===true&&Date.now()-q.result.ts<20000);q.onerror=()=>res(false)}catch{res(false)}};r.onerror=()=>res(false)})));await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));
 check('only one «report» button in the profile',await T(()=>!document.querySelector('.screen .td9rep')&&!!document.querySelector('[data-act=st1rep]')));
 await T(()=>document.querySelector('[data-act=st1rep]').click());await p.waitForTimeout(400);
 check('the error report shows version, screen and backup — and opens the own mail, share or copy',await T(()=>{const s=document.querySelector('.dtsheet');return!!s&&/Butler Docs · \S+ \d+/.test(s.querySelector('.rlpre').innerText)&&!!s.querySelector('[data-rr=mail]')&&!!s.querySelector('[data-rr=share]')}));
 await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));
 const ub=await T(()=>{const d=document.createElement('div');d.className='upbar';d.innerHTML='<span><b>Neu</b><small>x</small></span>';document.body.appendChild(d);const c=getComputedStyle(d.querySelector('b')).color,r=d.getBoundingClientRect();d.remove();return [c,Math.round(r.bottom),innerHeight]});
 check('the update bar text is readable (light on dark) and sits above the bottom bar',/255, 255, 255/.test(ub[0])&&ub[1]<ub[2]-80,JSON.stringify(ub));
 await T(()=>window.__T.R('home'));await p.waitForTimeout(300)}
 /* v29: move to a new phone */
 where='move phone';{await T(()=>window.__T.R('profile'));await p.waitForTimeout(500);
 check('profile has «Auf neues Telefon umziehen» with save + share link',await T(()=>{const c=document.querySelector('.mvcard');return!!c&&!!c.querySelector('[data-act=st53bk]')&&!!c.querySelector('[data-act=mvlink]')&&c.querySelectorAll('.mvst').length===3}));
 await T(()=>{const d=document.createElement('div');d.className='tbset';d.id='mvtest';d.innerHTML='<div class="tbcard"><button class="tbgo">Beginnen</button></div>';document.body.appendChild(d)});await p.waitForTimeout(300);
 check('the first screen of a new phone offers «Vom alten Telefon übernehmen»',await T(()=>!!document.querySelector('#mvtest .mvbtn')));await T(()=>document.getElementById('mvtest').remove());
 await T(()=>{sessionStorage.setItem('bdocs-mvjust',String(Date.now()));window.__T.R('home')});await p.waitForTimeout(900);
 check('after a move «Willkommen zurück» shows what came over',await T(()=>{const w=document.querySelector('.mvwel');return!!w&&/\d/.test(w.innerText)&&!!w.querySelector('[data-mv]')}));
 check('…and it is shown only once',await T(()=>!sessionStorage.getItem('bdocs-mvjust')));
 const k=await T(()=>document.querySelector('.mvwel [data-mv]').dataset.mv);
 if(k==='pw'){await T(()=>document.querySelector('.mvwel [data-mv]').click());await p.waitForTimeout(800);check('«Passwort festlegen» opens the password setting right away',await T(()=>!!document.getElementById('f-pw')));await T(()=>{const W=window.__T;W.m().sheet=null;W.v()})}
 else{await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));check('with a lock the move offers Face ID',k==='face')}
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());window.__T.R('home')});await p.waitForTimeout(300)}
 /* v30: Karriere — dates, education, recognition reminder */
 where='karriere 2';{await T(()=>{const W=window.__T;W.g().kar={jobs:[],edu:[]};W.save();W.R('kar')});await p.waitForTimeout(400);
 await T(()=>document.querySelector('[data-act=krjobed]').click());await p.waitForTimeout(300);
 await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-kf=co]').value='ТЕСТ GmbH';s.querySelector('[data-kf=from]').value='13.2020';s.querySelector('[data-ksave]').click()});await p.waitForTimeout(300);
 check('a wrong month is refused with a hint (MM.JJJJ)',await T(()=>/MM|ММ/.test(document.querySelector('[data-kerr]').textContent)&&window.__T.g().kar.jobs.length===0));
 await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-kf=from]').value='2.2020';s.querySelector('[data-kf=to]').value='';s.querySelector('[data-ksave]').click()});await p.waitForTimeout(400);
 check('«2.2020» is stored as February 2020',await T(()=>(window.__T.g().kar.jobs[0]||{}).from==='2020-02'));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());const W=window.__T;W.g().kar.tab='edu';W.save();W.R('kar')});await p.waitForTimeout(400);
 await T(()=>document.querySelector('[data-act=kredu]').click());await p.waitForTimeout(300);
 await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-ef=t]').value='Attestat ТЕСТ';s.querySelector('[data-ef=land]').value='Russland';const a=s.querySelector('[data-ef=an]');a.value='req';a.onchange();s.querySelector('[data-ef=anDue]').value='2031-01-15';s.querySelector('[data-esave]').click()});await p.waitForTimeout(500);
 check('a qualification with «Anerkennung beantragt» is listed with its date',await T(()=>/Attestat ТЕСТ/.test(document.querySelector('.screen').innerText)&&!!document.querySelector('.kred .krpill.wait')));
 check('…and a reminder task is made once',await T(()=>(window.__T.g().tasks||[]).filter(t=>/Attestat ТЕСТ/.test(t.t)&&t.due==='2031-01-15').length===1));
 check('…the sheet stays open to add its pages',await T(()=>!!document.querySelector('.dtsheet [data-eadd]')));
 await T(()=>{const s=document.querySelector('.dtsheet');const a=s.querySelector('[data-ef=an]');a.value='ok';a.onchange();s.querySelector('[data-esave]').click()});await p.waitForTimeout(400);
 check('«anerkannt» removes the open reminder',await T(()=>!(window.__T.g().tasks||[]).some(t=>/Attestat ТЕСТ/.test(t.t)&&!t.done)));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(s=>s.remove());const W=window.__T;delete W.g().kar;W.save();W.R('home')});await p.waitForTimeout(300)}
 /* v31: Zeugnissprache, contract deadlines, self-check, tidy profile */
 where='karriere 3';{const rt=()=>T(()=>window.__T.m().route);
 const z=await T(()=>{const a=window.__krZs('Er erledigte seine Aufgaben stets zu unserer vollsten Zufriedenheit. Sein Verhalten war stets vorbildlich. Wir bedauern sein Ausscheiden und wünschen ihm alles Gute.'),b=window.__krZs('Sie erledigte die Aufgaben zu unserer Zufriedenheit.');return [a.hit.map(h=>h[1]).join(','),a.end,b.hit.map(h=>h[1]).join(','),b.end]});
 check('Zeugnis phrases are read with the right grade (longest phrase first)',z[0]==='1,1'&&z[1]===true&&z[2]==='4'&&z[3]===false,JSON.stringify(z));
 const f=new Date();f.setMonth(f.getMonth()+2);const end=((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(f));
 const tk=await T(end=>{const W=window.__T;W.g().kar={jobs:[{id:'kj3',co:'ТЕСТ3 GmbH',from:'2025-01',to:end.slice(0,7),docs:['kd3'],dk:{kd3:'zeugnis'},proj:[]}]};W.Ke().items.push({id:'kd3',title:'Zeugnis ТЕСТ3',files:[],pages:[],ts:1});
  const j=W.g().kar.jobs[0];j.end=end;W.g().tasks=W.g().tasks||[];window.__krTasks(j);window.__krTasks(j);W.save();const T2=W.g().tasks.filter(t=>/ТЕСТ3/.test(t.t));return [T2.length,T2[0]&&T2[0].due]},end);
 check('a fixed-term end less than 3 months away gives ONE task «arbeitsuchend melden» due today',tk[0]===1&&tk[1]===((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date())),JSON.stringify(tk));
 await T(()=>{window.__T.R('karj');});await T(()=>{const W=window.__T;W.R('kar')});await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=kropen]').click());await p.waitForTimeout(400);
 check('the employer shows «Fristen aus dem Vertrag» with the warning',await T(()=>!!document.querySelector('.krfr .krfl.warn')));
 await T(()=>document.querySelector('[data-act=krslot][data-k=zeugnis]').click());await p.waitForTimeout(400);await T(()=>document.querySelector('[data-kgo=krzs]').click());await p.waitForTimeout(500);
 check('«Zeugnissprache verstehen» opens with the usual phrases',await T(()=>document.querySelectorAll('.dtsheet .krzs').length>=6));
 await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));await T(()=>document.querySelector('[data-act=krslot][data-k=zeugnis]').click());await p.waitForTimeout(400);
 await T(()=>document.querySelector('.dtsheet [data-kgo=dzopen]').click());await p.waitForTimeout(600);check('a paper in the place opens the document',await rt()!=='karj'&&!(await T(()=>!!document.querySelector('.dtsheet .krdr'))),await rt());
 await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>d.id!=='kd3');W.g().tasks=(W.g().tasks||[]).filter(t=>!/ТЕСТ3/.test(t.t));delete W.g().kar;W.save();W.R('home')});await p.waitForTimeout(300);
 const sc=await T(async()=>{const r=await window.__tdRun();return r&&Array.isArray(r.is)?r.is.map(x=>x[0]).join(','):'x'});check('the self-check runs and reports only real problems',sc!=='x'&&!/write|idb|miss/.test(sc),sc);
 await T(()=>window.__T.R('profile'));await p.waitForTimeout(500);
 check('the profile shows the self-check with «Jetzt prüfen»',await T(()=>!!document.querySelector('[data-act=tdrun]')&&!!document.querySelector('.tdline')));
 check('Butler leftovers are not shown in the profile (Baukasten, Spiegel, Tarife, Protokoll, Startbildschirm, Geschwindigkeit)',await T(()=>['[data-to=bd8]','[data-to=mirror]','[data-act=plopen]','[data-act=cmdlog]','[data-act=sheet][data-s=start]','[data-act=sp8]'].every(q=>{const e=document.querySelector('.screen '+q);return!e||!e.offsetParent})));
 await T(()=>window.__T.R('home'));await p.waitForTimeout(300)}
 /* v32: one place for contracts */
 where='one place contracts';{const rt=()=>T(()=>window.__T.m().route);await T(()=>window.__T.R('archive'));await p.waitForTimeout(500);
 check('«Dokumente» has no «Versicherungen» switch any more',await T(()=>!document.querySelector('.screen .dctabs')&&!!document.querySelector('.screen [data-act=fzkost]')));
 await T(()=>document.querySelector('.screen [data-act=fzkost]').click());await p.waitForTimeout(500);
 check('…its row opens «Finanzen → Verträge & Kosten»',await rt()==='fzm'&&await T(()=>window.__T.fz.D().tab==='kost'));
 await T(()=>{const W=window.__T;W.m().dcTab='ins';W.R('archive')});await p.waitForTimeout(600);check('an old way to the insurance list lands in Finanzen',await rt()==='fzm');
 await T(()=>{window.__T.fz.D().tab='stm';window.__T.R('home')});await p.waitForTimeout(300)}
 /* v33: Notizen instead of Aufgaben */
 where='notizen';{const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||350)};
 await T(()=>{window.__T.g().nav6=['home','search','notiz','profile'];window.__T.R('home')});await p.waitForTimeout(400);
 check('the bottom bar has «Notizen» in place of «Aufgaben»',await T(()=>!!document.querySelector('.nav [data-k=notiz]')&&!document.querySelector('.nav [data-k=tasks]')));
 await clk('.nav [data-k=notiz]',500);check('«Notizen» opens with quick actions, lists and folders',await rt()==='notiz'&&await T(()=>document.querySelectorAll('.nzqqa button').length===4&&document.querySelectorAll('.nzqli').length===6&&document.querySelectorAll('.nzqgrid .nzqf').length>=3));
 await clk('.nzqqa [data-act=nzqnew]',500);check('«Neue Notiz» opens an empty note',await rt()==='nzed');
 await T(()=>{const t=document.querySelector('.nzqtt');t.value='ТЕСТ Projekt';t.dispatchEvent(new Event('input',{bubbles:true}))});
 await clk('[data-act=nzqckadd]',300);await T(()=>{const x=document.querySelector('.nzqct');x.value='Punkt A';x.dispatchEvent(new Event('input',{bubbles:true}))});
 await clk('[data-act=nzqckadd]',300);await T(()=>{const x=document.querySelectorAll('.nzqct')[1];x.value='Punkt B';x.dispatchEvent(new Event('input',{bubbles:true}))});
 await T(()=>{const b=document.querySelector('.nzqbody');b.value='• eins\n• zwei';b.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(900);
 const n1=await T(()=>{const n=window.__T.g().notes.find(n=>/^ТЕСТ Projekt/.test(n.text||''));return n&&[n.text,n.ck.map(c=>c.t).join('|')]});
 check('title is the first line, points and text are kept (core stays compatible)',!!n1&&n1[0]==='ТЕСТ Projekt\n• eins\n• zwei'&&n1[1]==='Punkt A|Punkt B',JSON.stringify(n1));
 await T(()=>document.querySelectorAll('[data-act=nzqdue]')[1].click());await p.waitForTimeout(300);await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-dd]').value='2031-03-03';s.querySelector('[data-ds]').click()});await p.waitForTimeout(400);
 const tk=await T(()=>(window.__T.g().tasks||[]).filter(t=>/Punkt B · ТЕСТ Projekt/.test(t.t)).map(t=>t.due+'|'+t.done));check('a point with a date becomes ONE task (calendar, iPhone export, badge)',tk.length===1&&tk[0]==='2031-03-03|false',JSON.stringify(tk));
 await T(()=>{const t=window.__T.g().tasks.find(t=>/Punkt B · ТЕСТ/.test(t.t));t.done=true;window.__T.save();window.__T.v()});await p.waitForTimeout(400);
 check('ticked in the calendar → ticked in the note',await T(()=>window.__T.g().notes.find(n=>/^ТЕСТ Projekt/.test(n.text)).ck[1].done===true));
 await clk('[data-act=nzqfpick]',300);await clk('.dtsheet [data-fp=projekte]',400);check('the note goes into a folder',await T(()=>window.__T.g().notes.find(n=>/^ТЕСТ Projekt/.test(n.text)).fld==='projekte'));
 await T(()=>{const W=window.__T;W.g().kar={jobs:[{id:'nzj',co:'ТЕСТ Firma',docs:[],proj:[]}]};W.save()});
 await clk('[data-act=nzqlk]',300);await clk('.dtsheet [data-lk=job][data-id=nzj]',400);check('a note can be linked to an employer',await T(()=>/ТЕСТ Firma/.test(document.querySelector('.nzqlk')?.innerText||'')));
 await T(()=>{window.__T.R('kar')});await p.waitForTimeout(300);await clk('[data-act=kropen]',500);check('…and the employer shows that note',await T(()=>[...document.querySelectorAll('.nzqn')].some(b=>/ТЕСТ Projekt/.test(b.innerText))));
 await clk('.nzqn',500);check('…a tap opens it',await rt()==='nzed');
 await T(()=>window.__T.R('notiz'));await p.waitForTimeout(300);await clk('[data-act=nzqlist][data-f=open]',400);
 check('«Offene Punkte» lists the open point and the old tasks',await T(()=>/Punkt A/.test(document.querySelector('.screen').innerText)));
 await T(()=>window.__T.R('notiz'));await p.waitForTimeout(300);await clk('[data-act=nzqlist][data-f=all]',400);
 await T(()=>{const f=document.querySelector('.nzqfind');f.value='zwei';f.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(700);check('search finds notes by their text',await T(()=>document.querySelectorAll('.nzqn').length===1));
 await T(()=>{const W=window.__T;W.R('search')});await p.waitForTimeout(400);await T(()=>{const q=document.querySelector('.screen input[type=search],.screen input');if(q){q.value='zwei';q.dispatchEvent(new Event('input',{bubbles:true}))}});await p.waitForTimeout(900);
 const sr=await T(()=>!!document.querySelector('.screen [data-act=nzqopen]'));check('the app search finds the note and opens it in Notizen',sr);if(sr){await clk('.screen [data-act=nzqopen]',500)}else{await T(()=>window.__T.R('nzlist'));await p.waitForTimeout(300);await clk('.nzqn',500)}
 await clk('[data-act=nzqmenu]',300);await clk('.dtsheet [data-mm=trash]',600);
 check('«In den Papierkorb» with undo',await T(()=>!!document.querySelector('.nzqundo')&&!!window.__T.g().notes.find(n=>/^ТЕСТ Projekt/.test(n.text)).del));
 check('…its dated point leaves the calendar',await T(()=>!(window.__T.g().tasks||[]).some(t=>/ТЕСТ Projekt/.test(t.t))));
 await T(()=>document.querySelector('.nzqundo [data-u]').click());await p.waitForTimeout(300);check('…undo brings it back',await T(()=>!window.__T.g().notes.find(n=>/^ТЕСТ Projekt/.test(n.text)).del));
 await T(()=>window.__T.R('nzord'));await p.waitForTimeout(300);await clk('.nzqf.add',300);
 await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-fn]').value='ТЕСТ Ordner';s.querySelector('[data-em="🏠"]').click();s.querySelector('[data-fs]').click()});await p.waitForTimeout(400);
 check('a new folder with its own symbol',await T(()=>window.__T.g().nzqF.some(f=>f.n==='ТЕСТ Ordner'&&f.e==='🏠')&&/ТЕСТ Ordner/.test(document.querySelector('.screen').innerText)));
 await T(()=>window.__T.R('notiz'));await p.waitForTimeout(300);await clk('.nzqqa [data-act=nzqnew]',400);await T(()=>window.__T.R('notiz'));await p.waitForTimeout(400);
 check('an empty new note is not kept',await T(()=>!window.__T.g().notes.some(n=>n.u&&!String(n.text||'').trim()&&!(n.ck||[]).length)),await T(()=>JSON.stringify(window.__T.g().notes.filter(n=>!String(n.text||'').trim()).map(n=>[n.id,n.d,Object.keys(n)]))));
 await T(()=>{const W=window.__T,G=W.g();G.notes=G.notes.filter(n=>!/ТЕСТ/.test(n.text||''));G.tasks=(G.tasks||[]).filter(t=>!/ТЕСТ/.test(t.t||''));G.nzqF=G.nzqF.filter(f=>f.n!=='ТЕСТ Ordner');delete G.kar;W.save();W.R('home')});await p.waitForTimeout(300)}
 /* v35: Testament & Vorsorge; ▦ Weitere without the duplicates */
 where='vorsorge';{const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||350)};
 await T(()=>window.__T.R('dall'));await p.waitForTimeout(400);check('«Weitere» has no «Rechtliche Dokumente»; «Kontakte» appears once',await T(()=>!document.querySelector('.odall [data-v=law]')&&document.querySelectorAll('.odall [data-to=people]').length===1));
 await T(()=>{const W=window.__T;W.Ke().items.push({id:'vs1',title:'Mein Testament ТЕСТ',dtype:'will',files:[],pages:[],ts:Date.now()});delete W.g().vors;W.save();W.R('dnach')});await p.waitForTimeout(400);
 check('Nachlass opens «Testament & Vorsorge» with what is there',await T(()=>{const b=document.querySelector('.screen [data-to=dvors]');return!!b&&/1 von 5|1 из 5|1 of 5/.test(b.innerText)}));
 await clk('.screen [data-to=dvors]',500);check('five places, a Testament already there is found by itself',await rt()==='dvors'&&await T(()=>document.querySelectorAll('[data-act=vsgslot]').length===5&&document.querySelector('[data-act=vsgslot][data-k=test]').classList.contains('ok')));
 await clk('[data-act=vsgslot][data-k=test]',400);await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-vq]').click();s.querySelector('[data-vw]').value='Ehefrau ТЕСТ';s.querySelector('[data-vs]').click()});await p.waitForTimeout(400);
 check('«Wo liegt das Original?» and who is named are kept and shown',await T(()=>{const o=window.__T.g().vors.test;return!!o.orig&&o.who==='Ehefrau ТЕСТ'&&/📍/.test(document.querySelector('[data-k=test]').innerText)}));
 await clk('[data-act=vsgslot][data-k=pv]',400);check('an empty place offers scan, file or an existing document',await T(()=>!!document.querySelector('.kradd [data-ko=cam]')&&!!document.querySelector('.kradd [data-kh=vs1]')));
 await T(()=>document.querySelector('.kradd [data-kh=vs1]').click());await p.waitForTimeout(400);check('…linking it fills the place',await T(()=>window.__T.g().vors.pv.docs.includes('vs1')));
 await T(()=>document.querySelector('.dtsheet [data-vu=vs1]').click());await p.waitForTimeout(400);check('× takes a paper away from a place (it stays in Dokumente)',await T(()=>!window.__T.g().vors.pv.docs.includes('vs1')&&window.__T.g().vors.pv.no.includes('vs1')&&window.__T.Ke().items.some(d=>d.id==='vs1')));
 await T(()=>document.querySelectorAll('.dtsheet').forEach(s=>s.remove()));
 await T(()=>{navigator.canShare=()=>true;navigator.share=async o=>{window.__vssh=o.files[0].name+'|'+o.files[0].size}});await clk('[data-act=vsgpdf]',1500);check('«Übersicht für Angehörige» makes one PDF',await T(()=>/\.pdf\|\d{4,}/.test(window.__vssh||'')),await T(()=>window.__vssh));
 await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>d.id!=='vs1');delete W.g().vors;W.save();W.R('home')});await p.waitForTimeout(300)}
 where='business';{const rt=()=>T(()=>window.__T.m().route);const clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||350)};const S='.dtsheet ';
 await T(()=>{const W=window.__T;delete W.g().bzx;W.g().kar=W.g().kar||{};W.g().kar.tab='job';W.save();W.R('kar')});await p.waitForTimeout(400);
 check('tile is «Arbeit & Business» with three tabs; «Mein Business» shows an intro until switched on',await T(()=>/Arbeit & Business|Работа и бизнес|Work & business/.test(document.querySelector('.screen h2').innerText)&&document.querySelectorAll('.krtabs button').length===3));
 await T(()=>document.querySelector('.krtabs [data-k=biz]').click());await p.waitForTimeout(400);check('the intro has the switch-on button',await T(()=>!!document.querySelector('.bzintro [data-act=bzxon]')));
 await clk('[data-act=bzxon]',600);check('switching on opens the tab and the firm sheet',await T(()=>!document.querySelector('.bzintro')&&!!document.querySelector('.dtsheet [data-ff=n]')));
 await T(()=>{const s=document.querySelector('.dtsheet'),f=(k,v)=>{s.querySelector('[data-ff='+k+']').value=v};f('n','Test Firma ТЕСТ');f('own','Max Muster');f('addr','Weg 1\n12345 Ort');f('stnr','12/345/67890');s.querySelector('[data-fsave]').click()});await p.waitForTimeout(400);
 check('firm card with Kleinunternehmer § 19, Puls and four quick actions',await T(()=>!!document.querySelector('.bzfirm')&&/Test Firma/.test(document.querySelector('.bzfirm').innerText)&&/§ 19/.test(document.querySelector('.bzpill').innerText)&&!!document.querySelector('.bzpuls')&&document.querySelectorAll('.bzqa button').length===6));
 check('money parser takes German and plain numbers',await T(()=>window.__bzx.parse('1.250,50')===125050&&window.__bzx.parse('60')===6000&&window.__bzx.parse('')===null));
 await clk('.bzqa [data-act=bzxinv]',500);check('«Rechnung» opens the editor with an automatic number',await rt()==='bzinv'&&await T(()=>/^RE-\d{4}-001$/.test(document.querySelector('[data-bf=no]').value)));
 await clk('[data-act=bzxpdf]',400);check('without a customer the invoice is not made',await T(()=>/Kunde|клиент|customer/i.test(document.querySelector('.bzerr').innerText)));
 await clk('[data-act=bzxcnew]',400);await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-cf=n]').value='Kunde ТЕСТ';s.querySelector('[data-cf=mail]').value='k@test.de';s.querySelector('[data-csave]').click()});await p.waitForTimeout(400);
 check('a new customer is chosen in the invoice',await T(()=>document.querySelector('[data-bf=cust]').selectedOptions[0].text==='Kunde ТЕСТ'));
 await T(()=>{const q=s=>document.querySelector(s);q('[data-bi="0"][data-bk=t]').value='Arbeit';q('[data-bi="0"][data-bk=q]').value='2';q('[data-bi="0"][data-bk=p]').value='100,00';q('[data-bi="0"][data-bk=p]').dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(200);
 check('the total updates while typing, § 19 note shown',await T(()=>/200,00/.test(document.querySelector('.bztot').innerText)&&/§ 19/.test(document.querySelector('.bznote').innerText)));
 await clk('[data-act=bzxpadd]',300);check('＋ Position adds a row and keeps what was typed',await T(()=>document.querySelectorAll('.bzpos').length===2&&document.querySelector('[data-bi="0"][data-bk=t]').value==='Arbeit'));
 await T(()=>{navigator.canShare=()=>true;navigator.share=async o=>{window.__bzsh=o.files[0].name+'|'+o.files[0].size}});await clk('[data-act=bzxpdf]',1500);
 const iv=await T(()=>{const B=window.__T.g().bzx,v=B.inv[0];return{n:B.inv.length,items:v&&v.items.length,doc:v&&window.__T.Ke().items.filter(d=>d.id===v.docId).map(d=>d.files.length)[0],tk:v&&(window.__T.g().tasks||[]).some(t=>t.id===B.tk['i'+v.id]&&t.due===v.due),sh:window.__bzsh}});
 check('«PDF erstellen» stores the invoice (empty row dropped) and shares one PDF',iv.n===1&&iv.items===1&&/Rechnung RE-\d{4}-001\.pdf\|\d{4,}/.test(iv.sh||''),JSON.stringify(iv));
 check('the PDF is saved ONCE in Dokumente and the unpaid invoice is a task on its due date',iv.doc===1&&iv.tk,JSON.stringify(iv));
 await clk('[data-act=bzxpdf]',1500);check('making the PDF again does not make a second document',await T(()=>window.__T.Ke().items.filter(d=>/Rechnung RE-/.test(d.title||'')).length===1));
 await T(()=>{const q=document.querySelector('[data-bf=paid]');q.value=((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date()))});await clk('[data-act=bzxisave]',400);
 check('«Bezahlt am» counts as income of the year and ends the task',await T(()=>{const B=window.__T.g().bzx,v=B.inv[0],y=+new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,4);return window.__bzx.year(y).inc===20000&&!B.tk['i'+v.id]}));
 check('Regelbesteuerung: net + USt per rate',await T(()=>{const S=window.__bzx.sum({klein:false,items:[{q:1,p:10000,r:19},{q:2,p:1000,r:7}]});return S.net===12000&&S.tv===2040&&S.gross===14040&&S.vat.length===2}));
 check('Steuererklärung deadline is in the future and moved off a weekend',await T(()=>{const e=window.__bzx.est(),d=new Date(e.d+'T12:00:00');return e.d>=((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date()))&&d.getDay()>0&&d.getDay()<6}));
 await clk('[data-act=bzxback]',400);await clk('.bzqa [data-act=bzxexp]',400);await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-ef=amt]').value='12,50';s.querySelector('[data-ef=t]').value='Papier';s.querySelector('[data-esave]').click()});await p.waitForTimeout(400);
 check('a Beleg is an expense of the year; profit = income − expenses',await T(()=>{const y=+new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,4),Y=window.__bzx.year(y);return Y.ex===1250&&Y.gew===18750}));
 check('CSV for the Steuerberater lists invoice and Beleg with sums',await T(()=>{const c=window.__bzx.csv(+new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,4));return/RE-\d{4}-001/.test(c)&&/Papier/.test(c)&&/Gewinn/.test(c)&&c.split('\r\n')[0].split(';').length===11}));
 await clk('.bzqa [data-act=bzxunt]',500);check('«Unterlagen» shows six firm places and the deadlines incl. 8-year retention',await rt()==='bzunt'&&await T(()=>document.querySelectorAll('[data-act=bzxslot]').length===6&&/8/.test(document.querySelector('.bzfrl').innerText)));
 await T(()=>{const W=window.__T;W.Ke().items.push({id:'bz1',title:'Gewerbeanmeldung ТЕСТ',files:[],pages:[],ts:Date.now()});W.save()});await clk('[data-act=bzxslot][data-k=gew]',400);
 await T(()=>document.querySelector('.kradd [data-kh=bz1]').click());await p.waitForTimeout(400);check('a paper is linked to a firm place, not copied',await T(()=>window.__T.g().bzx.dk.bz1==='gew'&&window.__T.Ke().items.filter(d=>/Gewerbeanmeldung ТЕСТ/.test(d.title)).length===1&&document.querySelector('[data-act=bzxslot][data-k=gew]').classList.contains('ok')));
 await T(()=>{const W=window.__T,B=W.g().bzx;W.Ke().items=W.Ke().items.filter(d=>d.id!=='bz1'&&!(B.inv||[]).some(v=>v.docId===d.id));W.g().tasks=(W.g().tasks||[]).filter(t=>!Object.values(B.tk).includes(t.id));delete W.g().bzx;W.g().kar.tab='job';W.save();W.R('home')});await p.waitForTimeout(300)}
 where='steuer-plus';{const S='.dtsheet ',clk=async(sel,w)=>{await T(sel=>document.querySelector(sel).click(),sel);await p.waitForTimeout(w||350)};
 await T(()=>{const W=window.__T,G=W.g();delete G.sqx;G.kar=G.kar||{};G.kar.jobsBak=G.kar.jobs;G.kar.jobs=[{id:'jsq',co:'Firma ТЕСТ',from:'01.2020',to:'',docs:[]}];G.fzmBak=G.fzm;G.fzm={y:{'2026':[{id:'q1',cat:'arb',d:'2026-03-02',amt:24900,t:'Schuhe'}]},cur:'2026'};W.save();W.R('fzm')});await p.waitForTimeout(500);
 check('Steuer-Mappe shows Werbungskosten bar, five rows and «Was fehlt noch»',await T(()=>!!document.querySelector('.sqxwk')&&document.querySelectorAll('.sqxr').length===5&&document.querySelectorAll('.sqxmi').length===6));
 check('Pendlerpauschale 2026: 0,38 € from km 1; 2025: 0,30 € up to km 20',await T(()=>{const G=window.__T.g();G.sqx.way['2026']={km:25,days:100,ho:0};G.sqx.way['2025']={km:25,days:100,ho:0};const a=window.__sqx.way('2026').p,b=window.__sqx.way('2025').p;delete G.sqx.way['2025'];delete G.sqx.way['2026'];return a===95000&&b===79000}));
 check('Homeoffice-Pauschale is capped at 1.260 €',await T(()=>{const G=window.__T.g();G.sqx.way['2026']={km:0,days:0,ho:300};const h=window.__sqx.way('2026').h;delete G.sqx.way['2026'];return h===126000}));
 await clk('[data-act=sqxway]',400);await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-qw=km]').value='15';s.querySelector('[data-qw=days]').value='180';s.querySelector('[data-qw=ho]').value='40';s.dispatchEvent(new Event('input'));s.querySelector('[data-qs]').click()});await p.waitForTimeout(400);
 check('«Weg zur Arbeit» counts into Werbungskosten (249 + 1.026 + 240)',await T(()=>window.__sqx.wk('2026')===151500&&/1\.266,00/.test(document.querySelector('[data-act=sqxway]').innerText)));
 check('Einspruch: letter 13.11.2026 → Bekanntgabe 17.11. → by 17.12.2026; weekend moves to Monday',await T(()=>{const a=window.__sqx.ein('2026-11-13'),b=window.__sqx.ein('2026-01-27');return a.bk==='2026-11-17'&&a.end==='2026-12-17'&&b.bk==='2026-02-02'&&b.end==='2026-03-02'}));
 await clk('[data-act=sqxbes]',400);await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-qb]').value=(()=>{const d=new Date(Date.now()-3*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();s.querySelector('[data-qs]').click()});await p.waitForTimeout(500);
check('saving the Steuerbescheid makes a task a week before the end of the Einspruch',await T(()=>{const G=window.__T.g(),t=(G.tasks||[]).find(z=>z.id===G.sqx.tk['bes'+new Date().getFullYear()]||z.id===G.sqx.tk.bes2026);const e=window.__sqx.ein((()=>{const d=new Date(Date.now()-3*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})()).end;const dd=e.slice(8,10)+'.'+e.slice(5,7)+'.'+e.slice(0,4);return!!t&&new RegExp(dd.replace(/\./g,'\\.')).test(t.t)}));
 await clk('[data-act=sqxfsa]',400);await T(()=>{const s=document.querySelector('.dtsheet'),a=s.querySelectorAll('[data-fn]');a[0].value='Bank A';a[0].dispatchEvent(new Event('input',{bubbles:true}));const b=s.querySelector('[data-fa="0"]');b.value='1200';b.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(200);
 check('Freistellungsaufträge over 1.000 € are flagged',await T(()=>/200,00/.test(document.querySelector('.sqxft .verr').innerText)));
 await T(()=>document.querySelector('.dtsheet [data-fs]').click());await p.waitForTimeout(300);
 check('the Lohnsteuerbescheinigung is added at the employer (no copy)',await T(()=>{document.querySelector('[data-act=sqxlst]').click();return true})&&await T(()=>!!document.querySelector('.kradd'))&&await T(()=>{const W=window.__T,G=W.g();document.querySelectorAll('.dtsheet').forEach(x=>x.remove());W.Ke().items.push({id:'lsq',title:'Lohnsteuerbescheinigung 2026 Firma ТЕСТ',files:[],pages:[],ts:Date.now()});G.kar.jobs[0].docs=['lsq'];G.kar.jobs[0].dk={lsq:'lst'};W.save();W.v();return document.querySelector('.sqxmi').classList.contains('ok')}));
 await clk('[data-act=fzadd]',400);await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-fzc=hand]').click();s.querySelector('[data-fzf=amt]').value='850';s.querySelector('[data-fzf=lab]').value='600';s.querySelector('[data-fzf=t]').value='Maler';s.querySelector('[data-fzsave]').click()});await p.waitForTimeout(400);
 check('Handwerker receipt keeps the labour share and «per Überweisung»',await T(()=>{const r=window.__T.g().fzm.y[String(new Date().getFullYear())].find(z=>z.cat==='hand');return r&&r.lab===60000&&r.ueb===true}));
 await T(()=>{const W=window.__T,G=W.g();W.Ke().items=W.Ke().items.filter(d=>d.id!=='lsq');G.tasks=(G.tasks||[]).filter(t=>!Object.values(G.sqx.tk).includes(t.id));delete G.sqx;G.kar.jobs=G.kar.jobsBak||[];delete G.kar.jobsBak;G.fzm=G.fzmBak;delete G.fzmBak;W.save();W.R('home')});await p.waitForTimeout(300)}
 where='linkup';{const W0=()=>window.__T;
 await T(()=>{const W=window.__T,G=W.g();document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());G.kar=G.kar||{};G.kar.jobsBak=G.kar.jobs;G.kar.jobs=[{id:'jl1',co:'Linkfirma ТЕСТ GmbH',from:'01.2020',to:'',docs:[],proj:[]}];
  G.lnq={seen:W.Ke().items.map(d=>d.id)};W.Ke().items.push({id:'lold',title:'Lohnabrechnung Linkfirma ТЕСТ',party:'Linkfirma ТЕСТ GmbH',dcat:'work',files:[],pages:[{id:'p'}],ts:Date.now()-9e8});G.lnq.seen.push('lold');W.save();W.R('home')});await p.waitForTimeout(1300);
 await T(()=>{const W=window.__T;W.Ke().items.push({id:'lnew',title:'Arbeitsvertrag',dtype:'work',named:1,dcat:'work',party:'',files:[],pages:[{id:'p'}],ts:Date.now()});W.save()});await p.waitForTimeout(1900);
 check('a contract chosen as «Arbeitsvertrag» is linked to the only employer at once, with «Rückgängig»',await T(()=>{const j=window.__T.g().kar.jobs[0];return j.docs.includes('lnew')&&j.dk.lnew==='vertrag'&&!!document.querySelector('.lnqbar')&&!document.querySelector('.dtsheet')}));
 await T(()=>{const b=document.querySelector('.lnqbar button');b&&b.click()});await p.waitForTimeout(300);
 check('«Rückgängig» removes only the link, the document stays',await T(()=>!window.__T.g().kar.jobs[0].docs.includes('lnew')&&window.__T.Ke().items.some(d=>d.id==='lnew')));
 await T(()=>{const W=window.__T,G=W.g();G.kar.jobs.push({id:'jl2',co:'Zweitfirma ТЕСТ',from:'01.2010',to:'12.2019',docs:[],proj:[]});W.Ke().items.push({id:'lz',title:'Arbeitszeugnis',dtype:'work',named:1,dcat:'work',party:'',files:[],pages:[{id:'p'}],ts:Date.now()});W.save()});await p.waitForTimeout(1900);
 check('with two employers the app asks instead (no copy)',await T(()=>!!document.querySelector('.lnqsh [data-lj=jl2]')&&document.querySelectorAll('.lnqsh [data-lj]').length===2));
 await T(()=>{const s=document.querySelector('.lnqsh');if(!s)return;s.querySelector('[data-lj=jl1]').checked=false;s.querySelector('[data-lj=jl2]').checked=true;s.querySelector('[data-lok]').click()});await p.waitForTimeout(300);
 check('the chosen employer gets the Zeugnis in its place',await T(()=>{const j=window.__T.g().kar.jobs[1];return j.docs.includes('lz')&&j.dk.lz==='zeugnis'&&window.__T.Ke().items.filter(d=>d.id==='lz').length===1}));
 await T(()=>{const W=window.__T;W.Ke().items.push({id:'lq',title:'Mietvertrag Wohnung',files:[],pages:[{id:'p'}],ts:Date.now()});W.save()});await p.waitForTimeout(1800);
 check('a document without a matching place brings no question',await T(()=>!document.querySelector('.lnqsh')));
 await T(()=>{const W=window.__T;W.g().kar.tab='job';W.g().lnq.later=0;W.R('kar')});await p.waitForTimeout(500);
 check('«N Dokumente passen zu …» finds what is already in Dokumente',await T(()=>!!document.querySelector('.lnqban')&&/Linkfirma/.test(document.querySelector('.lnqban').innerText)));
 await T(()=>{const b=document.querySelector('[data-act=lnqall]');b&&b.click()});await p.waitForTimeout(400);
 check('one tap links them with the right place',await T(()=>{const j=window.__T.g().kar.jobs[0];return j.docs.includes('lold')&&j.dk.lold==='gehalt'&&!document.querySelector('.lnqban')}));
 await T(()=>window.__lnq.open('lz'));await p.waitForTimeout(700);
 check('the document shows «Erscheint auch in» with its places',await T(()=>{const c=document.querySelector('.lnqcard');return!!c&&/Zweitfirma/.test(c.innerText)&&!!c.querySelector('[data-act=lnqadd]')}));
 await T(()=>{const b=document.querySelector('.lnqcard [data-act=lnqrm]');b&&b.click()});await p.waitForTimeout(400);
 check('× takes it away there, the document stays',await T(()=>!window.__T.g().kar.jobs[1].docs.includes('lz')&&window.__T.Ke().items.some(d=>d.id==='lz')));
 await T(()=>{const W=window.__T,G=W.g();document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());W.Ke().items=W.Ke().items.filter(d=>!['lold','lnew','lz','lq'].includes(d.id));G.kar.jobs=G.kar.jobsBak||[];delete G.kar.jobsBak;W.save();W.R('home')});await p.waitForTimeout(300)}
 where='mappen';{
 const mz=await T(()=>{const P=window.__mpx.parse;const a=P('P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10'),b=P('I<UTOD231458907<<<<<<<<<<<<<<<\n7408122F1204159UTO<<<<<<<<<<<6\nERIKSSON<<ANNA<MARIA<<<<<<<<<<'),c=P('P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO74O8122F12O4159ZE184226B<<<<<10'),d=P('P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204158ZE184226B<<<<<10'),e=P('nur Text ohne Zeilen');return{a,b,c,d,e}});
 check('MRZ passport (TD3) is read and all 4 check digits match',mz.a&&mz.a.ok&&mz.a.num==='L898902C3'&&mz.a.birth==='1974-08-12'&&mz.a.valid==='2012-04-15'&&mz.a.last==='Eriksson'&&mz.a.first==='Anna Maria'&&mz.a.kind==='P',JSON.stringify(mz.a));
 check('MRZ ID card (TD1) is read and checked',mz.b&&mz.b.ok&&mz.b.num==='D23145890'&&mz.b.kind==='I',JSON.stringify(mz.b));
 check('OCR mix-ups O/0 in dates are repaired by the check digits; a wrong digit is reported, not hidden',mz.c&&mz.c.ok&&mz.d&&!mz.d.ok&&mz.d.checks<4&&mz.e===null,JSON.stringify([mz.c&&mz.c.checks,mz.d&&mz.d.checks]));
 const sh=await T(()=>{const w=120,h=80,a=new Float32Array(w*h),b=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){a[y*w+x]=((x>>2)+(y>>2))%2?255:0;b[y*w+x]=128+40*Math.sin(x/15)}return[window.__mpx.sharp(a,w,h),window.__mpx.sharp(b,w,h)]});
 check('a sharp page scores high, a blurred one low',sh[0]>500&&sh[1]<5,JSON.stringify(sh));
 await T(()=>{const W=window.__T,G=W.g();document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());G.lnq=G.lnq||{};G.lnq.seen=null;
  const mk=(id,title,o)=>Object.assign({id,title,kind:'other',party:'',files:[],pages:[],ts:Date.now(),folder:'f1',date:'2026-11-20',f:{}},o);
  const now=new Date(),ym=k=>{const d=new Date(now.getFullYear(),now.getMonth()-k,5);return String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()};
  W.Ke().items.push(mk('mp1','Reisepass',{dtype:'passport',f:{valid:'2020-01-01'}}),mk('mp2','Lohnabrechnung '+ym(1),{dtype:'work'}),mk('mp3','Lohnabrechnung '+ym(2),{dtype:'work'}),mk('mp4','Lohnabrechnung '+ym(7),{dtype:'work'}),mk('mp5','Mietschuldenfreiheitsbescheinigung ТЕСТ',{}));
  G.mpx={list:[{id:'mx1',tpl:'wohnung',e:'🏠',pk:{},skip:{},extra:[],ord:null,ts:1,sent:[]}],sh:{}};W.save();W.R('archive')});await p.waitForTimeout(600);
 check('«Meine Mappen» row in Dokumente',await T(()=>!!document.querySelector('[data-act=mpxgo]')));
 const ms=await T(()=>{const M=window.__mpx.D().list[0],S=window.__mpx.sum(M),r=k=>S.R.find(z=>z.s.k===k);return{id:r('id').st,idW:r('id').W.join('|'),geh:r('gehalt').st,gehN:r('gehalt').P.length,gehW:r('gehalt').W.join('|'),msf:r('msf').st,schufa:r('schufa').st,ok:S.ok,need:S.need}});
 check('Mappe check: expired passport, too old payslip, found and missing documents',ms.id==='wa'&&/2020/.test(ms.idW)&&ms.geh==='wa'&&ms.gehN===3&&/3/.test(ms.gehW)&&ms.msf==='ok'&&ms.schufa==='no'&&ms.need===7&&ms.ok===1,JSON.stringify(ms));
 await T(()=>window.__mpx.open('mx1'));await p.waitForTimeout(500);
 check('the Mappe screen shows the ring and one row per slot',await T(()=>!!document.querySelector('.mpxring')&&document.querySelectorAll('.mpxr').length===7&&!!document.querySelector('[data-act=mpxpdf]')));
 await T(()=>{const b=document.querySelector('[data-act=mpxslot][data-k=schufa]');b&&b.click()});await p.waitForTimeout(300);
 await T(()=>{const s=document.querySelector('.mpxsheet');s&&s.querySelector('[data-mskip]').click()});await p.waitForTimeout(300);
 check('«nicht nötig» takes a slot out of the count',await T(()=>{const M=window.__mpx.D().list[0];return M.skip.schufa===1&&window.__mpx.sum(M).need===6}));
 await T(()=>{const W=window.__T,G=W.g();W.Ke().items.find(d=>d.id==='mp1').f.valid='2035-01-01';const M=window.__mpx.D().list[0];M.pk.gehalt=['mp2','mp3'];W.save()});
 check('a hand choice is kept; too few documents are reported',await T(()=>{const S=window.__mpx.sum(window.__mpx.D().list[0]),r=S.R.find(z=>z.s.k==='gehalt');return r.P.length===2&&r.st==='wa'&&S.R.find(z=>z.s.k==='id').st==='ok'}));
 await T(()=>{const W=window.__T;W.m().bdid='mp5';W.R('bdoc')});await p.waitForTimeout(900);
 check('the document shows in which Mappe it is',await T(()=>{const c=document.querySelector('.mpxrec');return!!c&&!!c.querySelector('[data-act=mpxopen]')}));
 await T(()=>{const W=window.__T;document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());W.m().bdid='mp1';W.R('bdoc')});await p.waitForTimeout(900);
 check('in the browser: no chip button, a note that NFC comes with the app',await T(()=>{const c=document.querySelector('.mpxrec');return!!c&&!c.querySelector('[data-act=cpxread]')&&/App Store/.test(c.innerText)}));
 await T(()=>{window.__nfcArg=null;window.Capacitor={isNativePlatform:()=>true,Plugins:{ButlerNfc:{isAvailable:async()=>({nfc:true}),readChip:async a=>{window.__nfcArg=a;return{documentNumber:'C01X00T47',lastName:'MUSTERMANN',firstName:'ERIKA',birth:'790314',expiry:'350101',issuer:'D',nationality:'D',documentCode:'P',dataOk:true,signatureOk:true}}}}};
  const W=window.__T,d=W.Ke().items.find(z=>z.id==='mp1');d.f.number='';d.mrz={ok:1,birth:'1979-03-14',num:'C01X00T47',valid:'2035-01-01'};document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());W.R('bdoc')});await p.waitForTimeout(900);
 await T(()=>{document.querySelectorAll('.dtsheet:not(.mpxsheet)').forEach(x=>x.remove());const b=document.querySelector('[data-act=cpxread]');b&&b.click()});await p.waitForTimeout(400);
 const cpre=await T(()=>{const s=document.querySelector('.mpxsheet');return s?{n:s.querySelector('[data-c=num]').value,b:s.querySelector('[data-c=birth]').value,v:s.querySelector('[data-c=valid]').value}:null});
 check('in the app: «Chip lesen» opens the key sheet, filled from the machine line',cpre&&cpre.n==='C01X00T47'&&cpre.b==='1979-03-14'&&cpre.v==='2035-01-01',JSON.stringify(cpre));
 await T(()=>{const s=document.querySelector('.mpxsheet');s&&s.querySelector('[data-cgo]').click()});await p.waitForTimeout(700);
 const chk=await T(()=>{const d=window.__T.Ke().items.find(z=>z.id==='mp1');return{arg:window.__nfcArg,chip:d.chip,num:d.f.number,st:[...document.querySelectorAll('.mpxrec .mpxst.on')].some(z=>z.innerText.includes(window.__cv5(['Чип проверен','Chip geprüft','Chip checked'])))}});
 check('the plugin gets the MRZ key; data + signature ok → «Chip geprüft ✓», number taken over',chk.arg&&chk.arg.docNumber==='C01X00T47'&&chk.arg.birth==='790314'&&chk.arg.expiry==='350101'&&chk.chip&&chk.chip.ok===1&&chk.num==='C01X00T47'&&chk.st,JSON.stringify(chk));
 await T(()=>{window.Capacitor.Plugins.ButlerNfc.readChip=async()=>({documentNumber:'C01X00T47',birth:'790314',expiry:'350101',dataOk:true,signatureOk:false});const W=window.__T,d=W.Ke().items.find(z=>z.id==='mp1');delete d.chip;W.R('bdoc')});await p.waitForTimeout(700);
 await T(()=>{document.querySelectorAll('.dtsheet:not(.mpxsheet)').forEach(x=>x.remove());document.querySelector('[data-act=cpxread]').click()});await p.waitForTimeout(300);await T(()=>document.querySelector('.mpxsheet [data-cgo]').click());await p.waitForTimeout(600);
 check('a signature that is not confirmed is never shown as «geprüft»',await T(()=>{const d=window.__T.Ke().items.find(z=>z.id==='mp1');return d.chip&&d.chip.ok===0&&d.chip.sig===0&&/подпис|Signatur|signature/i.test(d.chip.msg)}));
 await T(()=>{delete window.Capacitor});
 await T(()=>{const W=window.__T,G=W.g();document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());W.Ke().items=W.Ke().items.filter(d=>!/^mp\d$/.test(d.id));delete G.mpx;W.save();W.R('home')});await p.waitForTimeout(300)}
 where='erkennung';{
 const er=await T(()=>{const E=window.__erk,P='REISEPASS PASSPORT\nP<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10';
  const a=E.imp({type:'cert',f:{},title:'x',org:''},P),b=E.imp({type:'work',f:{},title:'Muster GmbH · Arbeit',org:'Muster GmbH'},'Muster GmbH\nEntgeltabrechnung\nAbrechnungsmonat: Oktober 2026\nGesamtbrutto 3.100,00'),
  c=E.imp({type:'cert',f:{},title:'SCHUFA Holding AG · Bescheinigung',org:''},'SCHUFA Holding AG\nDatenkopie nach Art. 15 DS-GVO'),d=E.imp({type:'id',f:{},title:'',org:''},'BUNDESREPUBLIK DEUTSCHLAND PERSONALAUSWEIS\nGültig bis 03.08.2031'),
  k=E.imp({type:'bankst',f:{},title:'',org:'Sparkasse'},'Sparkasse Musterstadt Kontoauszug Nr. 11/2026');return{a:{t:a.type,n:a.f.number,v:a.f.valid,ok:a.mrz&&a.mrz.ok},b:b.title,bl:b.letter,c:c.title,d:d.f.valid,k:k.title,ct:E.ct().length,cls:typeof E.cls('Kontoauszug')}});
 check('recognition: passport MRZ in the text → type, number, valid until, MRZ checked',er.a.t==='passport'&&er.a.n==='L898902C3'&&er.a.v==='2012-04-15'&&er.a.ok,JSON.stringify(er.a));
 check('recognition: payslip month and bank statement month go into the title',/^Lohnabrechnung 10\/2026/.test(er.b)&&er.bl==='2026-10-28'&&/^Kontoauszug 11\/2026/.test(er.k),JSON.stringify([er.b,er.k]));
 check('recognition: Schufa copy gets its usual name; «gültig bis» is read for ID cards',/^Schufa-Auskunft/.test(er.c)&&er.d==='2031-08-03',JSON.stringify([er.c,er.d]));
 await T(()=>{const W=window.__T;document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());const t='P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10';let auto='';try{auto=window.__erk.cls(t).title}catch{}
  W.Ke().items.push({id:'erk1',title:auto||'scan-1',kind:'other',party:'',files:[],pages:[{id:'p'}],ts:Date.now(),folder:'f1',dtype:'cert',f:{},who:'me'});W.save();window.__erk.apply('erk1',t)});await p.waitForTimeout(300);
 const ea=await T(()=>{const d=window.__T.Ke().items.find(z=>z.id==='erk1');return{dt:d.dtype,n:d.f.number,mrz:!!(d.mrz&&d.mrz.ok),title:d.title,bar:!!document.querySelector('.lnqbar')}});
 check('after saving: the document is completed and a bar «Butler hat ergänzt» shows it',ea.dt==='passport'&&ea.n==='L898902C3'&&ea.mrz&&/Eriksson/.test(ea.title)&&ea.bar,JSON.stringify(ea));
 await T(()=>{const b=document.querySelector('.lnqbar button');b&&b.click()});await p.waitForTimeout(300);
 check('«Rückgängig» brings the document back as it was',await T(()=>{const d=window.__T.Ke().items.find(z=>z.id==='erk1');return d.dtype==='cert'&&!d.f.number&&!d.mrz}));
 await T(()=>{const W=window.__T;document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());W.Ke().items=W.Ke().items.filter(d=>d.id!=='erk1');W.save()})}
 where='finoff';{await T(()=>{const W=window.__T,G=W.g();G.finBak=JSON.parse(JSON.stringify(G.fin));G.fin.accounts=[{id:'fa1',name:'Карта',type:'bank',start:0},{id:'fa2',name:'Наличные',type:'cash',start:0},{id:'fa3',name:'Сбережения',type:'savings',start:0,bank:'Spar ТЕСТ',iban:'DE02120300000000202051'}];G.fin.tx=[{id:'t1',acc:'fa1',amt:-50328}];G.sqx=G.sqx||{};G.sqx.fsa={joint:false,L:[{id:'f',n:'Spar ТЕСТ',amt:50000}]};delete G.odFin0;W.save();W.R('home')});await p.waitForTimeout(1200);
 check('old money accounts are removed once; Freistellungsaufträge stay; bank data goes to Behörden & Dienste',await T(()=>{const G=window.__T.g();return G.odFin0===1&&G.fin.accounts.length===0&&G.fin.tx.length===0&&G.sqx.fsa.L[0].amt===50000&&window.__T.bsv.D().items.some(z=>z.n==='Spar ТЕСТ')}));
 await T(()=>{const G=window.__T.g();G.fin=G.finBak;delete G.finBak;delete G.sqx;window.__T.save()});
 await T(()=>window.__T.R('fnacc'));await p.waitForTimeout(400);check('«Meine Konten und Karten» leads to Finanzen',await T(()=>window.__T.m().route)==='fzm');await T(()=>window.__T.R('home'))}
 where='i18n';{let ok=true,det='';try{require('child_process').execSync('node tools/i18n-extract.js && node tools/i18n-build.js '+require('../tools/i18n-active.json').join(' '),{cwd:require('path').join(__dirname,'..'),stdio:'pipe'})}catch(e){ok=false;det=String(e.stdout||e).slice(0,300)}
 check('every text of the Docs modules is translated into the shown languages (tools/i18n-active.json)',ok,det);
 await T(async()=>{for(const l of ['tr','pl','fr','es','it','uk','ro','bg','sr','hr'])await window.__bdLang(l)}); /* v147: a page reload earlier in the run drops them – load again */
 const keys=require('../tools/i18n-keys.json');const r=await T(k=>{const out={};for(const L of['tr','uk','pl','fr','es']){out[L]=k.filter(x=>!(window.__i18n[L]&&window.__i18n[L][x])).length}return out},keys);
 check('dictionaries of the shown languages are complete in the app (tr, uk, pl, fr, es)',Object.values(r).every(n=>n===0),JSON.stringify(r));
 const c=await T(()=>{const G=window.__T.g(),was=G.lang;G.lang='tr';const a=window.__cv5(['Сохранить','Speichern','Save']);G.lang='es';const b=window.__cv5(['Сохранить','Speichern','Save']);G.lang='ru';const d=window.__cv5(['Сохранить','Speichern','Save']);G.lang=was;return[a,b,d]});
 check('a Docs text shows in the chosen language (tr, es) and ru stays ru',c[0]==='Kaydet'&&c[1]==='Guardar'&&c[2]==='Сохранить',JSON.stringify(c))}
 const nw=await T(()=>{const G=window.__T.g(),was=G.lang,o={n:window.__xl(),c:{}};for(const L of['it','uk','ro','bg','sr','hr']){o.c[L]=Object.keys(window.__i18n[L]||{}).length}G.lang='sr';o.sv=window.__cv5(['Сохранить','Speichern','Save']);o.sd=window.__i18('Speichern');o.sl=window.__i18('Sprache: Deutsch');G.lang='hr';o.hd=window.__i18('Speichern');G.lang='bg';o.bd=window.__i18('Save');G.lang=was;return o});
 check('8 languages in the picker (de en tr ru uk + pl fr es since v79), the hidden dictionaries stay in the code',nw.n===8&&Object.values(nw.c).every(n=>n>1400),JSON.stringify(nw));
 check('new languages: module and core texts translated, Serbian in Latin script',nw.sv==='Sačuvaj'&&nw.sd==='Sačuvaj'&&nw.hd==='Spremi'&&nw.bd==='Запази'&&nw.sl==='Jezik: Srpski',JSON.stringify(nw));
 const hid=await T(async()=>{const G=window.__T.g(),was=G.lang;G.lang='it';window.__T.R('home');await new Promise(r=>setTimeout(r,300));const now=G.lang;G.lang=was;window.__T.save();window.__T.R('home');return now});
 check('a hidden language (it) switches to English once',hid==='en',hid);
 where='start';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar').forEach(x=>x.remove());const G=window.__T.g();G.st50Off=0;G.dhOff=0;delete G.st50nav;G.navBak=G.nav6;
  const it=window.__T.Ke().items,d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))};
  it.push({id:'st1',title:'Personalausweis',dtype:'id',kind:'other',files:[],pages:[],ts:Date.now(),folder:'f1',f:{},who:'me'},{id:'st2',title:'Mietvertrag Teststraße',kind:'contract',files:[],pages:[],ts:Date.now(),folder:'f1',f:{},who:'me'},{id:'st3',title:'Kfz-Versicherung kündigen',end:d(12),kind:'contract',files:[],pages:[],ts:Date.now(),folder:'f1',f:{},who:'me'});
  window.__T.save();window.__T.R('home');window.__T.v()});await p.waitForTimeout(600);
 const s1=await T(()=>{const q=x=>document.querySelector(x);return{stn:!!q('.screen.stn'),old:!!q('.dhgrid'),cap:!!q('[data-act=stcap]'),imp:[...document.querySelectorAll('.stimp .stwi b')].map(x=>x.textContent),ring:q('.string b')&&q('.string b').textContent,areas:document.querySelectorAll('.star .sta').length,
  nav:[...document.querySelectorAll('nav.nav [data-k]')].filter(b=>!b.hidden).map(b=>b.dataset.k).join(','),av:q('.stav')&&q('.stav').dataset.to,menu:q('.sthd [data-to=dall]')?1:0}});
 check('new Start: own screen in place of the old tiles',s1.stn&&!s1.old&&s1.cap,JSON.stringify(s1));
 check('«Wichtig für Sie» shows a deadline in 12 days; «Vollständig» counts ID card and rental contract (2 of 8)',s1.imp.some(t=>/Kfz-Versicherung/.test(t))&&s1.ring==='25%',JSON.stringify([s1.imp,s1.ring]));
 check('8 areas; bar: Start · Dokumente · Fristen · Butler; initials → Profil, ≡ → all areas',s1.areas===8&&s1.nav==='home,archive,fristen,butler'&&s1.av==='profile'&&s1.menu===1,JSON.stringify(s1));
 for(const [n,want] of [[0,'archive'],[1,'dsrok'],[2,'fzm'],[3,'kar'],[4,'bsv'],[5,'zla'],[6,'people'],[7,'dnach']]){await T(()=>window.__T.R('home'));await p.waitForTimeout(300);await T(n=>document.querySelectorAll('.star .sta')[n].click(),n);await p.waitForTimeout(400);const r=await T(()=>window.__T.m().route);check('area '+(n+1)+' opens '+want,r===want,r)}
 await T(()=>window.__T.R('home'));await p.waitForTimeout(300);await T(()=>document.querySelector('nav.nav [data-k=fristen]').click());await p.waitForTimeout(400);check('bar «Fristen» opens the deadlines and is marked',await T(()=>window.__T.m().route==='dsrok'&&!!document.querySelector('nav.nav [data-k=fristen].on')));
 await T(()=>document.querySelector('nav.nav [data-k=butler]').click());await p.waitForTimeout(400);check('bar «Butler» opens the assistant',await T(()=>window.__T.m().route)==='concierge');
 await T(()=>window.__T.R('home'));await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=stcap]').click());await p.waitForTimeout(300);
 const cp=await T(()=>{const r=[...document.querySelectorAll('.dtsheet [data-stc]')];return{n:r.length,app:r.filter(x=>x.dataset.stc==='app').length}});check('«Erfassen»: camera, photos, file; printer and chip marked «in der App»',cp.n===5&&cp.app===2,JSON.stringify(cp));
 await T(()=>document.querySelector('.dtsheet [data-stc=cam]').click());await p.waitForTimeout(600);check('«Mit der Kamera scannen» opens the scanner',await T(()=>!!document.querySelector('.sc9')||window.__T.m().route==='sc9'));await T(()=>{document.querySelector('.sc9 [data-a=x]')?.click();document.querySelectorAll('.sc9').forEach(x=>x.remove())});
 await T(()=>window.__T.R('home'));await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=stfull]').click());await p.waitForTimeout(300);
 check('«Vollständig» lists 8 papers, 2 ticked, the others with «scan»',await T(()=>document.querySelectorAll('.dtsheet .strow').length===8&&document.querySelectorAll('.dtsheet .strow.ok').length===2&&document.querySelectorAll('.dtsheet [data-sts]').length===6));
 await T(()=>document.querySelectorAll('.dtsheet').forEach(x=>x.remove()));
 check('the menu also holds Notizen, Meine Mappen and Profil',/notiz,people,mpx,profile/.test(await T(()=>{window.__T.R('dall');return[...document.querySelectorAll('.stdall')].map(b=>b.dataset.to).join(',')})));
 await T(()=>{const G=window.__T.g();G.st50Off=1;window.__T.R('home');window.__T.v()});await p.waitForTimeout(300);check('g.st50Off brings the old home back',await T(()=>!!document.querySelector('.dhgrid')&&!document.querySelector('.stn')));
 await T(()=>{const W=window.__T,G=W.g();G.st50Off=0;G.nav6=G.navBak;delete G.navBak;W.Ke().items=W.Ke().items.filter(d=>!/^st\d$/.test(d.id));W.save();W.R('home')})}
 where='eingang fristen';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.ndbar').forEach(x=>x.remove());const W=window.__T,G=W.g();G.st50Off=0;G.dhOff=0;if(!G.st51t)G.st51t=Date.now()-1000;
  const it=W.Ke().items,d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))},b={kind:'other',files:[],pages:[],folder:'f1',f:{},who:'me'};
  it.push(Object.assign({id:'eg0',title:'Altvertrag Eingangtest',ts:G.st51t-5000},b),Object.assign({id:'eg1',title:'Rechnung Eingangtest',dtype:'cert',ts:Date.now()+1000,end:d(5)},b),Object.assign({id:'eg2',title:'Scan_0042',ts:Date.now()+1000},b),Object.assign({id:'eg3',title:'Altvertrag Eingangtest',ts:Date.now()+1000},b));
  G.tasks=G.tasks||[];G.tasks.push({id:'egt1',t:'Aufgabe Fristtest',due:d(-1),done:false,prio:2});W.save();W.R('eing')});await p.waitForTimeout(500);
 const rowsOf=async k=>{await T(k=>{window.__T.m().egTab=k;window.__T.v()},k);await p.waitForTimeout(250);return T(()=>[...document.querySelectorAll('.eiw .eir')].map(r=>r.querySelector('b').textContent+'|'+(r.querySelector('.eis')||{className:' -'}).className.split(' ')[1]))};
 const e1=(await rowsOf('neu')).concat(await rowsOf('chk'));
 check('Eingang: only documents after the start line; Neu = ready, Prüfen = check / duplicate',e1.length===3&&e1.includes('Счёт на оплату · Eingangtest|ok')&&e1.includes('Scan_0042|chk')&&e1.includes('Altvertrag Eingangtest|dup'),JSON.stringify(e1));
 await rowsOf('neu');await T(()=>document.querySelector('[data-act=egall]').click());await p.waitForTimeout(400);
 check('«bereite bestätigen» confirms only the ready one; the bar can undo it',await T(()=>{const I=window.__T.Ke().items;return I.find(x=>x.id==='eg1').ok===1&&!I.find(x=>x.id==='eg2').ok&&document.querySelectorAll('.eiw .eir').length===0&&!!document.querySelector('.lnqbar')}));
 await T(()=>document.querySelector('.lnqbar button').click());await p.waitForTimeout(300);check('…undo brings it back into the Eingang',await T(()=>!window.__T.Ke().items.find(x=>x.id==='eg1').ok));await T(()=>{window.__T.m().egTab='neu'});
 await T(()=>{window.__T.R('home')});await p.waitForTimeout(400);check('Start shows «Eingang 3» and it opens the Eingang',await T(()=>(document.querySelector('.stmp em')||{}).textContent==='3')&&await T(()=>{document.querySelector('.stmp').click();return window.__T.m().route})==='eing');
 await T(()=>window.__T.R('dsrok'));await p.waitForTimeout(400);
 const f1=await T(()=>({w:!!document.querySelector('.screen.frw'),t:[...document.querySelectorAll('.frw .frm b')].map(x=>x.textContent),ck:document.querySelectorAll('.frw [data-act=frdone]').length,h:[...document.querySelectorAll('.frw h3.odh')].map(x=>x.textContent)}));
 check('Fristen: one list with the document deadline and the overdue task, grouped',f1.w&&f1.t.includes('Счёт на оплату · Eingangtest')&&f1.t.includes('Aufgabe Fristtest')&&f1.ck>=1&&f1.h.length>=2,JSON.stringify(f1));
 await T(()=>document.querySelector('[data-act=frf][data-k=task]').click());await p.waitForTimeout(300);check('the filter «Aufgaben» shows only tasks',await T(()=>[...document.querySelectorAll('.frw .frm b')].every(x=>x.closest('.frr').querySelector('[data-act=frdone]'))));
 await T(()=>document.querySelector('.frw [data-act=frdone][data-id=egt1]').click());await p.waitForTimeout(300);check('a task is ticked off right in Fristen',await T(()=>window.__T.g().tasks.find(x=>x.id==='egt1').done===true));
 await T(()=>{const W=window.__T,G=W.g();W.m().frF='all';W.Ke().items=W.Ke().items.filter(x=>!/^eg\d$/.test(x.id));G.tasks=G.tasks.filter(x=>x.id!=='egt1');W.save();document.querySelectorAll('.lnqbar,.ndbar').forEach(x=>x.remove());W.R('home')})}
 where='dokumente butler';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.ndbar').forEach(x=>x.remove());const W=window.__T,G=W.g();G.st50Off=0;G.dhOff=0;W.m().dcTab='docs';W.m().ddq='';
  const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))};W.Ke().items.push({id:'dd1',title:'Reisepass Ddtest',dtype:'passport',kind:'other',files:[],pages:[],folder:'f1',f:{},who:'me',ts:Date.now()-9e9,end:d(20),ok:1});['dd2','dd3'].forEach(id=>W.Ke().items.push({id,title:'Beleg '+id,kind:'other',files:[],pages:[],folder:'f1',f:{},who:'me',ts:Date.now()-9e9,ok:1}));
  W.m().zlV='ber';W.save();W.R('archive')});await p.waitForTimeout(500);
 const a1=await T(()=>({w:!!document.querySelector('.screen.ddw'),f:document.querySelectorAll('.zlcats .zlr').length,qa:document.querySelectorAll('.ddqa button').length,soon:document.querySelectorAll('.ddsoon').length,chip:document.querySelectorAll('.zlcats .zlw2').length,bk:document.querySelectorAll('.ddbk,.sglring').length}));
 check('Dokumente 2.0: search, 5 quick ways (with Formular), «Alle Dokumente» = 14 categories with a warning chip, no backup line/ring/«Bald fällig»',a1.w&&a1.f===14&&a1.qa===5&&a1.soon===0&&a1.chip>=1&&a1.bk===0,JSON.stringify(a1));
 await p.fill('#ddq','ddtest');await p.waitForTimeout(900);check('search finds the document as you type, folders step aside',await T(()=>!!document.querySelector('#ddres [data-id=dd1]')&&document.querySelector('.ddbody').hidden));
 await p.fill('#ddq','');await p.waitForTimeout(600);check('…empty search brings the folders back',await T(()=>!document.querySelector('.ddbody').hidden));
 await T(()=>document.querySelector('.zlcats [data-act=zlopen][data-k=pers]').click());await p.waitForTimeout(400);check('an area opens its documents',await T(()=>window.__T.m().route)==='zla');
 check('v119/v125: an area is a room – 5 tabs, Überblick first with Butler tip and numbers',await T(()=>document.querySelectorAll('.rmtabs [data-act=rmtab]').length===5&&document.querySelector('.rmtabs .on').dataset.k==='ueb'&&!!document.querySelector('.rmtip,.pstip')&&document.querySelectorAll('.rmst,.psst>div').length===4));
 await T(()=>document.querySelector('[data-act=rmtab][data-k=akt]').click());await p.waitForTimeout(250);
 check('v119: Aktionen shows 6 glass actions',await T(()=>document.querySelectorAll('.rmakt [data-act=rmdo]').length===6&&!!document.querySelector('.rmakt .ddf')));
 await T(()=>document.querySelector('[data-act=rmtab][data-k=dok]').click());await p.waitForTimeout(250);
 check('v119: Dokumente keeps the list with its own tabs',await T(()=>!!document.querySelector('.screen.rm .bkxtabs')&&!!document.querySelector('.screen.rm .zlsr')));
 await T(()=>{const b=document.createElement('button');b.dataset.act='dccat';b.dataset.v='personal';document.querySelector('.screen').appendChild(b);b.click()});await p.waitForTimeout(400);
 await T(()=>window.__T.R('archive'));await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=ddmore]').click());await p.waitForTimeout(300);
 check('«⋯» keeps letters, tax, contracts, deadlines, folders',await T(()=>[...document.querySelectorAll('.dtsheet [data-ddm]')].map(b=>b.dataset.ddm).join(','))==='mllist,taxopen,fzkost,ddalldl,dcold');
 await T(()=>document.querySelector('.dtsheet [data-ddm=ddalldl]').click());await p.waitForTimeout(400);check('…«Alle Fristen» opens Fristen filtered to documents',await T(()=>window.__T.m().route==='dsrok'&&window.__T.m().frF==='doc'));
 await T(()=>{const W=window.__T;W.m().frF='all';W.g().chatBak=W.g().chat;W.g().chat=[];W.R('concierge')});await p.waitForTimeout(400);
 check('Butler: an empty chat starts with the orb and 4 questions',await T(()=>!!document.querySelector('.btw .btorb')&&document.querySelectorAll('.btq').length===4));
 await T(()=>document.querySelector('.btq[data-k=dl]').click());await p.waitForTimeout(400);
 const b1=await T(()=>({n:window.__T.g().chat.length,c:document.querySelectorAll('.btm .btc').length,tag:!!document.querySelector('.btm .tg.off'),me:!!document.querySelector('.btmsgs .msg.me,.btmsgs .msg.user')}));
 check('«Welche Fristen stehen an?» answers with cards (offline tag, «Alle Fristen»)',b1.n===2&&b1.c>=2&&b1.tag,JSON.stringify(b1));
 await T(()=>{const W=window.__T,c=W.g().chat;c.push({r:'me',t:'x'},{r:'bot',t:'',bt:'bank'});W.R('concierge')});await p.waitForTimeout(300);
 check('«Bank» answer offers the set «Kredit / Bank»',await T(()=>!!document.querySelector('.btm .btc[data-act=mpxnew][data-t=kredit]')));
 await T(()=>{const W=window.__T;W.g().st50Off=1;W.R('archive')});await p.waitForTimeout(300);check('g.st50Off brings the old Dokumente and chat back',await T(()=>!document.querySelector('.ddw')&&(window.__T.R('concierge'),!document.querySelector('.btw'))));
 await T(()=>{const W=window.__T,G=W.g();G.st50Off=0;G.chat=G.chatBak||[];delete G.chatBak;W.Ke().items=W.Ke().items.filter(x=>!/^dd\d$/.test(x.id));W.m().ddq='';W.save();W.R('home')})}
 where='bereiche';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.ndbar').forEach(x=>x.remove());const W=window.__T,G=W.g();G.st50Off=0;G.dhOff=0;G.ctBak=G.contacts;
  G.contacts=[{id:'bc1',first:'Anna',last:'Test',cat:'family',v2:1,notes:[],hist:[],files:[]},{id:'bc2',first:'Petra',last:'Arzt',cat:'law',v2:1,notes:[],hist:[],files:[]}];W.m().pf='all';W.m().pq='';W.m().pid=null;W.R('dall')});await p.waitForTimeout(400);
 const d1=await T(()=>({main:document.querySelectorAll('.brall .brg .brt').length,more:[...document.querySelectorAll('.brall .brw')].map(b=>b.dataset.to||b.dataset.act).join(','),txt:document.querySelector('.brall .brg').textContent}));
 check('Alle Bereiche: the 9 areas of Start; Kalender, Aufgaben, Lebensbuch, Tresor … under «Weitere» (+ Passwörter tile)',d1.main===11&&d1.more==='mycal,tasks,life,dhvault,notiz,people,mpx,profile,sc9',JSON.stringify(d1));
 await T(()=>window.__T.R('people'));await p.waitForTimeout(400);
 const p1=await T(()=>({h:[...document.querySelectorAll('#plist .brh')].length,fam:document.querySelectorAll('#plist .brh')[0]&&document.querySelectorAll('#plist .brh')[0].nextElementSibling.textContent.includes('Anna'),imp:document.querySelectorAll('#plist .brh')[1]&&document.querySelectorAll('#plist .xpcard')[1].textContent.includes('Petra'),cls:document.querySelector('.screen.people').classList.contains('brppl')}));
 check('Familie: «Familie & Nahestehende» and «Wichtige Menschen»',p1.h===2&&p1.fam&&p1.imp&&p1.cls,JSON.stringify(p1));
 await p.fill('#pq','petra');await p.waitForTimeout(500);check('search shows the plain list',await T(()=>!document.querySelector('#plist .brh')&&document.querySelectorAll('#plist .xpcard').length===1));
 await p.fill('#pq','');await p.waitForTimeout(500);check('…an empty search brings the two blocks back',await T(()=>document.querySelectorAll('#plist .brh').length===2));
 await T(()=>{window.__T.g().contacts=[];window.__T.m().pq='';window.__T.R('people')});await p.waitForTimeout(300);check('empty Familie shows two first steps',await T(()=>document.querySelectorAll('#plist .brempty [data-act=pnew]').length===2));
 await T(()=>{window.__T.m().dntab='v';window.__T.R('dnach')});await p.waitForTimeout(300);check('Vorsorge: the Tresor is a row under «Verfügungen»',await T(()=>!!document.querySelector('.dnl .brvault[data-act=dhvault]')));
 await T(()=>{const W=window.__T;W.g().st50Off=1;W.R('dall')});await p.waitForTimeout(300);check('g.st50Off brings the old «Alle Bereiche» back',await T(()=>!document.querySelector('.brall')&&!!document.querySelector('.odall')));
 await T(()=>{const W=window.__T,G=W.g();G.st50Off=0;G.contacts=G.ctBak||[];delete G.ctBak;W.save();W.R('home')})}
 where='seiten';{await T(async()=>{document.querySelectorAll('.dtsheet,.lnqbar,.ndbar,.spov').forEach(x=>x.remove());const W=window.__T;const mk=async(k,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#000';x.fillText('P'+k,10,20);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.8));const s=await W.nr(b);return{id:s.id,n:s.n,type:'image/jpeg',w,h}};
  const P=[await mk(1,60,80),await mk(2,60,80),await mk(3,60,80)],Q=[await mk(9,60,80)];
  W.Ke().items.push({id:'sp1',title:'Seitentest',kind:'other',files:[],pages:P,folder:'f1',f:{},who:'me',ts:Date.now()-9e9,ok:1},{id:'sp2',title:'Quelltest',kind:'other',files:[],pages:Q,folder:'f1',f:{},who:'me',ts:Date.now()-9e9,ok:1});
  W.save();W.m().bdid='sp1';W.R('bdoc')});await p.waitForTimeout(600);
 check('a document with pages offers «Seiten bearbeiten»',await T(()=>!!document.querySelector('.spgo')));
 const ids=await T(()=>window.__T.Ke().items.find(x=>x.id==='sp1').pages.map(x=>x.id));
 await T(()=>document.querySelector('.spgo').click());await p.waitForTimeout(400);
 await T(()=>document.querySelectorAll('.sppg')[2].click());await T(()=>document.querySelector('[data-sp=up]').click());await T(()=>document.querySelector('[data-sp=cancel]').click());await p.waitForTimeout(300);
 check('«Abbrechen» leaves the document as it was',JSON.stringify(await T(()=>window.__T.Ke().items.find(x=>x.id==='sp1').pages.map(x=>x.id)))===JSON.stringify(ids));
 await T(()=>document.querySelector('.spgo').click());await p.waitForTimeout(300);
 await T(()=>document.querySelectorAll('.sppg')[2].click());await T(()=>document.querySelector('[data-sp=up]').click());
 await T(()=>document.querySelector('[data-sp=rot]').click());await p.waitForTimeout(900);
 const r1=await T(()=>[...document.querySelectorAll('.sppg')].map(b=>b.dataset.id));
 check('«Früher» moves page 3 before page 2; «Drehen» makes a new picture',r1[0]===ids[0]&&r1[2]===ids[1]&&r1[1]!==ids[2],JSON.stringify([r1,ids]));
 await T(()=>{document.querySelectorAll('.sppg.on').forEach(b=>b.click());document.querySelectorAll('.sppg')[0].click()});await T(()=>document.querySelector('[data-sp=del]').click());
 await T(()=>document.querySelector('[data-sp=merge]').click());await p.waitForTimeout(300);await T(()=>document.querySelector('.dtsheet [data-spm=sp2]').click());await p.waitForTimeout(900);
 check('«Zusammenführen» adds the other document’s page as a copy',await T(()=>document.querySelectorAll('.sppg').length===3));
 await T(()=>{const n=document.getElementById('spname');n.value='Seitentest neu';n.dispatchEvent(new Event('input',{bubbles:true}))});
 await T(()=>document.querySelector('[data-sp=done]').click());await p.waitForTimeout(1200);
 const d1=await T(()=>{const I=window.__T.Ke().items,a=I.find(x=>x.id==='sp1'),b=I.find(x=>x.id==='sp2');return{n:a.pages.length,t:a.title,w:a.pages[0].w,h:a.pages[0].h,first:a.pages[0].id,b:b.pages.length,bid:b.pages[0].id,last:a.pages[2].id}});
 check('«Fertig»: 3 pages (1 deleted, 1 added), new name, rotated page 80×60; the other document unchanged',d1.n===3&&d1.t==='Seitentest neu'&&d1.w===80&&d1.h===60&&d1.b===1&&d1.last!==d1.bid,JSON.stringify(d1));
 check('…the deleted page’s picture is gone from storage',await T(async(id)=>{try{return!(await window.__T.ni({id,n:1}))}catch{return true}},ids[0]));
 await T(()=>window.__T.R('bdoc'));await p.waitForTimeout(400);await T(()=>document.querySelector('.spgo').click());await p.waitForTimeout(300);
 await T(()=>document.querySelectorAll('.sppg')[2].click());await T(()=>document.querySelector('[data-sp=split]').click());await T(()=>document.querySelector('[data-sp=ver]').click());
 const before=await T(()=>JSON.stringify(window.__T.Ke().items.find(x=>x.id==='sp1').pages));
 await T(()=>document.querySelector('[data-sp=done]').click());await p.waitForTimeout(1500);
 const v1=await T(()=>{const I=window.__T.Ke().items;return{ver:I.filter(x=>/^Seitentest neu \(/.test(x.title)).map(x=>x.pages.length),part:I.filter(x=>/^Seitentest neu [–—] /.test(x.title)).map(x=>x.pages.length)}});
 check('«Neue Version» + «Teilen»: the original stays, a new version with 2 pages, a part with 1 page',(await T(()=>JSON.stringify(window.__T.Ke().items.find(x=>x.id==='sp1').pages)))===before&&JSON.stringify(v1.ver)==='[2]'&&JSON.stringify(v1.part)==='[1]',JSON.stringify(v1));
 await T(()=>{const W=window.__T;document.querySelectorAll('.spov,.dtsheet').forEach(x=>x.remove());W.Ke().items=W.Ke().items.filter(x=>!/^Seitentest|^Quelltest/.test(x.title||''));W.save();W.R('home')})}
 where='sicherung';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.ndbar,.bkpov').forEach(x=>x.remove());sessionStorage.setItem('bkpT','1');localStorage.removeItem('bd.bkpw');window.__T.R('home');window.__T.v()});await p.waitForTimeout(400);
 check('first start: without a password the full screen asks for one (no way to skip)',await T(()=>!!document.querySelector('.bkpov form')&&!document.querySelector('.bkpov [data-bkp=later]')&&!/close|×/.test(document.querySelector('.bkpov').innerText.slice(0,5))));
 const sub=async(a,b,pp)=>{await T(([a,b,pp])=>{const f=document.querySelector('.bkpov form');f.a.value=a;f.b.value=b;f.p.checked=pp;f.requestSubmit()},[a,b,pp]);await p.waitForTimeout(200);return T(()=>{const e=document.querySelector('.bkpov .bkperr');return e&&!e.hidden?e.textContent:''})};
 const e1=await sub('kurz','kurz',true),e2=await sub('linde-hafen','linde-hafe',true),e3=await sub('linde-hafen','linde-hafen',false);
 check('it checks length, repetition and «aufgeschrieben»',!!e1&&!!e2&&!!e3&&e1!==e2&&e2!==e3,JSON.stringify([e1,e2,e3]));
 await sub('linde-hafen','linde-hafen',true);await p.waitForTimeout(200);
 check('…then «Passwort festgelegt» with «Erste Sicherung speichern» / «Später»',await T(()=>localStorage.getItem('bd.bkpw')==='linde-hafen'&&!!document.querySelector('.bkpov [data-bkp=go]')&&!!document.querySelector('.bkpov [data-bkp=later]')));
 await T(()=>document.querySelector('.bkpov [data-bkp=go]').click());await p.waitForTimeout(2500);
 const k=await T(()=>new Promise(res=>{const r=indexedDB.open('bdocs-core',1);r.onsuccess=()=>{try{const g=r.result.transaction('kv').objectStore('kv').get('K');g.onsuccess=()=>res(g.result?{enc:g.result.enc,ts:g.result.ts}:null);g.onerror=()=>res(null)}catch{res(null)}};r.onerror=()=>res(null)}));
 check('the first backup is saved encrypted, without asking again',!!k&&k.enc===true&&Date.now()-k.ts<60000&&!(await T(()=>!!document.querySelector('.dtsheet #pvpwf'))),JSON.stringify(k));
 await T(()=>{window.__T.R('pv')});await p.waitForTimeout(300);check('Datenschutz: «Passwort der Sicherung ändern» under the backup',await T(()=>!!document.querySelector('[data-act=bkpchg]')));
 await T(()=>document.querySelector('[data-act=bkpchg]').click());await p.waitForTimeout(300);
 const c1=await T(()=>{const f=document.querySelector('.dtsheet .bkpf');f.c.value='falsch';f.a.value='neues-pass-1';f.b.value='neues-pass-1';f.p.checked=true;f.requestSubmit();const e=f.querySelector('.bkperr');return!e.hidden});
 const c2=await T(()=>{const f=document.querySelector('.dtsheet .bkpf');f.c.value='linde-hafen';f.requestSubmit();return localStorage.getItem('bd.bkpw')});
 check('changing needs the current password',c1&&c2==='neues-pass-1',JSON.stringify([c1,c2]));
 check('the password is not inside the app data (so never inside a backup)',await T(()=>!JSON.stringify(window.__T.g()).includes('neues-pass-1')));
 await T(()=>{document.querySelectorAll('.dtsheet,.bkpov').forEach(x=>x.remove());sessionStorage.removeItem('bkpT');localStorage.setItem('bd.bkpw','smoke-pass-1');window.__T.R('home')})}
 where='smaragd';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.ndbar').forEach(x=>x.remove());window.__T.g().bd57Off=1;window.__T.g().stPrevTest=window.__T.g().style;window.__T.R('style')});await p.waitForTimeout(400);
 check('Stil: «Erscheinungsbild» Hell / Smaragd on top',await T(()=>document.querySelectorAll('.smpick .smo').length===2));
 await T(()=>document.querySelector('.smo.sms').click());await p.waitForTimeout(400);
 const s1=await T(()=>{const r=document.documentElement;return{st:window.__T.g().style,ds:r.dataset.style,sm:r.dataset.sm,bg:getComputedStyle(r).getPropertyValue('--bg').trim().toLowerCase(),on:!!document.querySelector('.smo.sms.on')}});
 check('Smaragd: dark emerald colours over the palette, on top of «Glanz»',s1.st==='smaragd'&&s1.ds==='glanz'&&s1.sm==='1'&&s1.bg==='#07140d'&&s1.on,JSON.stringify(s1));
 await T(()=>{window.__T.R('home');window.__T.v()});await p.waitForTimeout(300);check('…it stays when the screen changes',await T(()=>document.documentElement.dataset.sm==='1'&&document.documentElement.dataset.style==='glanz'));
 await T(()=>window.__T.R('style'));await p.waitForTimeout(300);await T(()=>document.querySelector('.smo.smh').click());await p.waitForTimeout(400);
 check('«Hell» brings the previous look back',await T(()=>{const G=window.__T.g();return G.style===G.stPrevTest&&!document.documentElement.dataset.sm}));
 await T(()=>{delete window.__T.g().stPrevTest;delete window.__T.g().bd57Off;window.__T.R('home')})}
 where='design';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.ndbar,.bdtip').forEach(x=>x.remove());const G=window.__T.g();G.bdTheme='hell';window.__T.R('home');window.__T.v()});await p.waitForTimeout(400);
 const d1=await T(()=>{const r=document.documentElement,n=document.querySelector('.nav.bdnav');return{bd:r.dataset.bd,bg:getComputedStyle(r).getPropertyValue('--bg').trim().toUpperCase(),keys:n?[...n.querySelectorAll('[data-act=ly6go]')].map(b=>b.dataset.k).join(','):'',orb:!!(n&&n.querySelector('.bdorb')),on:n&&n.querySelector('.on')&&n.querySelector('.on').dataset.k}});
 check('Glas: light palette on <html data-bd="hell">',d1.bd==='hell'&&d1.bg==='#F6F4EE',JSON.stringify(d1));
 check('Glas: default bar Start · Dokumente · Butler orb · Fristen · Mehr',d1.keys==='home,archive,fristen,mehr'&&d1.orb&&d1.on==='home',JSON.stringify(d1));
 await T(()=>{window.__T.g().nav6=['home','search','stats','profile'];window.__T.v()});await p.waitForTimeout(200);
 check('…a saved old bar does not change it',await T(()=>[...document.querySelectorAll('.nav.bdnav [data-act=ly6go]')].map(b=>b.dataset.k).join(',')==='home,archive,fristen,mehr'));
 await T(()=>{window.__bxvNoSR=1;document.querySelector('.bdorb').click()});await p.waitForTimeout(300);
 check('Tap on the orb: Butler listens (full green screen, typing as fallback, «Mehr» for the sheet)',await T(()=>!!document.querySelector('.bxv .bxvorb')&&!document.querySelector('.bxv .bxvin[hidden]')&&!!document.querySelector('.bxv [data-v=more]')));
 await T(()=>document.querySelector('.bxv [data-v=more]').click());await p.waitForTimeout(300);
 check('Tap on the orb opens the Butler sheet (search on top, 4 actions, suggestions, input)',await T(()=>{const s=document.querySelector('.bdsheet');return!!s&&!!s.querySelector('.bdsrch[data-bq="search"]')&&s.querySelectorAll('.bdqs [data-bq]').length===4&&s.querySelectorAll('[data-bk]').length===4&&!!s.querySelector('.bdin input')}));
 await T(()=>{const s=document.querySelector('.bdsheet');s.querySelector('[data-bk=dl]').click()});await p.waitForTimeout(500);
 check('…a suggestion goes to the Butler conversation',await T(()=>window.__T.m().route==='concierge'&&!document.querySelector('.bdsheet')&&!!document.querySelector('.nav.bdnav .bdorb.on')));
 await T(()=>{window.__T.g().bdTheme='dunkel';window.__T.R('dall')});await p.waitForTimeout(300);
 const d2=await T(()=>({bd:document.documentElement.dataset.bd,pick:document.querySelectorAll('.bdpick [data-act=bdtheme]').length,on:document.querySelector('.nav.bdnav .on')&&document.querySelector('.nav.bdnav .on').dataset.k}));
 check('Dunkel + switch on top of «Mehr», Mehr lit',d2.bd==='dunkel'&&d2.pick===3&&d2.on==='mehr',JSON.stringify(d2));
 await T(()=>document.querySelector('.bdpick [data-v=auto]').click());await p.waitForTimeout(300);
 check('Auto follows the phone',await T(()=>window.__T.g().bdTheme==='auto'&&document.documentElement.dataset.bd===(matchMedia('(prefers-color-scheme: dark)').matches?'dunkel':'hell')));
 await T(()=>window.__T.R('style'));await p.waitForTimeout(300);
 check('Stil: Hell/Dunkel/Auto, 4 accent colours, way back to the old look',await T(()=>document.querySelectorAll('.bdpick [data-act=bdacc]').length===4&&!!document.querySelector('[data-act=bdold]')));
 await T(()=>document.querySelector('[data-act=bdacc][data-v=blau]').click());await p.waitForTimeout(200);
 check('…accent colour changes',await T(()=>getComputedStyle(document.documentElement).getPropertyValue('--bd-acc').trim().toUpperCase()==='#2F62C8'||getComputedStyle(document.documentElement).getPropertyValue('--bd-acc').trim().toUpperCase()==='#86AEFF'));
 await T(()=>document.querySelector('[data-act=bdold]').click());await p.waitForTimeout(300);
 check('«Bisheriges Aussehen» brings the old bar back, and the way back is offered',await T(()=>!document.documentElement.dataset.bd&&!document.querySelector('.nav.bdnav')&&!!document.querySelector('.bdback')));
 await T(()=>document.querySelector('.bdback').click());await p.waitForTimeout(300);
 check('…and «Glas» again',await T(()=>!!document.documentElement.dataset.bd&&!!document.querySelector('.nav.bdnav')));
 await T(()=>{const G=window.__T.g();G.bdAcc='tuerkis';G.bdTheme='auto';window.__T.R('home')})}
 where='start glas';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip').forEach(x=>x.remove());const G=window.__T.g();const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))};G.tasks=G.tasks||[];
  G.tasks.push({id:'sg1',t:'SG überfällig',due:d(-3),done:false,prio:2},{id:'sg2',t:'SG bald',due:d(0),done:false,prio:2},{id:'sg3',t:'SG später',due:d(30),done:false,prio:2});G.bdImp={};window.__T.R('home');window.__T.v()});await p.waitForTimeout(400);
 const s1=await T(()=>{const sc=document.querySelector('.screen.sgs');if(!sc)return{};const t=[...sc.querySelectorAll('.sgi b')].map(b=>b.textContent);const kids=[...sc.children].map(c=>c.className).filter(c=>!/\bbmc\b/.test(c));return{t,imp:kids.findIndex(c=>/sgimp/.test(c)),q:kids.findIndex(c=>/sgq/.test(c)),hero:kids.findIndex(c=>/snhero/.test(c)),wk:kids.findIndex(c=>/snsec/.test(c)),late:!!sc.querySelector('.sgp.r'),ring:!!sc.querySelector('.string')}});
 check('Glas Start (v115): search · greeting · «Diese Woche» · then «Wichtig für Sie»; no old ring',s1.q>=0&&s1.hero===s1.q+1&&s1.wk===s1.q+2&&s1.imp>s1.wk&&s1.imp<=s1.wk+5&&!s1.ring,JSON.stringify(s1));
 /* v174: one card under the greeting — first steps, backup or notifications; settings sheet in Profil */
 const b1=await T(()=>{const G=window.__T.g(),old=[G.fs,G.bkLast,G.bkrHide];G.fs={};G.bkLast=Date.now();const D=window.__T.Ke().items,keep=D.splice(0,D.length);window.__T.R('home');window.__T.v();const c=[...document.querySelectorAll('.bmc')],r={n:c.length,fs:!!document.querySelector('.bmfs .bmg[data-act=bmfs]'),steps:document.querySelectorAll('.bmfs .bms').length};document.querySelector('.bmfs .bml')?.click();r.later=!document.querySelector('.bmfs')&&G.fs.no===1;for(let k=0;k<5;k++)D.push({id:'bm'+k,title:'Neu '+k,ts:Date.now()+9e4});window.__T.v();r.bk=/5/.test(document.querySelector('.bkrcard h3')?.textContent||'');D.splice(0,D.length,...keep);[G.fs,G.bkLast,G.bkrHide]=old;window.__T.save();window.__T.v();return r});
 check('v174: one card – three first steps, «Später» hides it, 5 new documents ask for a backup',b1.n===1&&b1.fs&&b1.steps===3&&b1.later&&b1.bk,JSON.stringify(b1));
 await T(()=>{window.__T.R('profile');window.__T.v()});await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=pnsheet]')?.click());await p.waitForTimeout(300);
 check('v174: Profil → «Meldungen»: four switches and the button',await T(()=>document.querySelectorAll('.bmsh .bmsw').length===4&&!!document.querySelector('.bmsh [data-pnb]')));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());window.__T.R('home');window.__T.v()});
 check('v125: the first square is «Eingang» (new letters to check), not «Wichtig»',await T(()=>!!document.querySelector('.krst .krq.kreg[data-to=eing]')));
 check('v125: «Diese Woche» shows the deadline card only when one is due within 14 days, never a second Eingang card',await T(()=>!document.querySelector('.snwk .gkeing')&&(!!document.querySelector('.snwk .kzdue')||!!document.querySelector('.snwk .kzrec')||!document.querySelector('.snwk .snw.o'))));
 check('v125: an Arbeitszeugnis is recognised (not a diploma, not a letter from the Agentur für Arbeit)',await T(async()=>{const t='Weiss-Druck GmbH & Co. KG Zeugnis Herr Test wurde bei uns am 22.03.2010 als Helfer eingestellt. Im Rahmen seines Arbeitsverhältnisses arbeitete er zuverlässig.';const d={id:'kzt1',title:'Diplom / Hochschulzeugnis',dtype:'diploma'};const ok=await window.__kz.fix(d,t);return ok&&d.dtype==='work'&&d.title&&!/Diplom/.test(d.title)&&window.__kz.area(d)==='arb'&&d.party==='Weiss-Druck GmbH & Co. KG'&&window.__kz.parse(t)===null&&window.__kz.area({dtype:'hcard',title:'Krankenversicherungskarte'})==='ges'}));
 check('v126: «Reisen» is back – a tile in «Alle Bereiche» opens the globe',await T(async()=>{window.__T.R('dall');await new Promise(r=>setTimeout(r,300));const t=document.querySelector('.lbrei');t&&t.click();await new Promise(r=>setTimeout(r,500));const ok=!!t&&window.__T.m().route==='trv';window.__T.R('home');await new Promise(r=>setTimeout(r,300));return ok}));
 check('v125: «Mehr» – the number badge is not clipped by its tile',await T(async()=>{window.__T.R('dall');await new Promise(r=>setTimeout(r,300));const b=document.querySelector('.screen.brall .dhgrid.brg>.brt');const ok=!!b&&getComputedStyle(b).overflow==='visible';window.__T.R('home');await new Promise(r=>setTimeout(r,300));return ok}));
 check('v123: one row – «Butler rät» half, «Wichtig» and «Notfall» as two small glass squares; the big cards are hidden',await T(()=>document.querySelectorAll('.krrow .krst .krq').length===2&&getComputedStyle(document.querySelector('.stcard.sgimp')).display==='none'));
 check('v120/121: Start keeps «Ihre Bereiche» as a sideways row into the rooms, the quick row is hidden',await T(()=>!!document.querySelector('.gsq')&&getComputedStyle(document.querySelector('.gsq')).display==='none'&&document.querySelectorAll('.gsar .gsrow .gsroom[data-act=zlopen]').length===8&&!!document.querySelector('.gsar .gsrow .star.sgar')));
 await T(()=>{window.__gkDs=0;window.__gkDsForce=1;window.__T.g().gkDsOk=0;window.__T.R('archive');window.__T.R('home')});await p.waitForTimeout(500);
 check('v121: the privacy note comes once as a sheet with «Verstanden»',await T(()=>!!document.querySelector('.gkds .gkok')));
 await T(()=>document.querySelector('.gkds .gkok')?.click());await p.waitForTimeout(300);
 check('v121: …and after «Verstanden» it stays away',await T(()=>{window.__gkDs=0;window.__T.R('archive');window.__T.R('home');return !document.querySelector('.gkds')&&window.__T.g().gkDsOk===1}));
 await T(()=>{window.__gkDsForce=0;window.__T.R('archive')});await p.waitForTimeout(400);
 check('v121: Dokumente – folders, the glass catch Kamera | Datei, no second scan/file button',await T(()=>!!document.querySelector('.gsar.gsdoc .gsroom')&&document.querySelectorAll('.gkcf [data-gk]').length===2&&!document.querySelector('.ddqa [data-to=sc9]')&&!document.querySelector('.ddqa [data-act=ddfile]')));
 await T(()=>{document.querySelectorAll('.dtsheet,.sheet-wrap').forEach(x=>x.remove());window.__T.R('home')});await p.waitForTimeout(500);
 check('…overdue stays, 4 days shown, 30 days not yet (14-day window); status with sign',s1.late&&(s1.t||[]).includes('SG überfällig')&&!(s1.t||[]).includes('SG später'),JSON.stringify(s1.t));
 await T(()=>{const j=[...document.querySelectorAll('.sgi')].findIndex(b=>b.textContent.includes('SG überfällig'));document.querySelectorAll('.sgi')[j].click()});await p.waitForTimeout(300);
 check('Tap opens the sheet: Öffnen · Erledigt · Morgen · 3 Tage · Woche',await T(()=>document.querySelectorAll('.dtsheet .sgm [data-a]').length===5));
 await T(()=>document.querySelector('.dtsheet [data-a=done]').click());await p.waitForTimeout(300);
 check('Erledigt: gone from Start, the task is ticked off, «Rückgängig» offered',await T(()=>{const G=window.__T.g();return![...document.querySelectorAll('.sgi b')].some(b=>b.textContent==='SG überfällig')&&G.tasks.find(t=>t.id==='sg1').done&&!!document.querySelector('.lnqbar button')}));
 await T(()=>document.querySelector('.lnqbar button').click());await p.waitForTimeout(300);
 check('…Rückgängig brings it back',await T(()=>!window.__T.g().tasks.find(t=>t.id==='sg1').done&&[...document.querySelectorAll('.sgi b')].some(b=>b.textContent==='SG überfällig')));
 await T(()=>{const j=[...document.querySelectorAll('.sgi')].findIndex(b=>b.textContent.includes('SG bald'));document.querySelectorAll('.sgi')[j].click()});await p.waitForTimeout(300);
 check('…a coming date also offers the iPhone calendar',await T(()=>!!document.querySelector('.dtsheet [data-a=cal]')));
 await T(()=>document.querySelector('.dtsheet [data-a="3"]').click());await p.waitForTimeout(300);
 check('Später (3 days): hidden until then',await T(()=>{const G=window.__T.g();const k=Object.keys(G.bdImp).find(k=>k.includes('SG bald'));return!!k&&!!G.bdImp[k].s&&![...document.querySelectorAll('.sgi b')].some(b=>b.textContent==='SG bald')}));
 await T(()=>{const G=window.__T.g();G.tasks=G.tasks.filter(t=>!/^sg/.test(t.id));G.bdImp={};document.querySelectorAll('.lnqbar,.dtsheet').forEach(x=>x.remove());window.__T.R('home')})}
 where='butler glas';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip').forEach(x=>x.remove());window.__T.g().chat=[];window.__T.R('concierge')});await p.waitForTimeout(400);
 const c1=await T(()=>{const sc=document.querySelector('.screen.chat');return{bg:!!(sc&&sc.classList.contains('bgc')),hd:!!document.querySelector('.bghd [data-act=bgmore]')&&!!document.querySelector('.bghd [data-act=bgback]'),old:sc&&getComputedStyle(sc.querySelector('.sub-hdr')).display,h:(document.querySelector('.bthero h3')||{}).textContent,orb:!!document.querySelector('.nav.bdnav .bdorb.on')}});
 check('Glas Butler: back · BUTLER · ⋯ header, old header hidden, orb lit',c1.bg&&c1.hd&&c1.old==='none'&&c1.orb,JSON.stringify(c1));
 await T(()=>document.querySelector('[data-act=bgmore]').click());await p.waitForTimeout(300);
 check('⋯ offers «Antworten vorlesen» and «Gespräch löschen»',await T(()=>document.querySelectorAll('.dtsheet [data-a]').length===2));
 const v0=await T(()=>window.__T.g().voice!==false);await T(()=>document.querySelector('.dtsheet [data-a=voice]').click());await p.waitForTimeout(300);
 check('…Vorlesen switches and stays in the conversation',await T(v0=>(window.__T.g().voice!==false)!==v0&&window.__T.m().route==='concierge',v0));
 await T(()=>{const G=window.__T.g();if(G.voice===false)G.voice=true;G.chat=[{r:'me',t:'x'},{r:'bot',t:'y'}];window.__T.v()});await p.waitForTimeout(200);
 await T(()=>document.querySelector('[data-act=bgmore]').click());await p.waitForTimeout(300);await T(()=>document.querySelector('.dtsheet [data-a=clear]').click());await p.waitForTimeout(300);
 check('…Gespräch löschen empties the conversation',await T(()=>(window.__T.g().chat||[]).length===0));
 await T(()=>window.__T.R('home'))}
 where='screens glas';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip').forEach(x=>x.remove());const G=window.__T.g();const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))};G.tasks=G.tasks||[];G.tasks.push({id:'sl1',t:'SL heute',due:d(0),done:false,prio:2});window.__T.R('dsrok')});await p.waitForTimeout(400);
 const f1=await T(()=>{const sc=document.querySelector('.screen.frw');return{hd:!!sc.querySelector(':scope>.bghd [data-act=bgback]')&&!!sc.querySelector(':scope>.bghd [data-to=mycal]'),t:(sc.querySelector('.bgtitle')||{}).textContent,old:getComputedStyle(sc.querySelector(':scope>.sub-hdr')).display,days:sc.querySelectorAll('.sglday').length,today:!!sc.querySelector('.sglday.on i.a,.sglday.on i.r'),sign:[...sc.querySelectorAll('.frm em.sgp,.fam em,.faamp .fak')].length}});
 check('Glas Fristen: ‹ · BUTLER · calendar, big title, week strip of 7 with today marked, status signs',f1.hd&&f1.old==='none'&&f1.days===7&&f1.today&&f1.sign>0&&!!f1.t,JSON.stringify(f1));
 await T(()=>document.querySelector('.sglday.on').click());await p.waitForTimeout(300);
 check('…tap on today lists that day\'s deadlines',await T(()=>[...document.querySelectorAll('.dtsheet .sgm button')].some(b=>b.textContent.includes('SL heute'))));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const G=window.__T.g();G.tasks=G.tasks.filter(t=>t.id!=='sl1');window.__T.R('archive')});await p.waitForTimeout(400);
 const d1=await T(()=>{const sc=document.querySelector('.screen.ddw');return{ring:!sc.querySelector('.sglring'),t:!!sc.querySelector('.bgtitle'),more:!!sc.querySelector('.bghd [data-act=ddmore]')}});
 check('Glas Dokumente: no ring any more (less noise), ⋯ kept',d1.ring&&d1.t&&d1.more,JSON.stringify(d1));
 await T(()=>{const b=document.createElement('button');b.dataset.act='stfull';document.querySelector('.screen').appendChild(b);b.click()});await p.waitForTimeout(300);
 check('…the list of key papers still opens',await T(()=>!!document.querySelector('.dtsheet .strow')));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());window.__T.R('eing')});await p.waitForTimeout(400);
 const e1=await T(()=>{const sc=document.querySelector('.screen.egw');return{cap:sc.querySelectorAll('.sglcap [data-sglc]').length,more:!!sc.querySelector('.sglcap [data-act=stcap]'),home:(document.querySelector('.nav.bdnav .on')||{}).dataset}});
 check('Glas Eingang: Scannen · Fotos · Post · Mehr on top of the inbox',e1.cap===2&&e1.more,JSON.stringify(e1));
 await T(()=>document.querySelector('.sglcap [data-sglc=cam]').click());await p.waitForTimeout(500);
 check('…Scannen opens the scanner',await T(()=>!!document.querySelector('.sc9')));
 await T(()=>{window.__T.R('home')});await p.waitForTimeout(300);await T(()=>{document.querySelectorAll('.sc9').forEach(x=>x.remove())})}
 where='areas glas';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip').forEach(x=>x.remove());window.__T.R('dall')});await p.waitForTimeout(400);
 check('Glas Mehr: same header ‹ · BUTLER, big title',await T(()=>!!document.querySelector('.screen>.bghd .bgcb')&&!!document.querySelector('.screen>.bgtitle')));
 for(const r of ['people','fzm','kar','bsv','dnach']){await T(r=>window.__T.R(r),r);await p.waitForTimeout(300);check('Glas header on '+r,await T(()=>!!document.querySelector('.screen>.bghd')&&getComputedStyle(document.querySelector('.screen>.sub-hdr')).display==='none'))}
 await T(()=>window.__T.R('kar'));await p.waitForTimeout(300);
 const k1=await T(()=>({e:!!document.querySelector('.agempty'),n:document.querySelectorAll('.agstep').length,b:[...document.querySelectorAll('.agstep [data-agdo]')].map(b=>b.dataset.agdo).join(',')}));
 if(k1.e){check('Empty Arbeit: «3 erste Schritte», each with a button',k1.n===3&&k1.b==='act:krjobed,cam,cam',JSON.stringify(k1));
  await T(()=>document.querySelector('[data-agdo="act:krjobed"]').click());await p.waitForTimeout(300);check('…«Arbeitgeber hinzufügen» opens the employer form',await T(()=>!!document.querySelector('.dtsheet')||window.__T.m().route!=='kar'));await T(()=>document.querySelectorAll('.dtsheet').forEach(x=>x.remove()))}
 await T(()=>window.__T.R('bsv'));await p.waitForTimeout(300);
 const b1=await T(()=>({e:!!document.querySelector('.agempty'),n:document.querySelectorAll('.agstep').length,list:!!document.querySelector('.screen.bsv .odr')}));
 check('Behörden: empty → 3 first steps, with entries → none',b1.list?!b1.e:(b1.e&&b1.n===3),JSON.stringify(b1));
 await T(()=>{window.__T.R('home')});await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=dccat][data-v=med]').click());await p.waitForTimeout(400);
 const m1=await T(()=>({r:window.__T.m().route,t:document.querySelectorAll('.rmtabs button').length}));
 check('v125: Dokumente → Gesundheit opens the one room «Gesundheit» with five tabs',m1.r==='zla'&&m1.t===5,JSON.stringify(m1));
 await T(()=>window.__T.R('home'))}
 where='doc glas';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip').forEach(x=>x.remove());window.__T.R('archive')});await p.waitForTimeout(400);
 await T(()=>{const b=document.querySelector('[data-act=dzopen]');if(b)b.click();else window.__lnq.open('lz')});await p.waitForTimeout(700);await T(()=>document.querySelectorAll('.dtsheet').forEach(x=>x.remove()));
 const g1=await T(()=>{const sc=document.querySelector('.screen.dgw');return sc?{dg:sc.classList.contains('dgw'),hd:!!sc.querySelector(':scope>.bghd [data-act]'),t:(sc.querySelector('.bgtitle')||{}).textContent,view:sc.querySelectorAll('button[data-act]').length>3}:{}});
 check('Glas document screen: header ‹ · BUTLER and title',g1.dg&&g1.hd&&!!g1.t,JSON.stringify(g1));
 await T(()=>document.querySelector('.screen.dgw>.bghd .bgcb').click());await p.waitForTimeout(400);
 check('…‹ goes back',await T(()=>!document.querySelector('.screen.dgw')));
 await T(()=>window.__T.R('home'))}
 where='search places';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip').forEach(x=>x.remove());window.__T.R('search')});await p.waitForTimeout(400);
 for(const [q,to] of [['письмо','letters'],['Brief','letters'],['срок','dsrok'],['Familie','people']]){await T(q=>{const x=document.querySelector('.screen input');x.value=q;x.dispatchEvent(new Event('input',{bubbles:true}))},q);await p.waitForTimeout(400);
  check('Search «'+q+'» finds the place '+to,await T(to=>!!document.querySelector(`.screen [data-act=go][data-to="${to}"]`),to))}
 await T(()=>document.querySelector('.screen [data-to=people]').click());await p.waitForTimeout(300);
 await T(()=>window.__T.R('letters'));await p.waitForTimeout(400);
 check('Glas Briefe: header, no old hub tabs, the letter form stays',await T(()=>!!document.querySelector('.screen.splet>.bghd')&&getComputedStyle(document.querySelector('.screen>.h9tabs')).display==='none'&&!!document.querySelector('.screen .lform')));
 await T(()=>window.__T.R('home'))}
 where='post';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip').forEach(x=>x.remove());window.__T.g().pcOld=1;window.__T.R('home')});await p.waitForTimeout(400);
 check('Glas Start: the tile «Dokumente» became «Post»',await T(()=>!!document.querySelector('.sga[data-k=post][data-to=post]')&&!document.querySelector('.sga[data-k=docs]')));
 await T(()=>document.querySelector('.sga[data-k=post]').click());await p.waitForTimeout(400);
 check('Post (v149: one Post): Brief hinzufügen · Brief schreiben · own address · one list, Glas header',await T(()=>{const sc=document.querySelector('.screen.powr.brfw');return!!sc&&!!sc.querySelector('[data-poa=write]')&&!!sc.querySelector('[data-poa=photo]')&&!!sc.querySelector('.brfaddr')&&!!sc.querySelector(':scope>.bghd [data-act=bgback]')}));
 await T(()=>document.querySelector('[data-poa=write]').click());await p.waitForTimeout(400);
 check('…«Schreiben» opens the own Briefe editor',await T(()=>window.__T.m().route==='letters'&&!!document.querySelector('.lform')));
 await T(()=>document.querySelector('.screen>.bghd [data-act=bgback]').click());await p.waitForTimeout(400);
 check('‹ steps back once: Briefe → Post (not Start)',await T(()=>window.__T.m().route==='post'));
 await T(()=>document.querySelector('[data-poa=photo]').click());await p.waitForTimeout(400);
 check('…«Foto» opens «Brief bekommen»',await T(()=>!!document.querySelector('.dtsheet .mlnew')));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());window.__T.R('dall')});await p.waitForTimeout(300);await T(()=>window.__T.R('mycal'));await p.waitForTimeout(400);
 await T(()=>document.querySelector('.screen>.bghd .bgcb').click());await p.waitForTimeout(400);
 check('‹ in Kalender goes back to Mehr, not to Start',await T(()=>window.__T.m().route==='dall'),await T(()=>window.__T.m().route));
 await T(()=>window.__T.R('eing'));await p.waitForTimeout(400);
 check('Eingang: Scannen · Fotos · Post · Mehr',await T(()=>!!document.querySelector('.sglcap [data-to=post]')&&!document.querySelector('.sglcap [data-sglc=file]')));
 await T(()=>window.__T.R('home'))}
 where='scan glas';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip,.sc9').forEach(x=>x.remove());window.__T.R('home')});await p.waitForTimeout(300);
 await T(()=>window.__T.L.sc9home());await p.waitForTimeout(400);
 const s1=await T(()=>{const sc=document.querySelector('.screen.scgw');return sc?{hd:!!sc.querySelector(':scope>.bghd [data-act=bgback]'),cam:!!sc.querySelector('[data-scg=cam]'),files:!!sc.querySelector('[data-scg=files]'),nat:!!sc.querySelector('[data-scg=nat]'),seg:sc.querySelectorAll('[data-scgk]').length,old:!!document.querySelector('.sc9home'),help:!!sc.querySelector('details.scghelp'),bk:!!sc.querySelector('[data-scg=book],[data-a=book]')}:{}});
 check('Glas Scanner page: Scannen · Blatt/Ausweis · Fertiges holen · Beste Qualität · help, no Buch/Tafel',s1.hd&&s1.cam&&s1.files&&s1.nat&&s1.seg===2&&!s1.old&&s1.help&&!s1.bk,JSON.stringify(s1));
 await T(()=>document.querySelector('[data-scgk=id]').click());await p.waitForTimeout(200);
 check('…«Ausweis · 2 Seiten» is remembered',await T(()=>window.__T.g().scKind==='id'&&document.querySelector('[data-scgk=id]').classList.contains('on')));
 await T(()=>document.querySelector('[data-scgk=doc]').click());await p.waitForTimeout(200);
 await T(()=>document.querySelector('[data-scg=cam]').click());await p.waitForTimeout(500);
 check('…«Scannen» opens the camera scanner',await T(()=>!!document.querySelector('.sc9:not(.sc9home)')));
 await T(()=>{document.querySelectorAll('.sc9').forEach(x=>x.remove());document.documentElement.classList.remove('sc9on');window.__T.R('home')})}
 where='farben ordnen';{await T(()=>{document.querySelectorAll('.dtsheet,.lnqbar,.bdtip,.orbar').forEach(x=>x.remove());const G=window.__T.g();delete G.bdOrd;window.__T.R('dall')});await p.waitForTimeout(500);
 const f1=await T(()=>{const g=document.querySelector('.brg');return{n:g.querySelectorAll(':scope>.brt').length,arc:!!g.querySelector('[data-to=archive]'),fr:!!g.querySelector('[data-to=dsrok]'),post:!!g.querySelector('[data-to=post] .ddf'),life:!!g.querySelector('[data-to=life] .ddf'),col:g.querySelectorAll('.ddf').length,calm:document.querySelectorAll('.brm .fbcalm').length,lifeW:!!document.querySelector('.brm [data-to=life]')}});
 check('Alle Bereiche: 9 coloured folders (no Dokumente/Fristen, + Post, Lebensbuch), Weitere calm',f1.n===11&&!f1.arc&&!f1.fr&&f1.post&&f1.life&&f1.col===11&&f1.calm>=6&&!f1.lifeW,JSON.stringify(f1));
 await T(()=>window.__T.R('home'));await p.waitForTimeout(500);
 check('Start: area tiles are coloured folders',await T(()=>document.querySelectorAll('.sgar .sga .ddf').length>=6));
 const k0=await T(()=>[...document.querySelectorAll('.sgar>button')].map(b=>b.dataset.k));
 const box=async k=>await T(k=>{const r=document.querySelector(`.sgar>button[data-k="${k}"]`).getBoundingClientRect();window.scrollBy(0,0);return{x:r.left+r.width/2,y:r.top+r.height/2}},k);
 await T(()=>document.querySelector('.sgar').scrollIntoView({block:'center'}));await p.waitForTimeout(200);
 let a=await box(k0[0]);await p.mouse.move(a.x,a.y);await p.mouse.down();await p.waitForTimeout(950);await p.mouse.up();await p.waitForTimeout(200);
 check('Hold 0.8 s → tiles wiggle, «Fertig» bar, nothing opened',await T(()=>!!document.querySelector('.sgar.orjig')&&!!document.querySelector('.orbar')&&window.__T.m().route==='home'));
 a=await box(k0[0]);const b2=await box(k0[3]);await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=8;s++){await p.mouse.move(a.x+(b2.x-a.x)*s/8,a.y+(b2.y-a.y)*s/8);await p.waitForTimeout(30)}await p.mouse.up();await p.waitForTimeout(200);
 await T(()=>document.querySelector('.orbar [data-or=done]').click());await p.waitForTimeout(300);
 const k1=await T(()=>window.__T.g().bdOrd&&window.__T.g().bdOrd.start);const jig=await T(()=>!!document.querySelector('.orjig'));
 check('Drag moves «'+k0[0]+'» to the place of «'+k0[3]+'», saved',!!k1&&k1.indexOf(k0[0])===3&&!jig,JSON.stringify(k1));
 await T(()=>{window.__T.R('dall')});await p.waitForTimeout(200);await T(()=>window.__T.R('home'));await p.waitForTimeout(400);
 check('…the order stays after leaving and coming back',await T(k=>[...document.querySelectorAll('.sgar>button')][3].dataset.k===k,k0[0]));
 await T(()=>{delete window.__T.g().bdOrd;window.__T.save();window.__T.R('home')})}
 where='back from areas';{for(const k of ['personal','bsv','fzm','kar','dnach','post']){await T(()=>{document.querySelectorAll('.dtsheet,.orbar').forEach(x=>x.remove());window.__T.R('dall')});await p.waitForTimeout(300);
  await T(k=>[...document.querySelectorAll('.brg>button')].find(x=>(x.dataset.to||x.dataset.v||(x.dataset.k==='fin'?'fzm':''))===k).click(),k);await p.waitForTimeout(400);
  await T(()=>document.querySelector('.screen>.bghd .bgcb').click());await p.waitForTimeout(400);
  check('‹ from «'+k+'» goes back to Alle Bereiche',await T(()=>window.__T.m().route==='dall'),await T(()=>window.__T.m().route))}
 await T(()=>window.__T.R('home'))}
 where='nav edit';{await T(()=>{document.querySelectorAll('.dtsheet,.orbar').forEach(x=>x.remove());delete window.__T.g().bdNav;window.__T.R('ly6')});await p.waitForTimeout(400);
 check('Bottom-bar editor: 4 places, «Mehr» locked, Speichern button',await T(()=>document.querySelectorAll('.bned [data-bn=sel]').length===4&&!!document.querySelector('.bned .bnsl.lk')&&!!document.querySelector('.bned [data-bn=save]')));
 await T(()=>{document.querySelector('[data-bn=sel][data-i="1"]').click();document.querySelector('[data-bn=put][data-k=post]').click()});await p.waitForTimeout(200);
 check('…not saved until «Speichern»',await T(()=>!window.__T.g().bdNav&&!!document.querySelector('.bnchg')));
 await T(()=>document.querySelector('[data-bn=save]').click());await p.waitForTimeout(400);
 check('…saved: the bar shows Start · Post · Butler · Fristen · Mehr',await T(()=>[...document.querySelectorAll('.nav.bdnav [data-act=ly6go]')].map(b=>b.dataset.k).join(',')==='home,post,fristen,mehr'));
 await T(()=>document.querySelector('.nav.bdnav [data-k=post]').click());await p.waitForTimeout(400);
 check('…the new place opens Post',await T(()=>window.__T.m().route==='post'));
 await T(()=>{delete window.__T.g().bdNav;window.__T.save();window.__T.R('home')})}
 where='picker only';{await T(()=>{document.querySelectorAll('.dtsheet,.orbar,.sc9').forEach(x=>x.remove());document.documentElement.classList.remove('sc9on');window.__gum=0;try{const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=c=>{window.__gum++;return o(c)}}catch{}window.__T.L.sc9home()});await p.waitForTimeout(400);
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEklEQVR4nGP4z8CAFTEMNQkAVv4/wawUCusAAAAASUVORK5CYII=','base64');
 for(const [sel,lab] of [['[data-scg=files]','Fertiges holen / Datei'],['[data-scg=nat]','Beste Qualität']]){
  const fc=p.waitForEvent('filechooser',{timeout:4000}).catch(()=>null);await T(sel=>document.querySelector(sel).click(),sel);const ch=await fc;
  const st=await T(()=>({ov:!!document.querySelector('.sc9'),gum:window.__gum}));
  check(lab+': only the picker opens (no camera, no scanner behind)',!!ch&&!st.ov&&!st.gum,JSON.stringify({ch:!!ch,...st}));
  if(ch){await ch.setFiles({name:'brief.png',mimeType:'image/png',buffer:png});await p.waitForTimeout(800);
   check('…after choosing, the scanner opens with that picture (still no camera)',await T(()=>!!document.querySelector('.sc9')&&!window.__gum),await T(()=>({ov:!!document.querySelector('.sc9'),gum:window.__gum})))}
  await T(()=>{document.querySelectorAll('.sc9').forEach(x=>x.remove());document.documentElement.classList.remove('sc9on');window.__T.L.sc9home()});await p.waitForTimeout(400)}
 await T(()=>window.__T.R('home'))}
 where='forms glas';{await T(()=>{document.querySelectorAll('.dtsheet,.sheet-wrap').forEach(x=>x.remove());window.__T.R('dsrok')});await p.waitForTimeout(400);
 check('Fristen: no «Frist oder Aufgabe» button under the list any more',await T(()=>!document.querySelector('.screen.frw [data-act=remnew]')));
 await T(()=>document.querySelectorAll('.sglday')[1].click());await p.waitForTimeout(400);
 const dk=await T(()=>document.querySelectorAll('.sglday')[1].dataset.k);
 await T(()=>document.querySelector('.dtsheet .sgladd').click());await p.waitForTimeout(500);
 check('…a tap on a day opens it, and «Frist oder Aufgabe» there starts a new one on that day',await T(k=>{const e=document.querySelector('form.fgx [name=due]');return!!e&&e.value===k},dk),dk);
 const f1=await T(()=>{const f=document.querySelector('form.fgx');if(!f)return{};const vis=n=>{const e=f.querySelector(`[name=${n}]`);return!!e&&e.offsetParent!==null};return{t:vis('t'),due:vis('due'),who:vis('who'),rep:vis('rep'),tog:!!f.querySelector('.fgtog')}});
 check('Neue Aufgabe: only «Was» and «Wann», the rest under «Weitere Angaben»',f1.t&&f1.due&&!f1.who&&!f1.rep&&f1.tog,JSON.stringify(f1));
 await T(()=>document.querySelector('form.fgx .fgtog').click());await p.waitForTimeout(200);
 check('…«Weitere Angaben» shows them',await T(()=>document.querySelector('form.fgx [name=who]').offsetParent!==null));
 await T(()=>{document.querySelectorAll('.sheet-wrap,.dtsheet').forEach(x=>x.remove());window.__T.R('home')});await p.waitForTimeout(300);
 await T(()=>document.querySelector('[data-act=stcap]').click());await p.waitForTimeout(400);
 check('Erfassen: no «in der App» entries',await T(()=>!!document.querySelector('.dtsheet .strow')&&![...document.querySelectorAll('.dtsheet .strow.stapp')].some(x=>x.offsetParent!==null)));
 await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());window.__T.R('home')})}
 where='v74 contracts';{const r=await T(()=>{const G=window.__T.g(),it=window.__T.Ke().items;const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))};
   it.push({id:'va1',type:'ins',co:'Vodafone Test',cat:'ins_other',start:'2023-03-15',noticeM:1,per:'m',prices:[{from:'2023-03-15',amt:6500,per:'m'},{from:d(40),amt:7900,per:'m'}],files:[],pages:[],ts:Date.now()});
   it.push({id:'va2',type:'ins',co:'Netflix',cat:'ins_other',start:'2022-01-01',noticeM:0,per:'m',prices:[{from:'2022-01-01',amt:1399,per:'m'}],files:[],pages:[],ts:Date.now()});window.__T.save();
   const x=window.__T.va.rise(it.find(z=>z.id==='va1'));return x&&{pct:Math.round(x.pct*10)/10,dl:!!x.dl}});
  check('price rise found: 65 → 79 € = +21,5 %',r&&r.pct===21.5&&r.dl,JSON.stringify(r));
  await T(()=>{window.__T.fz.D().tab='kost';window.__T.R('fzm')});await p.waitForTimeout(500);
  const k=await T(()=>({tabs:document.querySelectorAll('.fvbar button').length,hero:!!document.querySelector('.vahero'),rise:!!document.querySelector('.varise'),abo:[...document.querySelectorAll('.varow')].some(b=>/Netflix/.test(b.textContent)&&b.querySelector('.vatag'))}));
  check('Finanzen: one tab bar (Überblick · Verträge · Steuer · Ausgaben), «Feste Kosten», the price rise card, Netflix as Abo',k.tabs===4&&k.hero&&k.rise&&k.abo,JSON.stringify(k));
  where='v141 finanzen';check('v141: the Finanzen pages carry the folder tabs and «Verträge» is on',await T(()=>{const b=document.querySelector('.fvbar .on');return!!b&&b.dataset.k==='vtr'}));
  await T(()=>{const W=window.__T;W.Ke().items.push({id:'v141i',type:'ins',cat:'ins_legal',co:'ТЕСТ Rechtsschutz AG',start:'2020-01-01',noticeM:3,prices:[{from:'2020-01-01',amt:2000,per:'m'}],pays:[],ts:Date.now()});W.save();W.R('archive')});await p.waitForTimeout(500);
  await T(()=>document.querySelector('[data-act=zlopen][data-k=vers]').click());await p.waitForTimeout(500);
  check('v141: «Versicherungen» shows its contracts and a «Verträge» tab',await T(()=>!!document.querySelector('.fvhero.ins')&&!!document.querySelector('.rmtabs .fvtb[data-k=vtr]')));
  await T(()=>document.querySelector('.rmtabs .fvtb[data-k=vtr]').click());await p.waitForTimeout(400);
  check('v141: each insurance shows «Police fehlt · scannen» until a document is linked',await T(()=>[...document.querySelectorAll('.fvrow')].some(r=>/ТЕСТ/.test(r.textContent)&&r.querySelector('.fvtag.miss'))));
  await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());document.querySelector('[data-act=zladd]').click()});await p.waitForTimeout(400);
  await T(()=>document.querySelector('.fvnewb').click());await p.waitForTimeout(500);
  check('v143: «Neue Versicherung» in the ＋ sheet opens the contract form',await T(()=>window.__T.m().route==='insedit'&&!document.querySelector('.dtsheet')));
  await T(()=>{const W=window.__T;W.Ke().items=W.Ke().items.filter(d=>d.id!=='v141i');W.save();W.fz.D().tab='kost';W.R('fzm')});await p.waitForTimeout(600);
  await T(()=>document.querySelector('.varise [data-act=vakd]').click());await p.waitForTimeout(400);
  check('…«Kündigung vorbereiten» opens a ready letter',await T(()=>window.__T.m().route==='vakd'&&/Sonderkündigung/.test(document.querySelector('[data-valtr]').textContent)));
  await T(()=>window.__T.R('home'));await p.waitForTimeout(500);
  check('Start: the price rise in «Wichtig für Sie» with +21,5 %',await T(()=>[...document.querySelectorAll('.sgp.vapill')].some(x=>/21,5/.test(x.textContent))));
  await T(()=>{const e=window.__T.Ke().items.find(z=>z.id==='va1');document.querySelector('.screen').insertAdjacentHTML('beforeend','<button id="vat1" data-act="vapr" data-id="va1"></button>');document.getElementById('vat1').click()});await p.waitForTimeout(400);
  await T(()=>document.querySelector('[data-act=vaok]').click());await p.waitForTimeout(400);
  check('«Behalten» hides the price rise',await T(()=>!window.__T.va.rises().some(r=>r.e.id==='va1')));
  const c=await T(()=>window.__T.va.csv('Datum;Text;Betrag\n01.11.2026;REWE Markt;-34,80\n02.11.2026;Gehalt;2.500,00\n03.11.2026;Aral Tankstelle;-62,10'));
  check('CSV: only spending, with a category guess',c.length===2&&c[0].a===3480&&c[0].c==='leb'&&c[1].c==='tank',JSON.stringify(c));
  await T(()=>{window.__T.fz.D().tab='aus';window.__T.R('fzm')});await p.waitForTimeout(400);
  await T(()=>document.querySelector('[data-act=vanew]').click());await p.waitForTimeout(400);
  await T(()=>{const s=document.querySelector('.dtsheet');s.querySelector('[data-vf=a]').value='12,50';s.querySelector('[data-vc=tank]').click();s.querySelector('[data-vsave]').click()});await p.waitForTimeout(400);
  check('Ausgaben: a new expense is saved and counted',await T(()=>(window.__T.g().aus.e||[]).some(x=>x.a===1250&&x.c==='tank')&&/12,50/.test(document.querySelector('.screen').textContent)));
  await T(()=>{const G=window.__T.g();G.aus.e=G.aus.e.filter(x=>x.a!==1250);const it=window.__T.Ke().items;for(const id of['va1','va2']){const j=it.findIndex(z=>z.id===id);j>=0&&it.splice(j,1)}window.__T.save();window.__T.R('home')})}

 where='v75 smart search';{await T(()=>{const it=window.__T.Ke().items;it.push({id:'zq1',type:'ins',co:'Stadtwerke ZQ',cat:'ins_other',start:'2020-01-01',noticeM:1,per:'m',prices:[{from:'2020-01-01',amt:9200,per:'m'}],files:[],pages:[],ts:1});
   it.push({id:'zq2',type:'ins',co:'Netflix ZQ',cat:'ins_other',start:'2022-01-01',per:'m',prices:[{from:'2022-01-01',amt:1399,per:'m'}],files:[],pages:[],ts:1});
   it.push({id:'zq3',title:'Rechnung Energie ZQ',snip:'Ihre Abschlagszahlung für Strom beträgt 92,00 Euro',files:[],pages:[],ts:2});
   const G=window.__T.g();G.aus=G.aus||{e:[]};G.aus.e.push({id:'zqa1',d:((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date())),a:4500,c:'tank',w:'Aral ZQ'});window.__T.save();window.__T.R('search')});await p.waitForTimeout(500);
  check('search: empty state shows examples',await T(()=>!!document.querySelector('#sres .zqex button')));
  await T(()=>{const x=document.querySelector('.screen input');x.value='Strom';x.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(400);
  const st=await T(()=>document.getElementById('sres').innerText);
  check('«Strom» finds the contract (Stadtwerke) and the text inside a document',/Stadtwerke ZQ/.test(st)&&/Счёт на оплату · Energie ZQ/.test(st),st.slice(0,300));
  const a1=await T(()=>{const a=window.__T.zq.ans('Was zahle ich für Abos?');return a&&{t:a.t,big:a.big,n:a.rows.length}});
  check('question «Was zahle ich für Abos?» → total of the subscriptions with sources',a1&&/13,99/.test(a1.big)===false?/€/.test(a1.big)&&a1.n>=1:!!a1,JSON.stringify(a1));
  const a2=await T(()=>{const a=window.__T.zq.ans('Was kostet mein Auto im Jahr?');return a&&{rows:a.rows.map(r=>r.t).join('|')}});
  check('«Was kostet mein Auto im Jahr?» counts fuel from spending',a2&&/Tanken|Бензин|Fuel/.test(a2.rows),JSON.stringify(a2));
  const p1=await T(()=>window.__T.zq.per('Ausgaben letzten Monat'));check('time words: «letzten Monat» = the whole previous month',p1&&/-01$/.test(p1.from)&&p1.to>p1.from,JSON.stringify(p1));
  const tm=await T(()=>window.__T.zq.terms('Strom'));check('similar words: Strom brings Stadtwerke and Energie',tm.includes('stadtwerke')&&tm.includes('energie'),tm.join(','));
  await T(()=>{const x=document.querySelector('.screen input');x.value='Was zahle ich für Abos?';x.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(400);
  check('…the answer card is on top of the results',await T(()=>!!document.querySelector('#sres .zqans')));
  await T(()=>document.querySelector('[data-act=zqfav]').click());await p.waitForTimeout(300);
  check('a search can be saved',await T(()=>window.__T.g().srh.fav.includes('Was zahle ich für Abos?')));
  await T(()=>{const G=window.__T.g();G.srh.fav=[];G.aus.e=G.aus.e.filter(x=>x.id!=='zqa1');const it=window.__T.Ke().items;for(const id of['zq1','zq2','zq3']){const j=it.findIndex(z=>z.id===id);j>=0&&it.splice(j,1)}window.__T.save();window.__T.R('home')})}

 where='v76 smart inbox';{await T(()=>{const W=window.__T,G=W.g(),it=W.Ke().items;if(!G.st51t)G.st51t=Date.now()-1000;const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))},de=k=>k.split('-').reverse().join('.');
   it.push({id:'eic1',type:'ins',co:'Stadtwerke EI',polno:'70 112 845',cat:'ins_other',start:'2020-01-01',noticeM:1,per:'m',prices:[{from:'2020-01-01',amt:9200,per:'m'}],files:[],pages:[],ts:1});
   it.push({id:'eid1',title:'Rechnung Strom EI',snip:'Kundennummer: 70 112 845 Gesamtbetrag 92,00 € Fällig am '+de(d(10)),files:[],pages:[],ts:Date.now()+500});
   it.push({id:'eid2',title:'Brief Preis EI',snip:'Sehr geehrte Damen und Herren, Preisanpassung. Kundennummer 70112845. Ab dem 01.03.2027 beträgt Ihr neuer Monatspreis 99,00 €.',files:[],pages:[],ts:Date.now()+600});W.save()});
  const r1=await T(()=>{const d=window.__T.Ke().items.find(x=>x.id==='eid1');return Object.assign(window.__T.ei.read(d),{m:window.__T.ei.match(d)})});
  check('inbox reads amount, due date and number and finds the contract by its number',r1.amt===9200&&!!r1.due&&/70 112 845/.test(r1.num)&&r1.m&&r1.m.id==='eic1'&&r1.m.why==='num',JSON.stringify(r1));
  const r2=await T(()=>window.__T.ei.read(window.__T.Ke().items.find(x=>x.id==='eid2')));check('…a price change letter: new price and date',r2.newP===9900&&r2.newFrom==='2027-03-01',JSON.stringify(r2));
  await T(()=>{window.__T.m().egTab='neu';window.__T.R('eing')});await p.waitForTimeout(400);
  check('the inbox list says «Passt zu: Vertrag …»',await T(()=>[...document.querySelectorAll('.eir')].some(r=>/Счёт на оплату · Strom EI/.test(r.textContent)&&r.querySelector('.eifit'))));
  await T(()=>document.querySelector('[data-act=eiopen][data-id=eid1]').click());await p.waitForTimeout(400);
  const o1=await T(()=>({route:window.__T.m().route,link:document.querySelector('[data-eio=link]')?.checked,rem:document.querySelector('[data-eio=rem]')?.checked,aus:document.querySelector('[data-eio=aus]')?.disabled}));
  check('the card suggests link + reminder; «Ausgaben» is off because the contract already counts it',o1.route==='eik'&&o1.link&&o1.rem&&o1.aus,JSON.stringify(o1));
  await T(()=>document.querySelector('[data-act=eigo]').click());await p.waitForTimeout(400);
  const o2=await T(()=>{const W=window.__T,d=W.Ke().items.find(x=>x.id==='eid1');return{ctr:d.ctr,ok:d.ok,task:(W.g().tasks||[]).some(t=>/Rechnung Strom EI/.test(t.t)),log:(W.g().eiLog||[]).length}});
  check('«Bestätigen» links, adds the reminder, confirms and writes the journal',o2.ctr==='eic1'&&o2.ok===1&&o2.task&&o2.log>=3,JSON.stringify(o2));
  await T(()=>document.querySelector('[data-act=eiopen][data-id=eid2]').click());await p.waitForTimeout(400);await T(()=>document.querySelector('[data-act=eigo]').click());await p.waitForTimeout(400);
  check('…a new price goes into the contract and stage 1 shows the rise',await T(()=>window.__T.va.rises().some(r=>r.e.id==='eic1')));
  await T(()=>window.__T.R('eij'));await p.waitForTimeout(300);const n0=await T(()=>window.__T.Ke().items.find(x=>x.id==='eic1').prices.length);
  await T(()=>{const b=[...document.querySelectorAll('[data-act=eiundo]')].find(x=>/99,00/.test(x.closest('.varow').textContent));b&&b.click()});await p.waitForTimeout(300);
  check('journal «Rückgängig» removes the new price again',await T(()=>window.__T.Ke().items.find(x=>x.id==='eic1').prices.length)===n0-1);
  await T(()=>{const W=window.__T,G=W.g(),it=W.Ke().items;for(const id of['eic1','eid1','eid2']){const j=it.findIndex(z=>z.id===id);j>=0&&it.splice(j,1)}G.tasks=(G.tasks||[]).filter(t=>!/EI\b/.test(t.t));G.eiLog=[];W.save();W.R('home')})}

 where='v77 document connection';{await T(()=>{const W=window.__T,it=W.Ke().items;
   it.push({id:'akc1',type:'ins',co:'Vodafone AK',polno:'4471 902',cat:'ins_other',start:'2023-03-15',noticeM:1,per:'m',prices:[{from:'2023-03-15',amt:5900,per:'m'},{from:'2025-04-01',amt:6500,per:'m'}],files:[],pages:[],ts:1});
   it.push({id:'akd1',title:'Rechnung AK 11',snip:'Rechnung Kundennummer 4471 902 Gesamtbetrag 65,00 €',files:[],pages:[],ts:Date.now()-5e6,date:'2026-11-03',ctr:'akc1'});
   it.push({id:'akd2',title:'Rechnung AK 12',snip:'Rechnung Kundennummer 4471 902 Gesamtbetrag 65,00 €',files:[],pages:[],ts:Date.now()-4e6,date:'2026-12-03'});
   it.push({id:'akd3',title:'Fahrzeugschein AK',dtype:'vehicle',f:{number:'M-AK 1'},files:[],pages:[],ts:1});W.save();
   document.querySelector('.screen').insertAdjacentHTML('beforeend','<button id="akb1" data-act="akopen" data-id="akc1"></button>');document.getElementById('akb1').click()});await p.waitForTimeout(500);
  const a1=await T(()=>({r:window.__T.m().route,bars:document.querySelectorAll('.akpc i').length,tl:[...document.querySelectorAll('.aktl button')].map(b=>b.querySelector('b').textContent).join('|'),unpaid:!!document.querySelector('.aktl button.w')}));
  check('Akte: price bars and the timeline of linked documents (bill without «bezahlt» marked)',a1.r==='akte'&&a1.bars===2&&/Rechnung AK 11/.test(a1.tl)&&!/Rechnung AK 12/.test(a1.tl)&&a1.unpaid,JSON.stringify(a1));
  await T(()=>{window.__T.m().bdid='akd2';window.__T.R('bdoc')});await p.waitForTimeout(600);await T(()=>document.querySelectorAll('.dtsheet').forEach(x=>x.remove()));
  check('a document asks «Gehört das zu „Vodafone AK“?»',await T(()=>!!document.querySelector('.aksug')&&/Vodafone AK/.test(document.querySelector('.aksug').textContent)));
  await T(()=>document.querySelector('[data-act=akyes]').click());await p.waitForTimeout(400);
  check('…«Ja» links it; the card then says «Gehört zu»',await T(()=>window.__T.Ke().items.find(x=>x.id==='akd2').ctr==='akc1'&&!document.querySelector('.aksug')));
  await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const b=document.querySelector('[data-act=akpaid]');b&&b.click()});await p.waitForTimeout(300);
  check('a bill can be marked «bezahlt»',await T(()=>!!window.__T.Ke().items.find(x=>x.id==='akd2').paid));
  await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const b=document.querySelector('[data-act=akun]');b&&b.click()});await p.waitForTimeout(300);
  check('✕ removes the link, the document stays',await T(()=>{const d=window.__T.Ke().items.find(x=>x.id==='akd2');return d&&!d.ctr}));
  await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());document.querySelector('.screen').insertAdjacentHTML('beforeend','<button id="akb2" data-act="akw" data-k="car"></button>');document.getElementById('akb2').click()});await p.waitForTimeout(500);
  check('«Alles zum Auto» gathers the vehicle document',await T(()=>window.__T.m().route==='akw'&&/(Fahrzeugschein|часть I ·) AK/.test(document.querySelector('.screen').textContent)));
  await T(()=>{const W=window.__T,it=W.Ke().items;for(const id of['akc1','akd1','akd2','akd3']){const j=it.findIndex(z=>z.id===id);j>=0&&it.splice(j,1)}W.save();W.R('home')})}

 where='v78 overview';{await T(()=>{const W=window.__T,it=W.Ke().items,d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))},de=k=>k.split('-').reverse().join('.');
   it.push({id:'ubd1',title:'Rechnung UB',snip:'Rechnung Gesamtbetrag 40,00 € Fällig am '+de(d(3)),files:[],pages:[],ts:Date.now()});W.save();W.R('home')});await p.waitForTimeout(500);
  const w1=await T(()=>{const c=document.querySelector('.snsec .snwk');return c&&c.innerText});
  check('Start: «Diese Woche» – next deadline, the tax year and the next bill (with the sum)',!!w1&&/40,00/.test(w1)&&/Steuer|Налог|Tax/.test(w1),JSON.stringify(w1));
  await T(()=>document.querySelector('.snsec .sgh button').click());await p.waitForTimeout(400);
  const u1=await T(()=>({r:window.__T.m().route,n:document.querySelectorAll('.ubb').length}));check('…it opens «Überblick» with seven blocks',u1.r==='ubl'&&u1.n===7,JSON.stringify(u1));
  await T(()=>window.__T.R('ublset'));await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=ubltog][data-k=fam]').click());await p.waitForTimeout(200);
  await T(()=>document.querySelector('[data-act=ublmv][data-k=dl][data-d="-1"]').click());await p.waitForTimeout(200);
  const u2=await T(()=>window.__T.g().ubl);check('«Anpassen»: hide a block and change the order',u2.hide.fam===1&&u2.ord.indexOf('dl')===2,JSON.stringify(u2));
  await T(()=>window.__T.R('ubl'));await p.waitForTimeout(300);check('…the overview follows it',await T(()=>document.querySelectorAll('.ubb').length===6));
  await T(()=>{const W=window.__T,it=W.Ke().items;const j=it.findIndex(z=>z.id==='ubd1');j>=0&&it.splice(j,1);delete W.g().ubl;W.save();W.R('home')})}

 where='v79 mappe, security';{await T(()=>{const W=window.__T,it=W.Ke().items;it.push({id:'abd1',title:'Lohnsteuerbescheinigung AB',files:[],pages:[],ts:1},{id:'abd2',title:'Spendenquittung AB',files:[],pages:[],ts:1});W.save();W.R('mbr')});await p.waitForTimeout(400);
  const a1=await T(()=>({r:window.__T.m().route,lst:document.querySelector('[data-abg=lst]')?.checked,sp:document.querySelector('[data-abg=spend]')?.checked}));
  check('Mappe für Berater: the Steuerberater preset ticks the fitting groups',a1.r==='mbr'&&a1.lst&&a1.sp,JSON.stringify(a1));
  await T(()=>document.querySelector('[data-act=abp][data-k=fam]').click());await p.waitForTimeout(300);
  check('…the Familie preset does not take tax papers',await T(()=>!document.querySelector('[data-abg=lst]')?.checked));
  await T(()=>window.__T.R('sich'));await p.waitForTimeout(300);
  check('Sicherheit & Daten: vault, reminders, backup, family, plans',await T(()=>{const t=document.querySelector('.screen').innerText;return /Tresor|Сейф|Vault/.test(t)&&document.querySelectorAll('[data-act=abrd]').length===5&&!!document.querySelector('[data-act=pvbk]')&&!!document.querySelector('[data-act=abfam]')}));
  await T(()=>{const W=window.__T,G=W.g(),d=n=>{const x=new Date();x.setDate(x.getDate()+n);return ((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(x))};G.tasks=G.tasks||[];G.tasks.push({id:'abt1',t:'Frist AB 25',due:d(25),done:false});W.save();document.querySelector('[data-act=abrd][data-k="30"]').click()});await p.waitForTimeout(300);
  await T(()=>window.__T.R('home'));await p.waitForTimeout(400);
  check('«30 Tage vorher»: a deadline in 25 days shows in «Wichtig für Sie»',await T(()=>(window.__T.m().sgL||[]).some(t=>t.t==='Frist AB 25')));
  await T(()=>{const W=window.__T,G=W.g();G.remDays=14;W.v()});await p.waitForTimeout(300);
  check('…with 14 days it does not',await T(()=>!(window.__T.m().sgL||[]).some(t=>t.t==='Frist AB 25')));
  check('the header logo is the monochrome Butler Docs X mask',await T(()=>{const w=document.querySelector('.sgwm'),c=w&&getComputedStyle(w);return !!w&&/url\(/.test(c.maskImage||c.webkitMaskImage)&&!/gradient/.test(c.backgroundImage)&&w.getBoundingClientRect().width>100&&w.getAttribute('aria-label')==='Butler Docs X – The Silentium'}));
  await T(()=>{const W=window.__T,G=W.g(),it=W.Ke().items;for(const id of['abd1','abd2']){const j=it.findIndex(z=>z.id===id);j>=0&&it.splice(j,1)}G.tasks=G.tasks.filter(t=>t.id!=='abt1');delete G.remDays;delete G.mbr;W.save();W.R('home')})}

 where='v81 kontakte & post';{await T(()=>{const W=window.__T,it=W.Ke().items;it.push({id:'kpc1',type:'ins',co:'Allianz KP',cat:'ins_car',start:'2021-01-01',per:'m',prices:[{from:'2021-01-01',amt:3000,per:'m'}],files:[],pages:[],ts:1});W.save();W.R('kon')});await p.waitForTimeout(400);
  check('Kontakte: one list over people, offices and contract companies',await T(()=>window.__T.kp.all().some(x=>x.n==='Allianz KP'&&x.cat==='fin')&&!!document.querySelector('.kpw [data-act=kpopen]')));
  const im=await T(()=>{const L=window.__T.kp.vcf('BEGIN:VCARD\nVERSION:3.0\nN:Muster;Erika;;;\nFN:Erika Muster\nTEL:+49 170 1234567\nEMAIL:erika@example.de\nEND:VCARD\nBEGIN:VCARD\nFN:Erika Muster\nEND:VCARD');return{n:L.length,r:window.__T.kp.imp(L)}});
  check('VCF import adds a contact once, the double is skipped',im.n===2&&im.r.n===1&&im.r.k===1,JSON.stringify(im));
  await T(()=>{document.querySelector('.screen').insertAdjacentHTML('beforeend','<button id="kpb1" data-act="kpopen" data-k="v:allianz kp"></button>');document.getElementById('kpb1').click()});await p.waitForTimeout(400);
  check('the card of a company shows its contract',await T(()=>window.__T.m().route==='konk'&&/Allianz KP/.test(document.querySelector('.screen').textContent)&&!!document.querySelector('.screen [data-act=akopen]')));
  await T(()=>{const W=window.__T,it=W.Ke().items;it.push({id:'kpd1',title:'Brief Finanzamt KP',party:'Finanzamt KP-Stadt',snip:'Aktenzeichen 143/555/77777 Ihre Einkommensteuer',files:[],pages:[],ts:Date.now()});W.save();W.m().bdid='kpd1';W.R('bdoc')});await p.waitForTimeout(700);
  await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());document.querySelector('[data-act=kpasvg]').click()});await p.waitForTimeout(400);
  const v1=await T(()=>{const x=(window.__T.g().vg||[]).find(z=>(z.docs||[]).includes('kpd1'));return x&&{az:x.az,st:x.st,r:window.__T.m().route}});
  check('«Als Vorgang anlegen»: a case with the Aktenzeichen from the letter',v1&&v1.az==='143/555/77777'&&v1.r==='vgd',JSON.stringify(v1));
  await T(()=>{const b=[...document.querySelectorAll('[data-act=vgst]')].find(x=>x.dataset.k==='wart');b.click()});await p.waitForTimeout(300);
  check('«Wartet auf Antwort» sets the expected answer and a Wiedervorlage task',await T(()=>{const x=window.__T.g().vg.find(z=>(z.docs||[]).includes('kpd1'));return x.st==='wart'&&!!x.exp&&(window.__T.g().tasks||[]).some(t=>t.vg===x.id)}));
  await T(()=>{const b=[...document.querySelectorAll('[data-act=vgst]')].find(x=>x.dataset.k==='zug');b.click()});await p.waitForTimeout(300);
  check('«Zugestellt» needs a proof',await T(()=>window.__T.g().vg.find(z=>(z.docs||[]).includes('kpd1')).st==='wart'&&!!document.querySelector('.dtsheet')));
  const f2=await T(()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const it=window.__T.Ke().items;it.push({id:'kpd2',title:'Antwort Finanzamt',party:'Finanzamt KP-Stadt',snip:'Aktenzeichen 143/555/77777 Bescheid',files:[],pages:[],ts:Date.now()});return window.__T.kp.vgFor(it.find(x=>x.id==='kpd2'))});
  check('a new letter with the same Aktenzeichen is offered as the answer',f2&&f2.why==='az',JSON.stringify(f2));
  await T(()=>{const W=window.__T,G=W.g(),it=W.Ke().items;for(const id of['kpc1','kpd1','kpd2']){const j=it.findIndex(z=>z.id===id);j>=0&&it.splice(j,1)}G.vg=[];G.tasks=(G.tasks||[]).filter(t=>!t.vg);G.contacts=(G.contacts||[]).filter(c=>c.first!=='Erika');W.save();W.R('home')})}

 where='v82 steuerzentrum';{await T(()=>{const W=window.__T,G=W.g(),it=W.Ke().items,y=String(new Date().getFullYear());G.fzm=G.fzm||{};G.fzm.y=G.fzm.y||{};G.fzm.y[y]=(G.fzm.y[y]||[]).concat([{id:'szr1',cat:'arb',amt:4990,d:y+'-03-02',t:'Fachbuch SZ'}]);
   it.push({id:'szd1',title:'Lohnsteuerbescheinigung '+y+' SZ',files:[],pages:[],ts:Date.now()});W.save();W.fz.D().tab='stm';W.R('fzm')});await p.waitForTimeout(400);
  check('Steuer-Mappe shows the year card with status and check',await T(()=>!!document.querySelector('.szcard')));
  const c=await T(()=>window.__T.sz.check(String(new Date().getFullYear())));check('Steuer-Check: Lohnsteuerbescheinigung and Werbungskosten found',c.includes('lst=ok')&&c.includes('wk=ok'),c.join(','));
  await T(()=>document.querySelector('.szcard').click());await p.waitForTimeout(400);
  await T(()=>document.querySelector('[data-act=szst][data-k=ei]').click());await p.waitForTimeout(300);
  check('the user sets «Eingereicht»',await T(()=>window.__T.m().route==='szc'&&window.__T.g().stz.y[String(window.__T.m().szY)].st==='ei'));
  await T(()=>{const W=window.__T,G=W.g(),y=String(new Date().getFullYear()),it=W.Ke().items;G.fzm.y[y]=G.fzm.y[y].filter(r=>r.id!=='szr1');const j=it.findIndex(z=>z.id==='szd1');j>=0&&it.splice(j,1);delete G.stz;W.save();W.R('home')})}

 where='v83 kalender & bell';{const h1=await T(()=>window.__T.kn.hol(2026,'BY'));const h2=await T(()=>window.__T.kn.hol(2026,'BE'));
  check('holidays by Bundesland: Bayern has Fronleichnam, Berlin has Frauentag',h1.includes('Fronleichnam')&&!h1.includes('Frauentag')&&h2.includes('Frauentag')&&h1.includes('Ostermontag'),h1.join(','));
  const q=await T(()=>window.__T.kn.parse('Termin mit Vermieter 5.12. 15 Uhr'));check('quick entry understands date and time',q&&/-12-05$/.test(q.date)&&q.time==='15:00'&&/Vermieter/.test(q.title),JSON.stringify(q));
  await T(dt=>{const G=window.__T.g();G.events=G.events||[];G.events.push({id:'kne1',title:'Zahnarzt KN',date:dt,time:'15:30',type:'event'});window.__T.save();window.__T.R('kal')},q.date);await p.waitForTimeout(400);
  await T(()=>{const x=document.querySelector('[data-knq]');x.value='Termin mit Vermieter 5.12. 15 Uhr';document.querySelector('[data-act=knadd]').click()});await p.waitForTimeout(300);
  check('a clash is shown with the next free hour',await T(()=>/Zahnarzt KN/.test(document.querySelector('.kncl')?.textContent||'')&&!!document.querySelector('[data-kns="17:00"]')));
  await T(()=>document.querySelector('[data-kns="17:00"]').click());await p.waitForTimeout(300);
  check('…taking the free hour saves it',await T(()=>(window.__T.g().events||[]).some(e=>/Vermieter/.test(e.title)&&e.time==='17:00')));
  await T(()=>{window.__T.m().knV='week';window.__T.v()});await p.waitForTimeout(300);check('week view has 7 days',await T(()=>document.querySelectorAll('.knday').length===7));
  await T(()=>window.__T.R('home'));await p.waitForTimeout(400);await T(()=>document.querySelector('[data-to=nz]').click());await p.waitForTimeout(400);
  check('Start bell opens the one list of notifications',await T(()=>window.__T.m().route==='nz'&&!!document.querySelector('.nzw')));
  await T(()=>{const G=window.__T.g();G.events=(G.events||[]).filter(e=>e.id!=='kne1'&&!/Vermieter/.test(e.title));delete G.nz;window.__T.save();window.__T.R('home')})}

 where='v84 kaeufe & gesundheit';{await T(()=>{const G=window.__T.g();G.kauf=[{id:'kgt1',n:'Testgerät KG',shop:'Shop',d:'2026-01-10',p:9900,gar:'2029-01-10',docs:[],rep:[]}];G.ges={vis:[],med:[],imp:[{id:'kgi',n:'Tetanus',d:'2018-01-01',next:'2028-01-01'}],lab:[]};window.__T.save();window.__T.R('kauf')});await p.waitForTimeout(400);
  check('Gewährleistung is 2 years from the purchase, apart from the Garantie',await T(()=>window.__T.kg.gew({d:'2026-01-10'}))==='2028-01-10');
  check('purchases list shows the purchase',await T(()=>/Testgerät KG/.test(document.querySelector('.kgw')?.textContent||'')));
  const dl=await T(()=>window.__T.kg.dl());check('Garantie, Gewährleistung and the booster are deadlines',dl.includes('2029-01-10')&&dl.includes('2028-01-10')&&dl.includes('2028-01-01'),dl.join(','));
  await T(()=>document.querySelector('[data-act=kgopen][data-id=kgt1]').click());await p.waitForTimeout(400);
  check('card shows both and the letter to the shop',await T(()=>window.__T.m().route==='kaufd'&&!!document.querySelector('[data-act=kglet]')));
  await T(()=>document.querySelector('[data-act=kglet]').click());await p.waitForTimeout(300);check('letter is a ready Mängelanzeige',await T(()=>/Mängelanzeige – Testgerät KG/.test(document.querySelector('[data-kgl]')?.value||'')));
  await T(()=>document.querySelectorAll('.dtsheet,.bsvsh').forEach(x=>x.remove()));
  const hs=await T(()=>window.__T.kg.hash('1234'));await T(h=>{window.__T.g().ges.pin=h;window.__T.save();window.__T.R('ges')},hs);await p.waitForTimeout(400);
  check('health opens only with its code',await T(()=>!!document.querySelector('[data-kgp]')&&!/Tetanus/.test(document.querySelector('.screen').textContent)));
  await T(()=>{document.querySelector('[data-kgp]').value='1234';document.querySelector('[data-act=kgunlock]').click()});await p.waitForTimeout(500);await T(()=>{window.__T.m().kgH='imp';window.__T.v()});await p.waitForTimeout(300);
  check('…the right code opens it',await T(()=>/Tetanus/.test(document.querySelector('.kgw')?.textContent||'')));
  await T(()=>{const G=window.__T.g();delete G.kauf;delete G.ges;window.__T.save();window.__T.R('home')})}

 where='v85 werkzeuge';{await T(()=>window.__T.R('profile'));await p.waitForTimeout(400);
  check('profile has details, data, rules and help',await T(()=>['tlxp','tlxd','tlxr','tlxh'].every(r=>!!document.querySelector('.tlxent[data-to='+r+']'))));
  await T(()=>window.__T.R('tlxp'));await p.waitForTimeout(300);await T(()=>{document.querySelector('[data-tlxs]').value='123';document.querySelector('[data-act=tlxpsave]').click()});await p.waitForTimeout(200);
  check('Steuer-ID must have 11 digits',await T(()=>!!document.querySelector('[data-tlxe]').textContent&&!window.__T.g().pd.sid));
  await T(()=>{document.querySelector('[data-tlxs]').value='12345678901';document.querySelector('[data-act=tlxpsave]').click()});await p.waitForTimeout(200);check('…a valid one is kept',await T(()=>window.__T.g().pd.sid==='12345678901'));
  await T(()=>{const it=window.__T.Ke().items;it.push({id:'tq1',title:'Doppelt TLX',pages:[{},{}],files:[],ts:1},{id:'tq2',title:'doppelt tlx',pages:[{},{}],files:[],ts:2});window.__T.g().kauf=[{id:'k9',n:'Föhn',shop:'dm',d:'2026-02-01',p:2999,docs:[],rep:[]}];window.__T.save()});
  check('duplicates are found by title and pages',await T(()=>window.__T.tlx.dups())>=1);
  const cv=await T(()=>window.__T.tlx.csv('kauf'));check('purchases CSV for Excel with Gewährleistung',/^﻿Produkt;/.test(cv)&&/Föhn;dm;2026-02-01;29,99;;;2028-02-01/.test(cv),cv.slice(0,160));
  await T(()=>window.__T.R('tlxd'));await p.waitForTimeout(600);check('data screen shows counts and checks',await T(()=>!!document.querySelector('.tlxcn')&&/Duplikat|duplicate|дубликат/i.test(document.querySelector('.tlxw').textContent)));
  await T(()=>{const b=document.querySelector('[data-act=tlxcsv][data-k=kauf]');b.click()});await p.waitForTimeout(200);
  check('an export is written to the security log',await T(()=>(window.__T.g().secLog||[]).some(x=>x.k==='csv')));
  await T(()=>window.__T.R('sich'));await p.waitForTimeout(400);check('the log is shown in Sicherheit',await T(()=>!!document.querySelector('.tlxlog .tlxle')));
  check('help finds the warranty answer',(await T(()=>window.__T.tlx.faq('Garantie Gewährleistung')))[0]==='4');
  await T(()=>{const G=window.__T.g(),F=window.__T.Ke().folders.find(f=>!f.sp);G.rules=[{id:'rt',w:'Finanzamt Testhausen',f:F.id,ts:Date.now()-1000,n:0}];window.__T.Ke().items.push({id:'tr1',title:'Bescheid',party:'Finanzamt Testhausen',pages:[],files:[],ts:Date.now(),folder:''},{id:'tr0',title:'Alt',party:'Finanzamt Testhausen',pages:[],files:[],ts:5,folder:''});window.__T.save()});
  await T(()=>window.__T.tlx.apply());const rr=await T(()=>{const it=window.__T.Ke().items;return[it.find(d=>d.id==='tr1').folder,it.find(d=>d.id==='tr0').folder,window.__T.g().rules[0].f]});
  check('a rule moves only new documents',rr[0]===rr[2]&&rr[1]==='',JSON.stringify(rr));
  await T(()=>{const G=window.__T.g();G.rules=[];delete G.kauf;const K=window.__T.Ke();for(let j=K.items.length-1;j>=0;j--)if(['tq1','tq2','tr1','tr0'].includes(K.items[j].id))K.items.splice(j,1);window.__T.save();window.__T.R('home')})}

 where='v86 profil & mitteilungen';{await T(()=>{const me=window.__T.g().me;me.addr='Wohnweg 1, 11111 A';me.post='Postfach 9, 22222 B';window.__T.save()});
  check('letters use the postal address',(await T(()=>window.__T.tlx.me().addr))==='Postfach 9, 22222 B');
  await T(()=>window.__T.R('tlxp'));await p.waitForTimeout(400);await T(()=>{document.querySelector('[data-tlxa=post]').value='';document.querySelector('[data-act=tlxpsave]').click()});await p.waitForTimeout(200);
  check('…without it the home address',(await T(()=>window.__T.tlx.me().addr))==='Wohnweg 1, 11111 A');
  const nz=await T(()=>{const G=window.__T.g();G.kauf=[{id:'kz',n:'Gerät NZ',d:((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date(Date.now()-715*864e5))),docs:[],rep:[]}];window.__T.save();return window.__T.nz.items()});
  check('a purchase deadline is in the bell as Käufe',nz.some(x=>/Gerät NZ=kauf$/.test(x)),nz.filter(x=>/NZ/.test(x)).join());
  const c0=await T(()=>window.__T.nz.count());await T(()=>{window.__T.g().nz.off={kauf:1};window.__T.save()});
  check('a switched-off area leaves the bell',!(await T(()=>window.__T.nz.items())).some(x=>/Gerät NZ/.test(x)));
  await T(()=>{const D=window.__T.g().nz;D.off={};D.read={};window.__T.m().nzS='neu';window.__T.m().nzF='all';window.__T.save();window.__T.R('nz')});await p.waitForTimeout(400);
  await T(()=>{const b=[...document.querySelectorAll('[data-act=nzsn]')].find(x=>/Gerät NZ/.test(x.dataset.k));b.click()});await p.waitForTimeout(300);await T(()=>document.querySelector('.bsvsh [data-n="3"]').click());await p.waitForTimeout(300);
  check('a snoozed notice moves to Später and out of the count',await T(()=>!/Gerät NZ/.test(document.querySelector('.nzw').textContent))&&(await T(()=>window.__T.nz.count()))===c0-1);
  await T(()=>{window.__T.m().nzS='sn';window.__T.v()});await p.waitForTimeout(300);check('…and is listed there',await T(()=>/Gerät NZ/.test(document.querySelector('.nzw').textContent)));
  const zn=await T(()=>window.__T.tlx.zip());check('the full archive is built',zn>=1);
  await T(()=>{const G=window.__T.g();delete G.kauf;G.nz={};window.__T.save();window.__T.R('home')})}

 where='v87 butler rechte';{const blk=await T(()=>window.__T.brx.cmd('Wann ist meine nächste Impfung?'));
  check('health is closed for Butler by default',/Gesundheit|Здоровье|Health/.test(blk)&&/gesperrt|закрыт|closed/.test(blk),blk);
  const ok=await T(()=>window.__T.brx.cmd('Was habe ich diesen Monat ausgegeben?'));check('…money is open',!/gesperrt|закрыт|closed/.test(ok),ok);
  await T(()=>{window.__T.g().brx.off.fin=1;window.__T.save()});check('a closed area wins over every answer',/gesperrt|закрыт|closed/.test(await T(()=>window.__T.brx.cmd('Was habe ich diesen Monat ausgegeben?'))));
  await T(()=>{delete window.__T.g().brx.off.fin;window.__T.save()});
  const n0=await T(()=>window.__T.brx.tx());await T(()=>window.__T.brx.cmd('ausgegeben 12 euro für kaffee'));const n1=await T(()=>window.__T.brx.tx());
  const lg=await T(()=>window.__T.brx.log());check('an expense from the chat is in the journal',n1===n0+1&&/\|new\|tx\|0$/.test(lg[0]||''),lg[0]+' '+n0+'/'+n1);
  await T(id=>{window.__T.R('brx')},null);await p.waitForTimeout(400);await T(()=>document.querySelector('.brxw [data-act=eiundo]').click());await p.waitForTimeout(300);
  check('…and can be undone',(await T(()=>window.__T.brx.tx()))===n0&&/\|1$/.test((await T(()=>window.__T.brx.log()))[0]));
  await T(()=>{const G=window.__T.g(),F=window.__T.Ke().folders.find(f=>!f.sp);G.rules=[{id:'rb',w:'Zollamt Brx',f:F.id,ts:Date.now()-1000,n:0}];window.__T.Ke().items.push({id:'brd',title:'Zoll',party:'Zollamt Brx',pages:[],files:[],ts:Date.now(),folder:'x0'});window.__T.save();window.__T.tlx.apply()});
  const mv=await T(()=>window.__T.brx.log())[0];check('a rule move is logged',/\|move\|/.test((await T(()=>window.__T.brx.log()))[0]));
  await T(()=>{window.__T.R('brx')});await p.waitForTimeout(300);await T(()=>document.querySelector('.brxw [data-act=eiundo]').click());await p.waitForTimeout(300);
  check('…and undo puts the document back',await T(()=>window.__T.Ke().items.find(d=>d.id==='brd').folder==='x0'));
  await T(()=>window.__T.R('profile'));await p.waitForTimeout(400);check('profile leads to Butler: Rechte & Verlauf',await T(()=>!!document.querySelector('.pgsec[data-pgk=but] [data-to=brx]')&&document.querySelectorAll('.pgk').length===4));
  check('v127 profile: keys open their group, vibration can be switched off',await T(async()=>{document.querySelector('.pgk[data-k=aus]').click();await new Promise(r=>setTimeout(r,200));const s=document.querySelector('.screen.egpro');const ok=s.dataset.pgt==='aus'&&getComputedStyle(document.querySelector('.pgsec[data-pgk=aus]')).display!=='none';document.querySelector('.pghapt').click();const off=window.__T.g().bdHapt===false;document.querySelector('.pghapt').click();document.querySelector('.pgbk2').click();return ok&&off&&window.__T.g().bdHapt!==false&&s.dataset.pgt===''}));
  await T(()=>window.__T.R('home'));await p.waitForTimeout(500);check('v127 «Ihre Bereiche · Alle» opens all areas',await T(()=>{const b=document.querySelector('.gsh button');return !b||b.dataset.to==='dall'}));
  await T(()=>{window.__T.R('home')});await p.waitForTimeout(500);check('v128 the green «＋» in a Bereich stays at the bottom from the start',await T(async()=>{const r=document.querySelector('.gsroom');if(!r)return true;r.click();await new Promise(x=>setTimeout(x,30));const f=document.querySelector('.zlfab');if(!f)return true;const a=f.getBoundingClientRect().top;await new Promise(x=>setTimeout(x,500));const b=f.getBoundingClientRect().top;return Math.abs(a-b)<20&&b>innerHeight/2}));
  await T(()=>{window.__T.R('home')});await p.waitForTimeout(500);check('v135 every tile in «Ihre Bereiche» shows its sign',await T(()=>[...document.querySelectorAll('.gsar .gsrow :is(.sga,.gsroom)>.ddf>svg')].every(s=>getComputedStyle(s).display!=='none')));
  check('v136 «Семья»: family folder opens, a person can be added',await T(async()=>{const T2=window.__T;T2.R('fdoc');await new Promise(r=>setTimeout(r,400));const ok1=!!document.querySelector('.screen.fdscr');document.querySelector('[data-act=fmdnew]').click();await new Promise(r=>setTimeout(r,300));document.querySelector('[data-act=fmdrel]').click();await new Promise(r=>setTimeout(r,200));document.querySelector('.knsh [data-knv=son]').click();document.querySelector('.fdin[data-fd=name]').value='Testkind';document.querySelector('[data-act=fmdsave]').click();await new Promise(r=>setTimeout(r,400));const p=(T2.g().contacts||[]).find(c=>c.first==='Testkind');const ok2=!!p&&p.fam&&p.fam.rel==='son';if(p){p.fam=null;p.cat='other'}T2.m().fdp=null;T2.R('home');return ok1&&ok2}));
  await T(()=>{const G=window.__T.g(),K=window.__T.Ke();G.rules=[];for(let j=K.items.length-1;j>=0;j--)if(K.items[j].id==='brd')K.items.splice(j,1);window.__T.save();window.__T.R('home')})}

 where='v88 regeln 2.0 & bericht';{await T(()=>{const G=window.__T.g();G.rules=[{id:'rh',w:'Kasse Hzwei',task:1,vg:1,ts:Date.now()-1000,n:0},{id:'rp',w:'Kasse Hzwei',f:'zz',ts:Date.now()-1000,n:0,pause:1}];G.tasks=G.tasks||[];window.__T.Ke().items.push({id:'hd1',title:'Brief',party:'Kasse Hzwei',pages:[],files:[],ts:Date.now(),folder:'x1'});window.__T.save()});
  const t0=await T(()=>window.__T.g().tasks.length);await T(()=>window.__T.tlx.apply());
  const r=await T(()=>{const G=window.__T.g(),d=window.__T.Ke().items.find(x=>x.id==='hd1');return{task:G.tasks.length,vg:(G.vg||[]).some(x=>(x.docs||[]).includes('hd1')),folder:d.folder,n:G.rules[0].n}});
  check('a rule can create a task and a Vorgang',r.task===t0+1&&r.vg&&r.n===1,JSON.stringify(r));check('a paused rule does nothing',r.folder==='x1');
  const lg=await T(()=>window.__T.brx.log().slice(0,2).join(' '));check('…both steps are in Butler’s journal',/\|vg\|/.test(lg)&&/\|new\|tasks\|/.test(lg),lg);
  await T(()=>{window.__T.R('tlxr')});await p.waitForTimeout(400);await T(()=>document.querySelector('[data-act=tlxradd][data-id=rh]').click());await p.waitForTimeout(300);
  check('the editor shows which documents would match',await T(()=>/1/.test(document.querySelector('[data-tlxpv]').textContent)));
  await T(()=>document.querySelectorAll('.bsvsh').forEach(x=>x.remove()));
  await T(()=>{const G=window.__T.g();G.kauf=[{id:'kh',n:'Toaster H',d:new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,8)+'01',docs:[],rep:[]}];window.__T.m().ublP='m';window.__T.save();window.__T.R('ubl')});await p.waitForTimeout(500);
  check('the overview has Käufe & Garantie',await T(()=>/Toaster H/.test(document.querySelector('.ubs').textContent)));
  const rep=await T(()=>window.__T.ub.rep());check('the report takes the blocks with their sources',rep.L2.some(x=>x.h)&&rep.L2.some(x=>x.src),JSON.stringify(rep).slice(0,200));
  check('…and becomes a PDF',(await T(()=>window.__T.ub.pdf()))>1000);
  await T(()=>{const G=window.__T.g(),K=window.__T.Ke();G.rules=[];delete G.kauf;G.vg=(G.vg||[]).filter(x=>!(x.docs||[]).includes('hd1'));for(let j=K.items.length-1;j>=0;j--)if(K.items[j].id==='hd1')K.items.splice(j,1);window.__T.save();window.__T.R('home')})}

 where='v90 sprache';{await T(()=>{const G=window.__T.g();const d={id:'lxd',title:'Personalausweis',pages:[],files:[],ts:Date.now()};window.__T.Ke().items.push(d);d.end=((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date(Date.now()+400*864e5)));
   G.events=(G.events||[]).filter(e=>e.id!=='dcv_'+d.id);G.events.push({id:'dcv_'+d.id,title:(d.title||'—')+' · Срок действия',date:d.end,type:'event',yearly:!1,dcdoc:d.id});
   G.eiLog=G.eiLog||[];G.eiLog.unshift({id:'lx1',ts:Date.now(),k:'arch',t:'Убрано в архив: X',u:{},tk:['eit','l_arch',{t:'X'}]});
   G.tasks=G.tasks||[];G.tasks.push({id:'lxt',t:'Ответить: Y',tk:['tlxt','taskT',{t:'Y'}],tkT:'Ответить: Y',done:!1},{id:'lxu',t:'Meine eigene Aufgabe',tk:['tlxt','taskT',{t:'Z'}],tkT:'Ответить: Z',done:!1});
   G.lxL='ru';G.lang='de';window.__T.save();window.__T.R('home')});await p.waitForTimeout(600);
  const r=await T(()=>{const G=window.__T.g();return{ev:G.events.filter(e=>e.dcdoc).map(e=>e.title).join('|'),lg:G.eiLog.find(x=>x.id==='lx1').t,t1:G.tasks.find(x=>x.id==='lxt').t,t2:G.tasks.find(x=>x.id==='lxu').t}});
  check('automatic calendar entries follow the language',!/[А-Яа-я]/.test(r.ev),r.ev);check('Butler’s journal follows the language',!/[А-Яа-я]/.test(r.lg),r.lg);
  check('a task Butler wrote follows the language',r.t1==='Antworten: Y',r.t1);check('…a task the user changed stays as it is',r.t2==='Meine eigene Aufgabe');
  await T(()=>{const G=window.__T.g();G.tasks=G.tasks.filter(x=>!/^lx/.test(x.id));G.eiLog=G.eiLog.filter(x=>x.id!=='lx1');const K=window.__T.Ke();for(let j=K.items.length-1;j>=0;j--)if(K.items[j].id==='lxd')K.items.splice(j,1);window.__T.save()})}

 where='v91 sprache & mappen';{const n0=await T(()=>window.__T.mp.n());await T(()=>window.__T.mp.nw('kredit'));const n1=await T(()=>window.__T.mp.n());await T(()=>window.__T.mp.nw('kredit'));const n2=await T(()=>window.__T.mp.n());
  check('a template already in work opens the existing collection',n2===n1&&n1<=n0+1,n0+'/'+n1+'/'+n2);
  await T(()=>window.__T.mp.push());check('an untouched second copy is removed',(await T(()=>window.__T.mp.dd()))&&(await T(()=>window.__T.mp.n()))===n1);
  await T(()=>{window.__T.g().lang='ru';window.__T.save();window.__T.v()});await p.waitForTimeout(300);
  const hl=await T(()=>window.__T.hol());check('holidays are named in the app language',hl.includes('Рождество')&&hl.includes('Новый год')&&!hl.some(x=>/Weihnacht|Neujahr/.test(x)),hl.join(','));
  await T(()=>{window.__T.g().lang='de';window.__T.save();window.__T.R('home')});await p.waitForTimeout(300)}

 where='v92 arbeit & business';{await T(()=>{const G=window.__T.g();G.kar=G.kar||{};G.kar.tab='job';G.kar.jobs=(G.kar.jobs||[]).filter(j=>j.id!=='aj1');G.kar.jobs.push({id:'aj1',co:'Testfirma AW',role:'Angestellte',from:'2026-01',to:'2099-12',docs:[],proj:[]});G.awz={seen:Date.now(),wk:[],bw:[{id:'ab1',co:'Firma Warten',d:'2026-01-05',st:'sent'}]};window.__T.save();window.__T.R('kar')});await p.waitForTimeout(500);
  check('the employer tab shows chips, this week and the tiles',await T(()=>!!document.querySelector('.awch em.on')&&/Befristet|Срочный|Fixed/.test(document.querySelector('.awch').textContent)&&!!document.querySelector('.awcard')&&document.querySelectorAll('.awtiles button').length===4));
  check('a night shift over midnight counts right',(await T(()=>window.__T.aw.dur({von:'22:00',bis:'06:00',pa:30})))===7.5);
  check('holiday days skip weekends and public holidays',(await T(()=>window.__T.aw.work('2026-12-21','2026-12-27')))===4);
  await T(()=>{window.__T.g().awz.pat={j:'aj1',start:'2026-01-05',seq:['F','S','-']};window.__T.save()});
  check('the shift rhythm repeats',(await T(()=>{const a=window.__T.aw.plan('2026-01-08'),b=window.__T.aw.plan('2026-01-07');return(a&&a.typ)+(b?'x':'-')}))==='F-');
  await T(()=>window.__T.R('awz'));await p.waitForTimeout(400);await T(()=>{window.__T.m().awzT='p';window.__T.v()});await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=awcal]').click());await p.waitForTimeout(300);
  check('the shift plan goes into the calendar only on a tap',await T(()=>(window.__T.g().events||[]).filter(e=>e.aw).length>=15));
  await T(()=>{window.__T.R('awb')});await p.waitForTimeout(300);check('applications list shows «awaiting reply»',await T(()=>/Firma Warten/.test(document.querySelector('.aww').textContent)));
  await T(()=>{const G=window.__T.g();G.bzx={on:1,firm:{n:'Test GmbH AW',klein:true,addr:'Str 1\n12345 Ort',stnr:'1/2/3',own:'A B'},cust:[{id:'bc1',n:'Kunde X'}],inv:[{id:'bi1',no:'RE-2026-001',d:'2026-01-10',due:'2026-01-24',dd:14,cust:'bc1',items:[{t:'Arbeit',q:2,u:'Std.',p:5000,r:0}]}],exp:[],docs:[],dk:{},tk:{},ang:[],prod:[{id:'bp1',t:'Teil',u:'Stk.',p:1000,r:19,stock:10,min:3}],lager:true};window.__T.save()});
  check('a reminder letter is built in German',/^Zahlungserinnerung – Rechnung RE-2026-001/.test(await T(()=>window.__T.bp.text('bi1','ze'))));
  await T(()=>{window.__T.bp.open(null,'ang');const c=window.__T.bp.cur();c.cust='bc1';c.items=[{t:'Angebot X',q:1,u:'',p:9900,r:0}];window.__T.v()});await p.waitForTimeout(300);
  const aid=await T(()=>window.__T.bp.commit());check('a quote is kept apart and is no income',!!aid&&(await T(()=>window.__T.g().bzx.ang.length))===1&&(await T(()=>window.__T.g().bzx.inv.length))===1);
  await T(()=>{window.__T.bp.open(null);const c=window.__T.bp.cur();c.cust='bc1';c.items=[{t:'Teil',q:4,u:'Stk.',p:1000,r:0,pid:'bp1'}];window.__T.v()});await p.waitForTimeout(300);await T(()=>window.__T.bp.commit());await T(()=>window.__T.bp.commit());
  check('stock goes down once for a saved invoice',(await T(()=>window.__T.g().bzx.prod[0].stock))===6);
  check('the business report becomes a PDF',(await T(()=>window.__T.bp.rep()))>1000);
  await T(()=>{const G=window.__T.g();G.kar.tab='biz';window.__T.R('kar')});await p.waitForTimeout(400);check('Mein Business shows quote, reminder and «Mehr»',await T(()=>!!document.querySelector('[data-act=bzxang]')&&!!document.querySelector('[data-act=bzpm]')&&!!document.querySelector('.bzpmore')));
  await T(()=>{const G=window.__T.g();delete G.bzx;G.kar.jobs=G.kar.jobs.filter(j=>j.id!=='aj1');G.kar.tab='job';G.events=(G.events||[]).filter(e=>!e.aw);delete G.awz;window.__T.save();window.__T.R('home')})}

 where='v93-94 icons & behoerden categories';{
  check('emojis map to one folder icon',(await T(()=>window.__T.bkx.emo('🧾')))==='receipt,fin');
  check('an office gets its category from what it is',(await T(()=>[window.__T.bkx.auto({src:'fa'}),window.__T.bkx.auto({n:'Stadtwerke Aschaffenburg'}),window.__T.bkx.auto({n:'AOK Bayern'}),window.__T.bkx.auto({n:'Kleingartenverein'})].join(',')))==='fin,wohn,ges,weit');
  check('a category chosen by hand wins',(await T(()=>window.__T.bkx.kat({src:'fa',kat:'recht'})))==='recht');
  await T(()=>{const G=window.__T.g();G.bsv=G.bsv||{};G.bsv.items=(G.bsv.items||[]).filter(x=>!/^bk/.test(x.id));G.bsv.items.push({id:'bk1',n:'Finanzamt Teststadt',e:'🧾',src:'fa',tel:'0123 456',who:[],links:[],nums:[]},{id:'bk2',n:'Hausarzt Test',e:'🩺',src:'arzt',who:[],links:[],nums:[]});
   const K=window.__T.Ke();K.items=K.items.filter(d=>!/^bkd/.test(d.id));K.items.push({id:'bkd1',title:'Einkommensteuerbescheid 2025 Finanzamt Teststadt',files:[],pages:[],ts:2},{id:'bkd2',title:'Kindergeld Familienkasse Schreiben',files:[],pages:[],ts:3});window.__T.save();window.__T.R('bsv')});await p.waitForTimeout(500);
  check('the offices home shows categories, frequently used and a scan button',await T(()=>document.querySelectorAll('.bkxg4 .bkxt').length===4&&!!document.querySelector('.bkxoft .bsvrow')&&!!document.querySelector('[data-act=bkxscan]')&&!!document.querySelector('.bsvrow .bsvemo .ikf')));
  check('documents of a category are found and sorted into sub-folders',(await T(()=>window.__T.bkx.docs('fin')))>=2&&/f_bes|f_erk/.test(await T(()=>window.__T.bkx.subs('fin')))&&/f_kig/.test(await T(()=>window.__T.bkx.subs('fin'))));
  await T(()=>document.querySelector('[data-act=bkxkat][data-k=fin]').click());await p.waitForTimeout(400);
  check('v125: a category opens the area room on «Kontakte» with its offices',await T(()=>window.__T.m().route==='zla'&&!!document.querySelector('.rm-kon')&&/Finanzamt Teststadt/.test(document.querySelector('.screen').textContent)));
  await T(()=>{window.__T.L.bkxsub&&0;window.__T.R('bkxc')});await p.waitForTimeout(400);
  check('the old category screen still has three tabs and three actions',await T(()=>document.querySelectorAll('.bkxtabs button').length===3&&document.querySelectorAll('.bkxacts button').length===3&&/Finanzamt Teststadt/.test(document.querySelector('.bkxc').textContent)));
  await T(()=>{const G=window.__T.g();G.bsv.items=G.bsv.items.filter(x=>!/^bk/.test(x.id));const K=window.__T.Ke();K.items=K.items.filter(d=>!/^bkd/.test(d.id));window.__T.save()});
 }

 where='v94 vorsorge & nachlass';{
  check('assets are sorted into the six categories',(await T(()=>[{type:'property'},{name:'Mein Auto VW Golf'},{type:'stocks',ik:'etf'},{type:'valuable'},{type:'business'},{name:'Werkzeug'}].map(o=>window.__T.vnx.cat(o)).join(',')))==='immo,fz,kto,wert,bet,son');
  await T(()=>{const G=window.__T.g();G.fin=G.fin||{};G.fin.assets=(G.fin.assets||[]).filter(a=>!/^vt/.test(a.id));G.fin.assets.push({id:'vt1',name:'Testwohnung Musterstadt',type:'property',value:25000000,cost:20000000,cur:'EUR',orig:'Ordner Wohnzimmer',x:{qm:'70'}});
   G.vnx={need:{test:1,vv:1,pv:0,bv:0,bs:0},aneed:{immo:1,fz:1,kto:0,wert:0,bet:0,son:0},chk:{},ins:[{id:'vi1',cat:'kon',t:'Notar anrufen',txt:'x',who:'',docs:[],conf:0},{id:'vi2',cat:'dig',t:'Geheimkonto',txt:'y',who:'',docs:[],conf:1}]};G.dnach={tab:'v'};window.__T.save();window.__T.R('dnach')});await p.waitForTimeout(500);
  check('the Verfügungen tab shows five papers, four rows, status and next check',await T(()=>document.querySelectorAll('.vnxtiles .vnxt').length===6&&document.querySelectorAll('.vnxrows .vnxr').length===4&&!!document.querySelector('.vnxst .vnxring')&&!!document.querySelector('[data-act=vnxchk]')));
  await T(()=>{window.__T.g().dnach.tab='a';window.__T.v()});await p.waitForTimeout(300);
  check('the Vermögen tab shows the categories, the passport and the status',await T(()=>document.querySelectorAll('.vnxrows .vnxr').length===6&&!!document.querySelector('[data-act=vnxpass]')&&/50/.test(document.querySelector('.vnxst').textContent)));
  await T(()=>document.querySelector('[data-act=vnxnew]').click());await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=vnxfk][data-k=fz]').click());await p.waitForTimeout(300);
  await T(()=>{const f=(k,v)=>{document.querySelector('[data-vf="'+k+'"]').value=v};f('name','Testauto Kombi');f('x.kz','AB-T 1');f('value','12.000');f('dl.tuv','2099-03-15');document.querySelector('[data-act=vnxsave]').click()});await p.waitForTimeout(400);
  check('a new vehicle is one asset with its TÜV in the calendar and in Fristen',await T(()=>{const A=window.__T.g().fin.assets.filter(a=>a.name==='Testauto Kombi');return A.length===1&&A[0].vk==='fz'&&A[0].value===1200000&&(window.__T.g().events||[]).some(e=>e.vnx===A[0].id+':tuv'&&e.date==='2099-03-15')})&&(await T(()=>window.__T.vnx.dl()))>=1);
  check('the vehicle card opened after saving',await T(()=>!!document.querySelector('.vnxd')&&/AB-T 1/.test(document.querySelector('.vnxd').textContent)));
  const ang=await T(()=>JSON.stringify(window.__T.vnx.pass('ang',['immo','fz'])));check('«für Angehörige» has no amounts, «vollständig» lists what is missing',!/€/.test(ang)&&/Ordner Wohnzimmer/.test(ang)&&/Fehlt|Missing|Не хватает/.test(await T(()=>JSON.stringify(window.__T.vnx.pass('full',['immo','fz'])))));
  const pk=await T(()=>JSON.stringify(window.__T.vnx.pk({vf:1,an:1,vm:1,vt:0,bh:0},false)));check('the package leaves out confidential instructions unless chosen',/Notar anrufen/.test(pk)&&!/Geheimkonto/.test(pk)&&/Geheimkonto/.test(await T(()=>JSON.stringify(window.__T.vnx.pk({an:1},true)))));
  const pr=await T(()=>window.__T.vnx.pdf('full'));check('the property passport PDF is made',!!pr&&pr.pages>=1&&pr.size>1000);
  check('Butler answers «where is the original of the will»',/Testament|завещ|will/i.test(await T(()=>window.__T.vnx.ask('Wo liegt das Original vom Testament?'))));
  await T(()=>{const G=window.__T.g();const ids=G.fin.assets.filter(a=>/^vt/.test(a.id)||a.name==='Testauto Kombi').map(a=>a.id);G.fin.assets=G.fin.assets.filter(a=>!ids.includes(a.id));G.events=(G.events||[]).filter(e=>!e.vnx);delete G.vnx;window.__T.save()});
 }

 where='v95 one central store';{
  check('a document gets its area from what it is',(await T(()=>[{title:'Lohnsteuerbescheinigung 2025'},{title:'Befund Labor'},{title:'Kfz-Zulassung'},{title:'Mietvertrag Wohnung'},{title:'Testament'},{title:'Irgendwas',zl:'fam'}].map(o=>window.__T.zl.area(o)).join(',')))==='steu,ges,fz,vtr,vors,fam');
  await T(()=>{const G=window.__T.g();const K=window.__T.Ke();K.items=K.items.filter(d=>d.id!=='zld1');K.items.push({id:'zld1',title:'Kaufvertrag Testhaus',files:[],pages:[],ts:Date.now()});G.fin=G.fin||{};G.fin.assets=(G.fin.assets||[]).filter(a=>a.id!=='zla1');G.fin.assets.push({id:'zla1',name:'Testhaus',type:'property',value:0,cur:'EUR',docs:['zld1']});window.__T.save();window.__T.m().zlV='ber';window.__T.R('archive')});await p.waitForTimeout(500);
  check('Dokumente shows one list of 14 categories and no second folder grid',await T(()=>document.querySelectorAll('.zlcats .zlr').length===14&&!document.querySelector('.ddg')&&!document.querySelector('.zltabs')));
  check('a link from an asset shows up on the document (both ways)',(await T(()=>window.__T.zl.links('zld1')))==='ast');
  await T(()=>{window.__T.m().bdid='zld1';window.__T.R('bdoc')});await p.waitForTimeout(600);
  check('the document card shows its area and «Verknüpft mit»',await T(()=>{const c=document.querySelector('.zlcard');return!!c&&/Testhaus/.test(c.textContent)}));
  await T(()=>{const G=window.__T.g();G.fin.assets=G.fin.assets.filter(a=>a.id!=='zla1');const K=window.__T.Ke();K.items=K.items.filter(d=>d.id!=='zld1');window.__T.m().zlV='ord';window.__T.save()});
 }

 where='v96 own start screen';{
  await T(()=>{window.__T.g().stTiles={on:['kal','fz'],off:['fam']};window.__T.save();window.__T.R('home')});await p.waitForTimeout(500);
  check('Start shows the chosen extra tiles and hides the switched-off one',await T(()=>!!document.querySelector('.sgar [data-k=x_kal]')&&!!document.querySelector('.sgar [data-k=x_fz] .ikf')&&!document.querySelector('.sgar [data-k=fam]')));
  await T(()=>window.__T.skx.arr());await p.waitForTimeout(200);
  check('the arrange bar on Start has «＋ Kacheln»',await T(()=>!!document.querySelector('.orbar [data-skxb]')));
  await T(()=>document.querySelector('.orbar [data-skxb]').click());await p.waitForTimeout(300);
  check('the tile sheet lists the usual and the extra tiles',await T(()=>document.querySelectorAll('[data-skx]').length>=20));
  await T(()=>{document.querySelector('[data-skxr]').click()});await p.waitForTimeout(300);
  check('«Zurücksetzen» brings back the usual tiles',await T(()=>{const o=window.__T.g().stTiles;return!o.on.length&&!o.off.length}));
  await T(()=>{try{window.__T.skx.stop()}catch(e){}delete window.__T.g().stTiles;window.__T.save()});
 }

 where='v97 fahrzeuge';{
  await T(()=>{const G=window.__T.g();G.fin=G.fin||{};G.fin.assets=(G.fin.assets||[]).filter(a=>!/^fzt/.test(a.id));G.fin.assets.push({id:'fzt1',name:'Testwagen',vk:'fz',type:'other',value:0,cur:'EUR',x:{kz:'T-1',km:'1000'},dl:{}});window.__T.save();window.__T.R('fzg')});await p.waitForTimeout(500);
  check('Fahrzeuge shows numbers, the vehicle and eight section tiles',await T(()=>document.querySelectorAll('.fzgsts .fzgst').length===4&&!!document.querySelector('[data-act=vnxa][data-id=fzt1]')&&document.querySelectorAll('.fzgsec button').length===8));
  await T(()=>document.querySelector('[data-act=vnxa][data-id=fzt1]').click());await p.waitForTimeout(400);
  check('the vehicle card has nine sections',await T(()=>document.querySelectorAll('.fzgsecs button').length===9));
  await T(()=>document.querySelector('[data-act=fzgcs][data-k=tuv]').click());await p.waitForTimeout(300);await T(()=>document.querySelector('[data-act=fzglog]').click());await p.waitForTimeout(300);
  await T(()=>{document.querySelector('[data-fl=d]').value='2026-03-01';document.querySelector('[data-fl=d]').dispatchEvent(new Event('change'));document.querySelector('[data-fl=km]').value='5000';document.querySelector('[data-fl=eur]').value='120';document.querySelector('[data-fls]').click()});await p.waitForTimeout(300);
  check('a TÜV entry sets the next TÜV in 24 months, updates km and goes into the calendar',await T(()=>{const a=window.__T.g().fin.assets.find(z=>z.id==='fzt1');return a.dl.tuv==='2028-03-01'&&a.x.km==='5000'&&a.log.length===1&&a.log[0].eur===12000&&(window.__T.g().events||[]).some(e=>e.vnx==='fzt1:tuv')}));
  await T(()=>document.querySelector('[data-act=fzgsell]').click());await p.waitForTimeout(200);
  check('a sold vehicle is kept and marked',await T(()=>!!window.__T.g().fin.assets.find(z=>z.id==='fzt1').sold));
  await T(()=>{const G=window.__T.g();G.fin.assets=G.fin.assets.filter(a=>a.id!=='fzt1');G.events=(G.events||[]).filter(e=>!(e.vnx||'').startsWith('fzt1'));window.__T.save()});
 }

 where='v99 butler 2.0 structure';{
  await T(()=>{const K=window.__T.Ke();K.items=K.items.filter(d=>!/^v99/.test(d.id));K.items.push({id:'v99a',title:'Lohnsteuerbescheinigung Test99',files:[],pages:[],ts:Date.now()},{id:'v99b',title:'Arbeitsvertrag Test99',files:[],pages:[],ts:Date.now()-1000});window.__T.save();window.__T.R('home')});await p.waitForTimeout(500);
  check('Start: one big «Brief oder Dokument scannen» and the Eingang row (Datei, Brief, Mappe live in Dokumente)',await T(()=>!!document.querySelector('.stcard.brscan[data-act=stcap]')&&!document.querySelector('.wkxq')&&!!document.querySelector('.wkxe')&&!document.querySelector('.sgtwo')));
  await T(()=>{const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='steu';document.querySelector('.screen').appendChild(b);b.click()});await p.waitForTimeout(400);
  await T(()=>document.querySelector('[data-act=rmtab][data-k=dok]').click());await p.waitForTimeout(300);
  check('a category has Dokumente · Verknüpft · Verlauf, its own search, sort/filter and ＋',await T(()=>document.querySelectorAll('.zl .bkxtabs button').length===3&&!!document.querySelector('[data-zlq]')&&!!document.querySelector('[data-act=zlfs]')&&!!document.querySelector('.zlfab')));
  await T(()=>{const d=window.__T.Ke().items.find(z=>z.id==='v99b');d.zlx=['steu'];window.__T.v()});await p.waitForTimeout(300);
  check('a document linked to a second category shows there too (one original)',await T(()=>[...document.querySelectorAll('.zllist .zlr')].some(r=>/Arbeitsvertrag Test99/.test(r.textContent))&&window.__T.Ke().items.filter(d=>/Test99/.test(d.title)).length===2));
  await T(()=>{const K=window.__T.Ke();K.items=K.items.filter(d=>!/^v99/.test(d.id));window.__T.save()});
 }

 where='v100 sicherheit & datenschutz';{
  await T(()=>window.__T.R('sich'));await p.waitForTimeout(400);check('«Sicherheit & Daten» leads to the new screen and the policy',await T(()=>!!document.querySelector('.bsxgo [data-to=bsxs]')&&!!document.querySelector('.bsxgo [data-to=bsxds]')));
  await T(()=>window.__T.R('bsxs'));await p.waitForTimeout(400);
  check('«Sicherheit»: traffic light, access, what leaves the phone, control',await T(()=>document.querySelectorAll('.bsxlts>*').length===3&&document.querySelectorAll('.bsxtg').length>=7&&!!document.querySelector('[data-act=bsxdel]')));
  check('outgoing services are off by default and really blocked',(await T(()=>window.__T.bsx.dl('https://api.open-meteo.com/v1/forecast?x=1')))==='blocked');
  await T(()=>document.querySelector('[data-act=bsxcode]').click());await p.waitForTimeout(300);
  await T(()=>{document.querySelector('[data-c1]').value='4711';document.querySelector('[data-c2]').value='4711';document.querySelector('[data-cs]').click()});await p.waitForTimeout(500);
  check('an app code is stored only as a hash',await T(()=>{const o=window.__T.bsx.D();return!!o.pin&&o.pin.length===64&&!JSON.stringify(window.__T.g()).includes('"4711"')}));
  await T(()=>window.__T.R('bsxds'));await p.waitForTimeout(400);
  const ds=await T(()=>({r:window.__T.m().route,h:document.querySelectorAll('.bsxtext h4').length,l:document.querySelectorAll('.dsx .zlchips button').length,e:window.__T.bsx.err()}));
  check('the Datenschutzerklärung has 8 sections; in German no language buttons (v204: only the binding German text and the app language)',ds.r==='bsxds'&&ds.h===8&&ds.l===0,JSON.stringify(ds));
  await T(()=>{const o=window.__T.bsx.D();delete o.pin;delete o.dsv;window.__T.save()});
 }

 where='v101 butler collects a mappe';{
  await T(()=>{const K=window.__T.Ke();K.items=K.items.filter(d=>!/^bxm/.test(d.id));K.items.push({id:'bxm1',title:'Geburtsurkunde Max',files:[],pages:[],ts:Date.now()-5000},{id:'bxm2',title:'Heiratsurkunde',files:[],pages:[],ts:Date.now()-4000},{id:'bxm3',title:'Heiratsurkunde Eltern',files:[],pages:[],ts:Date.now()-9000},{id:'bxm4',title:'Reisepass Max',files:[],pages:[],ts:Date.now()-3000});window.__T.save()});
  const r1=await T(()=>window.__T.bxm.cmd('Sammle mir eine Mappe mit meiner Geburtsurkunde und meiner Heiratsurkunde und meinem Führerschein, nenne sie Familienunterlagen'));await p.waitForTimeout(500);
  const l1=await T(()=>window.__T.bxm.last());
  check('Butler collects a Mappe by command: name, found, missing',!!l1&&l1.name==='Familienunterlagen'&&l1.n===2&&/Führerschein:0/.test(l1.q),JSON.stringify(l1)+' '+r1);
  check('the result opens by itself and shows «welche?» for two hits',await T(()=>window.__T.m().route==='bxm'&&!!document.querySelector('.bxmhead')&&!!document.querySelector('[data-act=bxmwhich]')&&!!document.querySelector('.bxmmiss [data-act=bxmpick]')));
  const r2=await T(()=>window.__T.bxm.cmd('Füge noch meinen Reisepass hinzu'));await p.waitForTimeout(300);
  check('a follow-up adds to the same Mappe',(await T(()=>window.__T.bxm.last().n))===3,r2);
  await T(()=>window.__T.bxm.cmd('собери папку с паспортом и свидетельством о рождении'));await p.waitForTimeout(300);
  check('it understands Russian too',(await T(()=>window.__T.bxm.last().n))===2);
  const r3=await T(()=>window.__T.bxm.cmd('Сохрани эту подборку для банка'));check('«für die Bank» is kept on the Mappe',await T(()=>{const G=window.__T.g();const M=G.mpx.list.find(x=>x.id===G.bxLast);return M&&M.bx.for==='bank'}),r3);
  check('every step is in the security log',await T(()=>(window.__T.g().secLog||[]).filter(x=>x.k==='mappe').length>=3));
  await T(()=>window.__T.R('home'));await p.waitForTimeout(400);check('Start shows the new Mappe',await T(()=>!!document.querySelector('.bxmstart')));
  await T(()=>{const b=document.createElement('button');b.dataset.act='bxmundo';document.querySelector('.screen').appendChild(b);window.__T.m();});
  await T(()=>{const G=window.__T.g();G.mpx.list=G.mpx.list.filter(x=>!x.bx);delete G.bxLast;const K=window.__T.Ke();K.items=K.items.filter(d=>!/^bxm/.test(d.id));window.__T.save()});
 }

 where='v103 butler listens';{
  await T(()=>{const K=window.__T.Ke();K.items=K.items.filter(d=>!/^bxv/.test(d.id));K.items.push({id:'bxv1',title:'Geburtsurkunde Testkind',files:[],pages:[],ts:Date.now()});window.__T.save();window.__T.R('home')});await p.waitForTimeout(400);
  await T(()=>{window.__bxvNoSR=1;document.querySelector('.bdorb').click()});await p.waitForTimeout(300);
  await T(()=>{const f=document.querySelector('.bxvin');f.querySelector('input').value='Sammle eine Mappe mit der Geburtsurkunde, nenne sie Stimmtest';f.querySelector('button').click()});await p.waitForTimeout(400);
  check('the spoken or typed command shows its steps',await T(()=>document.querySelectorAll('.bxv .bxvs').length>=3));
  await p.waitForTimeout(2200);
  check('…and the result opens by itself',await T(()=>window.__T.m().route==='bxm'&&!document.querySelector('.bxv')&&/Stimmtest/.test(document.querySelector('.bxm').textContent)));
  await T(()=>{const G=window.__T.g();G.mpx.list=G.mpx.list.filter(x=>x.name!=='Stimmtest');delete G.bxLast;const K=window.__T.Ke();K.items=K.items.filter(d=>!/^bxv/.test(d.id));window.__T.save()});
 }

 where='v104 butler button';{
  await T(()=>{window.__T.R('home')});await p.waitForTimeout(300);
  check('the Butler button shows the golden B with sound waves',await T(()=>{const o=document.querySelector('.bdorb .bdob');return !!o&&/svg/.test(getComputedStyle(o,'::after').backgroundImage)}));
 }
 where='v105 butler fan';{
  await T(()=>{window.__T.R('home')});await p.waitForTimeout(300);
  await T(()=>{const o=document.querySelector('.bdorb');o.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:200,clientY:800,isPrimary:true}))});await p.waitForTimeout(900);
  check('holding Butler opens the fan with four quick actions',await T(()=>document.querySelectorAll('.bkn .bkfi').length===4));
  check('…and no longer jumps to the bottom-bar editor',await T(()=>window.__T.m().route==='home'));
  await T(()=>{document.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));document.querySelector('.bkfi[data-k=mappe]').click()});await p.waitForTimeout(300);
  check('a fan item opens its target',await T(()=>window.__T.m().route==='mpx'&&!document.querySelector('.bkn')));
  await T(()=>{window.__T.R('home')});await p.waitForTimeout(200);
 }
 where='v106 big text';{
  await T(()=>{const G=window.__T.g();G.look={fs:4};window.__T.R('home')});await p.waitForTimeout(400);
  check('big text: the greeting may wrap instead of being cut',await T(()=>{const h=document.querySelector('.sggr');return !h||getComputedStyle(h).whiteSpace!=='nowrap'}));
  await T(()=>{const o=document.querySelector('.bdorb');o.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:200,clientY:800,isPrimary:true}))});await p.waitForTimeout(900);
  check('big text: the Butler fan sits outside the zoomed page, so it lands around the button',await T(()=>{const k=document.querySelector('.bkn');return !!k&&k.parentElement===document.documentElement}));
  await T(()=>{document.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));const b=document.querySelector('.bknbg');b&&b.click();const G=window.__T.g();G.look={};window.__T.R('home')});await p.waitForTimeout(300);
 }
 where='end';check('no errors in the app',!errs.length,errs.slice(0,8).join(' || '));
 const he=await T(()=>window.__T.Hooks.errors);check('no errors inside hooks',!he.length,JSON.stringify(he).slice(0,300));
 where='scan ergebnis';{const due=new Date(Date.now()+12*864e5).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'});
 const r=await T(([d])=>{const G=window.__T.g(),was=G.lang;G.lang='de';const C=t=>{const c=window.__erk.cls(t);return{c,h:window.__ergCard(c)}};
  const a=C(`Stadtwerke Aschaffenburg GmbH\nRechnung\nRechnungsnummer: 2026-48812\nDatum: 01.12.2026\nRechnungsbetrag: 84,50 EUR\nZahlbar bis ${d} ohne Abzug.`),
   b=C(`Telekom Deutschland GmbH\n2. Mahnung\nKundennummer: 55123344\nDatum: 02.12.2026\nOffener Betrag zu zahlen: 39,95 EUR\nBitte zahlen Sie bis ${d}.`),
   c=C(`Ausdruck der elektronischen Lohnsteuerbescheinigung für 2025\nArbeitgeber: Müller Logistik GmbH\nDatum: 15.01.2026`);G.lang=was;
  return{a:/Bis .+ 84,50 € überweisen/.test(a.h)&&/Brief erklären/.test(a.h)&&/Zu zahlen/.test(a.h),b:b.c.dun&&/Mahnung/.test(b.c.title)&&/Mahnung!/.test(b.h),c:/^Lohnsteuerbescheinigung 2025/.test(c.c.title)&&c.c.tax==='2025'&&/Steuer-Check/.test(c.h)}},[due]);
 check('Scan → Ergebnis: invoice says what to pay by when, with «Brief erklären»',r.a,JSON.stringify(r));
 check('…a Mahnung is named and said plainly',r.b);
 check('…a Lohnsteuerbescheinigung gets its name and year, so the Steuer-Check finds it',r.c)}
 where='startplan';{await T(()=>{document.querySelectorAll('.dtsheet,.sheet-wrap,.bdtip').forEach(x=>x.remove());const G=window.__T.g();G.spWas=G.spOff;delete G.spOff;window.__T.R('home')});await p.waitForTimeout(500);
 const s1=await T(()=>{const r=document.querySelector('.screen .snhero .snring');return r?{ring:/%/.test(r.innerText),scan:!!document.querySelector('.screen .brscan')}:null});
 const allOk=await T(()=>window.__spl().every(x=>x.ok));
 check('Startplan: the ring «X % startklar» next to the greeting while Butler is not set up',allOk?!s1:(!!s1&&s1.ring&&s1.scan),JSON.stringify({s1,allOk}));
 await T(()=>{const G=window.__T.g();if(G.spWas)G.spOff=G.spWas;else delete G.spOff;delete G.spWas})}
 where='butler rät';{const r=await T(()=>{const K=window.__Ke(),G=window.__T.g();const e=((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date(Date.now()+40*864e5)));K.items.push({id:'brt1',title:'Reisepass Test',end:e,ts:Date.now(),files:[],pages:[]});
  const H=window.__brh(),hit=H.find(x=>x.k==='exp:brt1');G.brHide=G.brHide||{};G.brHide['exp:brt1']=((z=>z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0'))(new Date(Date.now()+30*864e5)));const H2=window.__brh();
  K.items=K.items.filter(d=>d.id!=='brt1');delete G.brHide['exp:brt1'];return{hit:!!hit&&/Reisepass Test/.test(hit.t)&&/dzopen/.test(hit.a),hidden:!H2.some(x=>x.k==='exp:brt1'),max:H.length<=3}});
 check('Butler rät: a paper that runs out within 90 days is named with one button',r.hit,JSON.stringify(r));
 check('…«Später» hides it for 30 days; never more than three hints',r.hidden&&r.max)}
 where='focus v110';{await T(()=>{document.querySelectorAll('.dtsheet,.sheet-wrap,.bdtip').forEach(x=>x.remove());const G=window.__T.g();G.stTiles={};window.__T.R('home')});await p.waitForTimeout(500);
 const k=await T(()=>[...document.querySelectorAll('.screen .sgar [data-k]')].map(b=>b.dataset.k).join(','));
 check('Focus: a new Start shows four tiles – Post · Fristen · Behörden · Steuern',/^(docs|post),dl,gov,x_steu$/.test(k),k);
 await T(()=>window.__T.R('archive'));await p.waitForTimeout(500);
 const a=await T(()=>{const c=document.querySelector('.screen .zlcats'),d=document.querySelector('.screen details.zlmore');return{top:c?[...c.querySelectorAll('[data-k]')].map(b=>b.dataset.k):[],more:d?d.querySelectorAll('[data-k]').length:0,open:d?d.open:null}});
 const nd=await T(()=>(window.__T.g().docs||[]).length);
 check('Focus: Dokumente – Behörden, Persönliche, Steuern on top, empty areas folded under «Weitere Bereiche»',a.top.slice(0,3).join()==='beh,pers,steu'&&a.top.length+a.more===14&&a.open===false,JSON.stringify(a)+' docs '+nd);
 await T(()=>{window.__T.g().stTiles={f110:1,on:[],off:[]};window.__T.R('home')})}
 where='v144 security';{
 await T(()=>{document.querySelectorAll('.dtsheet,.sheet-wrap,.bdtip').forEach(x=>x.remove());window.__T.g().lang='de';window.__T.R('home');window.__T.v()});await p.waitForTimeout(400);
 const x=await T(async()=>{window.__cspT=1;window.__x=0;const d=document.createElement('div');d.innerHTML='<img src=x onerror="window.__x=1">';document.body.appendChild(d);const s=document.createElement('script');s.textContent='window.__x=2';document.body.appendChild(s);await new Promise(r=>setTimeout(r,300));d.remove();s.remove();window.__cspT=0;return window.__x});
 check('v144: injected HTML cannot run code (onerror / <script> blocked by CSP)',x===0,'x='+x);
 const r=await T(async()=>{const W=ms=>new Promise(x=>setTimeout(x,ms)),Tt=window.__T;const seen=new Set(),Q=['home','profile','dall','archive'],noAct=[],noName=[],noAlt=[];Tt.R('home');Tt.v();await W(150);document.querySelectorAll('nav.bdnav [data-to]').forEach(b=>Q.push(b.dataset.to));
  while(Q.length&&seen.size<140){const r=Q.shift();if(seen.has(r))continue;seen.add(r);try{Tt.R(r);Tt.v();await W(100)}catch{continue}
   const sc=document.querySelector('.screen')||document.body;
   sc.querySelectorAll('[data-to]').forEach(b=>{const t=b.dataset.to;if(t&&!seen.has(t)&&!/^http/.test(t))Q.push(t)});
   sc.querySelectorAll('[data-act]').forEach(b=>{const a=b.dataset.act;if(typeof Tt.L[a]!=='function'&&a!=='backdrop')noAct.push(r+':'+a)});
   sc.querySelectorAll('button,[role=button],a[href]').forEach(b=>{const st=getComputedStyle(b);if(st.display==='none'||st.visibility==='hidden'||b.closest('[hidden],[aria-hidden=true]'))return;const nm=(b.getAttribute('aria-label')||b.getAttribute('title')||b.textContent||'').trim()||[...b.querySelectorAll('img[alt]')].map(x=>x.alt).join('').trim();if(!nm)noName.push(r+':'+((b.className||b.tagName)+'').slice(0,24))});
   sc.querySelectorAll('img:not([alt])').forEach(im=>noAlt.push(r+':'+(im.getAttribute('src')||'').slice(0,30)))}
  Tt.R('dall');Tt.v();await W(200);const fin=!!document.querySelector('[data-act=zlopen][data-k=fin]');
  return {n:seen.size,seen:[...seen],noAct:[...new Set(noAct)].slice(0,8),noName:[...new Set(noName)].slice(0,8),noAlt:[...new Set(noAlt)].slice(0,8),fin}});
 const need=['people','fdoc','tasks','mycal','notiz','fristen','archive','profile','trv','bsxs','dall'];const miss=need.filter(k=>!r.seen.includes(k));
 check('v144: every main section can be reached by tapping from Start (Kontakte, Familie, Aufgaben, Kalender, Notizen, Fristen, Reisen, Sicherheit …)',!miss.length&&r.fin,'missing: '+miss.join(',')+(r.fin?'':' Finanzen'));
 check('v144: every button on every reachable screen has an action',!r.noAct.length,r.noAct.join(' '));
 check('v144: every visible button has a name for VoiceOver, every picture a description',!r.noName.length&&!r.noAlt.length,r.noName.concat(r.noAlt).join(' '));
 const ev=await T(()=>({v:window.__cspv.slice(0,5),n:window.__cspv.length,dead:window.__T.Hooks.errors.filter(e=>e.k==='deadact').map(e=>e.m)}));
 check('v144: the whole run caused no CSP violation (nothing the app needs is blocked)',!ev.n,ev.n+' '+ev.v.join(' | '));
 check('v144: no dead button in a bottom sheet during the whole run',!ev.dead.length,ev.dead.join(','))
 const net=await T(async()=>{const Tt=window.__T;Tt.R('home');Tt.v();await new Promise(r=>setTimeout(r,200));const s=document.createElement('div');s.className='dtsheet';s.innerHTML='<button type="button" data-act="go" data-to="tasks">x</button>';document.body.appendChild(s);s.querySelector('button').click();await new Promise(r=>setTimeout(r,300));const ok=Tt.m().route==='tasks'&&!s.isConnected;Tt.R('home');return ok});
 check('v144: safety net – a sheet button nobody wired up still does its action',net)
 where='v145 versions';const vs=await T(async()=>{const Tt=window.__T,W=ms=>new Promise(r=>setTimeout(r,ms));Tt.R('home');Tt.v();await W(2200);
  Tt.Ke().items.push({id:'vs145',title:'Nach dem Morgen',ts:Date.now(),ok:1,files:[]});Tt.save();
  const pick=async sel=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());Tt.R('bsxs');Tt.v();await W(300);document.querySelector('.vsrowi').click();await W(800);const r=[...document.querySelectorAll('.vsrow')].find(b=>sel(b.dataset.vs));if(!r)return'none';r.click();await W(500);document.querySelector('[data-vsgo]').click();await W(1000);return'ok'};
  const p1=await pick(k=>/^D:/.test(k)),a=Tt.Ke().items.some(d=>d.id==='vs145');const p2=await pick(k=>/^P:/.test(k)),b=Tt.Ke().items.some(d=>d.id==='vs145');
  Tt.Ke().items=Tt.Ke().items.filter(d=>d.id!=='vs145');Tt.save();Tt.R('home');return {p1,p2,a,b}});
 check('v145: automatic versions – a day can be brought back, and the state before that too',vs.p1==='ok'&&vs.p2==='ok'&&!vs.a&&vs.b,JSON.stringify(vs))}
 where='v146 encryption';{
 const W=ms=>p.waitForTimeout(ms),Hc=c=>T(async c=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('bd-app|'+c));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')},c);
 const pin0=await T(()=>window.__T.bsx.D().pin||null),h=await Hc('2580');
 await T(async h=>{const Tt=window.__T;document.querySelectorAll('.dtsheet,.bsxlock').forEach(x=>x.remove());Tt.bsx.D().pin=h;Tt.Ke().items.push({id:'bx146',title:'Geheimer Testbrief',ts:Date.now(),ok:1,files:[]});Tt.save();
  await Tt.vt.put('phbx146',new Blob([new Uint8Array([9,8,7,6])],{type:'image/jpeg'}));Tt.R('bsxs');Tt.v();await new Promise(r=>setTimeout(r,400));document.querySelector('[data-act=bdxtog]').click()},h);await W(500);
 await p.fill('.dtsheet [data-c0]','2580');await T(()=>document.querySelector('.dtsheet [data-go]').click());await W(700);
 const rec=await T(()=>document.querySelector('.bdxkey')?.textContent||'');
 await p.fill('.dtsheet [data-cf]',rec.replace(/-/g,'').slice(-4));await T(()=>document.querySelector('.dtsheet [data-go]').click());await W(2500);
 const on=await T(async()=>{let leak=false;for(let j=0;j<localStorage.length;j++){const v=Storage.prototype.getItem.call(localStorage,localStorage.key(j))||'';if(/Geheimer Testbrief/.test(v))leak=true}
  const adb=await new Promise(r=>{const q=indexedDB.open('bdocs-assets',1);q.onsuccess=()=>r(q.result)});const A=await new Promise(r=>{const q=adb.transaction('ph').objectStore('ph').get('phbx146');q.onsuccess=()=>r(q.result)});
  return {on:window.__bdx.on()&&!!window.__bdx.key,leak,sealed:!!(A&&A.bdx===1)}});
 check('v146: «Verstärkter Schutz» – switched on, nothing readable left in the phone storage, page pictures sealed',on.on&&!on.leak&&on.sealed&&/^[A-Z0-9]{4}(-[A-Z0-9]{4}){5}$/.test(rec),JSON.stringify(on)+' '+rec);
 await p.reload();await W(2500);const gate=await T(()=>!!document.getElementById('bdxgate'));
 await p.fill('#bdxgate [data-c]','0000');await T(()=>document.querySelector('#bdxgate [data-go]').click());await W(1500);const wrong=await T(()=>!!document.getElementById('bdxgate'));
 await T(()=>document.querySelector('#bdxgate [data-f]').click());await W(300);await p.fill('#bdxgate [data-r]',rec.toLowerCase());await p.fill('#bdxgate [data-n1]','1357');await p.fill('#bdxgate [data-n2]','1357');
 await T(()=>document.querySelector('#bdxgate [data-go]').click());await W(3500);await login();await W(600);
 const back=await T(async()=>{const Tt=window.__T;const b=await Tt.vt.get('phbx146');return {doc:Tt.Ke().items.some(d=>d.id==='bx146'),img:b?b.size:0}});const pinNew=(await T(()=>window.__T.bsx.D().pin))===await Hc('1357');
 check('v146: at start the code is asked, a wrong code opens nothing, the recovery key opens everything and sets a new code',gate&&wrong&&back.doc&&back.img===4&&pinNew,JSON.stringify({gate,wrong,back,pinNew}));
 await T(async()=>{const Tt=window.__T;Tt.R('bsxs');Tt.v();await new Promise(r=>setTimeout(r,400));document.querySelector('[data-act=bdxtog]').click()});await W(500);
 await p.fill('.dtsheet [data-c0]','1357');await T(()=>document.querySelector('.dtsheet [data-go]').click());await W(2500);
 await p.reload();await W(2500);await login();await W(400);
 const off=await T(async(p0)=>{const Tt=window.__T;const b=await Tt.vt.get('phbx146');const r={gate:!!document.getElementById('bdxgate'),on:window.__bdx.on(),doc:Tt.Ke().items.some(d=>d.id==='bx146'),img:b?b.size:0};
  Tt.Ke().items=Tt.Ke().items.filter(d=>d.id!=='bx146');try{await Tt.vt.del('phbx146')}catch{}if(p0)Tt.bsx.D().pin=p0;else delete Tt.bsx.D().pin;Tt.save();return r},pin0);
 check('v146: switched off again – no code at start, documents and pictures as before',!off.gate&&!off.on&&off.doc&&off.img===4,JSON.stringify(off))}

 /* v148: «Briefe» – letters to the own address: MIME reading, QR, the hall, saving into an area */
 {const r=await T(async()=>{const Tt=window.__T,B=window.__brf;const L2=['From: =?utf-8?Q?Praxis_Dr=2E_M=C3=BCller?= <praxis@dr-mueller.de>','Subject: =?utf-8?B?SWhyIEJlZnVuZCDigJMgQmx1dGJpbGQ=?=','Date: Mon, 14 Dec 2026 09:12:00 +0100','MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="XY"','','--XY','Content-Type: text/plain; charset=utf-8','Content-Transfer-Encoding: quoted-printable','','Sehr geehrter Herr Scheffing,','','alle Werte liegen im Normbereich, eine Behandlung ist nicht n=C3=B6tig. Ihr n=C3=A4chster Termin am 15.06.2027 um 9:30 Uhr ist reserv=','iert.','--XY','Content-Type: application/pdf',"Content-Disposition: attachment; filename*=utf-8''Befund_M%C3%BCller.pdf",'Content-Transfer-Encoding: base64','','JVBERi0xLjQK','--XY--',''];
  const M=B.parse(new TextEncoder().encode(L2.join('\r\n')));const qr=B.qr('https://butlerx.de/u/abc123XYZ');
  const G=Tt.g();G.pcOld=1;G.brf={items:[]};G.brf.items.push(B.under({id:'bsm1',sid:'x',at:Date.now(),from:M.from,fromN:M.fromN,subj:M.subj,text:M.text,att:[],read:0}));Tt.save();
  G.mail=G.mail||[];G.mail.unshift({id:'pm149',ts:Date.now()-5e3,doc:'',text:'Finanzamt ТЕСТ Bescheid',status:'open',from:'Finanzamt ТЕСТ',due:'2027-01-18',kinds:['pay'],req:[]});
  Tt.R('post');Tt.v();await new Promise(z=>setTimeout(z,200));const rows=[...document.querySelectorAll('.brflist .brfrow')].filter(b=>/Müller|Finanzamt ТЕСТ/.test(b.textContent)).length,setup=!!document.querySelector('.brfaddr.set');
  [...document.querySelectorAll('.brfrow')].find(b=>/Müller/.test(b.textContent)).click();await new Promise(z=>setTimeout(z,200));const open=Tt.m().route==='brfo'&&!!document.querySelector('.brfsum');
  const lab=B.lab('bsm1').k,area=B.area('bsm1');const it=G.brf.items[0];const n=await B.save('bsm1',{zl:area});const d=Tt.Ke().items.find(q=>q.id===n.id);
  Tt.R('brfa');Tt.v();await new Promise(z=>setTimeout(z,150));const addr=!!document.getElementById('brfname');
  return{from:M.from,fromN:M.fromN,subj:M.subj,att:M.att.map(a=>a.n+':'+a.b.length).join(),txt:/nötig/.test(M.text)&&/reserviert/.test(M.text),qr:qr&&qr.length,term:it.term+' '+it.tm,rows,setup,open,lab,area,doc:!!d&&d.zl==='ges'&&d.src==='brief'&&d.party==='Praxis Dr. Müller',read:!!it.readAt,addr}});
 check('v148/v149: «Briefe» in the one «Post» (with a photographed letter) – a letter is read right (umlauts, attachment name, Termin), shown in the hall, opened, saved into «Gesundheit»; QR and address screen work',
  r.from==='praxis@dr-mueller.de'&&r.fromN==='Praxis Dr. Müller'&&r.subj==='Ihr Befund – Blutbild'&&r.att==='Befund_Müller.pdf:9'&&r.txt&&r.qr===29&&r.term==='2027-06-15 09:30'&&r.rows===2&&r.setup&&r.open&&r.lab==='arzt'&&r.area==='ges'&&r.doc&&r.read&&r.addr,JSON.stringify(r))}
 /* v150: the «Brief» button in Dokumente leads to the one Post */
 {const r=await T(async()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const Tt=window.__T;Tt.R('archive');Tt.v();await new Promise(z=>setTimeout(z,400));const b=document.querySelector('#app .screen [data-to="post"][data-act="go"]');const old=document.querySelectorAll('#app .screen [data-act="mlnew"]').length;b&&b.click();await new Promise(z=>setTimeout(z,300));return{b:!!b,old,route:Tt.m().route}});
 check('v150: «Brief» in Dokumente opens the one Post (no old sheet left in screens)',r.b&&r.old===0&&r.route==='post',JSON.stringify(r))}
 /* v151: Post – Eingegangen first, own address = «Ich», signature hidden, search, select several and delete, block a sender */
 {const r=await T(async()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g();Tt.m().sheet=null;G.user=G.user||{};G.user.email='me151@example.org';G.brf=G.brf||{items:[]};
  G.brf.items.unshift({id:'b151a',at:Date.now()-1e3,from:'me151@example.org',fromN:'Ich Selbst',subj:'Hallo',text:'Alles klar?\n\nSent from Proton Mail for iOS.',att:[],read:0},{id:'b151b',at:Date.now()-2e3,from:'spam@werbung151.net',fromN:'Werbung',subj:'Angebot',text:'Kaufen!',att:[],read:0},{id:'b151c',at:Date.now()-3e3,from:'x@y151.de',fromN:'Weg damit',subj:'Alt',text:'Weg',att:[],read:1});Tt.save();
  Tt.m().brfF='';Tt.m().brfQOn=1;Tt.R('post');Tt.v();await new Promise(z=>setTimeout(z,250));const chip=(document.querySelector('.brftabs .on')?.textContent||'').replace('Eingang','Eingegangen');const me=!![...document.querySelectorAll('.brfsw')].find(w=>/Ich Selbst/.test(w.textContent)&&w.querySelector('.brfl.me'));
  const q=document.getElementById('brfq');q.value='werbung151';q.dispatchEvent(new Event('input',{bubbles:true}));const hits=[...document.querySelectorAll('.brfsw')].filter(w=>!w.hidden).length;q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));Tt.m().brfQ='';
  document.querySelector('[data-bra=selon]').click();await new Promise(z=>setTimeout(z,150));const w=document.querySelector('.brfsw[data-key="b:b151c"]');w.querySelector('.brfck').click();const d=document.getElementById('brfseldel');d.click();d.click();await new Promise(z=>setTimeout(z,150));const gone=!G.brf.items.some(x=>x.id==='b151c'),selOff=!document.querySelector('.brfselm');
  Tt.m().brfId='b151a';Tt.R('brfo');Tt.v();await new Promise(z=>setTimeout(z,150));const txt=document.querySelector('.brftext')?.textContent||'',sig=!!document.querySelector('.brfsig');
  Tt.m().brfId='b151b';Tt.R('brfo');Tt.v();await new Promise(z=>setTimeout(z,150));document.querySelector('[data-bra=more]').click();await new Promise(z=>setTimeout(z,200));const bb=document.querySelector('.brfmenu [data-m=block]');bb&&bb.click();bb&&bb.click();await new Promise(z=>setTimeout(z,200));
  const blocked=!!(G.brf.block||{})['spam@werbung151.net']&&!G.brf.items.some(x=>x.id==='b151b');document.querySelectorAll('.dtsheet').forEach(x=>x.remove());Tt.m().sheet=null;
  return{chip,me,hits,gone,selOff,txt,sig,blocked}});
 check('v151: Post – «Eingegangen» first, own address shows «Ich», search filters, several letters selected and deleted, signature hidden, sender blocked',/Eingegangen/.test(r.chip)&&r.me&&r.hits===1&&r.gone&&r.selOff&&r.txt==='Alles klar?'&&r.sig&&r.blocked,JSON.stringify(r))}
/* v175: Post as conversations */
{const r=await T(async()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),row=rx=>[...document.querySelectorAll('.pclist .pcr')].find(b=>rx.test(b.textContent));G.pcOld=0;
 const due=new Date(Date.now()+5*864e5).toISOString().slice(0,10),D0=G.drafts,I0=G.brf.items,S0=G.pcS;G.pcS=[];G.brf.items=[{id:'p175a',at:Date.now()-2e5,from:'info@allianz175.de',fromN:'Allianz 175',subj:'Beitrag',text:'Bitte zahlen Sie.',due,att:[],read:0},{id:'p175b',at:Date.now()-1e5,from:'rechnung@post.allianz175.de',fromN:'Allianz Rechnung',subj:'Nachtrag',text:'Noch etwas.',att:[],read:0},{id:'p175c',at:Date.now()-3e5,from:'ivan175@gmail.com',fromN:'Ivan 175',subj:'Hi',text:'Hallo, wie geht es?',att:[],read:0}];
 G.drafts=[{id:'d175',to:'ivan175@gmail.com',subj:'Re: Hi',text:'Gut, danke!',at:Date.now()-5e4,sent:true}];Tt.save();Tt.R('post');Tt.v();await W(300);
 const one=[...document.querySelectorAll('.pclist .pcr')].filter(b=>/Allianz/.test(b.textContent)).length,badge=!!row(/Allianz/).querySelector('.pcdl.r'),you=/Gut, danke!/.test(row(/Ivan/).textContent);
 row(/Allianz/).click();await W(300);const card=!!q('.pgcard')&&q('.pgcard').textContent.length>5,noEnv=!q('.pcenv'),read=G.brf.items[0].read===1;
 q('.pgcard [data-pc=view]').click();await W(300);const full=Tt.m().route==='brfo';Tt.R('post');Tt.v();await W(200);
 row(/Ivan/).click();await W(300);const talk=document.querySelectorAll('.pcb').length===2&&!!q('.pcb.me')&&!!q('.pcenv');q('.pcenv').click();await W(300);const live=Tt.m().route==='pcw'&&!!q('.pclive');const plain=!!q('[data-pc=wmail]')&&!!q('[data-pc=wpdf]');const wt=q('#pcwt');wt.value='Lieber Ivan, hallo!';wt.dispatchEvent(new Event('input',{bubbles:true}));q('.pclive').click();await W(300);const e0=G.envl.col,des=Tt.m().route==='pcw'&&!!q('.pcdes')&&G.envl.forTxt==='Ivan 175';q('.pcdes [data-k=col][data-v=navy]').click();await W(200);const col=G.envl.col==='navy'&&!!q('.pcdes');for(const k of ['seal','let','hi']){q('[data-pc=wtab][data-k='+k+']').click();await W(200)}const hi=!!q('.pcdes [data-envtx=wish]');G.envl.col=e0;q('.pcgold[data-pc=wfin]').click();await W(200);const keep=q('#pcwt')&&q('#pcwt').value==='Lieber Ivan, hallo!';const cs=navigator.canShare,sh=navigator.share;let sf=null;navigator.canShare=()=>true;navigator.share=async o=>{sf=o.files[0]};q('[data-pc=wpdf]').click();for(let k=0;k<40&&Tt.m().route!=='pc';k++)await W(200);const pdf=!!sf&&sf.type==='application/pdf'&&sf.size>5000&&Tt.m().route==='pc'&&/Lieber Ivan/.test(q('.pcbody').textContent);navigator.canShare=cs;navigator.share=sh;G.drafts=G.drafts.filter(x=>x.text!=='Lieber Ivan, hallo!');G.pcS=G.pcS.filter(x=>x.text!=='Lieber Ivan, hallo!');
 for(let k=0;k<35;k++)G.drafts.unshift({id:'x175'+k,to:'a@b175.de',subj:'s',text:'t',at:Date.now()-9e8,sent:true});Tt.save();G.drafts=G.drafts.slice(0,30);Tt.save();Tt.R('post');Tt.v();await W(500);const kept=/Gut, danke!/.test(row(/Ivan/).textContent);
 q('[data-pc=menu]').click();await W(200);q('[data-pgk=old]').click();await W(300);const old=!!q('.brftabs')&&!!q('.pcnew');q('.pcnew').click();await W(300);const back=!!q('.pclist');
 G.brf.items=I0;G.drafts=D0;G.pcS=S0||[];Tt.save();return{one,badge,you,card,noEnv,read,full,talk,live,plain,des,col,hi,keep,pdf,kept,old,back}});
check('v175: Post as conversations – one row per office, deadline badge, card with «Brief ansehen», my answers in the row, living letter preselected for people, old letters kept, classic view reachable',r.one===1&&Object.entries(r).every(([k,x])=>k==='one'||x===true),JSON.stringify(r))}
/* v177: simple Start, Dokumente, Mehr */
{const r=await T(async()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),at=ms=>{const t=new Date(Date.now()+ms);return[new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10),t.toTimeString().slice(0,5)]},set=(e,ms)=>{[e.date,e.time]=at(ms)},K=Tt.Ke().items;
 const E0=G.events,TK=G.tasks,ML=G.mail,BI=G.brf.items,P0=G.pn,F0=G.fs;G.ztOff=1;G.stOld=0;G.dhOff=0;G.se={o:['quick','now','pins'],wl:1};G.wg={};G.tasks=[];G.mail=[];G.brf.items=[];G.pn={ask:1};G.fs={done:1};const ev={id:'ev177',title:'Zahnarzt 177',type:'event',at:1,rh:[24,2]};set(ev,20*36e5);G.events=[ev];K.push({id:'pin177',title:'Ausweis 177',zl:'pers',f:{},ts:1});Tt.save();
 const home=async()=>{Tt.R('home');Tt.m().ezAll=1;Tt.v();await W(350)},card=()=>[...document.querySelectorAll('.ezc')].find(c=>/Zahnarzt 177/.test(c.textContent));await home();const four=document.querySelectorAll('.ezq>button').length===4,shown=!!card(),one=document.querySelectorAll('.ezs').length===1;
 const c=card(),b=c.getBoundingClientRect(),pe=(k,x)=>c.querySelector('.ezch').dispatchEvent(new PointerEvent(k,{bubbles:true,clientX:x,clientY:b.y+30,button:0,pointerId:5}));pe('pointerdown',b.right-20);pe('pointermove',b.right-60);pe('pointermove',b.right-b.width*.9);pe('pointerup',b.right-b.width*.9);await W(500);const gone=!card();
 set(ev,100*6e4);await home();const back=!!card();card()&&card().querySelector('[data-ez=x]').click();await W(100);card().querySelector('[data-ez=later]').click();await W(500);const later=!card()&&G.wg['ev|ev177|'+ev.date].u>Date.now()+36e5;
 ev.rh=[24,2,1];G.wg={};set(ev,130*6e4);Tt.m().ezAll=1;Tt.v();await W(200);card()&&card().querySelector('[data-ez=later]').click();await W(500);const next=G.wg['ev|ev177|'+ev.date].u<=Date.now()+11*6e4;
 q('[data-ez=edit]').click();await W(200);q('[data-ez=rm][data-k=pins]').click();await W(200);const rm=!G.se.o.includes('pins');q('[data-ez=add][data-k=pins]').click();await W(200);q('[data-ez=done]').click();await W(200);const add=G.se.o.includes('pins')&&!q('.eze');
 q('[data-ez=pin]').click();await W(250);[...document.querySelectorAll('.dtsheet .pcr')].find(x=>/Ausweis 177/.test(x.textContent)).click();q('.dtsheet [data-ok]').click();await W(300);const pin=/Ausweis 177/.test(q('.ezps').textContent);
 Tt.R('post');Tt.v();await W(400);q('[data-pc=new]').click();await W(300);const wr=Tt.m().route==='pcw'&&!!q('#pcwto');const f=q('#pcwto');f.value='neu177@gmail.com';f.dispatchEvent(new Event('input',{bubbles:true}));const wt=q('#pcwt');wt.value='Hallo 177';wt.dispatchEvent(new Event('input',{bubbles:true}));q('.pclive').click();await W(200);q('.pcgold[data-pc=wfin]').click();await W(200);const keep=q('#pcwto').value==='neu177@gmail.com'&&q('#pcwt').value==='Hallo 177';
 Tt.R('archive');Tt.v();await W(400);const arch=!!q('.ezd .gsroom[data-k=pers]')&&getComputedStyle(q('.ezd .gsrow')).display==='grid';G.se.hid=['pers'];Tt.v();await W(200);const hid=!q('.gsroom[data-k=pers]')&&!!q('.ezhd');G.se.hid=[];q('.ezd [data-ez=ro]')&&q('.ezd [data-ez=ro]').click();await W(200);q('.ezd [data-ez=dk]').click();await W(300);const all=!q('.ezd')&&!!q('.zlcats');
 Tt.R('dall');Tt.v();await W(300);const more=document.querySelectorAll('.ezml .pcr').length===6;q('[data-ez=mh]').click();await W(200);const grid=getComputedStyle(q('.brg')).display!=='none';q('[data-ez=old]').click();await W(400);const old=!q('.ezs')&&!!q('.stn');
 K.splice(K.findIndex(d=>d.id==='pin177'),1);G.stOld=1;G.events=E0;G.tasks=TK;G.mail=ML;G.brf.items=BI;G.pn=P0;G.fs=F0;G.se=null;G.wg={};Tt.save();Tt.v();return{four,one,shown,gone,back,later,next,rm,add,pin,wr,keep,arch,hid,all,more,grid,old}});
check('v177: simple Start – four buttons, appointment card, swiped away, back by itself at the next reminder, «Später» never after it, blocks removed and added, pinned document, write with the recipient on top; Dokumente grid with hidden folder; Mehr with five; old view reachable',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v178: the wallet */
{const r=await T(async()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),K=Tt.Ke().items,n0=K.length,E0=G.events,W0=G.wlt,at=ms=>{const t=new Date(Date.now()+ms);return[new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10),t.toTimeString().slice(0,5)]},all=s=>[...document.querySelectorAll(s)];
 const old=K.map(d=>d.wl);G.ztOff=1;G.stOld=0;G.dhOff=0;G.se=null;G.wlt=null;const[dd,tt]=at(2*36e5);G.events=[{id:'ew178',title:'Zahnarzt 178',date:dd,time:tt,type:'event',at:1}];
 K.push({id:'w1',title:'Gesundheitskarte 178',dtype:'hcard',f:{number:'Z178456789',valid:'2031-08-31'},ts:1},{id:'w2',title:'Ausweis 178',dtype:'id',f:{number:'L178X00T4',valid:at(30*864e5)[0]},end:at(30*864e5)[0],ts:2},{id:'w3',title:'Impfpass 178',dtype:'vaccine',f:{},ts:3},{id:'w4',title:'Mietvertrag 178',ts:4});Tt.save();Tt.R('home');Tt.v();await W(400);
 const start=!!q('.wlmi')&&!q('.wlmi .wlc');q('.wlmi').click();await W(300);const closed=!!q('.wlcl');q('.wlcl').click();await W(800);const found=all('.wlsl').some(b=>b.dataset.id==='w1')&&!all('.wlsl').some(b=>b.dataset.id==='w4');all('.wlsl').forEach(b=>{if(!/^w[12]$/.test(b.dataset.id)){const x=q('.wlsl[data-id="'+b.dataset.id+'"]');x&&x.click()}});await W(100);q('[data-wl=take]').click();await W(400);
 const today=/Gesundheitskarte/.test((q('.wlb.gd')||{}).textContent||''),stack=all('.wlst .wlc').length===1&&/Personalausweis/.test(q('.wlst .wlc').textContent)&&!!q('.wlst .wlt'),out=G.wlt.off.includes('w3')&&!K.find(d=>d.id==='w3').wl;
 q('.wlpk').click();await W(300);const pocket=all('.wlbk .wlsl').length===2;q('.wlbk .wlsl[data-id=w1]').click();await W(300);const inside=Tt.m().route==='walc';q('[data-act=bgback]').click();await W(400);const again=!!q('.wlbk');q('.wls .pcgold[data-wl=shut]').click();await W(300);all('#td9tour').forEach(z=>z.remove());q('.wlst .wlc').scrollIntoView({block:'center'});await W(150);const cr=q('.wlst .wlc').getBoundingClientRect(),he=document.elementFromPoint(cr.x+cr.width/2,cr.y+30),hit=he&&he.closest('.wlc')?true:[Math.round(cr.y),innerHeight,he&&he.tagName+'.'+he.className];
 q('.wlst .wlc').click();await W(300);const steps=all('.wlsx').length===3&&/L178X00T4/.test(q('.wlb').textContent);q('[data-wl=appt]').click();await W(300);const f=q('.wlfm2');f.d.value=at(5*864e5)[0];f.t.value='10:00';f.requestSubmit();await W(300);const appt=G.events.some(e=>/Bürgeramt/.test(e.title)&&e.rh.join()==='24,2');
 const EL=['3211','2221','2122','1411','1132','1231','1114','1312','1213','3112'],EP=['000000','001011','001101','001110','010011','011001','011100','010101','010110','011010'],rv=s=>[...s].reverse().join(''),v='4006381333931';let o='111';for(let k=1;k<7;k++)o+=EP[+v[0]][k-1]==='1'?rv(EL[+v[k]]):EL[+v[k]];o+='11111';for(let k=7;k<13;k++)o+=EL[+v[k]];o+='111';
 const c=document.createElement('canvas');c.width=1200;c.height=760;const x=c.getContext('2d');x.fillStyle='#cfc8ba';x.fillRect(0,0,1200,760);x.translate(600,380);x.rotate(-.06);x.translate(-600,-380);x.fillStyle='#fff';x.fillRect(100,90,1000,580);let X=240;[...o].forEach((w,k)=>{if(k%2===0){x.fillStyle='#202020';x.fillRect(X,330,+w*7,240)}X+=+w*7});const b=await new Promise(z=>c.toBlob(z,'image/jpeg',.8));Tt.R('waln');await W(300);const dt=new DataTransfer();dt.items.add(new File([b],'k.jpg',{type:'image/jpeg'}));const inp=q('[data-wlph=f]');inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));for(let k=0;k<100&&(Tt.m().wlF||{}).busy!==0;k++)await W(300);await W(200);
 const read=(Tt.m().wlF.code||{}).v===v&&Tt.m().wlF.code.f==='ean13';const nm=q('[data-wlf=name]');nm.value='Markt 178';nm.dispatchEvent(new Event('input',{bubbles:true}));q('[data-wl=save]').click();await W(900);const nd=K[K.length-1],saved=nd.title==='Markt 178'&&nd.pages.length===1&&nd.wl.k==='kd';Tt.m().wlId=nd.id;Tt.R('walx');await W(300);const bar=all('.wlbar rect').length===30;
 Tt.R('walk');await W(400);const wf=q('#wlfor');wf.value='Meier 178';wf.dispatchEvent(new Event('input',{bubbles:true}));q('[data-wl=mk]').click();for(let k=0;k<100&&!q('.sitbo');k++)await W(300);await W(200);window.__wlCopy=null;q('.sitbo [data-bn]').click();await W(900);const copy=!!window.__wlCopy&&window.__wlCopy.s>2e4&&/^KOPIE nur für Meier 178/.test(window.__wlCopy.t);document.querySelectorAll('.dtsheet').forEach(z=>z.remove());
 Tt.m().wlSc='';Tt.R('walw');await W(200);q('[data-wl=sc][data-k=kauf]').click();await W(200);const what=/Markt 178/.test(q('.wlls').textContent);G.wlt.big=1;Tt.R('wal');await W(300);const big=!!q('.wlb.xl')&&!!q('.wl2');Tt.R('home');await W(300);const home=all('.wlmi .wlc').length===3;
 K.splice(n0);K.forEach((d,k)=>{if(!old[k])delete d.wl});G.events=E0;G.wlt=W0||{};G.se=null;G.stOld=1;Tt.save();Tt.R('home');Tt.v();return{pocket,inside,again,hit,start,closed,found,today,stack,out,steps,appt,read,saved,bar,copy,what,big,home}});
check('v178: wallet – opens once with the found cards, today’s card on top, expiry steps with an appointment, barcode read from a photo and drawn again, safe copy with the recipient across it, «Wofür?», large cards, pocket on Start',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v180: the user's own Start with tiles and the glass drop */
{const r=await T(async()=>{document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],E0=G.events,TK=G.tasks,ML=G.mail,BI=G.brf.items,P0=G.pn,F0=G.fs,W0=G.wlt;
 const t=new Date(Date.now()+90*6e4);G.klOff=1;G.ztOff=0;G.stOld=0;G.dhOff=0;G.se=null;G.wg={};G.tasks=[];G.mail=[];G.brf.items=[];G.pn={ask:1};G.fs={done:1};G.wlt=null;G.events=[{id:'ev180',title:'Zahnarzt 180',type:'event',at:1,date:new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10),time:t.toTimeString().slice(0,5)}];Tt.save();Tt.R('home');Tt.v();await W(500);
 const start=!!q('.zth .snring')&&all('.ztq .ztm').length===4&&all('.ztr .ztt').length===2&&all('.zth .ztg .ztt').length>=3,rat=/Zahnarzt 180/.test((q('.ztb')||{}).textContent||''),ww=document.documentElement.scrollWidth<=innerWidth;
 q('.ztb [data-ez=later]').click();await W(500);const later=!q('.ztb[data-ezk^="ev|ev180"]')&&/Zahnarzt 180/.test((q('.ztn')||q('.ztb')).textContent)&&Object.keys(G.wg).some(k=>k.startsWith('ev|ev180'));
 q('.ztq .ztm:nth-child(4)').click();await W(400);const wal=Tt.m().route==='wal'&&!!q('.wls,.wlcl');
 Tt.R('home');Tt.v();await W(300);q('[data-ez=edit]').click();await W(200);const ed=all('.eze [data-ez=rm]').length===3&&!q('.eze .wlpk');q('[data-ez=add][data-k=dl]').click();await W(200);q('[data-ez=done]').click();await W(200);const add=!!q('.zth [data-ezw=dl]');
 Tt.R('archive');Tt.v();await W(500);const arch=all('.ztd .gsroom.ztt').length>=3&&getComputedStyle(q('.ztd .gkcf')).display==='flex'&&all('.ztd .ddqa .ztm').length===5&&all('.ztd .krrec .odr').length<=4;q('.ztd .gsroom[data-k]').click();await W(400);const room=Tt.m().route==='zla';
 Tt.R('dall');Tt.v();await W(500);const mehr=all('.ztmo .ztt').length===15,ln=()=>{const a=q('.bdseg .ztln').getBoundingClientRect(),b=q('.bdseg button.on').getBoundingClientRect();return Math.abs(a.left-b.left)<3&&Math.abs(a.width-b.width)<3},L0=ln(),T0=document.documentElement.dataset.bd;q('.bdseg [data-v=dunkel]').click();await W(900);const drop=L0&&ln()&&document.documentElement.dataset.bd==='dunkel';q('.bdseg [data-v=hell]').click();await W(700);
 q('[data-ez=mh]').click();await W(300);q('[data-zt=off]').click();await W(400);const off=!q('.zth')&&!!q('.ezs')&&!document.documentElement.dataset.zt;Tt.R('dall');Tt.v();await W(300);q('[data-zt=on]').click();await W(400);const on=!!q('.zth');
 G.stOld=1;G.events=E0;G.tasks=TK;G.mail=ML;G.brf.items=BI;G.pn=P0;G.fs=F0;G.se=null;G.wg={};G.wlt=W0||{};Tt.save();Tt.R('home');Tt.v();return{start,rat,ww,later,wal,ed,add,arch,room,mehr,drop,off,on}});
check('v180: own Start with ring, four buttons, «Butler rät» with the one important thing and «Später»; wallet, areas, Dokumente with the glass drop, Mehr with 15 tiles, drop follows the choice, previous view and back',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v181: the app put together again – Start on one screen, the simple scan, Dokumente, Mehr, the electronic wallet, dictionaries that come back */
{const r=await T(async()=>{document.querySelectorAll('.dtsheet,.sc9').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],K=Tt.Ke().items,n0=K.length,E0=G.events,TK=G.tasks,ML=G.mail,BI=G.brf.items,P0=G.pn,F0=G.fs,W0=G.wlt,iso=n=>new Date(Date.now()+n*864e5).toLocaleDateString('sv'),old=K.map(d=>d.wl);
 G.klOff=0;G.crOff=1;G.ztOff=0;G.stOld=0;G.dhOff=0;G.se=null;G.wg={};G.tasks=[{id:'t181',t:'Rechnung 181',due:iso(3),done:false}];G.mail=[];G.brf.items=[];G.pn={ask:1};G.fs={done:1};G.wlt={s:1,off:[]};G.events=[{id:'e181',title:'Zahnarzt 181',type:'event',at:1,date:iso(1),time:'09:30'},{id:'f181',title:'Geburtstag 181',type:'birthday',at:1,date:iso(5)}];
 K.push({id:'w1',title:'Gesundheitskarte 181',dtype:'hcard',f:{number:'Z181456789',valid:'2031-08-31'},ts:1,wl:{k:'ges'}},{id:'w2',title:'Ausweis 181',dtype:'id',f:{number:'L181X00T4',valid:iso(30)},ts:2,wl:{k:'aus'}});Tt.save();Tt.R('home');Tt.v();await W(500);
 const start=!!q('.klh .klnf')&&!!q('.klh .snring')&&all('.klh>.ztq .ztm').length===4&&all('.ztb .pcgold').length===1,week=/Rechnung 181/.test((q('.klh>.klc')||{}).textContent||'')||/Rechnung 181/.test(q('.ztb').textContent),wide=document.documentElement.scrollWidth<=innerWidth;
 Tt.R('archive');Tt.v();await W(500);const arch=all('.kld .gsroom').length>=1&&all('.kld .gsroom small').every(e=>/[1-9]/.test(e.textContent))&&!q('.ddqa')&&getComputedStyle(q('.kladd')).display==='block';q('[data-kl=add]').click();await W(300);const add=all('.dtsheet [data-klx]').length===8;all('.dtsheet').forEach(x=>x.remove());Tt.m().sheet=null;
 Tt.R('dall');Tt.v();await W(400);const six=all('.ztmo .ztt').length===6;q('[data-kl=all]').click();await W(300);const mehr=six&&all('.ztmo .ztt').length===15&&!!q('[data-kl=off]');
 Tt.R('wal');Tt.v();await W(500);const c0=all('.klcd').length===2&&/Z181456789/.test(q('#kldet').textContent)&&!q('.wlpk');const w=q('.klcs');w.scrollLeft=w.scrollWidth;await W(700);const wal=c0&&/L181X00T4/.test(q('#kldet').textContent)&&!!q('#kldet .wlt');
 const cv=document.createElement('canvas');cv.width=1500;cv.height=2000;const x=cv.getContext('2d');x.fillStyle='#6b5846';x.fillRect(0,0,1500,2000);x.translate(750,1000);x.rotate(-.03);x.fillStyle='#fdfdfb';x.fillRect(-550,-750,1100,1500);x.fillStyle='#1a1a1a';x.font='34px Arial';const y=new Date(Date.now()+20*864e5),dd=y.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'});['Finanzamt München','','München, '+new Date().toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}),'Aktenzeichen: 143/222/33333','','Anforderung von Unterlagen','','Sehr geehrter Herr Test,','bitte reichen Sie die fehlenden Unterlagen','bis zum '+dd+' bei uns ein.'].forEach((s,k)=>x.fillText(s,-470,-640+k*58));
 const b=await new Promise(z=>cv.toBlob(z,'image/jpeg',.92));window.__scOpen({multi:true,card:true,files:[new File([b],'brief.jpg',{type:'image/jpeg'})],done:()=>{}});for(let k=0;k<200&&!q('.klq');k++)await W(300);const tx=(q('.klq')||{}).innerText||'';const scan=/Finanzamt/.test(tx)&&/«Налоги»|Steuern|Taxes/.test(tx)&&/18|\d/.test(tx)&&all('.klft .pcgold').length===1;
 q('.klft [data-a=edit]').click();await W(200);const full=!!q('.sc9card');q('.sc9 [data-a=back]').click();await W(200);q('.klft [data-a=saveA]').click();for(let k=0;k<40&&!q('.klok');k++)await W(200);const nd=K[K.length-1],saved=!!q('.klok')&&nd.ok===1&&/Unterlagen/.test(nd.title)&&G.tasks.some(t=>t.due===y.toLocaleDateString('sv'));q('.klft [data-a=ans]').click();await W(400);const ans=Tt.m().route==='pcw'&&/Finanzamt/.test(q('.screen').textContent)&&!q('.sc9');
 Tt.R('dall');Tt.m().klAll=1;Tt.v();await W(300);q('[data-kl=off]').click();await W(300);const off=!q('.klh')&&!!q('.zth');G.klOff=0;G.crOff=0;
 K.splice(n0);K.forEach((d,k)=>{if(!old[k])delete d.wl});G.stOld=1;G.events=E0;G.tasks=TK;G.mail=ML;G.brf.items=BI;G.pn=P0;G.fs=F0;G.se=null;G.wg={};G.wlt=W0||{};Tt.save();Tt.R('home');Tt.v();return{start,week,wide,arch,add,mehr,wal,scan,full,saved,ans,off,tx:scan?true:tx}});
check('v181: Start on one screen with the real week; Dokumente without empty folders and one button; Mehr with six; wallet with a card you swipe; a photographed letter → «Stimmt das so?» → filed with its deadline → answer; previous view',Object.values(r).every(x=>x===true),JSON.stringify(r));
 let bad=0,tries=0;await ctx.route(/i18n\/tr\.js/,z=>{tries++;return bad++<2?z.abort():z.continue()});const l=await T(async()=>{const G=window.__T.g(),W=ms=>new Promise(z=>setTimeout(z,ms));window.I18N=window.I18N||{};const keep=window.I18N.tr,o=G.lang;delete window.I18N.tr;G.lang='tr';window.__T.v();await W(9000);const ok=!!window.I18N.tr;if(keep&&!window.I18N.tr)window.I18N.tr=keep;G.lang=o;window.__T.save();window.__T.v();return ok});check('v181: a dictionary that did not load is fetched again by itself (Turkish)',l&&tries===3,'tries '+tries);await ctx.unroute(/i18n\/tr\.js/)}
/* v182: one design («Creme») and the bell with order in it */
{const r=await T(async()=>{document.querySelectorAll('.dtsheet,.sc9').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],E0=G.events,TK=G.tasks,ML=G.mail,BI=G.brf.items,P0=G.pn,F0=G.fs,N0=G.nz,W0=G.wg,iso=n=>new Date(Date.now()+n*864e5).toLocaleDateString('sv');
 const lt=n=>({id:'b182'+n,from:'praxis'+n+'@example.org',fromN:'Praxis '+n,subj:'Befund '+n,text:'Alles in Ordnung '+n,at:Date.now()-n*36e5,read:0});
 G.crOff=0;G.klOff=0;G.ztOff=0;G.stOld=0;G.dhOff=0;G.se=null;G.wg={};G.nz={};G.tasks=[{id:'t182',t:'Rechnung 182',due:iso(2),done:false},{id:'u182',t:'Antrag 182',due:iso(15),done:false}];G.mail=[];G.brf.items=[lt(1),lt(2),lt(3)];G.pn={ask:1};G.fs={done:1};G.events=[{id:'e182',title:'Zahnarzt 182',type:'event',at:1,date:iso(1),time:'09:30'}];Tt.save();Tt.R('home');Tt.v();await W(600);
 const start=all('.crh .crg>.crt').length===6&&!!q('.crh .crs')&&all('.crl').length===1&&!!q('.crnf')&&document.documentElement.dataset.cr==='1',badge=!!q('.sthd .nzb'),wide=document.documentElement.scrollWidth<=innerWidth;
 q('.sthd [data-to=nz]').click();await W(500);const K=k=>q('.crb [data-crk^="'+k+'"]'),hot=!!q('.crb [data-crk*="Rechnung 182"] .pcgold')&&!!K('ev|e182')&&!!q('.crb [data-crk^="ev|e182"] .crna')&&!q('.crb [data-crk*="Antrag 182"] .crna'),fold=!K('m|b182')&&/3/.test(q('[data-cr=fold][data-k=post]').textContent);
 q('[data-cr=fold][data-k=post]').click();await W(200);const open=all('.crin [data-crk^="m|"]').length===3;q('[data-crk*="Rechnung 182"] [data-cr=ok]').click();await W(300);const done=G.tasks[0].done===true&&!q('.crb [data-crk*="Rechnung 182"] .crna');
 q('[data-crk^="ev|e182"] [data-cr=sn]').click();await W(300);q('.dtsheet [data-n="1"]').click();await W(300);const later=!K('ev|e182')&&!!q('[data-cr=sl]');q('[data-cr=sl]').click();await W(200);q('[data-crk^="ev|e182"] [data-cr=back]').click();await W(200);const back=!!q('[data-crk^="ev|e182"] .crna');
 q('[data-cr=set]').click();await W(300);q('.dtsheet [data-crs=post]').click();await W(200);const cat=!q('[data-cr=fold][data-k=post]')&&!K('m|');q('.dtsheet [data-crs=post]').click();await W(200);all('.dtsheet').forEach(x=>x.remove());Tt.m().sheet=null;
 q('[data-cr=all]').click();await W(300);const read=!q('[data-cr=fold]')&&!!q('[data-cr=old]')&&G.brf.items.every(b=>!b.read)&&!!q('[data-crk^="ev|e182"]');Tt.R('home');Tt.v();await W(400);const zero=!q('.sthd .nzb');
 G.bdTheme='dunkel';Tt.v();await W(300);const dark=document.documentElement.dataset.bd==='dunkel'&&/rgb\(2[0-9]{2}/.test(getComputedStyle(q('.crt')).color);G.bdTheme='hell';Tt.v();
 Tt.R('dall');Tt.m().klAll=1;Tt.v();await W(300);q('[data-cr=off]').click();await W(300);const off=!!q('.klh .ztq')&&!document.documentElement.dataset.cr;Tt.R('dall');Tt.m().klAll=1;Tt.v();await W(300);q('[data-cr=on]').click();await W(300);const on=!!q('.crg');
 G.stOld=1;G.events=E0;G.tasks=TK;G.mail=ML;G.brf.items=BI;G.pn=P0;G.fs=F0;G.nz=N0;G.wg=W0;Tt.save();Tt.R('home');Tt.v();return{start,badge,wide,hot,fold,open,done,later,back,cat,read,zero,dark,off,on}});
check('v184: one design – six tiles, one line; the bell: important on top, letters folded, done/later/back, categories, all read without touching the letters, dark, previous view',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v185: names of documents, lists and Butler's own tasks follow the language */
{const r=await T(async()=>{document.querySelectorAll('.dtsheet,.sc9').forEach(x=>x.remove());const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),K=Tt.Ke().items,n0=K.length,L0=G.lang,TK=G.tasks,ML=G.mail,BI=G.brf.items,today=new Date().toLocaleDateString('sv');
 K.push({id:'n185',title:'Führerschein',dtype:'license',f:{},files:[],pages:[],ts:Date.now(),date:today,folder:'f1'},{id:'o185',title:'Mein eigenes Heft',f:{},files:[],pages:[],ts:Date.now(),date:'2020-02-03',folder:'f1'});G.tasks=[{id:'l185',ml:'x185',t:'Brief · Amt 185 — beantworten oder bezahlen',due:today,done:false}];G.mail=[{id:'x185',from:'Amt 185',due:today,status:'open',ts:Date.now()}];
 const show=async(l,id)=>{G.lang=l;Tt.save();Tt.v();for(let k=0;k<40&&!['ru','de','en'].includes(l)&&!(window.I18N&&window.I18N[l]);k++)await W(200);Tt.m().bdid=id;Tt.R('bdoc');Tt.v();await W(900);document.querySelectorAll('.dtsheet').forEach(x=>x.remove());return(q('.dkhero h2')||{textContent:''}).textContent};
 const ru=await show('ru','n185'),added=/Добавлен: /.test(q('.dkhero').textContent),task=G.tasks[0].t.startsWith('Письмо · Amt 185 — ответить'),tr=await show('tr','n185'),own=await show('tr','o185'),de=await show('de','n185'),dt=!/Hinzugefügt/.test((await show('de','o185'),q('.dkhero').textContent));
 G.lang='ru';Tt.save();Tt.R('archive');Tt.v();await W(400);const e=q('#ddq');e.value='водительск';e.dispatchEvent(new Event('input',{bubbles:true}));await W(900);const find=/Водительские права/.test((q('#ddres')||{}).textContent||'');Tt.m().ddq='';
 const kept=K.find(d=>d.id==='n185').title==='Führerschein';K.splice(n0);G.tasks=TK;G.mail=ML;G.brf.items=BI;G.lang=L0;Tt.save();Tt.R('home');Tt.v();await W(300);
 return{ru:ru==='Водительские права'||ru,tr:tr==='Sürücü belgesi'||tr,own:own==='Mein eigenes Heft'||own,de:de==='Führerschein'||de,added,dt,task,find,kept}});
check('v185: a stored German document name is shown in the app language and in no other, own names stay, Butler’s letter task follows, search finds both, the day of saving is called «added»',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v187: tasks and calendar entries Butler wrote in another language */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),L0=G.lang,TK=G.tasks,E0=G.events,iso=n=>new Date(Date.now()+n*864e5).toLocaleDateString('sv');
 G.tasks=[['a','Lohnsteuerbescheinigung 2026 scannen'],['e','Отсканировать справку о налоге с зарплаты (Lohnsteuerbescheinigung) 2024'],['b','Проверить Steuerbescheid 2025 – Einspruch до 18.01.2027'],['c','Milch kaufen 187'],['d','✂ Kündigungsschreiben · Vodafone 187']].map(([id,t],k)=>({id:'t187'+id,t,due:iso(k+1),done:false,prio:2}));G.events=[{id:'e187',title:'Termin: Dr. Weber 187',date:iso(1),type:'event',at:1}];
 const show=async(l,rt)=>{G.lang=l;Tt.save();Tt.v();for(let k=0;k<60&&!(window.I18N_BK&&(['ru','de','en'].includes(l)||window.I18N&&window.I18N[l]));k++)await W(200);Tt.R(rt);Tt.v();await W(600);return q('.screen').innerText};
 const ru=await show('ru','dsrok'),kal=await show('ru','kal'),tr=await show('tr','dsrok'),uk=await show('uk','kal'),de=await show('de','dsrok');const keep=G.tasks[0].t==='Lohnsteuerbescheinigung 2026 scannen';G.tasks=TK;G.events=E0;G.lang=L0;Tt.save();Tt.R('home');Tt.v();await W(300);
 return{ru:/Отсканировать справку о налоге с зарплаты 2026/.test(ru)&&!/Lohnsteuer|Steuerbescheid/.test(ru)&&/Проверить налоговое решение/.test(ru)&&/Письмо о расторжении · Vodafone 187/.test(ru),own:/Milch kaufen 187/.test(ru)&&/Milch kaufen 187/.test(tr),kal:/Приём: Dr\. Weber 187/.test(kal),br:/зарплаты 2024/.test(ru)&&/Lohnsteuerbescheinigung 2024 scannen/.test(de),tr:/[Üü]cret vergisi/.test(tr)&&!/Scan wage|scannen/.test(tr),uk:/Прийом: Dr\. Weber 187/.test(uk)&&!/scannen|Scan wage/.test(uk),de:/Lohnsteuerbescheinigung 2026 scannen/.test(de)&&/Steuerbescheid 2025 prüfen/.test(de),keep}});
check('v188/189: a task or appointment Butler wrote in German or Russian is shown in the present language; what the user typed stays; the stored text is unchanged',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v190: one name for the Butler and one word for «deadline» in Turkish, polite Spanish */
{const rd=f=>require('fs').readFileSync(require('path').join(__dirname,'..',f),'utf8'),tr=rd('tools/i18n/tr.txt'),es=rd('tools/i18n/es.txt'),app=rd('app.js');
check('v190: Turkish says Butler (not Uşak/Kâhya) and «son tarih»; Spanish stays with usted',!/(Uşa[kğ]|Kâhya)/i.test(tr)&&!/[^\p{L}](Kâhya|Uşağ)/u.test(app)&&!/Tüm süreler|Süre yok/.test(tr)&&!/(^|\s)(tú|tus|Toca)(\s|$)/m.test(es))}
/* v191: contacts – new contact, own group, photo, sorting; family relation written by hand */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),C0=JSON.stringify(G.contacts||[]),K0=JSON.stringify(G.kon||{}),o={};document.querySelectorAll('.dtsheet').forEach(x=>x.remove());
 G.contacts=(G.contacts||[]).concat([{id:'k191',first:'Oma191',last:'Test',cat:'family',status:'active',notes:[],hist:[],files:[],v2:1,photo:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',fam:{rel:'grandmother'}}]);
 Tt.R('kon');Tt.v();await W(300);const row=q('[data-act=kpopen][data-k="c:k191"]');o.photo=!!row&&!!row.querySelector('.fdav.ph');o.head=!!q('.knh');
 q('[data-act=knnew]').click();await W(200);q('[data-kf=n]').value='Anna Nachbar191';q('[data-kf=tel]').value='0171 191';q('[data-kb=g]').click();await W(100);q('[data-kno]').click();q('[data-knt]').value='Haus191';q('[data-knk]').click();await W(100);q('[data-kb=save]').click();await W(400);
 const p=G.contacts.find(c=>c.last==='Nachbar191');o.saved=!!p&&p.phone==='0171 191';o.group=[...document.querySelectorAll('.knh')].some(h=>/Haus191/.test(h.textContent));
 q('.kngrow [data-k=all]').click();await W(200);q('[data-act=knsort]').click();await W(100);q('[data-knv=az]').click();await W(200);const N=[...document.querySelectorAll('.kntx b')].map(b=>b.textContent);o.az=G.kon.sort==='az'&&N.length>1;
 Tt.R('fdoc');Tt.v();await W(300);q('[data-act=fmdnew]').click();await W(200);q('[data-act=fmdrel]').click();await W(150);q('[data-kno]').click();q('[data-knt]').value='Patentante191';q('[data-knk]').click();q('.fdin[data-fd=name]').value='Eva191';q('[data-act=fmdsave]').click();await W(400);
 const e=G.contacts.find(c=>c.first==='Eva191');o.own=!!e&&e.fam.relTxt==='Patentante191'&&/Patentante191/.test(q('.screen').innerText);
 G.contacts=JSON.parse(C0);G.kon=JSON.parse(K0);Tt.m().fdp=null;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v191: contacts have photo, new contact, own group and sorting; a relation in the family can be written by hand',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v192: «Связать имеющийся документ» also works for a paper that hangs on a contract */
{const r=await T(async()=>{const Tt=window.__T,W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),it=Tt.Ke().items,l0=Tt.g().lang,o={};Tt.g().lang='ru';document.querySelectorAll('.dtsheet').forEach(x=>x.remove());
 it.push({id:'l192',title:'Papier 192',insId:'x192',files:[],pages:[],ts:Date.now()});Tt.R('archive');Tt.v();await W(300);const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='immo';q('.screen').append(b);b.click();await W(400);
 q('.zlfab').click();await W(200);q('.dtsheet [data-za=link]').click();await W(200);const c=q('[data-vd=l192]');o.offered=!!c;if(c){c.checked=true;q('[data-vds]').click();await W(400)}o.shown=/Papier 192/.test(q('.screen').innerText);
 q('.zlfab').click();await W(200);q('.dtsheet [data-za=link]').click();await W(200);o.once=!q('[data-vd=l192]');document.querySelectorAll('.dtsheet').forEach(x=>x.remove());
 it.splice(it.findIndex(d=>d.id==='l192'),1);Tt.g().lang=l0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v192: a linked paper appears in the section at once, also one that belongs to a contract',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v193: «Mein Auto» – new car, costs, oil, linked paper, trip with tolls; contact groups as a row */
{const r=await T(async()=>{const Tt=window.__T,W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),G=Tt.g(),l0=G.lang,o={};G.lang='de';document.querySelectorAll('.dtsheet').forEach(x=>x.remove());G.fin=G.fin||{};const A0=G.fin.assets||[];G.fin.assets=[];
 Tt.Ke().items.push({id:'l193',title:'Papier 193',insId:'x',files:[],pages:[],ts:1});Tt.R('archive');Tt.v();await W(300);const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='fz';q('.screen').append(b);b.click();await W(400);
 q('.mycar [data-act=mcgo][data-k=new]').click();await W(200);q('[data-mi=modell]').value='Test 193';q('[data-mi=km]').value='50.000';q('[data-mi=l100]').value='6';q('[data-act=mcsave]').click();await W(300);const a=G.fin.assets[0];o.car=!!a&&a.vk==='fz'&&a.x.km==='50000'&&document.querySelectorAll('.mcr-3 button').length===3;
 q('.mcr-3 [data-k=serv]').click();await W(200);q('[data-act=mcform][data-k=oil]').click();await W(100);q('[data-mf=eur]').value='120';q('[data-msv]').click();await W(300);o.oil=/15\.000 km/.test(q('.mycar').innerText)&&!!a.dl.oel&&G.events.some(e=>e.vnx===a.id+':oel');
 q('.mycar .bgcb,.mycar [data-act=mcback]').click();await W(300);o.cost=/10 €/.test(q('.mcr-m').innerText);
 q('.mcr-3 [data-k=docs]').click();await W(200);q('[data-act=mcadd][data-k=z1]').click();await W(150);o.last=[...document.querySelectorAll('[data-mz]')].pop().dataset.mz==='ctr';q('[data-mz=link]').click();await W(150);q('[data-vd=l193]').checked=true;q('[data-vds]').click();await W(300);o.doc=a.docs.includes('l193')&&!!q('.mcr-r.ok [class],.mcr-r.ok b')&&Tt.Ke().items.find(d=>d.id==='l193').fzK==='z1';
 q('.mycar .bgcb,.mycar [data-act=mcback]').click();await W(300);q('.mcr-3 [data-k=trip]').click();await W(200);q('[data-mi=from]').value='Frankfurt';q('[data-mi=to]').value='Загреб';q('[data-act=mccalc]').click();await W(500);const t=q('.mycar').innerText;o.trip=/Österreich/.test(t)&&/Slowenien/.test(t)&&/Kroatien/.test(t)&&/9\d\d km/.test(t);
 q('.mycar .bgcb,.mycar [data-act=mcback]').click();await W(200);G.events=G.events.filter(e=>!String(e.vnx||'').startsWith(a.id));G.fin.assets=A0;const it=Tt.Ke().items;it.splice(it.findIndex(d=>d.id==='l193'),1);
 Tt.R('kon');Tt.v();await W(300);const g1=document.querySelectorAll('.kngrow button');if(g1.length){q('.kngrow [data-k=all]').click();await W(200);o.row=q('.kngrow [data-k=all]').className==='sel'}
 G.lang=l0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v193: my car – costs, oil change, linked paper, trip with tolls; contact groups in a row',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v194: own photo of the car before a car exists – from a file and from a PDF page, cropped; kept when the car is added */
{const r=await T(async()=>{const Tt=window.__T,W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),L1=s=>[...document.querySelectorAll(s)].pop(),G=Tt.g(),l0=G.lang,o={},wait=async s=>{for(let k=0;k<60&&!q(s);k++)await W(200);return!!q(s)};G.lang='de';document.querySelectorAll('.dtsheet').forEach(x=>x.remove());G.fin=G.fin||{};const A0=G.fin.assets||[];G.fin.assets=[];delete G.mcPic;
 const pdf='%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 400 300]/Contents 4 0 R>>endobj\n4 0 obj<</Length 33>>stream\n1 0 0 rg 0 0 400 300 re f        \nendstream endobj\ntrailer<</Root 1 0 R>>\n%%EOF';
 const f=await Tt.nr(new Blob([pdf],{type:'application/pdf'}));Tt.Ke().items.push({id:'l194',title:'Auto PDF 194',files:[{id:f.id,n:f.n,type:'application/pdf',name:'a.pdf'}],pages:[],ts:1});
 Tt.R('archive');Tt.v();await W(300);const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='fz';q('.screen').append(b);b.click();await W(400);
 const px=async()=>{const im=new Image();await new Promise(z=>{im.onload=z;im.src=G.mcPic.pic});const c=document.createElement('canvas');c.width=c.height=1;c.getContext('2d').drawImage(im,im.width/2,im.height/2,1,1,0,0,1,1);return[...c.getContext('2d').getImageData(0,0,1,1).data]};
 q('.mcr-hit').click();await W(200);const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');x.fillStyle='#0000ff';x.fillRect(0,0,300,200);const B=await new Promise(z=>c.toBlob(z,'image/jpeg')),d=new DataTransfer();d.items.add(new File([B],'a.jpg',{type:'image/jpeg'}));const n=L1('[data-mcf]');n.files=d.files;n.dispatchEvent(new Event('change',{bubbles:true}));o.crop=await wait('.mcr-cr [data-ok]');L1('.mcr-cr [data-r]').click();L1('.mcr-cr [data-ok]').click();await W(300);const p1=await px();o.file=p1[2]>200&&p1[0]<60;
 q('.mcr-f').click();await W(200);q('[data-mp=doc]').click();await W(200);q('[data-md=l194]').click();o.pdfOpen=await wait('.mcr-cr [data-ok]');L1('.mcr-cr [data-ok]').click();await W(300);const p2=await px();o.pdf=p2[0]>200&&p2[2]<60;
 q('.mycar [data-act=mcgo][data-k=new]').click();await W(200);q('[data-mi=modell]').value='Test 194';q('[data-act=mcsave]').click();await W(300);o.keep=/^data:image\/jpeg/.test(G.fin.assets[0].pic||'')&&!G.mcPic&&!!q('.mcr-ph>img');
 G.fin.assets=A0;const it=Tt.Ke().items;it.splice(it.findIndex(z=>z.id==='l194'),1);G.lang=l0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v194: tap the picture – own photo from a file or a PDF page, moved into the frame, kept when the car is added',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v195: regular and single trips add up: 10 km there and back, 20 days, 10 months = 4000 km a year; single trips raise the estimated mileage */
{const r=await T(async()=>{const Tt=window.__T,W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),G=Tt.g(),l0=G.lang,o={};G.lang='de';document.querySelectorAll('.dtsheet').forEach(x=>x.remove());G.fin=G.fin||{};const A0=G.fin.assets||[],y=new Date().getFullYear();
 G.fin.assets=[{id:'a195',name:'Test 195',vk:'fz',type:'other',value:0,docs:[],dl:{},x:{modell:'Test 195',km:'50000',l100:'5',kraft:'Benzin'},kmT:Date.now()-1000}];Tt.save();Tt.R('archive');Tt.v();await W(300);const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='fz';q('.screen').append(b);b.click();await W(400);const a=G.fin.assets[0];
 q('.mcr-3 [data-k=trip]').click();await W(200);q('[data-act=mctk][data-k=fix]').click();await W(150);q('[data-mi=kmM]').value='10';q('[data-act=mcst][data-k=dpm][data-d="-1"]').click();await W(100);q('[data-act=mcst][data-k=mpy][data-d="-1"]').click();await W(100);o.keep=q('[data-mi=kmM]').value==='10';q('[data-act=mccalc]').click();await W(300);q('[data-act=mctsave]').click();await W(300);
 const t=a.trips[0];o.fix=t.km===20&&t.dpm===20&&t.mpy===10;q('[data-act=mctone]').click();await W(200);const d=q('.mycar').innerText;/* fuel 200 l × 1,84 = 368; oil 40; tyres 40; brakes 33 */o.sum=/481 €/.test(d)&&/368 €/.test(d)&&/760 €/.test(d)&&/200 Tage × 10 km/.test(d);
 q('.mycar .bgcb,.mycar [data-act=mcback]').click();await W(300);q('[data-act=mctnew]').click();await W(200);q('[data-mi=from]').value='Frankfurt';q('[data-mi=to]').value='Aschaffenburg';q('[data-act=mccalc]').click();await W(500);q('[data-act=mctsave]').click();await W(300);o.one=a.trips.length===2&&a.trips[1].km===45;o.km=/50\.045 km/.test(q('.mycar').innerText);
 [...document.querySelectorAll('[data-act=mctone]')].pop().click();await W(200);q('[data-act=mctdel]').click();await W(100);q('[data-act=mctdel]').click();await W(300);o.del=a.trips.length===1;
 G.fin.assets=A0;G.lang=l0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v195: regular and single trips – sum per year with fuel, oil, tyres, brakes, tax amount, estimated mileage, delete',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v196: Start has «Mein Buch» instead of a second way to letters; a new letter starts in Post */
{const r=await T(async()=>{const Tt=window.__T,W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),G=Tt.g(),l0=G.lang,o={};G.lang='de';document.querySelectorAll('.dtsheet').forEach(x=>x.remove());const s0=G.stOld;G.stOld=0;Tt.R('home');Tt.v();await W(700);const b=[...document.querySelectorAll('.screen [data-to=life]')].find(z=>/Mein Buch/.test(z.textContent));if(!b)o.dbg=q('.screen').className+'|'+q('.screen').innerText.slice(0,200);o.tile=!!b&&!q('.screen [data-ez=write]');b&&b.click();await W(700);o.book=Tt.m().route==='life'&&!!q('.screen [data-act=lbnew]');G.stOld=s0;G.lang=l0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v196: Start tile «Mein Buch» opens the book of life, no second letter tile',Object.values(r).every(x=>x===true),JSON.stringify(r))}
/* v197: back = one step, by button and by swipe: person → family, office → offices, finance tab → overview, «show all» stays */
{const r=await T(async()=>{const Tt=window.__T,M=Tt.m(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),G=Tt.g(),l0=G.lang,s0=G.stOld,o={};G.lang='de';G.stOld=0;document.querySelectorAll('.dtsheet').forEach(x=>x.remove());M.sheet=null;
 const L=G.contacts=G.contacts||[],c0=L.length;L.push({id:'c197',first:'Bruder',last:'Test197',cat:'family',fam:{rel:'brother'}});
 const esc=async()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));await W(350)},btn=async()=>{(q('.screen .bghd>.bgcb')||q('.screen .sub-hdr>button')).click();await W(350)};
 const from=async rt=>{M.hist=[];Tt.R('home',void 0,1);Tt.v();await W(200);Tt.R('dall');await W(200);Tt.R(rt);Tt.v();await W(300)};
 for(const[n,f]of[['swipe',esc],['button',btn]]){
  await from('fdoc');const p=[...document.querySelectorAll('.screen [data-act=fmdopen]')].find(x=>/Bruder/.test(x.textContent));if(p){p.click();await W(300);const inP=!q('.screen [data-act=fmdopen][data-id=c197]');await f();o['fam_'+n]=inP&&M.route==='fdoc'&&!!q('.screen [data-act=fmdopen]');await f();o['out_'+n]=M.route==='dall'}else o['fam_'+n]=q('.screen').innerText.slice(0,120);
  await from('bsv');const b=q('.screen [data-act=bsvopen]');if(b){b.click();await W(300);const inB=M.route==='bsvi';await f();o['bsv_'+n]=inB&&M.route==='bsv'}
  await from('home');const z=document.createElement('button');z.dataset.act='zlopen';z.dataset.k='fin';q('.screen').append(z);z.click();await W(300);const t=q('.screen [data-act=fvtab][data-k=stm]');if(t){t.click();await W(300);const inT=M.route==='fzm';await f();o['fin_'+n]=inT&&M.route==='zla'}else o['fin_'+n]='no tab'}
 L.splice(L.findIndex(x=>x.id==='c197'),1);G.lang=l0;G.stOld=s0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v197: back is one step – by swipe and by button: family, offices, finance tabs',Object.values(r).every(x=>x===true)&&Object.keys(r).length>=6,JSON.stringify(r))}
/* v198: personal documents: speak → right document, saved with date and number; set, number half hidden, lost steps, back */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),M=Tt.m(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),o={},l0=G.lang,p0=G.ps,K=Tt.Ke(),n0=K.items.slice(),s0=G.stOld;
 G.stOld=0;G.lang='ru';G.ps=null;K.items.length=0;Tt.save();Tt.R('dall');Tt.v();await W(200);const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='pers';q('.screen').append(b);b.click();await W(300);
 o.tabs=document.querySelectorAll('.rmtabs.psic button').length===5;o.none=/0 из 7/.test(q('.screen').textContent);
 const m=q('[data-act=psmic]');o.mic=!!m;if(m){m.click();for(let j=0;j<30&&![...document.querySelectorAll('input,textarea')].some(x=>x.offsetWidth&&/Скажите/.test(x.placeholder));j++)await W(150);const I=[...document.querySelectorAll('input,textarea')].find(x=>x.offsetWidth&&/Скажите/.test(x.placeholder)),B=[...document.querySelectorAll('button')].find(x=>x.offsetWidth&&x.textContent.trim()==='Готово');if(I&&B){I.value='Загранпаспорт, номер C01X00T47, действует до 12 марта 2040 года, лежит в синей папке';I.dispatchEvent(new Event('input',{bubbles:true}));B.click();await W(500)}
  const S=[...document.querySelectorAll('button')].find(x=>x.offsetWidth&&/Верно, сохранить|Да, сохранить|сохранить/i.test(x.textContent));o.ask=!!S;if(S){S.click();await W(400)}}
 const d=K.items[0]||{};o.saved=K.items.length===1&&(d.f||{}).number==='C01X00T47'&&(d.f||{}).valid==='2040-03-12'&&/синей/.test(d.psLoc||'');o.route=M.route==='psd';
 o.hidden=/••/.test((q('.psnu')||{}).textContent||'');const n=q('.psnu');n&&n.click();await W(200);o.shown=(q('.psnu')||{}).textContent==='C01X00T47';
 o.cal=(G.events||[]).some(e=>e.psn===d.id&&/^2039-12/.test(e.date));const L=q('[data-act=pslost]');L&&L.click();await W(250);o.lost=document.querySelectorAll('[data-act=pslstep]').length===3;
 Tt.R('home');G.events=(G.events||[]).filter(e=>e.psn!==d.id);K.items.length=0;K.items.push(...n0);G.ps=p0;G.lang=l0;G.stOld=s0;Tt.save();Tt.v();await W(300);return o});
check('v198: personal documents – speak, check, save, number hidden, reminder, lost steps',Object.values(r).every(x=>x===true)&&Object.keys(r).length>=10,JSON.stringify(r))}
/* v199: dragging a row of cards sideways moves the cards, not the tab; elsewhere the swipe still changes the tab */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),o={},K=Tt.Ke(),n0=K.items.slice(),p0=G.ps,s0=G.stOld;
 G.stOld=0;G.ps=null;K.items.length=0;['passport','id','birth','license'].forEach((t,j)=>K.items.push({id:'v199'+j,title:'T'+j,dtype:t,named:1,f:{valid:'2040-01-0'+(j+1)},files:[],pages:[],ts:Date.now()-j}));Tt.save();Tt.R('dall');Tt.v();await W(200);const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='pers';q('.screen').append(b);b.click();await W(300);
 const tab=()=>q('.rmtabs .on').dataset.k,sw=async e=>{const t=x=>new Touch({identifier:1,target:e,clientX:x,clientY:300}),f=(n,x)=>e.dispatchEvent(new TouchEvent(n,{bubbles:true,touches:n==='touchend'?[]:[t(x)],changedTouches:[t(x)]}));f('touchstart',330);f('touchmove',200);f('touchend',120);await W(250)};
 q('.rmtabs [data-k=ueb]').click();await W(200);await sw(q('.pscs .pscd b'));o.main=tab()==='ueb';await sw(q('.psre button'));o.recent=tab()==='ueb';await sw(q('.psst'));o.tab=tab()==='dok';
 q('.rmtabs [data-k=ueb]').click();await W(200);Tt.R('home');K.items.length=0;K.items.push(...n0);G.ps=p0;G.stOld=s0;Tt.save();Tt.v();await W(300);return o});
check('v199: dragging cards sideways does not jump to the next tab',Object.values(r).every(x=>x===true)&&Object.keys(r).length===3,JSON.stringify(r))}
/* v200: Finanzen new: one number with groups, advice, paper → contract, tax list, spoken expense, receipt reader; letter button in Post */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],o={},K=Tt.Ke(),n0=K.items.slice(),l0=G.lang,s0=G.stOld,a0=G.aus,f0=G.fnz;
 G.stOld=0;G.lang='ru';G.aus={e:[]};K.items.length=0;const I=(id,co,cat,amt)=>K.items.push({id,type:'ins',co,cat,start:'2022-03-01',noticeM:1,per:'m',prices:[{from:'2022-03-01',amt,per:'m'}],files:[],pages:[],ts:1});I('f1','HUK Haftpflicht','ins_liab',1000);I('f2','Stadtwerke Strom','other',7000);I('f3','Vodafone Internet','other',4000);
 K.items.push({id:'f4',title:'Brief der Bank',named:1,zl:'fin',files:[],pages:[],f:{},ts:Date.now()});Tt.save();Tt.R('dall');Tt.v();await W(200);const b=document.createElement('button');b.dataset.act='zlopen';b.dataset.k='fin';q('.screen').append(b);b.click();await W(300);
 o.tabs=A('.rmtabs.psic button').length===4&&!q('.rmdots');o.sum=/120,00/.test((q('.fnzhero')||{}).textContent||'')&&A('.fnzb u').length===3;o.tip=!!q('.fnz .pstip');
 q('[data-act=fnzpap]').click();await W(250);const c=q('.dtsheet [data-fc=f2]');c&&c.click();await W(300);o.paper=K.items.find(z=>z.id==='f4').ctr==='f2'&&!q('[data-act=fnzpap]');
 q('.fnzhero').click();await W(300);o.vtr=A('.valist').length===2&&/нет полиса/.test(q('.valist').textContent);
 q('.rmtabs [data-k=stm]').click();await W(300);o.tax=A('.fnz .mcr-r .psok').length>=6&&A('.fnz .psok.ok').length>=1&&!!q('.fnzmore');
 q('.rmtabs [data-k=aus]').click();await W(300);q('[data-act=fnzmic]').click();let i;for(let j=0;j<30&&!(i=A('input,textarea').find(x=>x.offsetWidth&&/Скажите/.test(x.placeholder)));j++)await W(150);if(i){i.value='Заправка вчера, 60 евро 50';i.dispatchEvent(new Event('input',{bubbles:true}));A('button').find(x=>x.offsetWidth&&x.textContent.trim()==='Готово').click();await W(400);const s=q('[data-vsave]');s&&s.click();await W(300)}
 const x=G.aus.e[0]||{};o.spoken=x.a===6050&&x.c==='tank';Tt.R('post');Tt.v();await W(400);const l=q('.fnzlet');if(l){l.click();await W(400)}o.letter=!!q('.mlnew');A('.dtsheet').forEach(z=>z.remove());
 Tt.R('home');K.items.length=0;K.items.push(...n0);G.aus=a0;G.fnz=f0;G.lang=l0;G.stOld=s0;Tt.save();Tt.v();await W(300);return o});
check('v200: Finanzen – four tabs, one number, paper to contract, tax list, spoken expense; letter button in Post',Object.values(r).every(x=>x===true)&&Object.keys(r).length===8,JSON.stringify(r))}
/* v202: Butler himself writes it down: one sentence, several things → the right places; undo; ask when unclear; questions stay questions; «Scan» is back */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],o={},l0=G.lang,s0=G.stOld,a0=G.aus,c0=G.chat,e0=(G.events||[]).slice(),t0=(G.tasks||[]).slice();
 window.__bxvNoSR=1;G.stOld=0;G.lang='ru';G.aus={e:[]};G.chat=[];Tt.save();Tt.R('home');Tt.v();await W(400);o.scan=!!q('.crt.k_scan')&&!q('.crt.k_add');q('.bdorb').click();await W(500);
 o.page=!!q('.bxv.adnb .bxvin [data-v=scan]')&&!!q('.bxv .bxvin [data-v=file]');
 const say=async x=>{const f=q('.bxvin');f.elements.q.value=x;f.requestSubmit();await W(500)};
 await say('Заправился на 60 евро, купил хлеб за 4,50, и зубной 12 января в 10 часов. Завтра позвонить маме');
 o.rows=A('.bxv .adnr').length===4;o.money=G.aus.e.length===2&&G.aus.e.some(x=>x.a===6000&&x.c==='tank')&&G.aus.e.some(x=>x.a===450&&x.c==='leb');
 const ev=(G.events||[]).filter(x=>!e0.includes(x)&&/Зубной/.test(x.title));o.cal=ev.length===1&&/-01-12$/.test(ev[0].date)&&ev[0].time==='10:00';const tk=(G.tasks||[]).filter(x=>/Позвонить маме/.test(x.t));o.task=tk.length>=1&&!!tk[0].due;
 A('.adnr').find(x=>/Заправка/.test(x.textContent)).querySelector('.adnu').click();await W(300);o.undo=G.aus.e.length===1&&A('.adnr').length===3;
 await say('Запиши: отдал Мише 50 евро');o.ask=!!q('[data-act=adnq][data-k=mon]')&&G.aus.e.length===1;q('[data-act=adnq][data-k=mon]').click();await W(300);o.answer=G.aus.e.some(x=>x.a===5000);
 const n=G.aus.e.length+(G.events||[]).length;await say('Когда у меня зубной?');await W(1500);o.question=G.aus.e.length+(G.events||[]).length===n;const X=q('.bxv [data-v=x]');X&&X.click();await W(200);
 Tt.R('home');G.aus=a0;G.chat=c0;G.events=e0;G.tasks=t0;G.lang=l0;G.stOld=s0;Tt.save();Tt.v();await W(300);return o});
check('v202: Butler writes it down himself – spending, calendar, task; undo; asks when unclear; a question stays a question; «Scan» tile',Object.values(r).every(x=>x===true)&&Object.keys(r).length===10,JSON.stringify(r))}
/* v203: a person: name, surname, birthday → calendar; «add your own»; a wish is ticked, kept or taken away and brought back; Butler understands «Anna wants …» */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],o={},l0=G.lang,C0=G.contacts,e0=(G.events||[]).slice(),c0=G.chat;
 window.__bxvNoSR=1;G.lang='ru';G.contacts=[];G.events=[];G.chat=[];Tt.m().fdp=null;Tt.save();Tt.R('fdoc');Tt.v();await W(400);q('[data-act=fmdnew]').click();await W(300);
 const set=(k,x)=>{const e=q('.mshf [data-fd='+k+']');e.value=x;e.dispatchEvent(new Event('input',{bubbles:true}))};set('name','Анна');set('last','Петрова');set('bday','1987-03-12');o.hint=/12 марта/.test(q('.mshbd').textContent)&&!q('.mshbd').hidden;
 const add=async(k,t,d)=>{q('.mshpl').click();await W(150);q('[data-mk='+k+']').click();await W(150);q('.knsh [data-a=t]').value=t;if(d)q('.knsh [data-a=d]').value=d;q('.knsh [data-ms="1"]').click();await W(200)};
 q('[data-act=mshrel][data-k=mother]').click();await W(200);o.kept=q('.mshf [data-fd=name]').value==='Анна'&&q('.mshf [data-fd=bday]').value==='1987-03-12';await add('wish','Новый телефон');q('[data-act=fmdsave]').click();await W(400);
 const p=G.contacts[0]||{};o.saved=p.first==='Анна'&&p.last==='Петрова'&&p.bday==='1987-03-12'&&(p.fam||{}).rel==='mother'&&(p.msh||[]).length===1;const ev=()=>G.events.filter(e=>e.msh);o.cal=ev().length===1&&ev()[0].yearly&&ev()[0].type==='birthday'&&/Новый телефон/.test(ev()[0].note)&&ev()[0].rh.includes(168);
 await add('day','Годовщина','2010-06-05');o.day=ev().length===2;
 q('[data-act=mshtick]').click();await W(200);o.tick=!!p.msh[0].done&&!!q('[data-act=mshkeep]')&&!ev().some(e=>e.note);q('[data-act=mshdrop]').click();await W(200);o.drop=!p.msh.some(e=>e.k==='wish');q('[data-act=mshback]').click();await W(200);o.back=p.msh[0].k==='wish'&&!p.msh[0].done;
 q('[data-act=mshtick]').click();await W(200);q('[data-act=mshkeep]').click();await W(200);o.keep=!!q('.mshold')&&!q('[data-act=mshtick]')&&p.msh[0].old===1;
 q('.bdorb').click();await W(500);const say=async x=>{const f=q('.bxvin');f.elements.q.value=x;f.requestSubmit();await W(600)};await say('Анна хочет духи');o.hear=p.msh.some(e=>e.t==='Духи'&&!e.done);await say('Что подарить Анне?');o.answer=/Духи/.test(A('.bxcb.bot').pop()?.textContent||'');q('.bxv [data-v=x]').click();await W(200);
 q('[data-act=fmdedit]').click();await W(200);q('.mshf [data-fd=bday]').value='';q('[data-act=fmdsave]').click();await W(300);o.off=!p.bday&&ev().length===1;
 G.contacts=C0;G.events=e0;G.chat=c0;G.lang=l0;Tt.m().fdp=null;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v203: a person with birthday, wishes and special days; tick → keep / take away / bring back; calendar follows; Butler writes a wish down and answers',Object.values(r).every(x=>x===true)&&Object.keys(r).length===12,JSON.stringify(r))}
/* v204: what Butler once wrote in Russian (tasks, calendar) is shown in the language of today, also inside «☑ …» and «📅 … · 10:00»; policy in Turkish */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),o={},l0=G.lang,t0=(G.tasks||[]).slice(),e0=(G.events||[]).slice(),d=new Date(),iso=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 G.tasks=['Срок: Police — 12 янв.','Оплатить: Rechnung','Обжалование: проверить срок: X1','Письмо · AOK — ответить или оплатить'].map((t,j)=>({id:'q4'+j,t,due:iso,done:false}));G.events=['Ночная смена','Техосмотр'].map((t,j)=>({id:'q5'+j,title:t,date:iso,time:'1'+j+':00',type:'event'}));G.lang='tr';Tt.save();Tt.R('home');Tt.v();
 for(let k=0;k<60&&!(window.I18N_BK&&window.I18N&&window.I18N.tr);k++)await W(200);
 for(const x of['ax5week','tasks','kal','ax5now']){Tt.R(x);Tt.v();await W(400);o[x]=!/[а-я]{3}/i.test(document.querySelector('.screen').innerText)||document.querySelector('.screen').innerText.split('\n').filter(q=>/[а-я]{3}/i.test(q.replace('ТЕСТ',''))).join('|')||true}
 Tt.R('ax5week');Tt.v();await W(300);const h=document.querySelector('.screen').innerText;o.words=/Gece vardiyası/.test(h)&&/Süre: /.test(h)&&/12 Oca/.test(h)&&/Öde: /.test(h);Tt.R('bsxds');Tt.v();await W(300);o.policy=/Gizlilik politikası/.test(document.querySelector('.screen').innerText)&&!/Your data stays/.test(document.querySelector('.screen').innerText);
 G.tasks=t0;G.events=e0;G.lang=l0;Tt.save();Tt.R('home');Tt.v();await W(400);return o});
check('v204: stored Russian lines follow the language (tasks, week, calendar), privacy policy in Turkish',Object.values(r).every(x=>x===true)&&Object.keys(r).length===6,JSON.stringify(r))}
/* v205: names of offices in the contacts follow the language, also with a town behind them */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),l0=G.lang,C0=G.contacts;
 G.contacts=['Familienkasse','Jobcenter Stadt Aschaffenburg','Landratsamt Aschaffenburg','Deutsche Rentenversicherung Nordbayern','AOK Bayern'].map((n,j)=>({id:'k5'+j,first:n,last:'',cat:'office',imp:'n',status:'active',v2:1,notes:[],hist:[],files:[]}));G.lang='tr';Tt.save();Tt.R('home');Tt.v();for(let k=0;k<60&&!(window.I18N&&window.I18N.tr);k++)await W(200);
 Tt.R('kon');Tt.v();await W(600);const h=document.querySelector('.screen').innerText,o={fk:/Aile yardımı dairesi/.test(h)&&!/Familienkasse/.test(h),jc:/İş merkezi · Aschaffenburg \(şehir\)/.test(h),lra:/İlçe idaresi · Aschaffenburg/.test(h),drv:/Emeklilik sigortası kurumu · Nordbayern/.test(h),brand:/AOK Bayern/.test(h)};
 G.lang='de';Tt.save();Tt.R('home');Tt.R('kon');Tt.v();await W(500);o.de=/Familienkasse/.test(document.querySelector('.screen').innerText)&&/Jobcenter Stadt Aschaffenburg/.test(document.querySelector('.screen').innerText);
 G.contacts=C0;G.lang=l0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v205: office names in the contacts are Turkish in Turkish and German in German',Object.values(r).every(x=>x===true)&&Object.keys(r).length===6,JSON.stringify(r))}
/* v206: a dated point that is also the title of its note stands once on the start page, follows the language and opens the note */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),o={},l0=G.lang,N0=G.notes,t0=G.tasks,e0=G.events,x=new Date(Date.now()-864e5),d=[x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-');
 G.events=[];G.tasks=[];G.notes=[{id:'n206',text:'',d:Date.now(),u:Date.now(),fld:'',tags:[],ck:[{id:'c1',t:'Сегодня сделать',due:''}],docs:[],lk:[]}];G.lang='ru';Tt.save();Tt.R('home');Tt.v();await W(300);
 Tt.L.nzqopen({id:'n206'});await W(500);document.querySelector('[data-act=nzqdue]').click();await W(300);{const s=document.querySelector('.dtsheet');s.querySelector('[data-dd]').value=d;s.querySelector('[data-ds]').click()}await W(400);
 const tk=G.tasks.find(t=>t.nz==='n206');o.once=!!tk&&tk.t==='Сегодня сделать';G.lang='tr';Tt.save();Tt.R('home');Tt.v();for(let k=0;k<60&&!(window.I18N&&window.I18N.tr);k++)await W(200);Tt.v();await W(700);
 const h=document.querySelector('.screen').innerText;o.tr=(h.match(/Bugün yapılacaklar/g)||[]).length===1&&!/Сегодня сделать/i.test(h)||h.slice(0,900);const b=[...document.querySelectorAll('.screen button')].find(q=>/Bugün yapılacaklar/.test(q.textContent));if(b)b.click();await W(500);o.open=Tt.m().route==='nzed';
 G.notes=N0;G.tasks=t0;G.events=e0;G.lang=l0;Tt.save();Tt.R('home');Tt.v();await W(400);return o});
check('v206: a dated note point stands once, in Turkish, and opens its note',Object.values(r).every(x=>x===true)&&Object.keys(r).length===3,JSON.stringify(r))}
/* v207: look – tab bars centred and not squashed, list texts use the width, the date of a note point is a round chip */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),o={},N0=G.notes,t0=G.tasks,go=async x=>{Tt.R(x);Tt.v();await W(400)};
 const mid=e=>{if(!e)return false;const R=document.createRange();R.selectNodeContents(e);const a=R.getBoundingClientRect(),b=e.getBoundingClientRect();return Math.abs((a.left-b.left)-(b.right-a.right))<8};
 await go('eing');o.eing=mid(q('.egtabs button.on,.eitabs button.on'));await go('ges');o.ges=mid(q('.eitabs button.on'));await go('fzg');o.fzg=mid(q('.fzgtabs button.on'))&&q('.fzgtabs').offsetHeight>36;
 await go('dvors');{const e=q('.krslot .krst');o.dvors=!!e&&e.offsetWidth>180}
 G.notes=[{id:'n207',text:'',d:Date.now(),u:Date.now(),fld:'',tags:[],ck:[{id:'c1',t:'X1',due:'2026-12-30'}],docs:[],lk:[]}].concat(N0||[]);Tt.save();Tt.R('notiz');Tt.v();Tt.L.nzqopen({id:'n207'});await W(500);{const e=q('.nzqdue.on');o.date=!!e&&parseFloat(getComputedStyle(e).borderRadius)>=15&&mid(e)}
 G.notes=N0;G.tasks=t0;Tt.save();Tt.R('home');Tt.v();await W(300);return o});
check('v207: tab bars centred, lists use the width, round date chip in a note',Object.values(r).every(x=>x===true)&&Object.keys(r).length===5,JSON.stringify(r))}
/* v208: the user's own entries in the language of the app: asked once, names hidden, original kept and shown on request, edits keep the original of the other lines */
{const r=await T(async()=>{const Tt=window.__T,G=Tt.g(),W=ms=>new Promise(z=>setTimeout(z,ms)),q=s=>document.querySelector(s),o={},K=['lang','events','tasks','notes','contacts','brf','kiOff','utw','utr','utOn','chat','pvOff'],B0={};K.forEach(k=>B0[k]=G[k]===undefined?undefined:JSON.parse(JSON.stringify(G[k])));const f0=window.fetch,sent=[];
 window.fetch=(u,x)=>{if(String(u).includes('/api/ai')){const B=JSON.parse(x.body);sent.push(B.messages[1].content);const D={'Позвонить врачу':'Doktoru ara','Купить хлеб':'Ekmek al','Дома':'Evde'};return Promise.resolve(new Response(JSON.stringify({text:JSON.stringify(JSON.parse(B.messages[1].content).map(t=>D[t]||t.replace(/[а-яё]+/gi,'XX'))),used:1,max:150}),{status:200}))}return f0(u,x)};
 G.events=[];G.contacts=[{id:'p8',first:'Анна',last:'Петрова',cat:'family',fam:{rel:'other'},status:'active'}];G.tasks=[{id:'t8',t:'Позвонить врачу',due:'',done:false}];G.notes=[{id:'n208',text:'Дома\nСпросить Анну Петрову 0176 1234567',d:Date.now(),u:Date.now(),fld:'',tags:[],ck:[{id:'c1',t:'Сегодня сделать',due:''},{id:'c2',t:'Купить хлеб',due:''}],docs:[],lk:[]}];
 delete G.utw;delete G.utr;delete G.utOn;delete G.pvOff;G.brf=Object.assign({},G.brf||{},{tok:'x',name:'test'});G.kiOff=0;G.lang='tr';window.__utAsk=1;Tt.save();Tt.R('home');Tt.v();for(let k=0;k<50&&!q('[data-ut="1"]');k++)await W(200);
 o.asked=!!q('[data-ut="1"]')&&sent.length===0;if(q('[data-ut="1"]'))q('[data-ut="1"]').click();for(let k=0;k<40&&!(G.utr&&G.utr.tr&&G.utr.tr['Дома']);k++)await W(150);o.hidden=sent.length>0&&!/Анн|Петров|1234567/.test(sent.join());
 Tt.R('tasks');Tt.v();await W(500);o.task=/Doktoru ara/.test(q('.screen').innerText)&&G.tasks[0].t==='Позвонить врачу';
 Tt.L.nzqopen({id:'n208'});await W(500);const V=()=>[...document.querySelectorAll('.nzqed textarea,.nzqed .nzqct')].map(e=>e.value);o.note=V()[0]==='Evde'&&V()[1]==='Bugün yapılacaklar'&&V()[2]==='Ekmek al'&&!/Спросить/.test(V()[3]);
 const b=q('.nzqbody');b.value+='\nYeni satır';b.dispatchEvent(new Event('input',{bubbles:true}));await W(900);o.kept=G.notes[0].text==='Дома\nСпросить Анну Петрову 0176 1234567\nYeni satır'&&G.notes[0].ck[1].t==='Купить хлеб'||JSON.stringify(G.notes[0]);
 q('[data-act=utorig]').click();await W(400);o.orig=V()[0]==='Дома'&&V()[2]==='Купить хлеб';q('[data-act=utorig]').click();await W(300);o.again=V()[0]==='Evde';
 window.fetch=f0;window.__utAsk=0;Tt.R('home');await W(100);K.forEach(k=>{if(B0[k]===undefined)delete G[k];else G[k]=B0[k]});Tt.save();Tt.R('home');Tt.v();await W(400);return o});
check('v208: own entries follow the language (asked once, names hidden, original kept)',Object.values(r).every(x=>x===true)&&Object.keys(r).length===7,JSON.stringify(r))}
 await b.close();srv.close();fs.rmSync(TMP,{recursive:true,force:true});
 const w=Math.max(...results.map(r=>r[1].length));for(const [s,n,d] of results)if(s==='FAIL'||process.env.VERBOSE)console.log(s,n.padEnd(w),d);
 console.log(`\n${results.length-failed} passed, ${failed} failed`);process.exit(failed?1:0)})().catch(e=>{console.error('SMOKE CRASHED',e);srv.close();process.exit(2)});
