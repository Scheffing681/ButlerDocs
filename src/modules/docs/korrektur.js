// v125 – Korrekturen nach dem Durchgang mit dem Nutzer:
// 1 «Mehr»: die Zahl an der Ecke des Symbols wird nicht mehr abgeschnitten.
// 2 Vollbild eines Ausweises: die drei Knöpfe oben (↻, Details, ×) sind helle Glas-Knöpfe.
// 3 «Welches Dokument?»: Glas-Kacheln mit Glas-Symbolen statt Emoji, drei Spalten, «Anderes Dokument» als eigene Zeile.
// 4 Ein Arbeitszeugnis wird als Arbeitszeugnis im Bereich «Arbeit» erkannt; Absender ist die Firma im Briefkopf,
//   nicht ein Amt, dessen Wort zufällig im Text steht («Arbeit» in «Arbeitsverhältnis»).
// 5 Start: die Fristen-Karte erscheint nur, wenn in 14 Tagen eine Frist fällig ist; sonst «Zuletzt hinzugefügt».
// 6 Ein Raum pro Bereich: Tabs Überblick · Dokumente · Kontakte · Termine · Aktionen. «Dokumente → Gesundheit» und
//   die Kategorien in «Behörden & Dienste» führen in denselben Raum. Gesundheitskarte, Befunde, Impfpass zählen zu «Gesundheit».
const KZ_S = {
  recent: ['Добавлено последним', 'Zuletzt hinzugefügt', 'Recently added'],
  t_kon: ['Контакты', 'Kontakte', 'Contacts'], t_ter: ['Встречи', 'Termine', 'Appointments'],
  k_none: ['Контактов пока нет: больничная касса, врач, ведомство – добавьте первый.', 'Noch keine Kontakte: Krankenkasse, Arzt, Amt – legen Sie den ersten an.', 'No contacts yet: health insurer, doctor, office – add the first one.'],
  k_add: ['Добавить контакт', 'Kontakt hinzufügen', 'Add contact'],
  ter_h: ['Встречи', 'Termine', 'Appointments'], fri_h: ['Сроки документов', 'Fristen der Dokumente', 'Document deadlines'],
  ter_none: ['Встреч нет.', 'Keine Termine.', 'No appointments.'], ter_add: ['Записать встречу', 'Termin eintragen', 'Add appointment'],
  next: ['Ближайшая встреча', 'Nächster Termin', 'Next appointment'],
  az: ['Отзыв о работе', 'Arbeitszeugnis', 'Job reference'],
};
const kzt = (k, o) => { let s = cv5n(KZ_S[k] || [k]); if (o) for (const p in o) s = s.split('%' + p).join(o[p]); return s; };

/* ---------- 4 Arbeitszeugnis ---------- */
function kzIsAZ(t) {
  t = String(t || ''); if (!/zeugnis/i.test(t)) return false;
  if (/arbeitszeugnis|zwischenzeugnis/i.test(t)) return true;
  return /arbeitsverh(?:ä|ae)ltnis|bei uns .{0,80}(?:eingestellt|besch(?:ä|ae)ftigt|t(?:ä|ae)tig)|aufgabenbereich|zu unserer (?:vollsten )?zufriedenheit|scheidet .{0,40}aus/i.test(t);
}
function kzFirm(t) {
  const m2 = String(t || '').match(/([A-ZÄÖÜ][\wÄÖÜäöüß.\-]*(?:[ \-][A-ZÄÖÜ&][\wÄÖÜäöüß.\-]*){0,3}\s+(?:GmbH(?:\s*&\s*Co\.?\s*KG)?|AG|KG|SE|e\.\s?V\.|OHG|UG))/);
  return m2 ? m2[1].replace(/\s+/g, ' ').trim() : '';
}
const KZ_AZ_DT = ['diploma', 'school', 'cert', 'free', 'other', ''];
async function kzFixAZ(d, txt) {
  try {
    if (!d || d.kzAZ || d.zl && d.zl !== 'bild' || !KZ_AZ_DT.includes(d.dtype || '')) return false;
    let t = txt || ''; if (!t) { try { t = (Fa.text && Fa.text[d.id]) || ''; } catch { } }
    if (!t) { try { const r = await fl('dtext', d.id); t = r && r.t || ''; } catch { } }
    if (!t || !kzIsAZ(t)) return false;
    const old = [d.title, d.dtype ? Ye('t_' + d.dtype) : ''];
    const dflt = !d.title || old.slice(1).includes(d.title) || /diplom|hochschul|schulzeugnis|^zeugnis$|anderes dokument/i.test(d.title);
    d.dtype = 'work'; d.dcat = 'work'; d.zl = 'arb'; d.kzAZ = 1;
    if (dflt) d.title = kzt('az');
    const f = kzFirm(t); if (f && !d.party) d.party = f;
    if (d.bsvL && d.bsvL.it && !d.bsvL.man) { const it = typeof bsvGet === 'function' && bsvGet(d.bsvL.it); if (it && /agentur|arbeit/i.test(it.n || '')) delete d.bsvL; }
    d.ts2 = Date.now(); $(); return true;
  } catch (e) { Hooks.err('kzaz', e); return false; }
}
try { if (Array.isArray(ZL_RX)) ZL_RX.unshift(['arb', { test: t => /arbeitszeugnis|zwischenzeugnis/i.test(String(t || '')) }]); } catch { }
// Gesundheitskarte, Befund, Impfpass, Organspende → «Gesundheit»; ein erkanntes Arbeitszeugnis → «Arbeit»
try {
  const _kzA = zlArea;
  zlArea = function (d) { if (d && !d.zl) { if (['hcard', 'medical', 'vaccine', 'donor'].includes(d.dtype)) return 'ges'; if (d.kzAZ) return 'arb'; } return _kzA.apply(this, arguments); };
} catch (e) { Hooks.err('kzarea', e); }
let kzScanAt = 0;
Hooks.on('render', () => {
  try {
    if (m.route === 'bdoc' && m.bdid) { const d = Ke().items.find(z => z.id === m.bdid); if (d && !d.kzChk) { d.kzChk = 1; kzFixAZ(d).then(ok => ok && v()); } return; }
    if (Date.now() - kzScanAt < 60000) return; kzScanAt = Date.now();
    setTimeout(async () => { let n = 0; for (const d of zlDocs()) { if (d.kzChk || !KZ_AZ_DT.includes(d.dtype || '')) continue; d.kzChk = 1; if (await kzFixAZ(d)) n++; } if (n) v(); }, 1500);
  } catch (e) { Hooks.err('kzscan', e); }
});

/* ---------- 3 «Welches Dokument?» – Glas-Symbole ---------- */
if (typeof IKN_G === 'object') Object.assign(IKN_G, {
  kzpass: '<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
  kzcard: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
  kzring: '<circle cx="12" cy="14" r="6"/><path d="M9 5l3-2 3 2-3 3z"/>',
  kzscroll: '<path d="M7 4h10v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h10"/><path d="M9 8h6M9 12h5"/>',
  kzschool: '<path d="M3 10l9-5 9 5-9 5z"/><path d="M7 12v4c3 2 7 2 10 0v-4"/>',
  kzaward: '<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>',
});
const KZ_TI = {
  passport: ['kzpass', '#2F5DA8'], intpass: ['kzpass', '#2F5DA8'], id: ['id', '#3C7BC4'], license: ['car', '#C0413F'], hcard: ['kzcard', '#2E8A5E'],
  residence: ['amt', '#5A6B80'], birth: ['kzscroll', '#B8862E'], marriage: ['kzring', '#B5527E'], school: ['kzschool', '#C9741E'], diploma: ['cap', '#7B5BB5'],
  free: ['doc', '#6B7A8C'], w_ctr: ['pen', '#7A5A3A'], w_pay: ['euro', '#2E8A5E'], w_zeug: ['kzaward', '#C9741E'], w_besch: ['doc', '#3C7BC4'], w_au: ['heart', '#C0413F'], w_kdg: ['mail', '#5A6B80'],
};
const KZ_PAL = ['#3C7BC4', '#2E8A5E', '#C9741E', '#7B5BB5', '#C0413F', '#3F9FA3', '#B8862E', '#5A6B80'];
function kzTiles(root) {
  (root || document).querySelectorAll('.st7tiles:not(.kzt)').forEach(g => {
    if (g.classList.contains('who')) return; g.classList.add('kzt');
    [...g.querySelectorAll('button[data-t]')].forEach((b, j) => {
      const sp = b.querySelector(':scope>span'); if (!sp || sp.classList.contains('ddf')) return;
      const k = b.dataset.t, d = KZ_TI[k] || ['doc', KZ_PAL[j % KZ_PAL.length]];
      const w = document.createElement('span'); w.innerHTML = iknF(d[0], d[1]); sp.replaceWith(w.firstChild);
      if (k === 'free') { b.classList.add('kzfree'); g.appendChild(b); }
    });
  });
}
new MutationObserver(ms => { for (const x of ms) for (const n of x.addedNodes) if (n.nodeType === 1 && (n.matches('.st7tiles') || n.querySelector('.st7tiles'))) { kzTiles(n.parentNode || n); return; } })
  .observe(document.documentElement, { childList: true, subtree: true });

/* ---------- 5 Start: Fristen nur einmal ---------- */
function kzRecentCard() {
  let D = []; try { D = zlDocs().filter(d => d.title).sort((a, b) => (b.ts || 0) - (a.ts || 0)); } catch { }
  const d = D[0]; if (!d) return '';
  let dt = ''; try { dt = new Date(d.ts || Date.now()).toLocaleDateString(he(), { day: 'numeric', month: 'short' }); } catch { }
  const sub = [d.party || d.sender || '', dt].filter(Boolean).join(' · ');
  return `<button type="button" class="snw b kzrec" data-act="dzopen" data-id="${i(d.id)}"><span class="snwi">${iknF('doc', '#3C7BC4', 's')}</span><small class="kzey">${i(kzt('recent'))}</small><b>${i(d.title)}</b><small>${i(sub)}</small></button>`;
}
Hooks.on('screen', h => {
  try {
    if (typeof h !== 'string' || m.route !== 'home' || !h.includes('class="snwk"') || h.includes('kzrec') || h.includes('data-kz="1"')) return h;
    h = h.replace(/<button type="button" class="snw v gkeing"[\s\S]*?<\/button>/, '').replace(/<button type="button" class="snw v" data-act="go" data-to="eing">[\s\S]*?<\/button>/, '');
    let soon = 0; try { soon = stDlAll().filter(t => t && t.k && stDays(t.k) <= 14).length; } catch { }
    const re = /<button type="button" class="snw o"[\s\S]*?<\/button>/;
    if (soon) return h.replace('class="snw o"', 'class="snw o kzdue" data-kz="1"');
    const c = kzRecentCard();
    return re.test(h) ? h.replace(re, c) : h;
  } catch (e) { Hooks.err('kzstart', e); return h; }
});

/* ---------- 6 Ein Raum pro Bereich ---------- */
const KZ_ZB = { ges: 'ges', arb: 'arb', fin: 'fin', steu: 'fin', fz: 'auto', immo: 'wohn', vers: 'vers', bild: 'bild', beh: 'stadt', vtr: 'recht' };
const KZ_BZ = { ges: 'ges', arb: 'arb', fin: 'fin', auto: 'fz', wohn: 'immo', vers: 'vers', bild: 'bild', stadt: 'beh', recht: 'vtr' };
try { Object.assign(RM_S, { t_kon: KZ_S.t_kon, t_ter: KZ_S.t_ter }); RM_TABS.splice(0, RM_TABS.length, 'ueb', 'dok', 'kon', 'ter', 'akt'); } catch (e) { Hooks.err('kzrm', e); }
const kzItems = k => { const b = KZ_ZB[k]; try { return b && typeof bkxItems === 'function' ? bkxItems(b) : []; } catch { return []; } };
const kzTerms = k => { const ids = new Set(kzItems(k).map(x => x.id)); try { return bsvTs().filter(t => ids.has(t.it)).sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || String(a.date).localeCompare(String(b.date))); } catch { return []; } };
const kzTRow = (t, c) => { const it = (typeof bsvGet === 'function' && bsvGet(t.it)) || {}; let w = ''; try { w = bsvDt(t.date, t.time); } catch { w = t.date || ''; }
  return `<button type="button" class="odr bkxr${t.done ? ' bkxdone' : ''}" data-act="bsvtopen" data-id="${i(t.id)}">${iknF('cal', c, 's')}<span><b>${i(t.what || it.n || '—')}</b><small>${i(w)}${it.n && t.what ? ' · ' + i(it.n) : ''}</small></span>${dhi('chev', 'sm')}</button>`; };
try {
  const _kzP = rmPanel;
  rmPanel = function (k) {
    const col = zlA(k)[2];
    if (rmTab === 'kon') {
      const its = kzItems(k);
      return (its.length ? `<div class="dhcard odl kzkon">${its.map(bsvRow).join('')}</div>` : `<div class="dhcard"><p class="dhnone">${i(kzt('k_none'))}</p></div>`)
        + `<button type="button" class="kzadd" data-act="kzkadd" data-k="${i(k)}">＋ ${i(kzt('k_add'))}</button>`;
    }
    if (rmTab === 'ter') {
      const T2 = kzTerms(k), sv = rmTab; rmTab = 'fri'; let F = ''; try { F = _kzP(k); } catch { } rmTab = sv;
      return `<div class="rmh"><h3>${i(kzt('ter_h'))}</h3></div>` + (T2.length ? `<div class="dhcard odl">${T2.map(t => kzTRow(t, col)).join('')}</div>` : `<div class="dhcard"><p class="dhnone">${i(kzt('ter_none'))}</p></div>`)
        + (kzItems(k).length ? `<button type="button" class="kzadd" data-act="kztadd" data-k="${i(k)}">＋ ${i(kzt('ter_add'))}</button>` : '')
        + `<div class="rmh"><h3>${i(kzt('fri_h'))}</h3></div>` + F;
    }
    let h = _kzP(k);
    if (rmTab === 'ueb') { const t = kzTerms(k).find(x => !x.done && (typeof bsvDays !== 'function' || bsvDays(x.date) >= 0)); if (t) h = h.replace('<div class="rmstats">', `<div class="kznext"><small class="kzey">${i(kzt('next'))}</small>${kzTRow(t, col)}</div><div class="rmstats">`); }
    return h;
  };
} catch (e) { Hooks.err('kzpanel', e); }
Hooks.act('kzkadd', d => { try { const b = KZ_ZB[d.k]; if (b) bkxSel = b; L.bsvcat ? L.bsvcat({}) : R('bsv'); } catch (e) { Hooks.err('kzkadd', e); } });
Hooks.act('kztadd', d => { try { const its = kzItems(d.k); if (its.length === 1) return bsvTNew(its[0].id); if (its.length) { bkxSel = KZ_ZB[d.k]; L.bkxterm(); } } catch (e) { Hooks.err('kztadd', e); } });
const kzRoom = (k, tab) => { if (zlSel !== k) { try { zlQ = ''; zlF = 'all'; zlSort = 'new'; } catch { } } zlSel = k; try { zlT = 'doc'; } catch { } rmK = k; rmTab = tab || 'ueb'; R('zla'); };
// Behörden & Dienste → Kategorie: in den Raum des Bereichs, Tab «Kontakte»
try { const _bk = L.bkxkat; L.bkxkat = function (d) { const z = KZ_BZ[d && d.k]; if (z) { try { bkxSel = d.k; } catch { } return kzRoom(z, 'kon'); } return _bk.apply(this, arguments); }; L.bkxkat.__bh = 1; } catch (e) { Hooks.err('kzbk', e); }
// Dokumente → Gesundheit: in den Raum «Gesundheit»
try { const _dc = L.dccat; L.dccat = function (d) { if (d && d.v === 'med') return kzRoom('ges', 'ueb'); return _dc.apply(this, arguments); }; } catch (e) { Hooks.err('kzdc', e); }

Hooks.css('docs-korrektur', `
.screen.brall .dhgrid.brg>.brt:not(#kzx){overflow:visible!important}
.screen.brall .dhgrid.brg>.brt>:not(.ddf):not(b):not(small):not(#kzx){top:-7px!important;left:calc(50% + 16px)!important;min-width:22px!important;height:22px!important;border:2px solid #fff!important;z-index:2}
:root[data-bd="dunkel"] .screen.brall .dhgrid.brg>.brt>:not(.ddf):not(b):not(small):not(#kzx){border-color:#1A2420!important}
.st7top button:not(#kzx){background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(222,229,236,.88))!important;color:#1E2A36!important;border:1px solid rgba(255,255,255,.95)!important;box-shadow:inset 0 1px 0 #fff,0 6px 16px rgba(0,0,0,.45)!important;font-weight:600!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.st7bot button:not(#kzx){background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(222,229,236,.88))!important;color:#1E2A36!important;border:1px solid rgba(255,255,255,.95)!important}
.st7tiles.kzt{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}
.st7tiles.kzt button:not(#kzx){flex-direction:column;justify-content:flex-start;gap:8px;padding:14px 4px 12px!important;border-radius:20px!important;text-align:center!important;
 background:rgba(255,255,255,.6)!important;border:1px solid rgba(255,255,255,.9)!important;box-shadow:inset 0 1px 0 #fff,0 3px 10px rgba(30,50,80,.08)!important}
.st7tiles.kzt button .ddf{width:46px!important;height:46px!important;border-radius:15px!important;margin:0!important;flex:none}.st7tiles.kzt button .ddf svg{width:23px!important;height:23px!important}
.st7tiles.kzt button b{font-size:12px!important;font-weight:600!important;line-height:1.2!important;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere}
.st7tiles.kzt button.kzfree:not(#kzx){grid-column:1/-1;flex-direction:row;justify-content:flex-start;padding:10px 14px!important;text-align:left!important}
.st7tiles.kzt button.kzfree .ddf{width:40px!important;height:40px!important}.st7tiles.kzt button.kzfree b{font-size:14px!important}
:root[data-bd="dunkel"] .st7tiles.kzt button:not(#kzx){background:rgba(255,255,255,.07)!important;border-color:rgba(255,255,255,.16)!important;box-shadow:none!important}
.kzey{display:block;font-size:10.5px!important;font-weight:800!important;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)!important;margin-bottom:-2px}
.screen.sgs .snwk .snw.kzrec b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.screen.sgs .snwk .snw.kzdue{box-shadow:0 0 0 2px #F0A070,0 10px 24px rgba(200,90,30,.18)!important}
.kreg .krc{color:#3A5C8C}
.kzadd{display:block;width:100%;min-height:48px;border-radius:20px;border:1.5px dashed var(--bd-edge,var(--line));background:var(--bd-glass,transparent);color:var(--ink);font:600 14px var(--body);cursor:pointer}
.kznext{display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:22px;background:var(--bd-glass,var(--surface));border:1px solid var(--bd-edge,var(--line))}
.kznext .odr{border:0!important;background:none!important;padding:4px 0!important}
.rmst span{hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important;word-break:normal!important;font-size:11px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rmtabs button{padding:0 8px!important;font-size:13px!important}
`);
try { window.__kz = { fix: (d, t) => kzFixAZ(d, t), isAZ: kzIsAZ, area: d => zlArea(d), parse: t => bsvParse(t), firm: kzFirm }; } catch { }
