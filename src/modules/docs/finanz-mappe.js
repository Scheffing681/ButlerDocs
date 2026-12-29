// v141 – Eine «Finanzen», Versicherungen mit ihren Verträgen.
// • Die Mappe «Finanzen» (Dokumente) ist jetzt die einzige Finanzen: Reiter Überblick · Verträge · Dokumente · Steuer ·
//   Ausgaben. Verträge/Steuer/Ausgaben sind die bisherigen Finanzen-Seiten (Route fzm), sie tragen dieselbe Reiterleiste.
//   Die Kachel «Finanzen» in «Alle Bereiche» öffnet diese Mappe.
// • Die Mappe «Versicherungen» zeigt die Versicherungsverträge: Summe pro Monat/Jahr, Jahresübersicht nach Art,
//   «doppelt?»-Hinweis, je Vertrag «✓ Police» oder «Police fehlt · scannen» (der nächste Scan gehört zu diesem Vertrag).
// • «＋» in diesen Mappen: zuerst «Neue Versicherung» / «Neuer Vertrag».
// • Mappen-Kacheln zeigen neben «N Dok.» auch «N Verträge».
// • Im Vertrag (Übersicht): «Lohnt sich ein Wechsel?» – seit wann, bisher bezahlt, Beitrag seit Beginn, kündbar bis,
//   Erinnerung 8 Wochen vorher, Kündigung vorbereiten. Keine erfundenen Marktpreise.
const FV_S = {
  vtr: ['Договоры', 'Verträge', 'Contracts'], stm: ['Налоги', 'Steuer', 'Tax'], aus: ['Расходы', 'Ausgaben', 'Spending'],
  ueb: ['Обзор', 'Überblick', 'Overview'], dok: ['Документы', 'Dokumente', 'Documents'],
  nV: ['%n договоров', '%n Verträge', '%n contracts'], nV1: ['1 договор', '1 Vertrag', '1 contract'],
  insT: ['Страховки всего', 'Versicherungen gesamt', 'Insurance in total'], perM: ['≈ %a / мес.', '≈ %a / Monat', '≈ %a / month'], perY: ['%a в год', '%a im Jahr', '%a a year'],
  next: ['ближайший срок %d', 'nächste Frist %d', 'next deadline %d'],
  pol: ['✓ Полис · %n док.', '✓ Police · %n Dok.', '✓ Policy · %n doc.'], polNo: ['Полиса нет · сканировать', 'Police fehlt · scannen', 'Policy missing · scan'],
  polMiss: ['Полиса нет у %n из %m', 'Police fehlt bei %n von %m', 'Policy missing for %n of %m'], polAll: ['Все полисы на месте', 'Alle Policen vorhanden', 'All policies present'],
  year: ['За год по видам', 'Im Jahr nach Art', 'Per year by type'],
  dbl: ['%k: %n договора – застраховано дважды? Проверьте.', '%k: %n Verträge – doppelt versichert? Bitte prüfen.', '%k: %n contracts – insured twice? Please check.'],
  kb: ['расторгнуть до %d', 'kündbar bis %d', 'cancel by %d'], since: ['с %y', 'seit %y', 'since %y'],
  newI: ['Новая страховка', 'Neue Versicherung', 'New insurance'], newV: ['Новый договор', 'Neuer Vertrag', 'New contract'],
  newS: ['Фирма, вид, взнос, начало, срок расторжения', 'Firma, Art, Beitrag, Beginn, Kündigungsfrist', 'Company, type, premium, start, notice'],
  addI: ['＋ Новая страховка', '＋ Neue Versicherung', '＋ New insurance'], addV: ['＋ Договор или подписка', '＋ Vertrag oder Abo', '＋ Contract or subscription'],
  noneI: ['Страховок пока нет. Нажмите «＋ Новая страховка».', 'Noch keine Versicherungen. Tippen Sie auf „＋ Neue Versicherung“.', 'No insurance yet. Tap “＋ New insurance”.'],
  scanFor: ['Сканируйте полис «%n» – он сразу прикрепится к договору.', 'Scannen Sie die Police von „%n“ – sie wird gleich dem Vertrag zugeordnet.', 'Scan the policy of “%n” – it will be attached to the contract.'],
  attached: ['Прикреплено к «%n»', 'Dem Vertrag „%n“ zugeordnet', 'Attached to “%n”'],
  fixT: ['Постоянные расходы', 'Feste Kosten', 'Fixed costs'], insR: ['Страховки', 'Versicherungen', 'Insurance'], ctrR: ['Все договоры', 'Alle Verträge', 'All contracts'],
  insRs: ['%n договоров · %p', '%n Verträge · %p', '%n contracts · %p'],
  chkT: ['Можно дешевле?', 'Lohnt sich ein Wechsel?', 'Worth switching?'],
  chkSince: ['С %y у «%n» · уплачено ≈ %a', 'Seit %y bei „%n“ · bisher ≈ %a bezahlt', 'With “%n” since %y · paid ≈ %a so far'],
  chkUp: ['Взнос вырос на %p % с начала договора', 'Beitrag seit Beginn um %p % gestiegen', 'Premium up %p % since the start'],
  chkKb: ['Сменить можно: расторгнуть до %d (ещё %k дн.)', 'Wechsel möglich: kündigen bis %d (noch %k Tage)', 'You can switch: cancel by %d (%k days left)'],
  chkNoKb: ['Срок расторжения не указан – добавьте его в «Изменить».', 'Kündigungsfrist fehlt – bitte unter „Bearbeiten“ eintragen.', 'Notice period missing – add it under “Edit”.'],
  chkTip: ['Совет: за 2–3 месяца до срока сравните 2–3 предложения (например, Stiftung Warentest, Verbraucherzentrale). Решаете Вы.', 'Tipp: 2–3 Monate vor der Frist 2–3 Angebote vergleichen (z. B. Stiftung Warentest, Verbraucherzentrale). Sie entscheiden.', 'Tip: compare 2–3 offers 2–3 months before the deadline (e.g. Stiftung Warentest, Verbraucherzentrale). You decide.'],
  chkDbl: ['Внимание: «%k» есть ещё у %o – возможно, двойная страховка.', 'Achtung: „%k“ auch bei %o – vielleicht doppelt versichert.', 'Note: “%k” also with %o – maybe insured twice.'],
  rem: ['Напомнить за 8 недель', 'Erinnern 8 Wochen vorher', 'Remind 8 weeks before'], remOk: ['Задача добавлена на %d', 'Aufgabe für %d angelegt', 'Task added for %d'],
  remT: ['%n: сравнить предложения – расторгнуть до %d', '%n: Angebote vergleichen – kündbar bis %d', '%n: compare offers – cancel by %d'],
  prep: ['Подготовить расторжение', 'Kündigung vorbereiten', 'Prepare cancellation'],
};
const fvt = (k, o) => { let s = cv5n(FV_S[k] || [k]); if (o) for (const p in o) s = s.split('%' + p).join(o[p]); return s; };
const FV_K = { vers: 1, fin: 1 };
const fvIns = () => { try { return vaContracts().filter(e => String(e.cat || '').startsWith('ins_')); } catch { return []; } };
const fvAll = () => { try { return vaContracts(); } catch { return []; } };
const fvPol = e => { try { return akLinked(e.id).length; } catch { return 0; } };
const fvKb = e => { try { return uc(e); } catch { return null; } };
const fvNm = e => e.co || e.title || '—';
const fvShort = e => { const n = fvNm(e); return n.replace(/\s+(Deutschland|Versicherungs?-?(AG|gruppe)?|Versicherung|AG|GmbH.*|SE|VVaG|a\.G\.)(\s.*)?$/i, '').trim() || n; };
const fvCat = e => { try { return ve('c_' + e.cat); } catch { return e.cat || ''; } };
const fvN = n => n === 1 ? fvt('nV1') : fvt('nV', { n });
const fvDays = d => Math.round((new Date(d + 'T12:00:00') - new Date(vaIso(0) + 'T12:00:00')) / 864e5);
function fvDbl(L) { const by = {}; L.forEach(e => { if (e.cat && e.cat !== 'ins_other') (by[e.cat] = by[e.cat] || []).push(e); }); return Object.values(by).filter(x => x.length > 1); }

/* ---------- tabs in the folder ---------- */
function fvTabBtn(k, on) { return `<button type="button" role="tab" aria-selected="${on}" class="${on ? 'on' : ''} fvtb" data-act="fvtab" data-k="${k}">${i(fvt(k))}${k === 'vtr' ? ` <small>${(zlSel === 'vers' ? fvIns() : fvAll()).length}</small>` : ''}</button>`; }
function fvRow(e) {
  const p = fvPol(e), kb = fvKb(e), mo = vaMo(e);
  const sub = [fvCat(e), kb ? fvt('kb', { d: vaDate(kb) }) : e.start ? fvt('since', { y: String(e.start).slice(0, 4) }) : ''].filter(Boolean).join(' · ');
  return `<div class="fvrow"><button type="button" class="fvmain" data-act="insopen" data-id="${i(e.id)}"><span class="vaic">${vaIcon(e)}</span><span class="fvtx"><b>${i(fvShort(e))}</b><small>${i(sub)}</small></span><em>${mo ? i(vaEur(mo)) : '–'}</em></button>
 ${p ? `<span class="fvtag ok">${i(fvt('pol', { n: p }))}</span>` : `<button type="button" class="fvtag miss" data-act="fvscan" data-id="${i(e.id)}">${i(fvt('polNo'))}</button>`}</div>`;
}
function fvInsHero(L) {
  const tot = L.reduce((a, e) => a + vaMo(e), 0), ks = L.map(fvKb).filter(Boolean).sort();
  return `<div class="fvhero ins"><small>${i(fvt('insT'))}</small><b>${i(fvt('perM', { a: vaEur(tot) }))}</b><small>${i(fvt('perY', { a: vaEur(tot * 12) }))}</small>
 <div class="fvchips"><span>${i(fvN(L.length))}</span>${ks[0] ? `<span>${i(fvt('next', { d: vaDate(ks[0]) }))}</span>` : ''}</div></div>`;
}
function fvDblHtml(L) { return fvDbl(L).map(x => `<div class="vawarn">🔁 ${i(fvt('dbl', { k: fvCat(x[0]), n: x.length }))}</div>`).join(''); }
function fvVersUeb() {
  const L = fvIns(); if (!L.length) return '';
  const miss = L.filter(e => !fvPol(e)).length, by = {};
  L.forEach(e => { const c = fvCat(e) || '—'; by[c] = (by[c] || 0) + vaMo(e) * 12; });
  const Y = Object.entries(by).sort((a, b) => b[1] - a[1]), mx = Math.max(1, ...Y.map(x => x[1]));
  return fvInsHero(L) + fvDblHtml(L)
    + `<button type="button" class="fvlink" data-act="fvtab" data-k="vtr"><span class="vaic">🛡</span><span class="fvtx"><b>${i(fvt('vtr'))} · ${L.length}</b><small class="${miss ? 'w' : ''}">${i(miss ? fvt('polMiss', { n: miss, m: L.length }) : fvt('polAll'))}</small></span><em>›</em></button>`
    + `<div class="fvyear"><h3>${i(fvt('year'))}</h3>${Y.map(([c, a]) => `<div><span>${i(c)}</span><i style="width:${Math.max(6, Math.round(a / mx * 100))}%"></i><b>${i(vaEur(a))}</b></div>`).join('')}</div>`;
}
function fvFinUeb() {
  const A = fvAll(); if (!A.length) return '';
  const I = fvIns(), tot = A.reduce((a, e) => a + vaMo(e), 0), miss = I.filter(e => !fvPol(e)).length;
  return `<div class="fvhero"><small>${i(fvt('fixT'))}</small><b>${i(fvt('perM', { a: vaEur(tot) }).replace('≈ ', ''))}</b><small>${i(fvt('perY', { a: vaEur(tot * 12) }))}</small><div class="fvchips"><span>${i(fvN(A.length))}</span></div></div>`
    + `<div class="fvlinks"><button type="button" class="fvlink" data-act="fvtab" data-k="vtr"><span class="vaic">📄</span><span class="fvtx"><b>${i(fvt('ctrR'))} · ${A.length}</b><small>${i(fvt('perM', { a: vaEur(tot) }))}</small></span><em>›</em></button>`
    + (I.length ? `<button type="button" class="fvlink" data-act="zlopen" data-k="vers"><span class="vaic">🛡</span><span class="fvtx"><b>${i(fvt('insR'))} · ${I.length}</b><small class="${miss ? 'w' : ''}">${i(miss ? fvt('polMiss', { n: miss, m: I.length }) : fvt('polAll'))}</small></span><em>›</em></button>` : '') + `</div>`;
}
function fvVersVtr() {
  const L = fvIns().sort((a, b) => vaMo(b) - vaMo(a));
  return (L.length ? fvInsHero(L) + fvDblHtml(L) + `<div class="vacard fvlist">${L.map(fvRow).join('')}</div>` : `<div class="vacard"><p class="dhnone">${i(fvt('noneI'))}</p></div>`)
    + `<button type="button" class="vaadd" data-act="fvnew" data-k="vers">${i(fvt('addI'))}</button>`;
}
Hooks.on('screen', h => {
  try {
    if (typeof h !== 'string' || m.route !== 'zla' || !FV_K[zlSel] || !h.includes('class="rmtabs"')) return h;
    const k = zlSel, tab = typeof rmTab === 'string' ? rmTab : 'ueb';
    /* extra tabs: Verträge after Überblick; in «Finanzen» also Steuer and Ausgaben after Dokumente */
    h = h.replace(/(<div class="rmtabs"[^>]*>)([\s\S]*?data-k="ueb"[^>]*>[\s\S]*?<\/button>)/, (s0, a, b) => a + b + fvTabBtn('vtr', tab === 'vtr'));
    if (k === 'fin') h = h.replace(/(data-act="rmtab" data-k="dok"[^>]*>[\s\S]*?<\/button>)/, s0 => s0 + fvTabBtn('stm', false) + fvTabBtn('aus', false));
    const a = h.indexOf('<div class="rmpan">'); if (a < 0) return h;
    if (tab === 'vtr' && k === 'vers') { const z = h.indexOf('<button type="button" class="zlfab"'); return h.slice(0, a) + `<div class="rmpan">${fvVersVtr()}</div>` + (z > 0 ? h.slice(z) : '</div>'); }
    if (tab === 'ueb') { const add = k === 'vers' ? fvVersUeb() : fvFinUeb(); if (add) h = h.slice(0, a) + `<div class="rmpan"><div class="fvueb">${add}</div>` + h.slice(a + '<div class="rmpan">'.length); }
    return h;
  } catch (e) { Hooks.err('fvzla', e); return h; }
});
/* the Finanzen pages (fzm) carry the same tab bar */
Hooks.on('screen', h => {
  try {
    if (typeof h !== 'string' || m.route !== 'fzm' || (typeof fzCat !== 'undefined' && fzCat)) return h;
    const t = fzD().tab === 'kost' ? 'vtr' : fzD().tab === 'aus' ? 'aus' : 'stm';
    const bar = `<div class="rmtabs fvbar" role="tablist">${['ueb', 'vtr', 'dok', 'stm', 'aus'].map(k => `<button type="button" role="tab" aria-selected="${t === k}" class="${t === k ? 'on' : ''}" data-act="fvtab" data-k="${k}" data-f="1">${i(fvt(k))}</button>`).join('')}</div>`;
    return h.replace(/<div class="fztabs[^"]*">[\s\S]*?<\/div>/, bar);
  } catch (e) { Hooks.err('fvfzm', e); return h; }
});
Hooks.act('fvtab', d => {
  try {
    const k = d.k, inF = m.route === 'fzm' || d.f;
    if (inF && (k === 'ueb' || k === 'dok')) { zlSel = 'fin'; rmK = 'fin'; rmTab = k; try { zlT = 'doc'; } catch { } R('zla', void 0, !0); return; }
    if ((zlSel === 'fin' || inF) && (k === 'vtr' || k === 'stm' || k === 'aus')) { fzD().tab = k === 'vtr' ? 'kost' : k; $(); if (m.route === 'fzm') v(); else R('fzm', void 0, !0); window.scrollTo && window.scrollTo(0, 0); const s1 = document.querySelector('.screen'); s1 && (s1.scrollTop = 0); return; }
    rmTab = k; v(); const sc = document.querySelector('.screen'); sc && (sc.scrollTop = 0);
  } catch (e) { Hooks.err('fvtab', e); }
});
/* «Alle Bereiche»: the tile «Finanzen» opens the one Finanzen folder; folder tiles show their contracts */
Hooks.on('render', () => {
  try {
    document.querySelectorAll('.brt[data-to="fzm"]').forEach(b => { b.dataset.act = 'zlopen'; b.dataset.k = 'fin'; delete b.dataset.to; });
    document.querySelectorAll('[data-act="zlopen"][data-k="vers"],[data-act="zlopen"][data-k="fin"]').forEach(b => {
      if (b.querySelector('.fvn') || b.classList.contains('fvlink') || !b.querySelector('b')) return; const n = (b.dataset.k === 'vers' ? fvIns() : fvAll()).length; if (!n) return;
      const s = document.createElement('small'); s.className = 'fvn'; s.textContent = fvN(n); const last = b.querySelector('small,em:last-of-type'); (last || b.querySelector('b')).insertAdjacentElement(last ? 'beforebegin' : 'afterend', s);
    });
  } catch (e) { Hooks.err('fvtile', e); }
});
/* «＋» in the folder: first «Neue Versicherung» / «Neuer Vertrag» */
document.addEventListener('click', e => {
  try {
    if (!e.target.closest || !e.target.closest('[data-act="zladd"]') || !zlSel) return; const k = zlSel; /* v143: in every folder */
    setTimeout(() => { const sh = [...document.querySelectorAll('.dtsheet .odl')].pop(); if (!sh || sh.querySelector('.fvnewb')) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'odr zlr fvnewb'; b.dataset.act = 'fvnew'; b.dataset.k = k;
      b.innerHTML = `${iknF(k === 'vers' ? 'shield' : 'pen', k === 'vers' ? '#8B6FD0' : '#E3873A', 's')}<span><b>${i(fvt(k === 'vers' ? 'newI' : 'newV'))}</b><small>${i(fvt('newS'))}</small></span>${dhi('chev', 'sm')}`;
      b.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); fvNew({ k }); }); /* v143: the sheet does not pass data-act on – call directly */
      sh.prepend(b); }, 40);
  } catch (er) { Hooks.err('fvplus', er); }
}, true);
function fvNew(d) {
  try { document.querySelectorAll('.dtsheet').forEach(x => x.remove()); L.insnew(); if (m.insDraft) { m.insDraft.cat = d.k === 'vers' ? 'ins_liab' : 'other'; if (d.k !== 'vers') m.insDraft.nature = 'other'; v(); } } catch (e) { Hooks.err('fvnew', e); }
}
Hooks.act('fvnew', d => fvNew(d));
/* «Police fehlt · scannen»: the next scan belongs to this contract */
Hooks.act('fvscan', d => { const e = fvIns().find(z => z.id === d.id); if (!e) return; g.fvNext = { id: e.id, at: Date.now() }; $(); try { T(fvt('scanFor', { n: fvShort(e) })); } catch { } R('sc9'); });
Hooks.on('render', () => {
  try {
    const n = g.fvNext; if (!n) return; if (Date.now() - n.at > 20 * 60e3) { delete g.fvNext; $(); return; }
    const d = Ke().items.filter(x => x && !x.type && !x.del && (x.ts || 0) > n.at - 2000).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0]; if (!d) return;
    const c = vaContracts().find(z => z.id === n.id); delete g.fvNext; if (!c) { $(); return; }
    if (!d.ctr) { d.ctr = c.id; d.zlx = Array.isArray(d.zlx) ? d.zlx : []; if (!d.zlx.includes('vers')) d.zlx.push('vers'); try { eiAddLog('link', eit('l_link', { t: d.title || '—', n: fvNm(c) }), { doc: d.id }, ['eit', 'l_link', { t: d.title || '—', n: fvNm(c) }]); } catch { } try { T(fvt('attached', { n: fvShort(c) })); } catch { } }
    $();
  } catch (e) { Hooks.err('fvnext', e); }
});
/* in the contract: «Lohnt sich ein Wechsel?» */
function fvChk() {
  try {
    if (m.route !== 'ins' || !m.insid) return; const sc = document.querySelector('.screen'); if (!sc || sc.querySelector('.fvchk')) return;
    const body = sc.querySelector('.dcibody'); if (!body) return; const tb = sc.querySelector('.dcitabs button.on'); if (tb && tb !== sc.querySelector('.dcitabs button')) return;
    const e = fvIns().find(z => z.id === m.insid); if (!e) return;
    let paid = 0, up = 0; try { paid = xg(e); } catch { } try { up = xD(e); } catch { }
    const kb = fvKb(e), others = fvIns().filter(z => z.id !== e.id && z.cat === e.cat && e.cat !== 'ins_other');
    const L2 = [e.start ? fvt('chkSince', { y: String(e.start).slice(0, 4), n: fvShort(e), a: vaEur(paid) }) : '', up > 0 ? fvt('chkUp', { p: up }) : '',
      kb ? fvt('chkKb', { d: vaDate(kb), k: Math.max(0, fvDays(kb)) }) : fvt('chkNoKb'), others.length ? fvt('chkDbl', { k: fvCat(e), o: others.map(fvShort).join(', ') }) : ''].filter(Boolean);
    const w = document.createElement('div'); w.className = 'vacard fvchk';
    w.innerHTML = `<h3>💡 ${i(fvt('chkT'))}</h3>${L2.map(t => `<p>${i(t)}</p>`).join('')}<p class="fvtip">${i(fvt('chkTip'))}</p>
 <div class="vabtns">${kb ? `<button type="button" class="vabtn p" data-act="fvrem" data-id="${i(e.id)}">${i(fvt('rem'))}</button>` : ''}<button type="button" class="vabtn" data-act="vakd" data-id="${i(e.id)}">${i(fvt('prep'))}</button></div>`;
    body.appendChild(w);
  } catch (er) { Hooks.err('fvchk', er); }
}
Hooks.on('render', () => setTimeout(fvChk, 0));
Hooks.act('fvrem', d => {
  try {
    const e = fvIns().find(z => z.id === d.id), kb = e && fvKb(e); if (!kb) return;
    let due = vaAdd(kb, -56); if (due < vaIso(0)) due = vaIso(0);
    const t = fvt('remT', { n: fvShort(e), d: vaDate(kb) }); g.tasks = g.tasks || [];
    if (!g.tasks.some(x => x.t === t && !x.done)) g.tasks.push({ id: V(), t, due, prio: 2, proj: '', done: !1, ctr: e.id });
    $(); T(fvt('remOk', { d: vaDate(due) })); v();
  } catch (er) { Hooks.err('fvrem', er); }
});
/* the compact document view hides «Gehört das zu …?» – a scanned policy must still offer its contract */
function fvSug() {
  try {
    if (m.route !== 'bdoc') return; const sc = document.querySelector('.screen.dkc'); if (!sc || sc.querySelector(':scope>.fvsug')) return;
    const c = sc.querySelector('.akdcw .aksug,.akdcw .akdc:not(.akpaidb):not(.vaabot)'); if (!c) return;
    const w = document.createElement('div'); w.className = 'fvsug'; w.appendChild(c.cloneNode(true));
    const at = sc.querySelector(':scope>.dkbar') || sc.querySelector(':scope>.dkhero'); at ? at.after(w) : sc.prepend(w);
  } catch (e) { Hooks.err('fvsug', e); }
}
Hooks.on('render', () => setTimeout(fvSug, 30));
Hooks.css('docs-finanz-mappe', `
.fvsug{margin:0 0 4px}.fvsug .vacard{margin:0}
.fvueb{display:flex;flex-direction:column;gap:12px}
.fvhero{border-radius:24px;padding:16px 18px;color:#fff;background:linear-gradient(160deg,#2E7D4F,#1F5C3A);box-shadow:0 10px 24px rgba(31,92,58,.22)}
.fvhero.ins{background:linear-gradient(160deg,#7A5FC4,#5B43A0);box-shadow:0 10px 24px rgba(91,67,160,.25)}
.fvhero small{display:block;font-size:13.5px;opacity:.88}.fvhero b{display:block;font:800 27px var(--display,inherit);letter-spacing:-.02em;margin:3px 0}
.fvchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.fvchips span{background:rgba(255,255,255,.17);border-radius:999px;padding:5px 10px;font-size:12.5px}
.fvlinks{display:flex;flex-direction:column;gap:8px}
.fvlink{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:22px;border:1px solid var(--bd-edge,var(--line));background:var(--bd-glass,var(--surface));color:var(--ink);text-align:left}
.fvlink em{font-style:normal;color:var(--muted);font-size:20px}
.fvtx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.fvtx b{font-size:15px!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fvtx small{font-size:12.5px!important;line-height:1.3!important;color:var(--muted)}.fvtx small.w{color:#B66A0E;font-weight:600}
.fvyear{padding:14px 16px;border-radius:22px;border:1px solid var(--bd-edge,var(--line));background:var(--bd-glass,var(--surface))}
.fvyear h3{margin:0 0 8px;font-size:15px}.fvyear div{display:grid;grid-template-columns:minmax(0,1fr) 34% auto;align-items:center;gap:8px;padding:4px 0;font-size:13px;color:var(--ink)}
.fvyear div span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fvyear div i{display:block;height:8px;border-radius:4px;background:linear-gradient(90deg,#9C86DD,#6A50B4)}.fvyear div b{font-size:13px;text-align:right}
.fvlist{padding:4px 12px!important}
.fvrow{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 0;border-bottom:1px solid var(--line)}.fvrow:last-child{border-bottom:0}
.fvmain{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:0;color:var(--ink);text-align:left}
.fvmain em{font-style:normal;font-weight:800;font-size:14.5px;white-space:nowrap}
.fvtag{margin-left:56px;border:0;border-radius:999px;padding:3px 10px!important;font:700 11.5px/1.3 var(--body,inherit)!important;min-height:0!important;width:auto!important}
.fvtag.ok{background:#E3F3E8;color:#2E7D4F}.fvtag.miss{background:#FFF1DC;color:#B66A0E}
:root[data-bd="dunkel"] .fvtag.ok{background:rgba(80,200,130,.16);color:#9FE3B8}:root[data-bd="dunkel"] .fvtag.miss{background:rgba(255,170,60,.16);color:#FFC77A}
.fvn{display:block;font-size:11.5px!important;font-weight:700;color:#6A50B4!important;line-height:1.2}
:root[data-bd="dunkel"] .fvn{color:#C9B8FF!important}
.rmtabs .fvtb small{font-size:11px;opacity:.8}
.fvchk h3{margin:0 0 6px;font-size:16px}.fvchk p{margin:4px 0;font-size:14px;line-height:1.4}.fvchk .fvtip{color:var(--muted);font-size:13px}
.screen .fvbar{margin-bottom:12px;flex:none;overflow-y:hidden;position:relative;z-index:1}
`);
