// v137 – Kontakt kompakt (Eskiz «Новый контакт»): kleiner Kopf, «Visitenkarte» und «Vom iPhone» als zwei Glas-Tasten
// in einer Zeile, Reiter als schmale Leiste, Beschriftung im Feld (eine Zeile pro Feld), Vor- und Nachname nebeneinander,
// seltene Felder (Titel, Vatersname, Abteilung, weitere Telefone, Website, Termine, Wichtigkeit, Quelle, Status) hinter
// «＋ weiteres Feld» – sichtbar bleiben sie, sobald etwas drinsteht. Vorschläge für die Firma aus Ihren Dokumenten,
// Hinweis «gibt es schon» bei gleichem Namen. Beim gespeicherten Kontakt oben: Anrufen · Schreiben · Route · Dokumente,
// darunter die Dokumente dieses Absenders.
const KK_S = {
  more: ['＋ ещё поле: титул, отчество, сайт, отдел …', '＋ weiteres Feld: Titel, Vatersname, Website, Abteilung …', '＋ more fields: title, middle name, website, department …'],
  less: ['− меньше полей', '− weniger Felder', '− fewer fields'], card: ['Визитка', 'Visitenkarte', 'Business card'], vcf: ['Из iPhone', 'Vom iPhone', 'From iPhone'],
  dup: ['Похоже, он уже есть: «%n»', 'Gibt es vielleicht schon: «%n»', 'Might already exist: «%n»'], open: ['Открыть', 'Öffnen', 'Open'],
  call: ['Позвонить', 'Anrufen', 'Call'], write: ['Написать', 'Schreiben', 'Write'], route: ['Маршрут', 'Route', 'Route'], docs: ['Документы', 'Dokumente', 'Documents'],
  from: ['Документы от «%n» · %c', 'Dokumente von «%n» · %c', 'Documents from «%n» · %c'], none: ['нет данных', 'keine Angabe', 'not given'],
};
const kkt = (k, o) => { let s = cv5n(KK_S[k]); if (o) for (const x in o) s = s.split('%' + x).join(o[x]); return s; };
const KK_RARE = ['salut', 'mid', 'web', 'lastC', 'nextC', 'imp', 'src', 'status'];
const KK_G = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', merge: '<path d="M6 4v5a6 6 0 0 0 6 6h0a6 6 0 0 1 6 6M18 4v5a6 6 0 0 1-3 5.2"/>',
};
const kkSv = (k, w) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${KK_G[k]}</svg>`;
let kkAll = false, kkPid = '';
const kkNorm = s => String(s || '').toLowerCase().replace(/\b(gmbh|co\.?|kg|ag|e\.?v\.?|ug|mbh|&)\b/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
function kkDocsOf(p) {
  try { const keys = [p.company, [p.first, p.last].filter(Boolean).join(' '), p.last && p.last.length > 3 ? p.last : ''].map(kkNorm).filter(k => k.length > 2);
    if (!keys.length) return []; return Ke().items.filter(d => !d.del && !d.trash && keys.some(k => { const pa = kkNorm(d.party), ti = kkNorm(d.title); return (pa && (pa.includes(k) || k.includes(pa))) || ti.includes(k); })).sort((a, b) => (b.ts || 0) - (a.ts || 0));
  } catch { return []; }
}
function kkBuild(sc) {
  if (sc.dataset.kk) return; sc.dataset.kk = '1'; sc.classList.add('kk');
  if (kkPid !== m.pid) { kkPid = m.pid; kkAll = false; }
  /* import buttons: one line, two glass keys */
  sc.querySelectorAll('.pcx-imp .insscanbar').forEach((l, j) => { const b = l.querySelector('b'); if (b) b.textContent = j === 0 ? kkt('card') : kkt('vcf'); });
  const F = sc.querySelector('form.xpform'); if (!F) return;
  const row = n => { const inp = F.querySelector(`[name="${n}"]`); return inp && inp.closest('.xprow'); };
  /* first + last side by side */
  const r1 = row('first'), r2 = row('last');
  if (r1 && r2) { const w = document.createElement('div'); w.className = 'kk2'; r1.before(w); w.appendChild(r1); w.appendChild(r2); }
  /* rare fields */
  KK_RARE.forEach(n => { const r = row(n), inp = F.querySelector(`[name="${n}"]`); if (!r || !inp) return;
    const empty = inp.tagName === 'SELECT' ? (n === 'imp' ? inp.value === 'n' || inp.value === '' : n === 'status' ? inp.value === 'active' || !inp.value : !inp.value) : !String(inp.value || '').trim();
    if (empty) r.classList.add('kkrare'); });
  const pcx = F.querySelector('.pcx'); if (pcx) { const dept = pcx.querySelector('[name="dept"]'); const any = (dept && dept.value) || pcx.querySelector('.pcx-l > *'); if (!any) pcx.classList.add('kkrare'); }
  F.querySelectorAll('.xpsep').forEach(s => s.classList.add('kkrare'));
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'kkmore'; btn.dataset.act = 'kkmore'; btn.textContent = kkAll ? kkt('less') : kkt('more');
  const note = F.querySelector('.xpnote'), acts = F.querySelector('.xpacts');
  (note || acts) ? (note || acts).before(btn) : F.appendChild(btn);
  sc.classList.toggle('kkall', kkAll);
  /* company suggestions from your documents and contacts */
  try { const ci = F.querySelector('[name="company"]'); if (ci && !document.getElementById('kkco')) { const set = new Set();
      Ke().items.forEach(d => { if (d.party && d.party.length > 2) set.add(d.party.trim()); }); Va().forEach(c => { if (c.company) set.add(c.company.trim()); });
      const dl = document.createElement('datalist'); dl.id = 'kkco'; dl.innerHTML = [...set].slice(0, 300).map(x => `<option value="${i(x)}">`).join(''); sc.appendChild(dl); }
    if (ci) ci.setAttribute('list', 'kkco'); } catch { }
  /* «gibt es schon» */
  if (m.pid === 'new') { const ban = document.createElement('div'); ban.className = 'kkdup'; ban.hidden = true; (sc.querySelector('.pcx-imp') || F).before(ban);
    const chk = () => { try { const v2 = n => kkNorm((F.querySelector(`[name="${n}"]`) || {}).value); const nm = [v2('first'), v2('last')].filter(Boolean).join(' '), co = v2('company');
        const hit = Va().find(c => c && c.status !== 'deleted' && ((nm.length > 3 && kkNorm([c.first, c.last].join(' ')) === nm) || (co.length > 3 && kkNorm(c.company) === co)));
        if (hit) { ban.innerHTML = `${kkSv('merge', 18)}<span>${i(kkt('dup', { n: [hit.first, hit.last].filter(Boolean).join(' ') || hit.company }))}</span><button type="button" data-act="kkopen" data-id="${i(hit.id)}">${i(kkt('open'))}</button>`; ban.hidden = false; } else ban.hidden = true; } catch { } };
    F.addEventListener('input', chk); }
  /* saved contact: quick keys + documents from this sender */
  else { const p = (() => { try { return ba(m.pid); } catch { return null; } })(); const head = sc.querySelector('.xphead'); if (p && head) {
      const tel = (p.phone || '').replace(/[^\d+]/g, ''), mail = p.email || '', addr = p.addr || '', D = kkDocsOf(p);
      const k = (href, g, l, act) => `<a class="dkk${href || act ? '' : ' off'}" ${href ? `href="${i(href)}"` : ''} ${act || ''}><span>${kkSv(g, 21)}</span><b>${i(l)}</b></a>`;
      const bar = document.createElement('div'); bar.className = 'kkbar';
      bar.innerHTML = k(tel ? 'tel:' + tel : '', 'phone', kkt('call')) + k(mail ? 'mailto:' + mail : '', 'mail', kkt('write')) + k(addr ? 'https://maps.apple.com/?q=' + encodeURIComponent(addr) : '', 'route', kkt('route')) + k('', 'doc', kkt('docs'), D.length ? 'data-act="kkdocs" role="button"' : '');
      head.after(bar);
      if (D.length) { const box = document.createElement('div'); box.className = 'kkdl';
        box.innerHTML = `<h3 class="kksec">${i(kkt('from', { n: p.company || [p.first, p.last].filter(Boolean).join(' '), c: D.length }))}</h3><div class="dhcard kklst">${D.slice(0, 5).map(d => `<button type="button" class="kkrow" data-act="dzopen" data-id="${i(d.id)}"><span class="kkri">${kkSv('doc', 17)}</span><span class="kktx"><b>${i(d.title || '—')}</b><small>${i([d.date || '', d.end ? '→ ' + d.end : ''].filter(Boolean).join(' · ') || ' ')}</small></span><em>›</em></button>`).join('')}</div>`;
        bar.after(box); } } }
}
Hooks.on('render', () => { try { if (m.route !== 'person') return; const sc = document.querySelector('.screen.person'); if (sc) kkBuild(sc); } catch (e) { Hooks.err('kkbuild', e); } });
Hooks.act('kkmore', () => { kkAll = !kkAll; const sc = document.querySelector('.screen.person'); if (sc) { sc.classList.toggle('kkall', kkAll); const b = sc.querySelector('.kkmore'); if (b) b.textContent = kkAll ? kkt('less') : kkt('more'); } });
Hooks.act('kkopen', d => { try { m.pid = d.id; R('person'); } catch (e) { Hooks.err('kkopen', e); } });
Hooks.act('kkdocs', () => { const b = document.querySelector('.kkdl'); b && b.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
Hooks.css('docs-kontakt-kompakt', `
.screen.kk .xphead{gap:14px!important;margin:4px 2px 12px!important;align-items:center!important}
.screen.kk .xpph.big{width:66px!important;height:66px!important;font-size:24px!important}.screen.kk .xpphoto{flex:none}
.screen.kk .xpcam{width:26px!important;height:26px!important;right:-3px!important;bottom:-3px!important}
.screen.kk .xphn{font-size:21px!important;font-weight:800!important;line-height:1.15!important}.screen.kk .xpcb{transform:scale(.88);transform-origin:left center}
.screen.kk .pcx-imp{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 10px!important}
.screen.kk .pcx-imp .pcst:empty{display:none}
.screen.kk .insscanbar{display:flex!important;align-items:center;justify-content:center;gap:8px;min-height:0!important;padding:11px 8px!important;margin:0!important;border:0!important;border-radius:18px!important;
 background:linear-gradient(165deg,rgba(255,255,255,.95),rgba(212,234,252,.72))!important;box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.55),0 6px 12px rgba(60,110,170,.12)!important;transition:transform .16s}
.screen.kk .insscanbar:active{transform:translateY(2px) scale(.96)}
.screen.kk .insscanbar .dzbi{width:auto!important;height:auto!important;background:none!important;box-shadow:none!important;color:#1A2A40!important;border:0!important}
.screen.kk .insscanbar .dzbi svg{width:18px;height:18px}.screen.kk .insscanbar small{display:none!important}.screen.kk .insscanbar b{font:700 14px var(--body)!important;color:#1A2A40}
.screen.kk .xptabs{display:flex!important;gap:3px!important;padding:4px!important;margin:0 0 10px!important;border-radius:18px;background:rgba(255,255,255,.6)}
.screen.kk .xptab{flex:1;min-height:0!important;padding:8px 2px!important;border:0!important;border-radius:14px!important;background:none!important;box-shadow:none!important;font:700 12.5px var(--body)!important;color:#3A4456!important}
.screen.kk .xptab svg{display:none!important}.screen.kk .xptab.on{background:#fff!important;color:#1F7A47!important;box-shadow:0 2px 6px rgba(0,0,0,.1)!important}
.screen.kk form.xpform{padding:4px 14px!important;border-radius:24px;background:rgba(255,255,255,.82);border:1px solid #fff;box-shadow:0 8px 20px rgba(60,90,140,.08)}
.screen.kk .xprow{display:grid!important;grid-template-columns:22px minmax(0,1fr);grid-template-rows:auto auto;column-gap:10px;align-items:center;padding:7px 0!important;margin:0!important;border-bottom:1px solid rgba(120,130,160,.14)}
.screen.kk .xprow .xpl{display:contents!important}
.screen.kk .xprow .xpl>svg{grid-column:1;grid-row:1/3;width:18px;height:18px;color:#2E7A55}
.screen.kk .xprow .xpl>span{grid-column:2;grid-row:1;font:600 11.5px var(--body)!important;color:#6A7385!important;line-height:1.2}
.screen.kk .xprow .xpinp{grid-column:2;grid-row:2;width:100%}
.screen.kk .xprow .field{width:100%;height:auto!important;min-height:0!important;line-height:1.3!important;padding:3px 0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;font:600 16px var(--body)!important;color:var(--ink)}
.screen.kk .xprow .field:focus{outline:none;box-shadow:inset 0 -2px 0 #3A9BF0!important}
.screen.kk .kk2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.screen.kk:not(.kkall) .kkrare{display:none!important}
.screen.kk .kkmore{display:block;width:100%;margin:10px 0;padding:12px 14px;border-radius:16px;text-align:left;font:700 13.5px var(--body);color:#1F5F96;background:rgba(255,255,255,.6);border:1.5px dashed rgba(120,160,200,.5)}
.screen.kk .xpnote textarea{min-height:60px}.screen.kk .xprow textarea.field{min-height:26px!important;height:26px!important;resize:none}.screen.kk .xprow:has(textarea:focus) textarea.field{height:64px!important}
.screen.kk .xpacts{margin-top:10px!important}.screen.kk .xpacts .btn.primary{background:linear-gradient(180deg,#34A866,#1F7A47)!important;border:0!important}
.kkdup[hidden]{display:none!important}.kkdup{display:flex;align-items:center;gap:10px;padding:11px 13px;margin:0 0 10px;border-radius:18px;background:linear-gradient(180deg,#FFF4E6,#FFE9D2);border:1px solid #F5C990;color:#B4561A}
.kkdup span{flex:1;font:700 14px var(--body);color:#1A2030}.kkdup button{border:0;font:800 12.5px var(--body);padding:7px 11px;border-radius:12px;color:#fff;background:#E3963A}
.kkbar{display:flex;justify-content:space-around;padding:12px 6px;margin:0 0 10px;border-radius:24px;background:rgba(255,255,255,.82);border:1px solid #fff;box-shadow:0 8px 20px rgba(60,90,140,.08)}
.kkbar .dkk{text-decoration:none}.kkbar .dkk.off{opacity:.4;pointer-events:none}
.kksec{font:800 12.5px var(--body);letter-spacing:.06em;text-transform:uppercase;margin:6px 6px 6px!important;color:#3A4456}
.kklst{padding:2px 14px!important;margin:0 0 12px!important}.kkrow{display:flex;width:100%;align-items:center;gap:11px;padding:9px 0;border:0;border-bottom:1px solid rgba(120,130,160,.14);background:none;text-align:left;font-family:var(--body);color:var(--ink)}.kkrow:last-child{border:0}
.kkri{flex:none;width:34px;height:34px;display:grid;place-items:center;border-radius:30%;color:#1A2A40;background:linear-gradient(165deg,#fff,#dcecfb);box-shadow:0 0 0 1.5px #fff,0 0 0 2.6px rgba(150,190,225,.6)}
.kktx{flex:1;min-width:0;display:flex;flex-direction:column}.kktx b{font:700 15px var(--body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kktx small{font-size:12.5px!important;color:#5B6475}.kkrow em{font-style:normal;color:#9AA3B5;font-size:20px}
:root[data-bd="dunkel"] .screen.kk .insscanbar{background:rgba(255,255,255,.08)!important;box-shadow:0 0 0 1px rgba(150,210,255,.35),0 0 12px rgba(90,180,255,.2)!important}
:root[data-bd="dunkel"] .screen.kk .insscanbar b,:root[data-bd="dunkel"] .screen.kk .insscanbar .dzbi{color:#EAF6FF!important}
:root[data-bd="dunkel"] .screen.kk .xptabs{background:rgba(255,255,255,.06)}:root[data-bd="dunkel"] .screen.kk .xptab{color:#C8D2E0!important}:root[data-bd="dunkel"] .screen.kk .xptab.on{background:rgba(255,255,255,.14)!important;color:#6FE0A0!important}
:root[data-bd="dunkel"] .screen.kk form.xpform,:root[data-bd="dunkel"] .kkbar{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12);box-shadow:none}
:root[data-bd="dunkel"] .screen.kk .xprow{border-color:rgba(255,255,255,.1)}:root[data-bd="dunkel"] .screen.kk .xprow .xpl>svg{color:#6FE0A0}:root[data-bd="dunkel"] .screen.kk .xprow .xpl>span{color:#9AA3B5!important}
:root[data-bd="dunkel"] .screen.kk .kkmore{background:rgba(255,255,255,.05);color:#9FD6FF;border-color:rgba(150,210,255,.3)}
:root[data-bd="dunkel"] .kksec{color:#C8D2E0}:root[data-bd="dunkel"] .kktx small{color:#9AA3B5!important}
`);
