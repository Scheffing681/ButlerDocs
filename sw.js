/* The page: network first (3 s), so every update arrives at once; versioned app files and pictures come from the phone for a fast start.
   Program libraries (PDF viewer, camera model) are kept on the phone after the first use.
   In «fully offline» mode nothing leaves the phone: every request to another site is refused here. */
const C='bdocs-v188',LIBS='bdocs-libs',PV='bdocs-pv';
const LIB_RE=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com|storage\.googleapis\.com\/mediapipe-)/;
let OFF=null;
const offNow=()=>OFF!==null?Promise.resolve(OFF):caches.open(PV).then(c=>c.match('/__pv')).then(m=>m?m.text():'0').then(t=>(OFF=t==='1')).catch(()=>(OFF=false));
self.addEventListener('message',e=>{const d=e.data||{};if('pvOff' in d){OFF=!!d.pvOff;caches.open(PV).then(c=>c.put('/__pv',new Response(OFF?'1':'0'))).catch(()=>{})}});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.css?v=188','app.js?v=188','manifest.webmanifest','icons/icon-192.png','img/ic3.webp','img/clockhero.webp','img/butler.webp','fonts/fonts.css']).then(()=>c.addAll(['img/k_scan.webp','img/k_post.webp','img/k_pen.webp','img/k_wal.webp','img/k_cal.webp','img/k_fam.webp','img/k_scan_d.webp','img/k_post_d.webp','img/k_pen_d.webp','img/k_wal_d.webp','img/k_cal_d.webp','img/k_fam_d.webp','img/c_c49be66298.webp','img/c_a7436d1635.webp','img/c_caeee9c5b1.webp','lib/pdf.min.mjs','lib/pdf.worker.min.mjs','lib/d3geo.js','geo/world.json']).catch(()=>{}))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^bdocs-/.test(x)&&x!==C&&x!=='bdocs-books'&&x!=='bdocs-ics'&&x!=='bdocs-ocr'&&x!=='bdocs-i18n'&&x!==LIBS&&x!==PV).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
offNow();
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(u.origin!==location.origin){const lib=r.method==='GET'&&LIB_RE.test(r.url);
    if(OFF===false&&!lib)return; /* online: the browser handles it as usual */
    e.respondWith(offNow().then(off=>{
      if(lib)return caches.open(LIBS).then(c=>c.match(r).then(m=>m||(off?Response.error():fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone()).catch(()=>{});return res}))));
      return off?Response.error():fetch(r)}));
    return}
  if(r.method!=='GET')return;
  if(/\/lib\/(ocr\/|pdf-lib)/.test(u.pathname)){e.respondWith(caches.open('bdocs-ocr').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone()).catch(()=>{});return res}))));return}
  if(/\/ics\/[^/]+\.ics$/.test(u.pathname)){e.respondWith(caches.open('bdocs-ics').then(c=>c.match(r.url)).then(m=>m||new Response('',{status:404})));return}
  const put=res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return res};
  /* v181 – the dictionary of the chosen language: the right version if possible, else the last one that worked (never plain English) */
  if(/\/i18n\/\w+\.js$/.test(u.pathname)){e.respondWith(caches.open('bdocs-i18n').then(c=>c.match(u.pathname+'?'+(u.searchParams.get('v')||'')).then(m=>m||fetch(r).then(res=>{if(!res||!res.ok)throw 0;const cp=res.clone();c.keys().then(K=>Promise.all(K.filter(q=>new URL(q.url).pathname===u.pathname).map(q=>c.delete(q)))).then(()=>c.put(u.pathname+'?'+(u.searchParams.get('v')||''),cp)).catch(()=>{});return res}).catch(()=>c.match(u.pathname,{ignoreSearch:true}).then(m2=>m2||Response.error())))));return}
  /* v106 – faster start: versioned app files (?v=) never change under the same address, so they come straight from the phone */
  if(/[?&]v=\d+/.test(u.search)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));return}
  /* pictures, fonts, icons, libraries: from the phone at once, refreshed quietly in the background */
  if(/\/(img|fonts|icons|lib|geo)\//.test(u.pathname)||/\.(webp|png|jpe?g|svg|woff2?)$/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(put).catch(()=>m);return m||f}));return}
  /* the page itself: network first so updates arrive at once, but after 3 s the copy on the phone is used */
  e.respondWith(new Promise(res=>{let done=0;const fb=()=>caches.match(r).then(m=>m||caches.match('index.html'));
    const t=setTimeout(()=>fb().then(m=>{if(m&&!done){done=1;res(m)}}),3000);
    fetch(r).then(put).then(x=>{clearTimeout(t);if(!done){done=1;res(x)}}).catch(()=>{clearTimeout(t);fb().then(m=>{if(!done){done=1;res(m||Response.error())}})})}))});
/* v174 – messages from the Butler server (web push). The payload has the «Declarative Web Push» shape, so new iPhones can show it
   without this code; everyone else gets it here. It never says what a letter or a deadline is about. */
self.addEventListener('push',e=>{let n={};try{n=(e.data&&e.data.json()||{}).notification||{}}catch{}
  e.waitUntil(self.registration.showNotification(n.title||'Butler Docs',{body:n.body||'',tag:n.tag||'butler',icon:'icons/icon-192.png',badge:'icons/icon-192.png',data:{u:n.navigate||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data||{}).u||'./',self.registration.scope);
  const to=u.origin===location.origin?u.href:self.registration.scope,pn=u.searchParams.get('pn')||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));if(c){c.postMessage({pn});return c.focus()}return self.clients.openWindow(to)}))});
