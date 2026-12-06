// v104 – Butler-Knopf: goldenes «B» mit Schallwellen (Monogramm + Stimme)
const BKN_SVG="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><text x="3.4" y="17.6" font-family="Georgia,\'Times New Roman\',serif" font-size="15" fill="#E0C27A">B</text><path d="M15.5 9q2 3 0 6M18.5 7q3.6 5 0 10" stroke="#E0C27A" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>');
Hooks.css('docs-butler-knopf',`.bdorb .bdob,.bnorb .bdob{position:relative;background:radial-gradient(circle at 34% 28%,#2F6B49 0%,#1E3A2B 70%)!important;border:2px solid #C9A452;box-sizing:border-box;box-shadow:0 0 0 4px color-mix(in srgb,var(--bg,#fff) 90%,transparent),0 8px 22px rgba(30,58,43,.38),inset 0 0 0 3px #1E3A2B,inset 0 0 0 4px rgba(201,164,82,.35)!important}
.bdorb .bdob::after,.bnorb .bdob::after{content:""!important;position:absolute;inset:0;background:url("${BKN_SVG}") center/62% no-repeat;text-shadow:none}
:root[data-bd="dunkel"] .bdorb .bdob{box-shadow:0 0 0 4px rgba(8,18,22,.9),0 0 26px rgba(201,164,82,.28),inset 0 0 0 3px #1E3A2B,inset 0 0 0 4px rgba(201,164,82,.35)!important}
.bdorb .bdob::before{content:"";position:absolute;inset:-2px;border-radius:50%;border:1.5px solid rgba(201,164,82,.55);opacity:0;pointer-events:none}
.bdorb.on .bdob::before{animation:bkn7wave 2.2s ease-out infinite}
@keyframes bkn7wave{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.35);opacity:0}}
@media (prefers-reduced-motion:reduce){.bdorb.on .bdob::before{animation:none}}`);
// v105 – Butler gedrückt halten: Fächer mit 4 Schnellaktionen
const BKN_S={scan:['Сканировать','Scannen','Scan'],mappe:['Папка','Mappe','Folder'],notiz:['Заметка','Notiz','Note'],frist:['Срок','Frist','Deadline'],hint:['Проведите к нужному или нажмите','Zum Ziel ziehen oder tippen','Slide to one or tap'],close:['Закрыть','Schließen','Close']};
const bknt=k=>cv5n(BKN_S[k]||[k]);
const BKN_I={scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
 mappe:'<path d="M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4l2 2h8A1.5 1.5 0 0 1 20.5 9v8.5A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
 notiz:'<path d="M14.5 4.5l5 5L9 20H4v-5z M12.5 6.5l5 5"/>',
 frist:'<circle cx="12" cy="13" r="7"/><path d="M12 9.5V13l2.5 2M9.5 3.5h5"/>'};
const BKN_K=['scan','mappe','notiz','frist'];
let bknEl=null,bknHot=null,bknT0=0;
function bknRun(k){bknClose();setTimeout(()=>{try{if(k==='scan')stPick(null);else if(k==='mappe')R('mpx');else if(k==='notiz')L.nzqnew?L.nzqnew({}):R('notiz');else if(k==='frist')L.remnew?L.remnew():R('fristen')}catch(e){Hooks.err('bknrun',e)}},30)}
function bknClose(){if(bknEl){bknEl.remove();bknEl=null}bknHot=null;document.documentElement.classList.remove('bknon')}
function bknFan(o){bknClose();if(!o||!o.isConnected)o=document.querySelector('nav .bdorb')||o;const r=(o.querySelector('.bdob')||o).getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 const R0=Math.min(118,(innerWidth/2)-38),A=[162,122,58,18];
 const w=document.createElement('div');w.className='bkn';w.setAttribute('role','menu');
 w.innerHTML=`<button type="button" class="bknbg" aria-label="${i(bknt('close'))}"></button><p class="bknh" style="top:${Math.max(16,cy-R0-110)}px">${i(bknt('hint'))}</p>`+
  BKN_K.map((k,j)=>{const a=A[j]*Math.PI/180,x=cx+R0*Math.cos(a),y=cy-R0*Math.sin(a);return`<button type="button" class="bkfi" role="menuitem" data-k="${k}" style="left:${x}px;top:${y}px;--d:${j*35}ms"><i><svg viewBox="0 0 24 24" aria-hidden="true">${BKN_I[k]}</svg></i><span>${i(bknt(k))}</span></button>`}).join('')+
  `<span class="bknc" style="left:${cx}px;top:${cy}px"></span><span class="bknorb" style="left:${cx}px;top:${cy}px;width:${r.width}px;height:${r.height}px"></span>`;
 (document.documentElement||document.body).appendChild(w);bknEl=w;bknT0=Date.now();document.documentElement.classList.add('bknon');
 w.querySelector('.bknbg').onclick=bknClose;w.querySelectorAll('.bkfi').forEach(b=>b.onclick=()=>bknRun(b.dataset.k));
 try{navigator.vibrate&&navigator.vibrate(15)}catch{}}
function bknAt(x,y){if(!bknEl)return null;const el=document.elementFromPoint(x,y);const b=el&&el.closest&&el.closest('.bkfi');return b&&bknEl.contains(b)?b:null}
document.addEventListener('pointermove',e=>{if(!bknEl)return;const b=bknAt(e.clientX,e.clientY);if(b!==bknHot){bknHot&&bknHot.classList.remove('hot');bknHot=b;if(b){b.classList.add('hot');try{navigator.vibrate&&navigator.vibrate(8)}catch{}}}},!0);
document.addEventListener('pointerup',e=>{if(!bknEl||Date.now()-bknT0<60)return;const b=bknAt(e.clientX,e.clientY)||bknHot;if(b&&e.target.closest&&e.target.closest('.bdorb')){e.preventDefault();bknRun(b.dataset.k)}},!0);
document.addEventListener('keydown',e=>{if(bknEl&&e.key==='Escape')bknClose()});
Hooks.on('render',()=>{if(bknEl&&Date.now()-bknT0>400)bknClose()});
Hooks.css('docs-butler-facher',`.bkn{position:fixed;inset:0;z-index:8500}
.bknbg{position:absolute;inset:0;border:0;background:rgba(20,40,28,.42);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:bknfade .18s ease-out}
.bknh{position:absolute;left:0;right:0;margin:0;text-align:center;font:500 14px var(--body);color:#F4F1EA;text-shadow:0 1px 6px rgba(0,0,0,.4);pointer-events:none;animation:bknfade .3s ease-out}
.bknc{position:absolute;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:1.5px solid rgba(201,164,82,.7);pointer-events:none;animation:bkn7wave 1.6s ease-out infinite}
.bknorb{position:absolute;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;background:url("${BKN_SVG}") center/62% no-repeat,radial-gradient(circle at 34% 28%,#3E8E63 0%,#1E3A2B 75%);border:2px solid #C9A452;box-sizing:border-box;box-shadow:0 0 0 4px rgba(244,241,234,.5),0 0 28px rgba(201,164,82,.45)}
.bkfi{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;padding:0;font:600 13px var(--body);color:#F4F1EA;text-shadow:0 1px 5px rgba(0,0,0,.45);animation:bknpop .26s cubic-bezier(.3,1.5,.6,1) both;animation-delay:var(--d);cursor:pointer;-webkit-user-select:none;user-select:none}
.bkfi i{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 34% 28%,#2F6B49 0%,#1E3A2B 70%);border:2px solid #C9A452;box-shadow:0 8px 22px rgba(0,0,0,.3),inset 0 0 0 3px #1E3A2B,inset 0 0 0 4px rgba(201,164,82,.35);transition:transform .12s}
.bkfi svg{width:26px;height:26px;fill:none;stroke:#E0C27A;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.bkfi.hot i,.bkfi:active i{transform:scale(1.16);background:radial-gradient(circle at 34% 28%,#3E8E63 0%,#24603F 70%)}
.bkfi.hot span{color:#F3DFA2}
@keyframes bknpop{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
@keyframes bknfade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.bkfi,.bknc,.bknbg{animation:none}}`);

// v106 – große Schrift: Feinschliff, damit nichts abgeschnitten wird oder aus dem Bildschirm ragt
Hooks.css('docs-grosse-schrift',`html.st17z .bdtip{width:min(320px,calc(86vw / var(--st17z,1)))}
.sggr{white-space:normal!important;text-overflow:clip!important;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}
.agb{max-width:46%!important;text-overflow:clip!important}
html.st17z .sga b{font-size:11.5px!important;letter-spacing:-.01em}`);
