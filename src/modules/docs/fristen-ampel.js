// v130 – Fristen als «Ampel» (Eskiz C): drei große Glas-Tasten Diese Woche · Bald · Später mit Zahl,
// darunter eine schmale Filter-Leiste, die dringendste Frist groß, danach jede Frist eine Zeile mit farbigem Punkt.
// «Später» lässt sich einklappen. Die Woche oben wird eine Glas-Leiste mit Punkten an Tagen mit Frist.
const FA_S = {
  w: ['Эта неделя', 'Diese Woche', 'This week'], b: ['Скоро', 'Bald', 'Soon'], s: ['Позже', 'Später', 'Later'],
  b30: ['30 дней', '30 Tage', '30 days'], next: ['Дальше', 'Danach', 'After that'], first: ['Сначала это', 'Als Nächstes', 'Up next'],
  days: ['дней', 'Tage', 'days'], day1: ['день', 'Tag', 'day'], dsh: ['%n дн.', '%n T.', '%n d'], today: ['сегодня', 'heute', 'today'], late: ['просрочено', 'überfällig', 'overdue'],
  fold: ['свернуть ▴', 'einklappen ▴', 'collapse ▴'], unfold: ['показать %n ▾', '%n zeigen ▾', 'show %n ▾'], all: ['Все', 'Alle', 'All'],
  noneG: ['Здесь ничего нет – всё спокойно.', 'Hier ist nichts – alles ruhig.', 'Nothing here – all calm.'],
};
const fat = (k, o) => { let s = cv5n(FA_S[k]); if (o) for (const x in o) s = s.split('%' + x).join(o[x]); return s; };
const faGrp = n => n <= 6 && (n < 0 || n <= (6 - (new Date().getDay() + 6) % 7)) ? 'w' : n <= 30 ? 'b' : 's';
const FA_C = { w: '#E0533C', b: '#E3963A', s: '#2E9E5B' };
const faDays = n => n < 0 ? fat('late') : n === 0 ? fat('today') : fat('dsh', { n });
frScreen = function () {
  const A = stDlAll().slice().sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : 0), f = m.frF || 'all', S = A.filter(t => f === 'all' || t.src === f);
  const cnt = k => A.filter(t => k === 'all' || t.src === k).length;
  const G = { w: [], b: [], s: [] }; S.forEach(t => G[faGrp(stDays(t.k))].push(t));
  const sel = m.frG || '';
  const keys = `<div class="faamp">${['w', 'b', 's'].map(k => `<button type="button" class="fak fa${k}${sel === k ? ' on' : ''}" data-act="frg" data-k="${k}" style="--c:${FA_C[k]}"><b>${G[k].length}</b><span>${i(fat(k))}</span>${k === 'b' ? `<small>${i(fat('b30'))}</small>` : ''}</button>`).join('')}</div>`;
  const segs = [['all', fat('all')], ['doc', stt('a_docs')], ['gov', stt('a_gov')], ['task', egt('f_task')]].filter(([k]) => k === 'all' || k === f || cnt(k));
  const seg = segs.length > 1 ? `<div class="faseg">${segs.map(([k, l]) => `<button type="button" class="${f === k ? 'on' : ''}" data-act="frf" data-k="${k}">${i(l)}${k === 'all' ? '' : ' ' + cnt(k)}</button>`).join('')}</div>` : '';
  const ring = (n, c, big) => { const p = n < 0 ? 100 : Math.max(8, Math.min(100, 100 - n / 3.65)); return `<span class="faring${big ? ' big' : ''}" style="--c:${c};--p:${p}"><b>${n < 0 ? '!' : n}</b>${n < 0 ? '' : `<small>${i(n === 1 ? fat('day1') : fat('days'))}</small>`}</span>`; };
  const ck = t => t.src === 'task' ? `<button type="button" class="frck fack" data-act="frdone" data-id="${i(t.tid)}" aria-label="✓"></button>` : '';
  const sub = t => [stDate(t.k), t.w].filter(Boolean).join(' · ');
  const row = t => { const n = stDays(t.k), c = FA_C[faGrp(n)];
    return `<div class="frr farow"><button type="button" class="frm fam" data-sg="1" ${t.act || ''}><i class="fadot" style="--c:${c}"></i><span class="fatx"><b>${i(t.t)}</b><small>${i(sub(t))}</small></span><em style="color:${c}">${i(faDays(n))}</em></button>${ck(t)}</div>`; };
  const list = sel ? G[sel] : S;
  let body = '';
  if (!S.length) body = `<div class="dhcard"><p class="dhnone">${i(egt('none'))}</p></div>`;
  else if (!list.length) body = `<div class="dhcard"><p class="dhnone">${i(fat('noneG'))}</p></div>`;
  else {
    const top = list[0], n0 = stDays(top.k);
    body = `<h3 class="fagh odh"><b>${i(sel ? fat(sel) : fat('first'))}</b></h3><div class="frr fahero"><button type="button" class="frm fam" data-sg="1" ${top.act || ''}>${ring(n0, FA_C[faGrp(n0)], 1)}<span class="fatx"><b>${i(top.t)}</b><small>${i((n0 < 0 ? fat('late') + ' · ' : '') + sub(top))}</small></span></button>${ck(top)}</div>`;
    const rest = list.slice(1);
    if (rest.length) {
      if (sel) body += `<h3 class="fagh odh"><b>${i(fat('next'))}</b></h3><div class="dhcard falst">${rest.map(row).join('')}</div>`;
      else ['w', 'b', 's'].forEach(k => { const R2 = rest.filter(t => G[k].includes(t)); if (!R2.length) return;
        const fold = k === 's' && m.frFold && R2.length > 3;
        body += `<h3 class="fagh odh"><b>${i(fat(k))} · ${R2.length}</b>${k === 's' && R2.length > 3 ? `<button type="button" class="fafold" data-act="frfold">${i(m.frFold ? fat('unfold', { n: R2.length }) : fat('fold'))}</button>` : ''}</h3>`
          + (fold ? '' : `<div class="dhcard falst">${R2.map(row).join('')}</div>`); });
    }
  }
  return `<div class="screen dhome frw fa"><div class="sub-hdr"><button class="iconbtn" data-act="odback" aria-label="back">${_('back')}</button><div class="ttl"><h2>${i(stt('a_dl'))}</h2></div><button type="button" class="iconbtn" data-act="go" data-to="mycal" aria-label="${i(egt('cal'))}">${dhi('cal')}</button></div>
 <p class="odin">${i(egt('fIn'))}</p>${S.length ? keys + seg : ''}${body}</div>`;
};
Hooks.act('frg', d => { m.frG = m.frG === d.k ? '' : d.k; v(); });
Hooks.act('frfold', () => { m.frFold = !m.frFold; v(); });
/* dots under the days of the week strip that have a deadline */
Hooks.on('render', () => {
  try {
    if (m.route !== 'dsrok') return; const w = document.querySelector('.screen.frw .sglweek'); if (!w || w.dataset.fa) return; w.dataset.fa = 1;
    const ks = new Set(stDlAll().map(t => t.k));
    w.querySelectorAll('[data-k]').forEach(b => { if (ks.has(b.dataset.k)) b.classList.add('fahas'); });
  } catch (e) { Hooks.err('fadots', e); }
});
Hooks.css('docs-fristen-ampel', `
:root[data-bd] .falst .frr.farow{background:none!important;border:0!important;border-bottom:1px solid rgba(120,130,160,.14)!important;border-radius:0!important;box-shadow:none!important;padding:10px 0!important}
:root[data-bd] .falst .frr.farow:last-child{border-bottom:0!important}
:root[data-bd] .frr.fahero{background:rgba(255,255,255,.94)!important;border:0!important;border-radius:24px!important;padding:14px!important;box-shadow:0 0 0 1px #fff,0 8px 20px rgba(60,90,140,.1)!important}
:root[data-bd="dunkel"] .frr.fahero{background:rgba(255,255,255,.06)!important;box-shadow:0 0 0 1px rgba(255,255,255,.12)!important}
.screen.fa .sglweek{gap:0!important;padding:6px!important;border-radius:24px;background:linear-gradient(165deg,rgba(255,255,255,.88),rgba(255,255,255,.55));box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.45),0 8px 18px rgba(60,100,150,.12);margin-bottom:12px!important}
.screen.fa .sglweek .sglday{position:relative;min-height:0!important;padding:6px 0 8px!important;border-radius:18px!important;background:transparent!important;box-shadow:none!important;border:0!important;color:#1A2030!important}
.screen.fa .sglweek .sglday.on{background:linear-gradient(165deg,#fff,rgba(220,238,252,.95))!important;color:#1F7A47!important;box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(120,180,225,.7),inset 0 2px 0 #fff,inset 0 -4px 8px rgba(90,160,220,.22),0 6px 12px rgba(60,110,170,.2)!important}
.screen.fa .sglweek .sglday.on *{color:#1F7A47!important}
.screen.fa .sglweek .sglday.fahas:after{content:"";position:absolute;left:50%;bottom:3px;width:6px;height:6px;margin-left:-3px;border-radius:3px;background:#E0533C}
.faamp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 10px}
.fak{display:flex;flex-direction:column;align-items:center;gap:1px;padding:12px 4px 10px;border:0;border-radius:22px;font-family:var(--body);color:#1A2030;
 background:linear-gradient(165deg,rgba(255,255,255,.95),rgba(255,255,255,.6) 55%,color-mix(in srgb,var(--c) 14%,rgba(255,255,255,.7)));
 box-shadow:0 0 0 1.5px #fff,0 0 0 3px color-mix(in srgb,var(--c) 35%,#fff),inset 0 2px 0 #fff,0 10px 18px color-mix(in srgb,var(--c) 18%,transparent);transition:transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .16s}
.fak b{font:800 28px/1.1 var(--body);color:var(--c)}.fak span{font:700 13px var(--body)}.fak small{font-size:11px!important;line-height:1.2!important;color:#6A7385}
.fak.on:not(#fx){background:linear-gradient(165deg,rgba(255,255,255,.95),color-mix(in srgb,var(--c) 18%,rgba(255,255,255,.8)))!important;color:#1A2030!important}
.fak.on,.fak:active{transform:translateY(2px) scale(.97);box-shadow:0 0 0 1.5px #fff,0 0 0 3px var(--c),inset 0 4px 10px color-mix(in srgb,var(--c) 30%,transparent)}
.faseg{display:flex;gap:4px;padding:4px;margin:0 0 4px;border-radius:18px;background:rgba(255,255,255,.65)}
.faseg button{flex:1;border:0;background:none;font:700 12.5px var(--body);padding:8px 2px;border-radius:14px;color:#3A4456;white-space:nowrap}
.faseg button.on:not(#fx){background:#fff!important;color:#1F7A47!important;box-shadow:0 2px 6px rgba(0,0,0,.1)}
.fagh{display:flex;justify-content:space-between;align-items:center;margin:14px 6px 6px!important}.fagh b{font:800 12.5px var(--body);letter-spacing:.06em;text-transform:uppercase;color:#3A4456}
.fafold{border:0;background:none;padding:2px 0;font:700 12.5px var(--body);color:#1F5F96}
.fahero{display:flex;align-items:center;gap:8px;padding:14px;border-radius:24px;background:rgba(255,255,255,.94);box-shadow:0 0 0 1px #fff,0 8px 20px rgba(60,90,140,.1)}
.fahero .fam{gap:14px}.fahero .fatx b{font-size:16.5px;white-space:normal}
.fam{flex:1;min-width:0;display:flex;align-items:center;gap:12px;border:0;background:none;padding:0;text-align:left;font-family:var(--body);color:#1A2030}
.fatx{flex:1;min-width:0;display:flex;flex-direction:column}.fatx small{font-size:12.5px!important;line-height:1.3!important}.fatx b{font:700 15px var(--body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fatx small{font-size:12.5px;color:#5B6475}
.falst{padding:2px 14px!important}.farow{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid rgba(120,130,160,.14)}.farow:last-child{border:0}
.fadot{flex:none;width:10px;height:10px;border-radius:5px;background:var(--c);box-shadow:0 0 6px color-mix(in srgb,var(--c) 60%,transparent)}
.fam em{flex:none;font:800 13px var(--body);font-style:normal}
.faring{flex:none;position:relative;width:44px;height:44px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:conic-gradient(var(--c) calc(var(--p)*1%),rgba(140,150,170,.18) 0)}
.faring:before{content:"";position:absolute;inset:4px;border-radius:50%;background:#fff}.faring>*{position:relative}.faring b{font:800 14px/1 var(--body);color:var(--c)}.faring small{font:600 8px/1.1 var(--body)!important;color:#6A7385}
.faring.big{width:66px;height:66px}.faring.big:before{inset:6px}.faring.big b{font-size:24px}.faring.big small{font-size:10px!important}
.fack{flex:none}
.fam>.faring{flex:0 0 44px!important;width:44px!important;height:44px!important;min-width:0!important;padding:0!important;margin:0!important;display:flex!important;flex-direction:column!important}
.fam>.faring.big{flex-basis:66px!important;width:66px!important;height:66px!important}
.fam>.fatx{flex:1 1 auto!important;min-width:0!important}
.fatx b{hyphens:manual!important;-webkit-hyphens:manual!important}
:root[data-bd="dunkel"] .screen.fa .sglweek{background:rgba(255,255,255,.06);box-shadow:0 0 0 1px rgba(150,210,255,.25)}
:root[data-bd="dunkel"] .screen.fa .sglweek .sglday{color:#fff!important}
:root[data-bd="dunkel"] .screen.fa .sglweek .sglday.on{background:rgba(255,255,255,.12)!important;box-shadow:0 0 0 1px rgba(150,210,255,.5),0 0 14px rgba(90,180,255,.35)!important}
:root[data-bd="dunkel"] .screen.fa .sglweek .sglday.on *{color:#6FE0A0!important}
:root[data-bd="dunkel"] .fak{color:#fff;background:linear-gradient(165deg,color-mix(in srgb,var(--c) 30%,rgba(255,255,255,.06)),rgba(12,16,24,.9));box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 60%,#fff),0 0 16px color-mix(in srgb,var(--c) 40%,transparent)}
:root[data-bd="dunkel"] .fak small{color:#9AA3B5}:root[data-bd="dunkel"] .fak.on:not(#fx){background:linear-gradient(165deg,color-mix(in srgb,var(--c) 40%,rgba(255,255,255,.08)),rgba(12,16,24,.9))!important;color:#fff!important;box-shadow:0 0 0 2px var(--c),0 0 26px color-mix(in srgb,var(--c) 70%,transparent),inset 0 4px 12px rgba(0,0,0,.5)}
:root[data-bd="dunkel"] .faseg{background:rgba(255,255,255,.06)}:root[data-bd="dunkel"] .faseg button{color:#C8D2E0}:root[data-bd="dunkel"] .faseg button.on:not(#fx){background:rgba(255,255,255,.14)!important;color:#6FE0A0!important}
:root[data-bd="dunkel"] .fagh b{color:#C8D2E0}:root[data-bd="dunkel"] .fafold{color:#9FD6FF}
:root[data-bd="dunkel"] .fahero{background:rgba(255,255,255,.06);box-shadow:0 0 0 1px rgba(255,255,255,.12)}
:root[data-bd="dunkel"] .fam{color:#fff}:root[data-bd="dunkel"] .fatx small{color:#9AA3B5}:root[data-bd="dunkel"] .faring:before{background:#141C28}
`);
