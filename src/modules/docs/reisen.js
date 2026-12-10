// v132 – Reisen wie im Eskiz: (1) Reise-Seiten auch im Nur-Dokumente-Modus; (2) der Globus ist ein echter Planet
// (Meer, Wälder, Wüsten, Eis, Wolken, Lufthülle, Licht; besuchte Länder golden, Flugbogen von zu Hause zur nächsten
// Reise); (3) jede Reise bekommt «Reise-Check»: was mitmuss, was schon in Butler liegt, was fehlt (mit «Scannen»),
// Warnungen; Erinnerungen vor der Reise (als Fristen); Packliste zum Abhaken; nach der Reise die Belege.
try { ['trvtrip', 'trvdream', 'trvcity'].forEach(r => OD_OK.add(r)); } catch (e) { Hooks.err('rstrv', e); }
const RS_S = {
  chk: ['Проверка поездки', 'Reise-Check', 'Trip check'], ready: ['%a из %b готово', '%a von %b bereit', '%a of %b ready'],
  take: ['Взять с собой', 'Mitnehmen', 'Take along'], scan: ['Сканировать', 'Scannen', 'Scan'], have: ['есть в Butler', 'liegt in Butler', 'in Butler'],
  miss: ['нет', 'fehlt', 'missing'], opt: ['по желанию', 'optional', 'optional'], until: ['действует до %d', 'gültig bis %d', 'valid until %d'],
  id: ['Удостоверение личности', 'Personalausweis', 'ID card'], pass: ['Загранпаспорт', 'Reisepass', 'Passport'], lic: ['Водительские права', 'Führerschein', 'Driving licence'],
  ehic: ['Европейская медкарта (EHIC)', 'Europäische Krankenkarte (EHIC)', 'European health card (EHIC)'], ehic_s: ['обратная сторона карты больничной кассы', 'Rückseite der Gesundheitskarte', 'back of your health card'],
  rkv: ['Страховка для поездки', 'Auslandsreise-Krankenversicherung', 'Travel health insurance'], rkv_s: ['оплачивает, например, перевоз домой', 'zahlt z. B. den Rücktransport', 'pays e.g. the flight home'],
  tix: ['Билеты / посадочные', 'Tickets / Bordkarten', 'Tickets / boarding passes'], hotel: ['Бронь жилья', 'Hotel-Buchung', 'Hotel booking'], visa: ['Виза / разрешение на въезд', 'Visum / Einreise-Erlaubnis', 'Visa / entry permit'],
  idok: ['в ЕС достаточно удостоверения', 'reicht in der EU', 'enough inside the EU'],
  w_rkv: ['Нет страховки для поездки', 'Keine Reise-Krankenversicherung', 'No travel health insurance'], w_rkv_s: ['EHIC не оплачивает перевоз домой.', 'Die EHIC zahlt keinen Rücktransport nach Hause.', 'The EHIC does not pay the trip home.'],
  w_exp: ['%t истекает до конца поездки', '%t läuft vor Reise-Ende ab', '%t expires before the trip ends'], w_6m: ['Паспорт: многие страны требуют ещё 6 месяцев после возвращения', 'Reisepass: viele Länder verlangen noch 6 Monate nach der Rückkehr', 'Passport: many countries want 6 more months after return'],
  eu: ['ЕС · без визы', 'EU · kein Visum', 'EU · no visa'], noeu: ['вне ЕС · проверить визу', 'außerhalb der EU · Visum prüfen', 'outside the EU · check visa'],
  plug: ['розетка как дома', 'Steckdose wie DE', 'same plug as home'], plugx: ['нужен адаптер (тип %p)', 'Adapter nötig (Typ %p)', 'adapter needed (type %p)'],
  aa: ['Правила въезда могут меняться – проверьте на сайте Auswärtiges Amt ›', 'Einreise-Regeln können sich ändern – kurz beim Auswärtigen Amt prüfen ›', 'Entry rules can change – check with the German Foreign Office ›'],
  rem: ['Напоминания', 'Erinnerungen', 'Reminders'], rem_s: ['за 14 дней, за 7 дней и накануне – появятся в «Сроках»', '14 Tage, 7 Tage und am Vorabend – erscheinen in «Fristen»', '14 days, 7 days and the evening before – shown in «Deadlines»'],
  r14: ['%p: проверить паспорт и удостоверение', '%p: Reisepass und Ausweis prüfen', '%p: check passport and ID'], r7: ['%p: собрать недостающее для поездки', '%p: Fehlendes für die Reise besorgen', '%p: get what is missing for the trip'], r1: ['%p: открыть папку поездки, собрать вещи', '%p: Reisemappe öffnen, Koffer packen', '%p: open trip folder, pack'],
  pack: ['Список вещей', 'Packliste', 'Packing list'], packed: ['%a из %b собрано', '%a von %b gepackt', '%a of %b packed'], packadd: ['Добавить своё …', 'Eigenes hinzufügen …', 'Add your own …'],
  p_charger: ['Зарядка', 'Ladekabel', 'Charger'], p_power: ['Пауэрбанк', 'Powerbank', 'Power bank'], p_adapter: ['Адаптер для розетки', 'Reise-Adapter', 'Plug adapter'], p_meds: ['Лекарства на %n дн.', 'Tabletten für %n Tage', 'Medicine for %n days'],
  p_cash: ['Наличные + карта', 'Bargeld + Karte', 'Cash + card'], p_sun: ['Солнцезащитный крем', 'Sonnencreme', 'Sunscreen'], p_swim: ['Купальные вещи', 'Badesachen', 'Swimwear'], p_jacket: ['Лёгкая куртка', 'Leichte Jacke', 'Light jacket'], p_warm: ['Тёплая куртка, шапка', 'Warme Jacke, Mütze', 'Warm jacket, hat'], p_plaster: ['Пластырь', 'Pflaster', 'Plasters'], p_glasses: ['Очки / солнечные очки', 'Brille / Sonnenbrille', 'Glasses / sunglasses'],
  after: ['После поездки', 'Nach der Reise', 'After the trip'], gold: ['%c теперь золотая на глобусе', '%c ist jetzt golden auf dem Globus', '%c is now golden on the globe'], bel: ['Чеки и документы за время поездки', 'Belege aus der Reisezeit', 'Receipts from the trip'], nobel: ['Пока ничего – отсканируйте чеки отеля, машины …', 'Noch nichts – Belege von Hotel, Mietwagen … scannen', 'Nothing yet – scan hotel, car … receipts'],
  folder: ['Папка поездки', 'Reisemappe', 'Trip folder'], folder_s: ['%n документов · хранятся на телефоне, открываются без интернета', '%n Dokumente · liegen auf dem Handy, öffnen auch ohne Internet', '%n documents · on your phone, open without internet'],
  next: ['Следующая поездка · через %n дн.', 'Nächste Reise · in %n Tagen', 'Next trip · in %n days'], rdy: ['готово', 'bereit', 'ready'],
};
const rst = (k, o) => { let s = cv5n(RS_S[k]); if (o) for (const x in o) s = s.split('%' + x).join(o[x]); return s; };
const RS_EU = new Set(['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'CH']);
const RS_PLUG = { GB: 'G', IE: 'G', MT: 'G', CY: 'G', CH: 'J', US: 'A/B', CA: 'A/B', MX: 'A/B', JP: 'A/B', AU: 'I', NZ: 'I', CN: 'I', AE: 'G', SG: 'G', MY: 'G', HK: 'G', IN: 'D/M', ZA: 'M', IL: 'H', BR: 'N', AR: 'I', TH: 'A/B/O' };
const RS_WARM = new Set(['ES', 'PT', 'IT', 'GR', 'CY', 'MT', 'HR', 'TR', 'EG', 'TN', 'MA', 'AE', 'TH', 'VN', 'ID', 'MX', 'CU', 'DO', 'BR', 'IN', 'LK', 'MV', 'CV', 'MU', 'SC', 'PH', 'MY', 'SG', 'AU']);
/* ---------- the planet ---------- */
const RS_SAND = new Set(['SAU', 'EGY', 'LBY', 'DZA', 'MLI', 'NER', 'TCD', 'MRT', 'IRQ', 'IRN', 'OMN', 'YEM', 'ARE', 'JOR', 'KWT', 'QAT', 'PAK', 'AFG', 'TKM', 'UZB', 'KAZ', 'MNG', 'ESH', 'SDN', 'NAM', 'BWA', 'AUS', 'SYR', 'ISR', 'TUN', 'MAR', 'ERI', 'DJI', 'SOM']);
const RS_RAIN = new Set(['BRA', 'COD', 'COG', 'GAB', 'CMR', 'CAF', 'IDN', 'MYS', 'PNG', 'COL', 'PER', 'VEN', 'GUY', 'SUR', 'ECU', 'BOL', 'NGA', 'GHA', 'CIV', 'LBR', 'SLE', 'GIN', 'AGO', 'ZMB', 'TZA', 'UGA', 'KEN', 'MOZ', 'MDG', 'THA', 'VNM', 'LAO', 'KHM', 'MMR', 'IND', 'BGD', 'PHL']);
function rsLand(f, sel) {
  if (!f._rc) { let c = [0, 0]; try { c = window.TG.geoCentroid(f); } catch { }
    const id = f.id, lat = c[1];
    f._rc = (id === 'ATA' || id === 'GRL') ? '#EEF3F6' : RS_SAND.has(id) ? '#D6BA80' : RS_RAIN.has(id) ? '#3F8A3E' : lat > 62 ? '#97A688' : ['RUS', 'CAN', 'SWE', 'NOR', 'FIN', 'EST', 'LVA'].includes(id) ? '#6E995A' : '#79A85D'; }
  return sel ? '#A9D48C' : f._rc;
}
const RS_CL = (() => { let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: 26 }, () => [r() * 360 - 180, r() * 130 - 65, .07 + r() * .12, .02 + r() * .035, r() * .5 - .25, .22 + r() * .3]); })();
function rsNext() { try { const t = ns().trips.filter(x => x.from && x.from >= new Date().toISOString().slice(0, 10)).sort((a, b) => a.from < b.from ? -1 : 1); return t[0] || null; } catch { return null; } }
function rsFx(k, y, t, f, b, Y, p, u) {
  const R = Y * Vt.k, cx = f / 2, cy = b / 2, ctr = [-Vt.rot[0], -Vt.rot[1]];
  if (!p) { /* clouds */
    k.save(); k.beginPath(); k.arc(cx, cy, R, 0, 7); k.clip();
    RS_CL.forEach(([lo, la, a, bb, rot, al]) => { if (t.geoDistance([lo, la], ctr) > 1.45) return; const q = y([lo, la]); if (!q) return;
      const g2 = k.createRadialGradient(q[0], q[1], 0, q[0], q[1], R * a); g2.addColorStop(0, `rgba(255,255,255,${al})`); g2.addColorStop(1, 'rgba(255,255,255,0)');
      k.save(); k.translate(q[0], q[1]); k.rotate(rot); k.scale(1, bb / a); k.translate(-q[0], -q[1]); k.fillStyle = g2; k.beginPath(); k.arc(q[0], q[1], R * a, 0, 7); k.fill(); k.restore(); });
    /* light from upper left, night side lower right */
    const gl = k.createRadialGradient(cx - R * .45, cy - R * .5, R * .1, cx, cy, R * 1.05);
    gl.addColorStop(0, 'rgba(255,255,255,.12)'); gl.addColorStop(.45, 'rgba(255,255,255,0)'); gl.addColorStop(.8, 'rgba(0,10,40,.16)'); gl.addColorStop(1, 'rgba(0,10,40,.5)');
    k.fillStyle = gl; k.fillRect(cx - R, cy - R, R * 2, R * 2); k.restore();
    /* soft sun glint instead of a hard glass streak */
    const gg = k.createRadialGradient(cx - R * .42, cy - R * .46, 0, cx - R * .42, cy - R * .46, R * .38); gg.addColorStop(0, 'rgba(255,255,255,.16)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
    k.fillStyle = gg; k.beginPath(); k.arc(cx - R * .42, cy - R * .46, R * .38, 0, 7); k.fill();
  }
  /* flight arc home → next trip */
  const n = rsNext(), to = n && lp(n); if (!to || !u) return;
  const A = [u[1], u[0]], B = [to[1], to[0]], ip = t.geoInterpolate(A, B);
  k.save(); k.setLineDash([5, 4]); k.lineWidth = 2; k.strokeStyle = '#FFE08A'; k.shadowColor = 'rgba(255,200,80,.9)'; k.shadowBlur = 6; k.beginPath(); let on = 0;
  for (let s = 0; s <= 1.0001; s += .04) { const q = ip(s); if (!p && t.geoDistance(q, ctr) > Math.PI / 2) { on = 0; continue; } const pt = y(q); if (!pt) continue;
    let X = pt[0], Yy = pt[1]; if (!p) { const lift = Math.sin(s * Math.PI) * R * .08, dx = X - cx, dy = Yy - cy, l = Math.hypot(dx, dy) || 1; X += dx / l * lift; Yy += dy / l * lift; } else Yy -= Math.sin(s * Math.PI) * 18;
    on ? k.lineTo(X, Yy) : k.moveTo(X, Yy); on = 1; }
  k.stroke(); k.restore();
}
CH=function(){const e=document.getElementById("tvglobe");if(!e||e.dataset.on)return;e.dataset.on=1;const a=document.getElementById("tvcap");NH().then(({TG:t,world:n})=>{if(!e.isConnected)return;const s=ns(),o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,r=new Set(s.trips.map(Y=>Ac(Y.cc)&&Ac(Y.cc)[1])),l=new Set(s.dreams.map(Y=>Ac(Y.cc)&&Ac(Y.cc)[1])),c=s.trips.map(Y=>lp(Y)).filter(Boolean),d=s.dreams.map(Y=>lp(Y)).filter(Boolean),u=Tw(),p=s.mode==="map",h=Math.min(2,window.devicePixelRatio||1),f=e.clientWidth||340,b=p?Math.round(f*.56):f;e.width=f*h,e.height=b*h,e.style.height=b+"px";const k=e.getContext("2d");if(k.setTransform(h,0,0,h,0,0),!Vt.init&&c.length){const Y=c[c.length-1];Vt.rot=[-Y[1],-Y[0]*.6],Vt.init=1}const y=p?t.geoNaturalEarth1().fitSize([f-8,b-8],{type:"Sphere"}).translate([f/2,b/2]):t.geoOrthographic().clipAngle(90).precision(.5),w=t.geoPath(y,k),S=t.geoGraticule10(),P=getComputedStyle(document.documentElement),A="#C9A45C";function D(){const Y=f/2-6;if(p||y.scale(Y*Vt.k).translate([f/2,b/2]).rotate(Vt.rot),k.clearRect(0,0,f,b),p)k.beginPath(),w({type:"Sphere"}),k.fillStyle="#2C7BC0",k.fill(),k.strokeStyle="rgba(201,164,92,.4)",k.lineWidth=1,k.stroke();else{const ue=k.createRadialGradient(f*.38,b*.32,Y*.1,f/2,b/2,Y*Vt.k);ue.addColorStop(0,"#5AB0EC"),ue.addColorStop(.55,"#1F6FB8"),ue.addColorStop(1,"#0B3466"),k.beginPath(),w({type:"Sphere"}),k.fillStyle=ue,k.fill(),k.save(),k.shadowColor="rgba(140,200,255,.85)",k.shadowBlur=26,k.beginPath(),w({type:"Sphere"}),k.strokeStyle="rgba(255,255,255,.8)",k.lineWidth=1.6,k.stroke(),k.restore()}k.beginPath(),w(S),k.strokeStyle="rgba(255,255,255,.07)",k.lineWidth=.6,k.stroke(),n.features.forEach(ue=>{const X=r.has(ue.id),Q=!X&&l.has(ue.id),G=Vt.sel===ue.id;k.beginPath(),w(ue),k.fillStyle=X?G?"#FFE08A":"#F2C14E":rsLand(ue,G),k.fill(),k.setLineDash(Q?[3,2]:[]),k.strokeStyle=Q?"#FFE08A":X?"#FFF3C4":"rgba(255,255,255,.28)",k.lineWidth=Q?1.4:.5,k.stroke(),k.setLineDash([])});const oe=(ue,X,Q,G)=>{const Ve=[ue[1],ue[0]];if(!p&&t.geoDistance(Ve,[-Vt.rot[0],-Vt.rot[1]])>Math.PI/2)return;const ra=y(Ve);ra&&(k.save(),G&&(k.shadowColor=X,k.shadowBlur=12),k.beginPath(),k.arc(ra[0],ra[1],Q,0,7),k.fillStyle=X,k.fill(),k.restore())};d.forEach(ue=>oe(ue,"rgba(240,210,140,.55)",2.6));const ke=.6+.4*Math.sin(Date.now()/500);c.forEach(ue=>oe(ue,"rgba(255,236,170,"+ke+")",3.4,!0)),oe(u,"#FF7A59",3);try{rsFx(k,y,t,f,b,Y,p,u)}catch(e){}}function j(Y){if(!e.isConnected){cancelAnimationFrame(Vt.raf);return}if(!p&&Vt.spin&&!o&&!Vt.drag&&document.visibilityState==="visible"){const oe=Math.min(50,Y-(Vt.last||Y));Vt.rot[0]+=oe*.006}Vt.last=Y,D(),Vt.raf=requestAnimationFrame(j)}cancelAnimationFrame(Vt.raf),Vt.raf=requestAnimationFrame(j);let E=null,N=null,M=0,q=null;const F=new Map;e.onpointerdown=Y=>{if(e.setPointerCapture(Y.pointerId),F.set(Y.pointerId,[Y.clientX,Y.clientY]),F.size===2){const oe=[...F.values()];q={d:Math.hypot(oe[0][0]-oe[1][0],oe[0][1]-oe[1][1]),k:Vt.k}}E=[Y.clientX,Y.clientY],N=Vt.rot.slice(),M=0,Vt.drag=1,Vt.spin=!1},e.onpointermove=Y=>{if(!F.has(Y.pointerId))return;if(F.set(Y.pointerId,[Y.clientX,Y.clientY]),q&&F.size===2){const X=[...F.values()];Vt.k=Math.max(1,Math.min(5,q.k*Math.hypot(X[0][0]-X[1][0],X[0][1]-X[1][1])/q.d)),M=9;return}if(!E||p)return;const oe=Y.clientX-E[0],ke=Y.clientY-E[1];M=Math.max(M,Math.abs(oe)+Math.abs(ke));const ue=.4/Vt.k;Vt.rot=[N[0]+oe*ue,Math.max(-80,Math.min(80,N[1]-ke*ue))]};const re=Y=>{F.delete(Y.pointerId),F.size<2&&(q=null),F.size||(Vt.drag=0,M<6&&O(Y),E=null,clearTimeout(Vt.t),Vt.t=setTimeout(()=>{Vt.spin=!0},6e3))};e.onpointerup=re,e.onpointercancel=re,e.onwheel=Y=>{p||(Y.preventDefault(),Vt.k=Math.max(1,Math.min(5,Vt.k*(Y.deltaY<0?1.12:.89))),Vt.spin=!1)};function O(Y){const oe=e.getBoundingClientRect(),ke=[Y.clientX-oe.left,Y.clientY-oe.top],ue=y.invert&&y.invert(ke);if(!ue)return;const X=n.features.find(ra=>t.geoContains?t.geoContains(ra,ue):!1);Vt.sel=X?X.id:null;const Q=X&&RB[X.id];if(!a)return;if(!Q){a.innerHTML=`<span>${i(ne("tapHint"))}</span>`;return}const G=s.trips.filter(ra=>ra.cc===Q),Ve=s.dreams.filter(ra=>ra.cc===Q);a.innerHTML=`<b>${Vr(Q)} ${i(Ss(Q))}</b><span>${i(G.length?z(ne("capTrips"),{n:G.length}):Ve.length?ne("capDream"):ne("capNone"))}</span>${G.length?`<button type="button" class="chip" data-act="tvtrip" data-id="${G[0].id}">${i(ne("open"))}</button>`:Ve.length?`<button type="button" class="chip" data-act="tvdream" data-id="${Ve[0].id}">${i(ne("open"))}</button>`:`<button type="button" class="chip" data-act="tvdreamnew" data-cc="${Q}">+ ${i(ne("addDream"))}</button>`}`}}).catch(()=>{a&&(a.innerHTML=`<span>${i(ne("geoFail"))}</span>`)})};

/* ---------- Reise-Check on every trip ---------- */
const rsIso = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const rsAdd = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const rsFmt = iso => { try { return new Date(iso.slice(0, 10) + 'T12:00:00').toLocaleDateString(he(), { month: '2-digit', year: 'numeric' }); } catch { return iso; } };
const rsDocs = () => { try { return Ke().items.filter(d => !d.del && !d.trash && (!d.who || d.who === 'me')); } catch { return []; } };
const rsTxt = d => ((d.title || '') + ' ' + (d.party || '') + ' ' + (d.snip || '')).toLowerCase();
function rsFind(k) {
  const D = rsDocs(), best = A => A.sort((a, b) => (b.end || '') < (a.end || '') ? -1 : 1)[0] || null;
  if (k === 'id') return best(D.filter(d => d.dtype === 'id' || /personalausweis|identity card|удостоверени/.test(rsTxt(d))));
  if (k === 'pass') return best(D.filter(d => d.dtype === 'passport' || d.dtype === 'intpass' || /reisepass|passport|загранпаспорт/.test(rsTxt(d))));
  if (k === 'lic') return best(D.filter(d => d.dtype === 'license' || /führerschein|driving licen|водительск/.test(rsTxt(d))));
  if (k === 'ehic') return best(D.filter(d => d.dtype === 'hcard' || /ehic|gesundheitskarte|krankenversichertenkarte/.test(rsTxt(d))));
  if (k === 'rkv') return best(D.filter(d => /(auslands|reise)[-\s]?(kranken)?versicherung|travel (health )?insurance|страховк[аи] (для )?(поездк|путешеств)/.test(rsTxt(d))));
  if (k === 'tix') return best(D.filter(d => d.dtype === 'ticket' || /bordkarte|boarding|flugticket|e-ticket|ticket|билет/.test(rsTxt(d))));
  if (k === 'hotel') return best(D.filter(d => /hotel|unterkunft|booking\.com|airbnb|ferienwohnung|бронь/.test(rsTxt(d))));
  return null;
}
function rsCheck(t) {
  const cc = (t.cc || '').toUpperCase(), eu = RS_EU.has(cc), end = t.to || t.from || '';
  const list = [];
  const it = (k, g, c, need, sub) => { const d = rsFind(k); list.push({ k, g, c, need, d, sub }); };
  it('id', 'id', '#4A84D6', eu, eu ? rst('idok') : '');
  it('pass', 'pass', '#4A84D6', !eu, eu ? rst('opt') : '');
  it('lic', 'car', '#C26E3A', false, '');
  if (eu) it('ehic', 'heart', '#D65A69', true, rst('ehic_s'));
  it('rkv', 'shield', '#8B6FD0', true, rst('rkv_s'));
  it('tix', 'plane', '#2E8FC4', true, ''); it('hotel', 'bed', '#E0A92E', true, '');
  const W = [];
  if (!list.find(x => x.k === 'rkv').d) W.push([rst('w_rkv'), eu ? rst('w_rkv_s') : '']);
  list.forEach(x => { if (x.d && x.d.end && end && x.d.end < end && (x.need || x.k === 'pass')) W.push([rst('w_exp', { t: rst(x.k === 'id' ? 'id' : x.k === 'pass' ? 'pass' : x.k) }), '']); });
  if (!eu) { const ps = list.find(x => x.k === 'pass').d; if (ps && ps.end && end && ps.end < rsAdd(end, 183)) W.push([rst('w_6m'), '']); }
  const need = list.filter(x => x.need), ok = need.filter(x => x.d).length;
  return { list, W, eu, ok, n: need.length, cc };
}
const RS_G = {
  id: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.6 1.7-2.3 3-2.3s2.4.7 3 2.3M14 10h4.5M14 13.5h3"/>',
  pass: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>', car: '<path d="M5 16l1.5-5h11L19 16M4 16h16v3H4zM7 19v1.5M17 19v1.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 9v5M9.5 11.5h5"/>',
  plane: '<path d="M21 3L10 14M21 3l-6.5 18-4.5-7-7-4.5z"/>', bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
  cam: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><circle cx="12" cy="13" r="3.2"/><path d="M9 7l1.5-2.5h3L15 7"/>', warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  bag: '<rect x="4" y="7" width="16" height="13" rx="2.5"/><path d="M9 7V5h6v2M4 12h16"/>', folder: '<path d="M3.5 8V6a1.5 1.5 0 0 1 1.5-1.5h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z"/>',
  euro: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4.5 4.5 0 1 0 0 7M7 10.5h6M7 13.5h6"/>',
};
const rsSv = (k, w) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${RS_G[k]}</svg>`;
const rsKey = (g, c, s) => `<span class="ddf rsk" style="--c:${c};width:${s}px;height:${s}px">${rsSv(g, Math.round(s * .46))}</span>`;
function rsPackSug(t) {
  const cc = (t.cc || '').toUpperCase(), days = t.from && t.to ? Math.max(1, Math.round((new Date(t.to) - new Date(t.from)) / 864e5) + 1) : 7;
  const mo = t.from ? +t.from.slice(5, 7) : 7, warm = RS_WARM.has(cc) || (mo >= 6 && mo <= 8), cold = !RS_WARM.has(cc) && (mo <= 2 || mo === 12);
  const L = [['charger'], ['power'], ['meds', { n: days }], ['cash'], ['plaster'], ['glasses']];
  if (RS_PLUG[cc]) L.splice(2, 0, ['adapter']);
  if (warm) L.push(['sun'], ['swim'], ['jacket']); if (cold) L.push(['warm']);
  return L.map(([k, o]) => ({ id: 'p_' + k, t: rst('p_' + k, o), done: false }));
}
function rsPack(t) { if (!Array.isArray(t.pack)) { t.pack = rsPackSug(t); } return t.pack; }
const rsRemOn = t => { try { return (g.tasks || []).some(x => x.trv === t.id && !x.done); } catch { return false; } };
function rsBlock(t) {
  const C = rsCheck(t), today = new Date().toISOString().slice(0, 10), past = t.to ? t.to < today : (t.from && t.from < today);
  const plug = RS_PLUG[C.cc];
  let h = `<div class="rsblk">`;
  h += `<div class="rschips"><span class="${C.eu ? 'ok' : 'wa'}">${i(C.eu ? rst('eu') : rst('noeu'))}</span><span>${i(plug ? rst('plugx', { p: plug }) : rst('plug'))}</span></div>`;
  if (!past) {
    h += `<div class="rsprog"><div class="rspb"><i style="width:${C.n ? Math.round(C.ok / C.n * 100) : 0}%"></i></div><b>${i(rst('ready', { a: C.ok, b: C.n }))}</b></div>`;
    C.W.forEach(([a, b]) => { h += `<div class="rswarn">${rsSv('warn', 18)}<span><b>${i(a)}</b>${b ? `<small>${i(b)}</small>` : ''}</span></div>`; });
    h += `<h3 class="rssec">${i(rst('take'))}</h3><div class="dhcard rslst">` + C.list.map(x => {
      const sub = x.d ? (x.d.end ? rst('until', { d: rsFmt(x.d.end) }) : rst('have')) : (x.need ? rst('miss') + (x.sub ? ' – ' + x.sub : '') : (x.sub || rst('opt')));
      const right = x.d ? `<span class="rsok">✓</span>` : `<button type="button" class="rsscan" data-act="go" data-to="sc9">${rsSv('cam', 15)} ${i(rst('scan'))}</button>`;
      return `<div class="rsrow${!x.d && x.need ? ' miss' : ''}">${x.d ? `<button type="button" class="rsopen" data-act="dzopen" data-id="${i(x.d.id)}">` : '<span class="rsopen">'}${rsKey(x.g, x.c, 38)}<span class="rstx"><b>${i(rst(x.k))}</b><small>${i(sub)}</small></span>${x.d ? '</button>' : '</span>'}${right}</div>`;
    }).join('') + `</div>`;
    const docs = C.list.filter(x => x.d).length;
    h += `<div class="rsfold">${rsKey('folder', '#2E8FC4', 40)}<span class="rstx"><b>${i(rst('folder'))}</b><small>${i(rst('folder_s', { n: docs }))}</small></span></div>`;
    const on = rsRemOn(t);
    h += `<button type="button" class="rsrem" data-act="rsrem" data-id="${i(t.id)}">${rsKey('bell', '#E3963A', 36)}<span class="rstx"><b>${i(rst('rem'))}</b><small>${i(rst('rem_s'))}</small></span><span class="pgtg${on ? ' on' : ''}"><i></i></span></button>`;
    const P = rsPack(t), dn = P.filter(x => x.done).length;
    h += `<h3 class="rssec">${i(rst('pack'))} · ${i(rst('packed', { a: dn, b: P.length }))}</h3><div class="dhcard rslst">` + P.map((p, j) => `<button type="button" class="rspk${p.done ? ' on' : ''}" data-act="rspk" data-id="${i(t.id)}" data-k="${j}"><span class="rscb">${p.done ? '✓' : ''}</span><b>${i(p.t)}</b></button>`).join('')
      + `<div class="rspadd"><input type="text" class="rspin" placeholder="${i(rst('packadd'))}" data-trv="${i(t.id)}"><button type="button" data-act="rspadd" data-id="${i(t.id)}">＋</button></div></div>`;
    h += `<a class="rsaa" href="https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/reise-und-sicherheitshinweise" target="_blank" rel="noopener">${rsSv('info', 15)}<span>${i(rst('aa'))}</span></a>`;
  } else {
    h += `<div class="rsgold">★ ${i(rst('gold', { c: Ss(C.cc) }))}</div>`;
    const B = rsDocs().filter(d => { const dd = (d.date || (d.ts ? new Date(d.ts).toISOString().slice(0, 10) : '')); return dd && t.from && dd >= t.from && dd <= (t.to || t.from); });
    h += `<h3 class="rssec">${i(rst('bel'))}</h3><div class="dhcard rslst">` + (B.length ? B.map(d => `<div class="rsrow"><button type="button" class="rsopen" data-act="dzopen" data-id="${i(d.id)}">${rsKey('euro', '#2E9E5B', 34)}<span class="rstx"><b>${i(d.title || '—')}</b><small>${i(d.party || '')}</small></span></button></div>`).join('') : `<p class="rsnone">${i(rst('nobel'))}</p>`)
      + `<button type="button" class="rsscan wide" data-act="go" data-to="sc9">${rsSv('cam', 15)} ${i(rst('scan'))}</button></div>`;
  }
  return h + '</div>';
}
Hooks.act('rspk', d => { try { const t = ns().trips.find(x => x.id === d.id); if (!t) return; const p = rsPack(t)[+d.k]; if (p) p.done = !p.done; $(); v(); } catch (e) { Hooks.err('rspk', e); } });
Hooks.act('rspadd', d => { try { const inp = document.querySelector(`.rspin[data-trv="${d.id}"]`), s = inp && inp.value.trim(); if (!s) return; const t = ns().trips.find(x => x.id === d.id); if (!t) return; rsPack(t).push({ id: V(), t: s, done: false }); $(); v(); } catch (e) { Hooks.err('rspadd', e); } });
Hooks.act('rsrem', d => {
  try {
    const t = ns().trips.find(x => x.id === d.id); if (!t || !t.from) return; g.tasks = Array.isArray(g.tasks) ? g.tasks : [];
    if (rsRemOn(t)) g.tasks = g.tasks.filter(x => !(x.trv === t.id && !x.done));
    else { const p = t.place || Ss(t.cc), today = new Date().toISOString().slice(0, 10);
      [[14, 'r14'], [7, 'r7'], [1, 'r1']].forEach(([n, k]) => { const due = rsAdd(t.from, -n); if (due >= today) g.tasks.push({ id: V(), t: rst(k, { p }), due, time: '', prio: 1, proj: '', done: false, trv: t.id, ts: Date.now() }); }); }
    $(); v();
  } catch (e) { Hooks.err('rsrem', e); }
});
Hooks.on('render', () => {
  try {
    if (m.route === 'trvtrip') {
      const sc = document.querySelector('.screen.tvscr'); if (!sc || sc.querySelector('.rsblk')) return;
      const t = ns().trips.find(x => x.id === m.tvid); if (!t) return;
      const meta = sc.querySelector('.card.tvmeta') || sc.querySelector('.tvsubt'); if (!meta) return;
      meta.insertAdjacentHTML('afterend', rsBlock(t));
    } else if (m.route === 'trv') {
      const sc = document.querySelector('.screen.tvscr'); if (!sc || sc.querySelector('.rsnext')) return;
      const n = rsNext(); if (!n) return; const C = rsCheck(n), days = Math.max(0, Math.round((new Date(n.from + 'T12:00:00') - Date.now()) / 864e5));
      const anchor = sc.querySelector('.tvstats,.tvgrid,.tvseg,.tvmodes') || sc.querySelector('#tvcap'); if (!anchor) return;
      const html = `<button type="button" class="rsnext" data-act="tvtrip" data-id="${i(n.id)}"><span class="rsflag">${Vr(n.cc)}</span><span class="rstx"><small class="rsey">${i(rst('next', { n: days }))}</small><b>${i((n.place ? n.place + ', ' : '') + Ss(n.cc))}</b><small>${i(Db(n))}</small></span><span class="rsring" style="--p:${C.n ? Math.round(C.ok / C.n * 100) : 0}"><b>${C.ok}/${C.n}</b><small>${i(rst('rdy'))}</small></span></button>`;
      (anchor.id === 'tvcap' ? anchor : anchor).insertAdjacentHTML('afterend', html);
    }
  } catch (e) { Hooks.err('rsblk', e); }
});
Hooks.css('docs-reisen', `
:root[data-bd] .tvscr .tvglobewrap canvas:not(#rsx),:root[data-bd] .tvscr .tvglobewrap svg:not(#rsx){filter:drop-shadow(0 14px 22px rgba(20,60,120,.25))!important}
.rsblk{display:flex;flex-direction:column;gap:10px;margin:12px 0}
.rschips{display:flex;flex-wrap:wrap;gap:6px}.rschips span{font:700 12.5px var(--body);padding:6px 11px;border-radius:14px;background:rgba(255,255,255,.85);color:#2A3242}.rschips .ok{background:#E3F4EA;color:#1F6F45}.rschips .wa{background:#FFF1DE;color:#A2521A}
.rsprog{display:flex;align-items:center;gap:10px;margin:2px}.rspb{flex:1;height:9px;border-radius:5px;background:rgba(140,150,170,.22);overflow:hidden}.rspb i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#4FC27E,#2E9E5B)}.rsprog b{font:800 13px var(--body);color:#1F7A47}
.rswarn{display:flex;gap:10px;align-items:flex-start;padding:11px 13px;border-radius:18px;background:linear-gradient(180deg,#FFF4E6,#FFE9D2);border:1px solid #F5C990;color:#B4561A}.rswarn b{display:block;font-size:14.5px;color:#1A2030}.rswarn small{display:block;font-size:13px!important;line-height:1.3!important;color:#5B4A3A}
.rssec{font:800 12.5px var(--body);letter-spacing:.06em;text-transform:uppercase;margin:8px 6px 0;color:#3A4456}
.rslst{padding:2px 14px!important;margin:0!important}
.rsrow{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(120,130,160,.14)}.rsrow:last-child{border:0}
.rsopen{flex:1;min-width:0;display:flex;align-items:center;gap:11px;border:0;background:none;padding:0;text-align:left;font-family:var(--body);color:var(--ink)}
.rsk{flex:none}.rstx{flex:1;min-width:0;display:flex;flex-direction:column}.rstx b{font:700 15px var(--body);color:var(--ink)}.rstx small{font-size:13px!important;line-height:1.3!important;color:#5B6475}
.rsrow.miss .rstx small{color:#C0442E}
.rsok{flex:none;width:28px;height:28px;border-radius:14px;display:grid;place-items:center;color:#fff;font:800 15px var(--body);background:linear-gradient(180deg,#4FC27E,#2E9E5B)}
.rsscan{flex:none;display:flex;align-items:center;gap:5px;font:700 13px var(--body);padding:8px 12px;border-radius:15px;border:0;color:#1A2A40;background:linear-gradient(165deg,#fff,#dcecfb);box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6);transition:transform .16s}
.rsscan:active{transform:translateY(2px) scale(.94)}.rsscan.wide{justify-content:center;margin:10px 0}
.rsfold,.rsrem{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:22px;border:0;text-align:left;font-family:var(--body);background:rgba(255,255,255,.88);box-shadow:0 0 0 1px #fff,0 8px 18px rgba(60,90,140,.08)}
.rspk{display:flex;width:100%;align-items:center;gap:11px;padding:10px 0;border:0;border-bottom:1px solid rgba(120,130,160,.14);background:none;text-align:left;font-family:var(--body);color:var(--ink)}
.rspk b{flex:1;font:600 15px var(--body)}.rscb{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;color:#fff;font:800 14px var(--body);background:#fff;box-shadow:inset 0 0 0 2px #9FB4CC}
.rspk.on .rscb{background:linear-gradient(180deg,#4FC27E,#2E9E5B);box-shadow:none}.rspk.on b{color:#5B6475}
.rspadd{display:flex;gap:8px;padding:10px 0}.rspin{flex:1;min-width:0;padding:10px 12px;border-radius:14px;border:1px solid rgba(120,140,170,.35);font:500 15px var(--body);background:#fff}
.rspadd button{width:42px;border:0;border-radius:14px;font:400 22px var(--body);color:#1E9A3A;background:linear-gradient(165deg,#fff,#dcecfb);box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6)}
.rsaa{display:flex;gap:8px;align-items:center;margin:2px 6px;font-size:13px;color:#1F5F96;text-decoration:none}
.rsgold{padding:14px;border-radius:20px;text-align:center;font:800 16px var(--body);color:#7A5410;background:linear-gradient(180deg,#FFF4D6,#FFE7A6)}
.rsnone{margin:10px 0;font-size:14px;color:#5B6475}
.rsnext{display:flex;width:100%;align-items:center;gap:12px;margin:12px 0;padding:12px 14px;border:0;border-radius:24px;text-align:left;font-family:var(--body);background:linear-gradient(160deg,rgba(255,255,255,.95),rgba(255,255,255,.7));box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.45),0 10px 22px rgba(60,100,150,.12)}
.rsflag{flex:none;font-size:34px;line-height:1}.rsey{font:800 11px var(--body)!important;letter-spacing:.05em;color:#1F5F96!important;text-transform:uppercase}
.rsring{flex:none;position:relative;width:60px;height:60px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:conic-gradient(#2E9E5B calc(var(--p)*1%),rgba(140,150,170,.2) 0)}
.rsring:before{content:"";position:absolute;inset:5px;border-radius:50%;background:#fff}.rsring>*{position:relative}.rsring b{font:800 15px var(--body);color:#1F7A47}.rsring small{font-size:10px!important;color:#5B6475}
:root[data-bd="dunkel"] .rschips span{background:rgba(255,255,255,.1);color:#E6EDF5}:root[data-bd="dunkel"] .rschips .ok{background:rgba(80,200,130,.18);color:#8FE8B5}:root[data-bd="dunkel"] .rschips .wa{background:rgba(255,170,90,.16);color:#FFC48A}
:root[data-bd="dunkel"] .rssec{color:#C8D2E0}:root[data-bd="dunkel"] .rstx small{color:#9AA3B5}:root[data-bd="dunkel"] .rsrow.miss .rstx small{color:#FF8A75}
:root[data-bd="dunkel"] :is(.rsfold,.rsrem,.rsnext){background:rgba(255,255,255,.06);box-shadow:0 0 0 1px rgba(255,255,255,.12)}
:root[data-bd="dunkel"] .rswarn{background:rgba(255,160,70,.14);border-color:rgba(255,170,90,.35)}:root[data-bd="dunkel"] .rswarn b{color:#fff}:root[data-bd="dunkel"] .rswarn small{color:#E5C9B0}
:root[data-bd="dunkel"] .rspin{background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.2)}:root[data-bd="dunkel"] .rscb{background:transparent}
:root[data-bd="dunkel"] .rsring:before{background:#141C28}:root[data-bd="dunkel"] .rsaa{color:#9FD6FF}
`);
