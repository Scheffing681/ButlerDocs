// v191 – «Kontakte» neu: oben «Neuer Kontakt» und «Sortieren», darunter Gruppen (Familie zuerst) mit Foto oder Zeichen.
// Jeder Kontakt kann ein Foto und eine andere Gruppe bekommen; eigene Gruppen, eigene Reihenfolge, auf- und zuklappen.
// kxnPick: EIN Knopf → Liste → «Selbst eintragen …» (auch für «Verwandtschaft» in der Familie).
// Daten: g.kon = {sort, cat:{key:gruppe}, grp:[{id,n}], ord:[…], shut:{gruppe:1}, ph:{key:bild}} – Menschen behalten ihr Bild in p.photo.
const KXN_S = {
  neu: ['Новый контакт', 'Neuer Kontakt', 'New contact'], edit: ['Изменить контакт', 'Kontakt bearbeiten', 'Edit contact'], ed: ['Изменить', 'Bearbeiten', 'Edit'],
  sort: ['Сортировка', 'Sortieren', 'Sort'], all: ['Все', 'Alle', 'All'], s_grp: ['По группам', 'Nach Gruppen', 'By group'], s_az: ['По имени, А–Я', 'Nach Vornamen, A–Z', 'By first name, A–Z'], s_last: ['По фамилии, А–Я', 'Nach Nachnamen, A–Z', 'By last name, A–Z'], s_neu: ['Сначала новые', 'Neue zuerst', 'Newest first'],
  grps: ['Настроить группы', 'Gruppen ordnen', 'Arrange groups'], grpsS: ['Стрелками меняйте порядок. Свои группы можно переименовать и удалить.', 'Mit den Pfeilen ändern Sie die Reihenfolge. Eigene Gruppen können Sie umbenennen und löschen.', 'Change the order with the arrows. Your own groups can be renamed and deleted.'],
  grp: ['Группа', 'Gruppe', 'Group'], newG: ['Новая группа', 'Neue Gruppe', 'New group'], gPh: ['Напр. соседи, садик, спорт', 'z. B. Nachbarn, Kita, Sport', 'e.g. neighbours, nursery, sports'],
  own: ['Записать самому …', 'Selbst eintragen …', 'Write your own …'], ok: ['Готово', 'Fertig', 'Done'], pick: ['Выберите', 'Bitte wählen', 'Please choose'],
  name: ['Имя или название', 'Name oder Firma', 'Name or company'], who: ['Кем приходится', 'Verwandtschaft', 'Relationship'], role: ['Кто это (по желанию)', 'Wer ist das? (freiwillig)', 'Who is it? (optional)'], roleP: ['Напр. сосед, учительница', 'z. B. Nachbar, Lehrerin', 'e.g. neighbour, teacher'],
  relP: ['Напр. двоюродная сестра', 'z. B. Cousine', 'e.g. cousin'], tel: ['Телефон', 'Telefon', 'Phone'], mail: ['E-mail', 'E-Mail', 'E-mail'], addr: ['Адрес', 'Adresse', 'Address'],
  ph: ['Добавить фото', 'Foto hinzufügen', 'Add photo'], ph2: ['Другое фото', 'Anderes Foto', 'Change photo'], phx: ['Убрать фото', 'Foto entfernen', 'Remove photo'],
  save: ['Сохранить', 'Speichern', 'Save'], saved: ['Сохранено', 'Gespeichert', 'Saved'], del: ['Удалить контакт', 'Kontakt löschen', 'Delete contact'], delQ: ['Точно удалить? Нажмите ещё раз', 'Wirklich löschen? Nochmals tippen', 'Really delete? Tap again'],
  need: ['Впишите имя', 'Bitte einen Namen eintragen', 'Please enter a name'], empty: ['Пока пусто. Добавьте первый контакт.', 'Noch leer. Fügen Sie den ersten Kontakt hinzu.', 'Still empty. Add the first contact.'], new7: ['Новые', 'Neu', 'New'],
};
const kxnL = k => cv5n(KXN_S[k] || [k, k, k]);
const KXN_G = { fam: ['ppl', '#C2557A'], per: ['user', '#3F9FA3'], job: ['brief', '#E3873A'], gov: ['amt', '#4A84D6'], fin: ['shield', '#A8714E'], med: ['heart', '#D65A69'], firm: ['bag', '#6E7C8C'], adv: ['scale', '#8B6FD0'] };
const kxnD = () => { const D = kpD(); ['cat', 'shut', 'ph'].forEach(k => { if (!D[k] || typeof D[k] !== 'object') D[k] = {}; }); ['grp', 'ord'].forEach(k => { if (!Array.isArray(D[k])) D[k] = []; }); return D; };
const kxnCats = () => { const D = kxnD(), all = [...KP_CAT, ...D.grp.map(x => x.id)]; const o = D.ord.filter(k => all.includes(k)); return [...o, ...all.filter(k => !o.includes(k))]; };
const kpCatN = c => { const x = kxnD().grp.find(y => y.id === c); return x ? x.n : kpt('c_' + c); };
const kxnShow = n => { try { const r = dnTx(n); return r ? r.t : n; } catch { return n; } };
function kxnAv(x, s) {
  const D = kxnD(), pic = D.ph[x.key];
  if (pic) return `<span class="fdav ph" style="--c:#6B7A95;width:${s}px;height:${s}px;background-image:url('${pic}')"></span>`;
  if (x.p && (x.p.photo || !['gov', 'fin', 'med', 'firm'].includes(x.cat))) return fdAv(x.p, s);
  const [ic, c] = KXN_G[x.cat] || ['tag', '#6E7C8C'];
  return `<span class="knic" style="--c:${c};width:${s}px;height:${s}px">${iknSvg(ic)}</span>`;
}
/* ---------- a sheet of its own: it may lie over another one ---------- */
function kxnSheet(title, html, fn) {
  const n = document.createElement('div'); n.className = 'dtsheet knsh';
  n.innerHTML = `<div class="dtsh fdsh"><div class="dtgrab"></div><div class="dtshh"><b>${i(title)}</b><button type="button" data-knx="1" aria-label="x">${_('x')}</button></div><div class="dtscroll">${html}</div></div>`;
  document.body.appendChild(n); n.addEventListener('click', e => { if (e.target === n || e.target.closest('[data-knx]')) n.remove(); }); fn && fn(n); return n;
}
/* one button → list → «write your own» */
function kxnPick(o) {
  return kxnSheet(o.t, `<div class="knpl">${o.own ? `<button type="button" class="known" data-kno="1">${iknSvg('pen')}<b>${i(kxnL('own'))}</b></button><div class="knowf" hidden><input class="field" data-knt value="${i(o.ownV || '')}" placeholder="${i(o.ownP || '')}" autocomplete="off"><button type="button" class="vaadd" data-knk>${i(kxnL('ok'))}</button></div>` : ''}${o.opts.map(([k, l]) => `<button type="button" class="${k === o.cur ? 'on' : ''}" data-knv="${i(k)}"><b>${i(l)}</b><em>${k === o.cur ? '✓' : ''}</em></button>`).join('')}</div>`, el => {
    const f = el.querySelector('.knowf'), inp = el.querySelector('[data-knt]');
    const done = () => { const t = inp.value.trim(); if (!t) { inp.focus(); return; } el.remove(); o.cb('', t.slice(0, 40)); };
    el.addEventListener('click', e => { const b = e.target.closest('[data-knv]'); if (b) { el.remove(); o.cb(b.dataset.knv, ''); return; } if (e.target.closest('[data-kno]')) { f.hidden = false; inp.focus(); } else if (e.target.closest('[data-knk]')) done(); });
    inp && inp.addEventListener('keydown', e => { if (e.key === 'Enter') done(); }); if (o.ownV) f.hidden = false;
  });
}
const kxnNewG = n => { const D = kxnD(), t = n.trim().slice(0, 40), h = D.grp.find(x => kpLow(x.n) === kpLow(t)); if (h) return h.id; const std = KP_CAT.find(c => kpLow(kpt('c_' + c)) === kpLow(t)); if (std) return std; const id = 'g' + V(); D.grp.push({ id, n: t }); return id; };
const kxnPickG = (cur, cb) => kxnPick({ t: kxnL('grp'), opts: kxnCats().map(c => [c, kpCatN(c)]), cur, own: 1, ownP: kxnL('gPh'), cb: (k, t) => cb(t ? kxnNewG(t) : k) });
const kxnPickR = (cur, own, cb) => kxnPick({ t: kxnL('who'), opts: FD_REL.filter(r => r !== 'other').map(r => [r, fdt('r_' + r)]), cur, own: 1, ownV: own, ownP: kxnL('relP'), cb });
/* ---------- list ---------- */
const kxnSub = x => [x.p && (x.p.fam || x.p.cat === 'family') ? (fdRel(x.p) === 'other' && !(x.p.fam && x.p.fam.relTxt) ? '' : fdRelL(x.p)) : x.p ? x.sub : '', x.tel || x.mail || (x.p ? '' : x.addr)].filter(Boolean).join(' · ');
const kxnRow = (x, D, wc) => `<div class="knrow"><button type="button" class="kno" data-act="kpopen" data-k="${i(x.key)}">${kxnAv(x, 48)}<span class="kntx"><b>${i(x.n)}${D.fav[x.key] ? ' ⭐' : ''}</b><small>${i([wc ? kpCatN(x.cat) : '', kxnSub(x)].filter(Boolean).join(' · ') || kpCatN(x.cat))}</small></span></button>${x.tel ? `<a class="kntel" href="tel:${i(x.tel.replace(/\s/g, ''))}" aria-label="${i(kpt('call'))}">${iknSvg('phone')}</a>` : '<em>›</em>'}</div>`;
const kxnKs = (A, D) => { const n = c => A.filter(x => x.cat === c).length; return [...(A.some(x => D.fav[x.key]) ? ['fav'] : []), ...kxnCats().filter(c => n(c) || D.grp.some(z => z.id === c))]; };
function kxnScreen() {
  const D = kxnD(), q = kpLow(m.kpQ || ''), s = D.sort || 'grp', A = kpAll().map(x => Object.assign(x, { sh: kxnShow(x.n) })), K = kxnKs(A, D), sel = K.includes(D.sel) ? D.sel : D.sel === 'all' || !K.length ? 'all' : K.includes('fam') ? 'fam' : K[0];
  const inG = (x, c) => c === 'all' || (c === 'fav' ? D.fav[x.key] : x.cat === c), L2 = A.filter(x => q ? kpLow([x.n, x.sh, x.sub, x.tel, x.mail, kpCatN(x.cat)].join(' ')).includes(q) : inG(x, sel));
  const by = (a, b) => a.sh.localeCompare(b.sh, he(), { sensitivity: 'base' }), last = x => s === 'last' && x.p && x.p.last ? x.p.last + ' ' + (x.p.first || '') : x.sh, gn = c => c === 'all' ? kxnL('all') : c === 'fav' ? kpt('fav') : kpCatN(c);
  const S = (q || sel === 'all') && s === 'grp' ? K.filter(c => c !== 'fav').map(c => [gn(c), L2.filter(x => x.cat === c).sort(by)]).filter(z => z[1].length) : L2.length || !q ? [[q ? kxnL('all') : gn(sel), L2.slice().sort(s === 'neu' ? (a, b) => b.ts - a.ts || by(a, b) : (a, b) => last(a).localeCompare(last(b), he(), { sensitivity: 'base' }))]] : [];
  const ico = c => { const [ic, col] = c === 'all' ? ['grid', '#5E7A4A'] : c === 'fav' ? ['star', '#C9962B'] : KXN_G[c] || ['tag', '#6E7C8C'], n = A.filter(x => inG(x, c)).length; return `<button type="button" class="${!q && c === sel ? 'sel' : ''}" data-act="knsel" data-k="${i(c)}" aria-pressed="${!q && c === sel}"><i style="--c:${col}">${iknSvg(ic)}<u>${n}</u></i><b>${i(gn(c))}</b></button>`; };
  return `<div class="screen dhome fz va kpw knw"><div class="sub-hdr"><button class="iconbtn" data-act="back" aria-label="back">${_('back')}</button><div class="ttl"><h2>${i(kpt('kon'))}</h2></div><span></span></div>
 <input class="field kpq" type="search" placeholder="${i(kpt('find'))}" value="${i(m.kpQ || '')}" data-kpq>
 ${A.length ? `<div class="kngrow">${['all', ...K].map(ico).join('')}</div>` : ''}
 <div class="knbar"><button type="button" class="p" data-act="knnew">＋ ${i(kxnL('neu'))}</button><button type="button" data-act="knsort"><small>${i(kxnL('sort'))}</small><b>${i(kxnL('s_' + s))} ▾</b></button></div>
 ${S.length && A.length ? S.map(([t, l]) => `<h3 class="knh"><b>${i(t)}</b><small>${l.length}</small></h3>${l.length ? `<div class="vacard kncard">${l.map(x => kxnRow(x, D, q || sel === 'fav' || sel === 'all' && s !== 'grp')).join('')}</div>` : `<div class="vacard"><p class="dhnone">${i(kxnL('empty'))}</p></div>`}`).join('') : `<div class="vacard"><p class="dhnone">${i(q ? kpt('none') : kxnL('empty'))}</p></div>`}
 <button type="button" class="valnk" data-act="kngrp">${i(kxnL('grps'))}</button><button type="button" class="valnk" data-act="kpimp">${i(kpt('imp'))}</button></div>`;
}
Hooks.act('knsel', d => { const D = kxnD(), r = document.querySelector('.kngrow'), x = r ? r.scrollLeft : 0; D.sel = d.k; m.kpQ = ''; $(); v(); const n = document.querySelector('.kngrow'); if (n) n.scrollLeft = x; });
Hooks.on('render', () => { try { if (m.route !== 'kon') return; const r = document.querySelector('.kngrow'), b = r && r.querySelector('.sel'); if (b && (b.offsetLeft + b.offsetWidth > r.scrollLeft + r.clientWidth || b.offsetLeft < r.scrollLeft)) r.scrollLeft = b.offsetLeft - 60; } catch { } });
Hooks.act('knsort', () => { const D = kxnD(); kxnPick({ t: kxnL('sort'), opts: ['grp', 'az', 'last', 'neu'].map(k => [k, kxnL('s_' + k)]), cur: D.sort || 'grp', cb: k => { D.sort = k; $(); v(); } }); });
/* groups: order, own names */
Hooks.act('kngrp', () => {
  const html = () => { const D = kxnD(); return `<p class="vanote">${i(kxnL('grpsS'))}</p><div class="knpl kngl">${kxnCats().map(c => { const own = D.grp.some(x => x.id === c); return `<div class="kngr"><b>${i(kpCatN(c))}</b>${own ? `<button type="button" data-g="ren" data-k="${i(c)}" aria-label="${i(kxnL('ed'))}">${iknSvg('pen')}</button><button type="button" data-g="del" data-k="${i(c)}" aria-label="x">${iknSvg('trash')}</button>` : ''}<button type="button" data-g="up" data-k="${i(c)}" aria-label="↑">↑</button><button type="button" data-g="dn" data-k="${i(c)}" aria-label="↓">↓</button></div>`; }).join('')}</div><button type="button" class="vaadd" data-g="new">＋ ${i(kxnL('newG'))}</button>`; };
  kxnSheet(kxnL('grps'), html(), el => {
    const box = el.querySelector('.dtscroll'), re = () => { $(); box.innerHTML = html(); v(); };
    box.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; const D = kxnD(), k = b.dataset.k, a = kxnCats(), j = a.indexOf(k), g0 = b.dataset.g;
      const ask = (val, cb) => kxnPick({ t: kxnL('newG'), opts: [], own: 1, ownV: val || ' ', ownP: kxnL('gPh'), cb: (_k, t) => cb(t) });
      if (g0 === 'up' && j > 0) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; D.ord = a; re(); } else if (g0 === 'dn' && j < a.length - 1) { [a[j + 1], a[j]] = [a[j], a[j + 1]]; D.ord = a; re(); }
      else if (g0 === 'new') ask('', t => { kxnNewG(t); re(); }); else if (g0 === 'ren') ask(kpCatN(k), t => { D.grp.find(x => x.id === k).n = t; re(); });
      else if (g0 === 'del') { if (!b.dataset.sure) { b.dataset.sure = 1; b.classList.add('sure'); T(kxnL('delQ')); return; } D.grp = D.grp.filter(x => x.id !== k); D.ord = D.ord.filter(x => x !== k); for (const q in D.cat) if (D.cat[q] === k) delete D.cat[q]; re(); } });
  });
});
/* ---------- a new contact / edit ---------- */
function kxnImg(f, cb) { const img = new Image(), url = URL.createObjectURL(f); img.onload = () => { try { const S = 320, c = document.createElement('canvas'); c.width = c.height = S; const k = Math.max(S / img.width, S / img.height), w = img.width * k, h = img.height * k; c.getContext('2d').drawImage(img, (S - w) / 2, (S - h) / 2, w, h); URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', .82)); } catch (e) { Hooks.err('knimg', e); } }; img.src = url; }
function kxnSetG(x, c) { const D = kxnD(); D.cat[x.key] = c; const p = x.p; if (p) { if (c === 'fam') { p.cat = 'family'; p.fam = p.fam || { rel: 'other', circle: 'kin' }; } else if (p.fam || p.cat === 'family') { p.fam = null; p.cat = 'other'; } } }
function kxnForm(x) {
  const p = x && x.p, st = { cat: x ? x.cat : '', rel: p && p.fam ? fdRel(p) : '', own: p && p.fam && fdRel(p) === 'other' ? p.fam.relTxt || '' : '', pic: null };
  const relN = () => st.own || (st.rel && st.rel !== 'other' ? fdt('r_' + st.rel) : ''), dark = t => t ? `<b>${i(t)}</b>` : `<b class="no">${i(kxnL('pick'))}</b>`;
  const f = (k, l, val, type, ph) => `<label class="bsvl">${i(l)}</label><input class="field" data-kf="${k}" type="${type || 'text'}" value="${i(val || '')}" placeholder="${i(ph || '')}" autocomplete="off">`;
  const sub = p ? p.role || '' : '';
  kxnSheet(kxnL(x ? 'edit' : 'neu'), `<div class="bsvys knf"><div class="knphr"><button type="button" class="knphb" data-kb="ph"></button><span><button type="button" class="valnk" data-kb="ph"></button><button type="button" class="valnk" data-kb="phx">${i(kxnL('phx'))}</button></span></div>
${f('n', kxnL('name'), x ? x.n : '')}<label class="bsvl">${i(kxnL('grp'))}</label><button type="button" class="field knsel" data-kb="g"></button>
<div data-kd="fam"><label class="bsvl">${i(kxnL('who'))}</label><button type="button" class="field knsel" data-kb="r"></button></div><div data-kd="role">${f('role', kxnL('role'), sub, '', kxnL('roleP'))}</div>
${f('tel', kxnL('tel'), x && x.tel, 'tel')}${f('mail', kxnL('mail'), x && x.mail, 'email')}${f('addr', kxnL('addr'), x && x.addr)}
<input type="file" accept="image/*" hidden data-kfile><button type="button" class="vaadd" data-kb="save">${i(kxnL('save'))}</button>${x && !x.key.startsWith('v:') ? `<button type="button" class="valnk kndel" data-kb="del">${i(kxnL('del'))}</button>` : ''}</div>`, el => {
    el.classList.add('bsvsh'); const Q = s => el.querySelector(s), val = k => Q(`[data-kf="${k}"]`).value.trim(), file = Q('[data-kfile]');
    const cur = () => x ? Object.assign({}, x, { cat: st.cat }) : { key: '-', cat: st.cat || 'per', p: { id: '-', first: val('n'), last: '' } };
    const draw = () => { const had = x && (kxnD().ph[x.key] || p && p.photo), on = st.pic === null ? !!had : !!st.pic;
      Q('.knphb').innerHTML = st.pic ? `<span class="fdav ph" style="--c:#6B7A95;width:84px;height:84px;background-image:url('${st.pic}')"></span>` : on ? kxnAv(cur(), 84) : `<span class="knic" style="--c:#6E7C8C;width:84px;height:84px">${iknSvg('camera')}</span>`;
      Q('span>[data-kb=ph]').textContent = kxnL(on ? 'ph2' : 'ph'); Q('[data-kb=phx]').hidden = !on;
      Q('[data-kb=g]').innerHTML = dark(st.cat ? kpCatN(st.cat) : '') + '<em>▾</em>'; Q('[data-kb=r]').innerHTML = dark(relN()) + '<em>▾</em>';
      Q('[data-kd=fam]').hidden = st.cat !== 'fam'; Q('[data-kd=role]').hidden = st.cat === 'fam' || (x && !p && x.key.startsWith('b:')); };
    draw(); file.onchange = () => { const q = file.files && file.files[0]; if (q) kxnImg(q, d => { st.pic = d; draw(); }); };
    el.addEventListener('click', e => { const b = e.target.closest('[data-kb]'); if (!b) return; const k = b.dataset.kb;
      if (k === 'ph') { file.value = ''; file.click(); } else if (k === 'phx') { st.pic = ''; draw(); }
      else if (k === 'g') kxnPickG(st.cat, c => { st.cat = c; draw(); }); else if (k === 'r') kxnPickR(st.own ? '' : st.rel, st.own, (r, t) => { st.rel = t ? 'other' : r; st.own = t; draw(); });
      else if (k === 'del') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = kxnL('delQ'); return; } kxnDel(x); el.remove(); R('kon', void 0, !0); }
      else if (k === 'save') { const n = val('n'); if (!n) { T(kxnL('need')); Q('[data-kf=n]').focus(); return; } const key = kxnSave(x, st, { n, role: val('role'), tel: val('tel'), mail: val('mail'), addr: val('addr') }); el.remove(); if (st.cat && kxnD().sel !== 'all') kxnD().sel = st.cat; $(); T(kxnL('saved')); kpSel = key; if (x) v(); else { m.kpQ = ''; m.route === 'kon' ? v() : R('kon'); } } });
  });
}
function kxnSave(x, st, o) {
  const D = kxnD(), cat = st.cat || (x ? x.cat : 'per'); let key = x ? x.key : '';
  if (key.startsWith('b:')) { const b = g.bsv.items.find(y => 'b:' + y.id === key); if (b) { b.n = o.n; b.tel = o.tel; b.mail = o.mail; b.addr = o.addr; } if (cat !== x.cat) D.cat[key] = cat; if (st.pic !== null) { if (st.pic) D.ph[key] = st.pic; else delete D.ph[key]; } return key; }
  let p = x && x.p; const old = key;
  if (!p) { p = { id: V(), first: '', last: '', cat: 'other', imp: 'n', status: 'active', notes: [], hist: [], files: [], v2: 1, ts: Date.now() }; Va().push(p); key = 'c:' + p.id; ['fav', 'h', 'cat', 'ph'].forEach(k => { if (old && D[k][old]) { D[k][key] = D[k][old]; delete D[k][old]; } }); }
  if (!x || o.n !== x.n) { const w = o.n.split(/\s+/), man = !['gov', 'fin', 'med', 'firm'].includes(cat); p.first = man && w.length > 1 ? w.slice(0, -1).join(' ') : o.n; p.last = man && w.length > 1 ? w[w.length - 1] : ''; if (p.name) p.name = o.n; }
  p.phone = o.tel; p.email = o.mail; p.addr = o.addr; if (cat !== 'fam') p.role = o.role;
  if (D.ph[key]) { p.photo = D.ph[key]; delete D.ph[key]; } if (st.pic !== null) { if (st.pic) p.photo = st.pic; else delete p.photo; }
  kxnSetG({ key, p }, cat); if (cat === 'fam') p.fam = Object.assign({}, p.fam, { rel: st.rel || 'other', relTxt: st.own, circle: (p.fam && p.fam.circle) || 'kin' });
  return key;
}
function kxnDel(x) { const D = kxnD(); try { if (x.p) { const a = Va(), j = a.indexOf(x.p); if (j >= 0) a.splice(j, 1); } else if (x.key.startsWith('b:')) g.bsv.items = g.bsv.items.filter(b => 'b:' + b.id !== x.key); ['fav', 'h', 'cat', 'ph'].forEach(k => delete D[k][x.key]); $(); } catch (e) { Hooks.err('kndel', e); } }
Hooks.act('knnew', () => kxnForm(null)); Hooks.act('knedit', d => { const x = kpByKey(d.k); x && kxnForm(x); });
Hooks.act('kngset', d => { const x = kpByKey(d.k); x && kxnPickG(x.cat, c => { kxnSetG(x, c); $(); v(); }); });
/* head of a contact card */
const kxnHead = k => `<div class="vahero knhead">${kxnAv(k, 76)}<span><b class="kpn">${i(k.n)}</b>${kxnSub(Object.assign({}, k, { tel: '', mail: '', addr: '' })) ? `<small>${i(kxnSub(Object.assign({}, k, { tel: '', mail: '', addr: '' })))}</small>` : ''}</span></div>
 <div class="knbar"><button type="button" data-act="kngset" data-k="${i(k.key)}"><small>${i(kxnL('grp'))}</small><b>${i(kpCatN(k.cat))} ▾</b></button><button type="button" data-act="knedit" data-k="${i(k.key)}"><b>${i(kxnL('ed'))}</b></button></div>`;
Hooks.css('docs-kontakte-neu', `
.knbar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 6px}.knbar button{min-height:54px;padding:8px 10px;border:1px solid var(--line);border-radius:18px;background:var(--card,var(--surface,#fff));color:var(--ink);font:700 15.5px/1.2 var(--body);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.knbar small{font:500 12.5px var(--body)!important;opacity:.75}.knbar b{font:700 15px/1.2 var(--body)}.knbar button.p:not(#z1):not(#z2){background:var(--bd-acc,#1E4D0C)!important;color:#fff!important;border-color:transparent!important}
.knh{display:flex;align-items:center;gap:8px;width:100%;margin:18px 4px 8px!important;padding:4px 0!important;border:0!important;background:none!important;box-shadow:none!important;text-align:left;color:var(--ink)}.knh,.knh b{font:700 17px/1.25 var(--body)!important}.knh small{font:600 14px var(--body)!important;opacity:.65}.knh em{margin-left:auto;margin-right:10px;font-style:normal;opacity:.6}
.kngrow{display:flex;flex:none;gap:6px;overflow-x:auto;margin:0 -16px;padding:4px 16px;scrollbar-width:none;position:relative}.kngrow::-webkit-scrollbar{display:none}.kngrow button:not(#z1){flex:none;width:80px;padding:4px 0;border:0;background:none!important;box-shadow:none!important;color:var(--ink);display:flex;flex-direction:column;align-items:center;gap:7px}.kngrow i{position:relative;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:color-mix(in srgb,var(--c) 78%,#000);background:color-mix(in srgb,var(--c) 18%,#fff)}.kngrow svg{width:26px;height:26px;stroke:currentColor}.kngrow u{position:absolute;right:-3px;top:-3px;min-width:22px;height:22px;padding:0 5px;box-sizing:border-box;border-radius:11px;background:#fff;color:#1E4D0C;box-shadow:0 1px 4px rgba(0,0,0,.22);font:700 12.5px/22px var(--body);text-decoration:none;text-align:center}.kngrow b{font:600 13.5px/1.2 var(--body);text-align:center;overflow-wrap:anywhere}.kngrow .sel i{background:var(--bd-acc,#1E4D0C);color:#fff}.kngrow .sel b{font-weight:800}:root[data-bd="dunkel"] .kngrow .sel i{background:#2F6B1C}:root[data-bd="dunkel"] .knbar button.p:not(#z1):not(#z2){background:#2F6B1C!important}:root[data-bd="dunkel"] .kngrow button:not(.sel) i{color:color-mix(in srgb,var(--c) 45%,#fff);background:color-mix(in srgb,var(--c) 32%,#141a14)}
.kncard{padding:2px 14px!important}.knrow{display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--line)}.knrow:last-child{border-bottom:0}.knrow>em{font-style:normal;padding:0 8px;opacity:.6}
.kno:not(#z1){flex:1;min-width:0;display:flex;align-items:center;gap:14px;padding:11px 2px;border:0;background:none!important;box-shadow:none!important;text-align:left;color:var(--ink)}
.kntx{min-width:0;flex:1}.kntx b{display:block;font:700 16.5px/1.25 var(--body)}.kntx small{display:block;font:500 14px/1.35 var(--body)!important;opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.knic{flex:none;display:grid;place-items:center;border-radius:50%;color:color-mix(in srgb,var(--c) 78%,#000);background:color-mix(in srgb,var(--c) 18%,#fff);box-shadow:0 0 0 2px #fff,0 0 0 3.5px color-mix(in srgb,var(--c) 34%,#fff)}.knic svg{width:46%;height:46%;stroke:currentColor}
.kntel{flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;color:#1E4D0C;background:#E8F0DA}.kntel svg{width:20px;height:20px;stroke:currentColor}
.knsh{z-index:100050!important}.knpl{display:flex;flex-direction:column}.knpl>button{display:flex;align-items:center;gap:12px;min-height:52px;padding:10px 6px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);text-align:left}.knpl>button b{flex:1;font:600 17px var(--body)}.knpl>button.on b{font-weight:800}.knpl em{font-style:normal;font-weight:800}
.knpl .known svg{width:20px;height:20px;stroke:currentColor}.knowf{padding:10px 0 14px}.knowf[hidden]{display:none}
.kngr{display:flex;align-items:center;gap:6px;min-height:54px;border-bottom:1px solid var(--line)}.kngr b{flex:1;min-width:0;font:600 16px/1.2 var(--body)}.kngr button{width:42px;height:42px;border:0;border-radius:14px;background:rgba(120,140,100,.16);color:var(--ink);font:700 18px var(--body);display:grid;place-items:center}.kngr button.sure{background:#C0303F;color:#fff}.kngr svg{width:18px;height:18px;stroke:currentColor}
.knphr{display:flex;align-items:center;gap:16px;margin:4px 4px 10px}.knphb{border:0;background:none;padding:4px}.knphr span .valnk{margin:0;text-align:left;width:auto;display:block}.knphr [hidden],.knf [hidden]{display:none!important}
.knsel{display:flex!important;align-items:center;width:100%;text-align:left}.knsel b{flex:1;font:600 16px var(--body)}.knsel b.no{opacity:.55;font-weight:500}.knsel em{font-style:normal;opacity:.6}#app .fdbtns .fdsave:not(#z1):not(#z2),.fdbtns .fdsave:not(#z1):not(#z2){background:var(--bd-acc,#1E4D0C)!important;color:#fff!important}.fdbtns button:not(#z1){text-align:center!important;justify-content:center}.kndel{color:#B42334!important}
.knhead{display:flex!important;align-items:center;gap:16px;text-align:left}.knhead>span:last-child{min-width:0;flex:1}
:root[data-bd="dunkel"] .knic{color:color-mix(in srgb,var(--c) 45%,#fff);background:color-mix(in srgb,var(--c) 32%,#141a14);box-shadow:none}:root[data-bd="dunkel"] .kntel{background:rgba(255,255,255,.1);color:#DDEBC8}
`);
