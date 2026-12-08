// v122 – Erster Bildschirm «Regler»: Logo in der Mitte, Gruß und ein Satz, Kugel auf der Skala nach oben ziehen = Anmelden.
// Oben rechts: kleiner Farbkreis (Blau ↔ Hell, zugleich Hell/Dunkel der App), Sprache, ⚙. Unten: Passwort festlegen, ©.
const RG_S = {
  m: ['Доброе утро.', 'Guten Morgen.', 'Good morning.'], t: ['Добрый день.', 'Guten Tag.', 'Good afternoon.'], a: ['Добрый вечер.', 'Guten Abend.', 'Good evening.'],
  p: ['Ваши документы. Надёжно, спокойно и в одном месте.', 'Ihre Dokumente. Sicher, ruhig und an einem Ort.', 'Your documents. Safe, calm and in one place.'],
  h1: ['Потяните шар вверх', 'Kugel nach oben ziehen', 'Pull the ball up'], h2: ['и Butler откроется.', 'und Butler öffnet.', 'and Butler opens.'],
  ball: ['Потяните шар вверх, чтобы войти', 'Kugel nach oben ziehen, um anzumelden', 'Pull the ball up to sign in'],
  col: ['Сменить цвет', 'Farbe wechseln', 'Change colour'], blau: ['Синий', 'Blau', 'Blue'], hell: ['Светлый', 'Hell', 'Light'], look: ['Цвет входа', 'Farbe des Eingangs', 'Entrance colour'],
};
const rgt = k => cv5n(RG_S[k] || [k]);
const RG_A0 = 140, RG_A1 = 45, RG_R = 197;   // ball path on the dial (degrees from the top, radius to the band centre)
const rgCol = () => (typeof bdDark === 'function' && bdDark()) ? 'blau' : 'hell';
function rgGreet() { const h = new Date().getHours(); return rgt(h < 11 ? 'm' : h < 18 ? 't' : 'a'); }
function rgDate() { try { return new Date().toLocaleDateString(he(), { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase(); } catch { return ''; } }
function rgPos(a) { const r = a * Math.PI / 180; return [220 + RG_R * Math.sin(r), 220 - RG_R * Math.cos(r)]; }
function rgBall(b, a) { const [x, y] = rgPos(a); b.style.left = (x - 25) + 'px'; b.style.top = (y - 25) + 'px'; }
const RG_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
function rgMount() {
  try {
    const lg = document.querySelector('.login.lg9'); if (!lg || m.logged) return;
    const c = rgCol(); lg.classList.add('rg'); lg.dataset.rg = c;
    const logo = c === 'blau' ? '--en-ink:#F5F1E8;--en-acc:#D9B45A' : '--en-ink:#123A2E;--en-acc:#A8842F';
    if (!lg.querySelector(':scope>.rg-bg')) {
      lg.insertAdjacentHTML('afterbegin', `<div class="rg-bg" aria-hidden="true"></div>
<div class="rg-dial"><i class="rg-band" aria-hidden="true"></i><i class="rg-ticks" aria-hidden="true"></i><i class="rg-mark" aria-hidden="true"></i><button type="button" class="rg-ball" aria-label="${i(rgt('ball'))}">${RG_UP}</button></div>
<div class="rg-top"><span class="rg-date">${i(rgDate())}</span><span class="rg-tr"><button type="button" class="rg-sw" aria-label="${i(rgt('col'))}"><i></i></button></span></div>
<div class="rg-mid"><div class="en-logo rg-logo" role="img" aria-label="Butler Docs X – The Silentium"><i class="lm"></i><i class="la"></i></div><p class="rg-hi">${i(rgGreet())}</p><p class="rg-ph">${i(rgt('p'))}</p></div>
<p class="rg-hint"><b>${i(rgt('h1'))}</b><br>${i(rgt('h2'))}</p>`);
      rgBall(lg.querySelector('.rg-ball'), RG_A0);
      const [mx, my] = rgPos(RG_A1); const mk = lg.querySelector('.rg-mark'); mk.style.left = (mx - 14) + 'px'; mk.style.top = (my - 3) + 'px';
    }
    const tr = lg.querySelector('.rg-tr'), lang = lg.querySelector('.lg9lang');
    if (lang && lang.parentElement !== tr) tr.appendChild(lang);
    lg.querySelectorAll('.en-gear').forEach(gb => { if (gb.parentElement === tr) return; if (tr.querySelector('.en-gear')) gb.remove(); else { gb.dataset.act = 'rgset'; tr.appendChild(gb); } });
    lg.querySelector('.rg-logo').setAttribute('style', logo);
    if (lg.querySelector('form.lg9form') && !lg.classList.contains('rgopen')) lg.classList.add('rgpw');
    const mt = document.querySelector('meta[name="theme-color"]'); mt && setTimeout(() => { mt.content = c === 'blau' ? '#17465E' : '#8EC3E6'; }, 0);
  } catch (e) { Hooks.err('rgmount', e); }
}
Hooks.on('render', () => rgMount());
function rgOpen(lg) {
  lg.classList.add('rgok'); try { navigator.vibrate && navigator.vibrate(15); } catch { }
  setTimeout(() => {
    const f = lg.querySelector('form.lg9form');
    if (f) { lg.classList.add('rgopen'); const inp = f.querySelector('input'); inp && inp.focus(); }
    else { const b = lg.querySelector('.lg9go'); b && b.click(); setTimeout(() => { lg.classList.remove('rgok'); const k = lg.querySelector('.rg-ball'); k && rgBall(k, RG_A0); }, 900); }
  }, 380);
}
// drag the ball along the dial
(() => {
  let st = null;
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest('.login.rg .rg-ball'); if (!b || !e.isPrimary) return;
    const lg = b.closest('.login'); if (lg.classList.contains('rgok')) return;
    const d = lg.querySelector('.rg-dial').getBoundingClientRect();
    st = { b, lg, cx: d.left + d.width / 2, cy: d.top + d.height / 2, a: RG_A0, moved: 0 }; b.classList.add('on'); b.style.transition = 'none';
    try { b.setPointerCapture(e.pointerId); } catch { } e.preventDefault();
  }, true);
  document.addEventListener('pointermove', e => {
    if (!st) return; let a = Math.atan2(e.clientX - st.cx, -(e.clientY - st.cy)) * 180 / Math.PI;
    a = Math.max(RG_A1, Math.min(RG_A0, a)); st.moved = Math.max(st.moved, RG_A0 - a); st.a = a; rgBall(st.b, a);
  }, true);
  const up = () => {
    if (!st) return; const { b, lg, a, moved } = st; st = null; b.classList.remove('on'); b.style.transition = '';
    if (a <= RG_A1 + 12) { rgBall(b, RG_A1); rgOpen(lg); }
    else { rgBall(b, RG_A0); if (moved < 3) { lg.classList.remove('rgnudge'); void lg.offsetWidth; lg.classList.add('rgnudge'); } }
  };
  document.addEventListener('pointerup', up, true); document.addEventListener('pointercancel', up, true);
  document.addEventListener('keydown', e => { const b = e.target.closest && e.target.closest('.login.rg .rg-ball'); if (b && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowUp')) { e.preventDefault(); rgBall(b, RG_A1); rgOpen(b.closest('.login')); } });
})();
// the colour circle: blue = dark, light = light – the same switch as «Hell / Dunkel» inside
function rgSet(c) { try { g.bdTheme = c === 'blau' ? 'dunkel' : 'hell'; $(); bdApply(); const lg = document.querySelector('.login.rg'); if (lg) { lg.classList.add('rgfade'); setTimeout(() => lg.classList.remove('rgfade'), 600); } v(); } catch (e) { Hooks.err('rgset', e); } }
document.addEventListener('click', e => { const s = e.target.closest && e.target.closest('.login.rg .rg-sw'); if (!s) return; e.preventDefault(); rgSet(rgCol() === 'blau' ? 'hell' : 'blau'); }, true);
Hooks.act('rgset', () => H(rgt('look'), `<div class="rg-pick">${['blau', 'hell'].map(c => `<button type="button" class="${rgCol() === c ? 'on' : ''}" data-rgc="${c}"><i class="rg-pv ${c}"></i><b>${i(rgt(c))}</b></button>`).join('')}</div>`, sh => {
  sh.querySelectorAll('[data-rgc]').forEach(b => b.onclick = () => { sh.remove(); rgSet(b.dataset.rgc); });
}));
Hooks.css('docs-eingang-regler', `
.login.lg9.rg{display:block!important;overflow:hidden;padding:0!important;zoom:1!important}
.login.rg>.en-bg,.login.rg>.en-w,.login.rg .en-orn,.login.rg>.lg9glow,.login.rg>.lg9top,.login.rg>.lg9clk,.login.rg>.lg9ics,.login.rg>.lg9q,.login.rg>.en-lrow,.login.rg .lg9go:not(form .lg9go){display:none!important}
.login.rg.rgpw:not(.rgopen) .lg9form{display:none!important}
.login.rg,.login.rg .rg-top,.login.rg .rg-mid,.login.rg .rg-hint,.login.rg .lg9lang,.login.rg .lg9fg,.login.rg>.lg9copy,.login.rg .lg9form{font-family:-apple-system,'SF Pro Text',Inter,system-ui,sans-serif!important}
.login.rg .rg-date,.login.rg .rg-hi,.login.rg .rg-ph,.login.rg .rg-hint,.login.rg .rg-hint b{color:var(--rg-ink)!important}
.login.rg .rg-ph{text-wrap:balance}
html .login.lg9.rg :is(.rg-date,.rg-hi,.rg-ph,.rg-hint,.lg9lang,.lg9lang span,.lg9in,.lg9fg,.lg9copy,.lg9go span){font-family:-apple-system,'SF Pro Text',Inter,system-ui,sans-serif!important}
html .login.lg9.rg .rg-hi{font-weight:300!important;font-size:26px!important}html .login.lg9.rg .rg-date{font-weight:700!important;font-size:12px!important}
.rg-bg{position:absolute!important;inset:0;z-index:0!important;background:linear-gradient(172deg,#17465E 0%,#22719A 38%,#4A97B8 62%,#A9C2CC 100%);transition:opacity .5s}
.login.rg[data-rg="hell"] .rg-bg{background:radial-gradient(300px 260px at 80% 12%,rgba(255,255,255,.75),transparent 70%),linear-gradient(175deg,#8EC3E6 0%,#B5D8EE 45%,#DCEBF4 75%,#EEF4F6 100%)}
.login.rg.rgfade>*{animation:rgfade .6s ease}@keyframes rgfade{from{opacity:.4}to{opacity:1}}
.login.rg{--rg-ink:#F2FAFC;--rg-glass:rgba(255,255,255,.38);color:var(--rg-ink)}.login.rg[data-rg="hell"]{--rg-ink:#0F2E3D}
.login.rg .rg-gl,.login.rg .rg-sw,.login.rg .lg9lang,.login.rg .en-gear,.login.rg .rg-ball{-webkit-backdrop-filter:blur(16px) saturate(1.7);backdrop-filter:blur(16px) saturate(1.7)}
.rg-top{position:absolute!important;left:22px;right:22px;top:calc(env(safe-area-inset-top,0px) + 18px);display:flex;justify-content:space-between;align-items:center;z-index:3!important}
.rg-date{font:700 12px var(--body,Inter,sans-serif);letter-spacing:.14em;opacity:.75}
.rg-tr{display:flex;gap:8px;align-items:center}
.login.rg .rg-sw,.login.rg .en-gear{width:40px!important;height:40px!important;border-radius:50%!important;display:grid!important;place-items:center;padding:0!important;margin:0!important;cursor:pointer;
 background:var(--rg-glass)!important;border:1px solid rgba(255,255,255,.75)!important;box-shadow:0 10px 24px rgba(10,40,60,.18),inset 1.5px 1.5px 0 rgba(255,255,255,.95)!important;color:#1C3A4A!important}
.login.rg .en-gear svg{width:19px;height:19px;color:#1C3A4A;stroke:#1C3A4A}
.rg-sw i{display:block;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#1E6A92 50%,#D4E9F6 50%);box-shadow:0 0 0 2px rgba(255,255,255,.9),0 1px 4px rgba(0,0,0,.25);transition:transform .5s}
.login.rg[data-rg="hell"] .rg-sw i{transform:rotate(180deg)}
.login.rg .lg9lang{height:40px!important;padding:0 12px!important;gap:6px!important;border-radius:20px!important;background:var(--rg-glass)!important;border:1px solid rgba(255,255,255,.75)!important;box-shadow:0 10px 24px rgba(10,40,60,.18),inset 1.5px 1.5px 0 rgba(255,255,255,.95)!important;color:#1C3A4A!important;font:700 13px var(--body,Inter,sans-serif)!important;margin:0!important}
.login.rg .lg9lang .lg9ic{width:18px;height:18px}
.rg-mid{position:absolute!important;left:24px;right:24px;top:calc(env(safe-area-inset-top,0px) + 96px);z-index:2!important;display:flex;flex-direction:column;align-items:center;text-align:center}
.login.rg .rg-logo{position:relative;width:min(78vw,300px);aspect-ratio:1200/161;margin:0;filter:drop-shadow(0 4px 18px rgba(0,0,0,.22))}
.login.rg[data-rg="hell"] .rg-logo{filter:drop-shadow(0 4px 14px rgba(0,0,0,.06))}
.rg-hi{margin:26px 0 0;font:300 26px var(--body,Inter,sans-serif);letter-spacing:-.01em}
.rg-ph{margin:8px 0 0;max-width:290px;font-size:15px;line-height:1.5;opacity:.85}
.rg-dial{position:absolute!important;left:-290px;bottom:calc(env(safe-area-inset-bottom,0px) + 70px);width:440px;height:440px;z-index:1!important;pointer-events:none}
.rg-band{position:absolute;inset:0;border-radius:50%;border:46px solid rgba(14,42,60,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),0 0 0 1px rgba(255,255,255,.15)}
.login.rg[data-rg="hell"] .rg-band{border-color:rgba(255,255,255,.38)}
.rg-ticks{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(220,240,250,.75) 0 .45deg,transparent .45deg 3.6deg);-webkit-mask:radial-gradient(circle,transparent 178px,#000 179px,#000 202px,transparent 203px);mask:radial-gradient(circle,transparent 178px,#000 179px,#000 202px,transparent 203px)}
.login.rg[data-rg="hell"] .rg-ticks{background:repeating-conic-gradient(from 0deg,rgba(20,70,95,.45) 0 .45deg,transparent .45deg 3.6deg)}
.rg-mark{position:absolute;width:28px;height:6px;border-radius:3px;background:#BFF0FF;transform:rotate(45deg);box-shadow:0 0 10px rgba(190,240,255,.9)}
.login.rg[data-rg="hell"] .rg-mark{background:#1F6F5A;box-shadow:0 0 8px rgba(31,111,90,.5)}
.login.rg .rg-ball{position:absolute!important;z-index:4!important;width:50px;height:50px;border-radius:50%;padding:0;cursor:grab;touch-action:none;color:#1C4A5E;display:grid;place-items:center;
pointer-events:auto; background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.98),rgba(180,225,245,.6) 55%,rgba(60,130,170,.65));border:1px solid rgba(255,255,255,.85);box-shadow:0 8px 18px rgba(0,0,0,.3),inset 0 -4px 8px rgba(0,60,90,.3);
 transition:left .55s cubic-bezier(.3,1.35,.5,1),top .55s cubic-bezier(.3,1.35,.5,1),box-shadow .3s}
.rg-ball svg{width:16px;height:16px}
.login.rg .rg-ball.on{cursor:grabbing;box-shadow:0 0 0 8px rgba(255,255,255,.16),0 0 30px rgba(160,230,255,.8),0 8px 18px rgba(0,0,0,.3)}
.login.rg.rgok .rg-ball{box-shadow:0 0 0 10px rgba(255,255,255,.18),0 0 40px rgba(160,230,255,.95),0 8px 18px rgba(0,0,0,.3)}
.login.rg.rgnudge .rg-ball{animation:rgn .7s ease}@keyframes rgn{0%,100%{translate:0 0}40%{translate:10px -14px}70%{translate:-2px 3px}}
.rg-hint{position:absolute!important;right:22px;bottom:calc(env(safe-area-inset-bottom,0px) + 340px);z-index:2!important;width:180px;margin:0;text-align:right;font-size:14px;line-height:1.45;opacity:.9;transition:opacity .3s}
.login.rg.rgopen .rg-hint,.login.rg.rgok .rg-hint{opacity:0}
.login.rg>.lg9mid{position:absolute!important;left:24px;right:24px;bottom:calc(env(safe-area-inset-bottom,0px) + 58px);z-index:5!important;max-width:none!important;display:flex;flex-direction:column;align-items:center}
.login.rg.rgopen .lg9form{padding:18px;border-radius:28px;background:rgba(255,255,255,.55);-webkit-backdrop-filter:blur(18px) saturate(1.7);backdrop-filter:blur(18px) saturate(1.7);border:1px solid rgba(255,255,255,.8);box-shadow:0 14px 34px rgba(10,40,60,.2),inset 1.5px 1.5px 0 rgba(255,255,255,.95);animation:rgup .45s cubic-bezier(.3,1.3,.5,1)}
@keyframes rgup{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
.login.rg .lg9f{background:rgba(255,255,255,.8)!important;border-color:rgba(255,255,255,.9)!important;color:#0F2E3D!important}.login.rg .lg9in{color:#0F2E3D!important}.login.rg .lg9in::placeholder{color:#6C8590!important}.login.rg .lg9eye{color:#1C4A5E!important}
.login.rg .lg9form .lg9go{background:linear-gradient(180deg,#2E8A70,#1F6F5A)!important;color:#fff!important;box-shadow:0 8px 18px rgba(31,111,90,.35),inset 0 1px 0 rgba(255,255,255,.35)!important}
.login.rg .lg9fg{color:var(--rg-ink)!important;text-decoration-color:currentColor!important;font-weight:600;font-size:14px!important}
.login.rg>.lg9copy{position:absolute!important;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);z-index:2!important;text-align:center;color:var(--rg-ink)!important;opacity:.65}
.login.rg .lg9err{color:#B3261E!important;background:rgba(255,255,255,.75);border-radius:10px;padding:4px 10px}
.rg-pick{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.rg-pick button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;border-radius:20px;border:2px solid transparent;background:rgba(127,127,127,.08);font:inherit;color:inherit;cursor:pointer}.rg-pick button.on{border-color:var(--bd-acc,#2F8F72)}
.rg-pv{display:block;width:100%;height:90px;border-radius:14px}.rg-pv.blau{background:linear-gradient(172deg,#17465E,#22719A 45%,#A9C2CC)}.rg-pv.hell{background:linear-gradient(175deg,#8EC3E6,#DCEBF4 70%,#EEF4F6)}
@media (prefers-reduced-motion:reduce){.login.rg .rg-ball,.login.rg.rgopen .lg9form{transition:none;animation:none}}
`);
