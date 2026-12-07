/* ===== Butler Docs: Startplan instead of «noch leer» (v112) =====
   While Butler is not set up yet, Start shows «Ihr Startplan» in place of an empty «Ihre Woche» (all zeros):
   four steps with what is already there and one button each –
   1 Ersten Brief scannen · 2 Notfall-Unterlagen (x von 8, the key papers of start.js) · 3 Erste Frist · 4 Steuer <year> (x von N, from the Steuer-Check).
   A bar and «Sie sind zu X % startklar» show the progress; a finished step gets ✓ and a short «well done».
   When all four are done the card goes away by itself (and «Ihre Woche» comes back); × hides it for good (g.spOff).
   Fristen: an empty list says how deadlines get in (scan a letter) and has the scan button. */
const SPL_S={t:['Ваш стартовый план','Ihr Startplan','Your start plan'],pct:['Вы готовы на %p %','Sie sind zu %p % startklar','You are %p % set up'],
 s1:['Отсканировать первое письмо','Ersten Brief scannen','Scan the first letter'],s1d:['Батлер сам найдёт срок и сумму','Butler findet Frist und Betrag selbst','Butler finds deadline and amount itself'],
 s2:['Документы на крайний случай','Notfall-Unterlagen','Emergency papers'],s2d:['%a из %b','%a von %b','%a of %b'],
 s3:['Записать первый срок','Erste Frist eintragen','Add the first deadline'],s3d:['Или из письма — сам','Oder aus einem Brief – von selbst','Or from a letter – by itself'],
 s4:['Налоги %y','Steuer %y','Tax %y'],s4d:['%a из %b документов','%a von %b Unterlagen','%a of %b papers'],
 go:['Начать','Los','Go'],done:['Готово','Erledigt','Done'],hide:['Скрыть','Ausblenden','Hide'],
 noDl:['Сроков пока нет. Отсканируйте письмо — Батлер сам найдёт срок и напомнит.','Noch keine Fristen. Scannen Sie einen Brief – Butler findet die Frist und erinnert Sie.','No deadlines yet. Scan a letter – Butler finds the deadline and reminds you.'],
 scan:['Сканировать письмо','Brief scannen','Scan a letter']};
const splt=(k,o)=>{let s=cv5n(SPL_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const splYear=()=>{const d=new Date();return String(d.getMonth()<7?d.getFullYear()-1:d.getFullYear())};
function splSteps(){let D=[],F=[],L2=[],C=null;try{D=stDocs()}catch{}try{F=stFull()}catch{}try{L2=stDlAll()}catch{}try{C=szCheck(splYear())}catch{}
 const isKey=d=>{try{return ST_KEY.some(k=>k[1](d))}catch{return!1}};
 const nf=F.filter(x=>x.ok).length,nt=C?C.R.filter(x=>x.r==='ok').length:0,tt=C?C.R.length:0;
 return[{k:'s1',ok:D.some(d=>!isKey(d)),d:splt('s1d'),f:D.some(d=>!isKey(d))?1:0,act:'data-act="spscan"'},
  {k:'s2',ok:F.length&&nf>=3,d:splt('s2d',{a:nf,b:F.length||8}),f:F.length?Math.min(1,nf/F.length):0,act:'data-act="stfull"'},
  {k:'s3',ok:L2.length>0,d:splt('s3d'),f:L2.length?1:0,act:'data-act="remnew"'},
  {k:'s4',ok:tt>0&&nt>=Math.ceil(tt/2),d:splt('s4d',{a:nt,b:tt||8}),f:tt?nt/tt:0,act:'data-act="go" data-to="szc"',y:splYear()}]}
function splCard(){try{if(g.spOff)return'';const S=splSteps();if(S.every(s=>s.ok))return'';const p=Math.round(S.reduce((a,s)=>a+s.f,0)/S.length*100);
 return`<div class="stcard spcard"><div class="sph"><b>${i(splt('t'))}</b><button type="button" class="spx" data-act="spoff" aria-label="${i(splt('hide'))}">✕</button></div>
  <div class="spbar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(4,p)}%"></i></div><p class="sppct">${i(splt('pct',{p}))}</p>
  ${S.map((s,j)=>`<button type="button" class="spr ${s.ok?'ok':''}" ${s.act}><span class="spn">${s.ok?'✓':j+1}</span><span class="spt"><b>${i(splt(s.k,{y:s.y||''}))}</b><small>${i(s.ok?splt('done'):s.d)}</small></span>${s.ok?'':`<em>${i(splt('go'))} ›</em>`}</button>`).join('')}</div>`}catch(e){Hooks.err('spcard',e);return''}}
Hooks.act('spscan',()=>{try{stPick(null)}catch{R('sc9')}});
Hooks.act('spoff',()=>{g.spOff=1;try{$()}catch{}v()});
/* Start: the plan stands where «Ihre Woche» would show only zeros */
Hooks.on('screen',h=>{try{if(typeof h!=='string'||m.route!=='home'||!h.includes('class="screen dhome stn sgs"')||h.includes('spcard'))return h;const c=splCard();if(!c)return h;
 const a=h.indexOf('<button type="button" class="stcard ubwk"');if(a>=0){const e=h.indexOf('</button>',h.indexOf('class="ubg"',a));const W=h.slice(a,e+9);
  const allZero=!/<b>[1-9]/.test(W);if(allZero)return h.slice(0,a)+c+h.slice(e+9)}
 /* with things in the week the plan comes after «Wichtig für Sie» – the urgent first */
 if(a>=0){const t2=h.indexOf('<div class="star sgar">');return t2>a?h.slice(0,t2)+c+h.slice(t2):h}
 const k=h.indexOf('<div class="stcard sgimp">');return k>=0?h.slice(0,k)+c+h.slice(k):h}catch(e){Hooks.err('spscreen',e);return h}});
/* Fristen: an empty list explains itself and offers the scan */
Hooks.on('screen',h=>{try{if(typeof h!=='string'||!h.includes('class="screen dhome frw"'))return h;const none=`<div class="dhcard"><p class="dhnone">${i(cv5n(['Сроков нет','Keine Fristen','No deadlines']))}</p></div>`;if(!h.includes(none))return h;
 return h.replace(none,`<div class="dhcard spnodl"><p>${i(splt('noDl'))}</p><button type="button" class="spgo" data-act="spscan">${dhi('scan')}<span>${i(splt('scan'))}</span></button></div>`)}catch(e){Hooks.err('spfr',e);return h}});
Hooks.css('docs-startplan',`.spcard{display:block;padding:16px!important;border:1px solid var(--bd-edge,var(--line))}
.sph{display:flex;justify-content:space-between;align-items:center}.sph b{font-size:18px}.spx{border:0;background:none;color:var(--muted);font-size:16px;padding:6px 8px;cursor:pointer}
.spbar{height:8px;border-radius:8px;background:var(--bg-neutral,rgba(127,127,127,.18));margin:10px 0 6px;overflow:hidden}.spbar i{display:block;height:100%;border-radius:8px;background:var(--bd-acc,var(--green))}
.sppct{margin:0 0 8px;font-size:13.5px;color:var(--muted)}
.spr{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;border:0;border-top:1px solid var(--bd-edge,var(--line));background:none;color:var(--ink);font:inherit;text-align:left;padding:11px 0;cursor:pointer}
.spn{flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;border:1.5px solid var(--bd-acc,var(--green));color:var(--bd-acc,var(--green))}
.spr.ok .spn{background:var(--bd-acc,var(--green));color:#fff;border-color:transparent}:root[data-bd="dunkel"] .spr.ok .spn{color:#05201A}
.spt{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.spt b{font-weight:600;font-size:15.5px}.spt small{font-size:13px;color:var(--muted)}.spr.ok .spt b{opacity:.7}
.spr em{font-style:normal;font-weight:700;font-size:14px;color:var(--bd-acc,var(--green));white-space:nowrap}
.spnodl p{margin:0 0 12px;line-height:1.45}.spgo{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;padding:13px;border:0;border-radius:14px;background:var(--bd-acc,var(--green))!important;color:#fff!important;font:inherit;font-weight:600;cursor:pointer}
:root[data-bd="dunkel"] .spgo,:root[data-bd="dunkel"] .spgo *{color:#05201A!important}.spgo *{color:inherit!important}.spgo .dhi{width:20px;height:20px}`);
