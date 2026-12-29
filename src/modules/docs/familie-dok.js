// v136 – «Семья» als Dokumenten-Bereich (Eskiz «Familie»): Ihre Angehörigen als Glas-Kreise mit Foto, jede Person
// mit eigener Mappe (alle Dokumente mit «Wessen Dokument» = diese Person), eigener Schalter «Butler-Erinnerungen» und
// «Andenken» für Verstorbene (ohne Fristen, warmer ruhiger Hintergrund, Foto wie ein altes Bild). Neue Person mit
// Verwandtschaft (Vater … Urgroßmutter, «Andere»), Name, Lebensjahre. Im Dokument oben «Wessen Dokument?» mit Kreisen.
// Personen sind die Familien-Kontakte der App (dieselben wie im Familien-Bereich); Fotos bleiben auf dem Gerät.
['fdoc'].forEach(r => { try { Te.includes(r) || Te.push(r); OD_OK.add(r); } catch (e) { Hooks.err('fdroute', e); } });
const FD_S = {
  t: ['Семейные документы', 'Familien-Dokumente', 'Family documents'], ppl: ['Контакты', 'Kontakte', 'Contacts'], pplS: ['Телефоны и адреса родных – в «Контактах» ›', 'Telefon und Adresse Ihrer Familie – unter «Kontakte» ›', 'Phone and address of your family – under «Contacts» ›'], lead: ['Документы родных – отдельно от ваших. Нажмите на человека.', 'Dokumente Ihrer Angehörigen – getrennt von Ihren. Tippen Sie auf eine Person.', 'Your relatives’ documents – kept apart from yours. Tap a person.'],
  me: ['Я', 'Ich', 'Me'], add: ['Добавить', 'Hinzufügen', 'Add'], docs: ['%n док.', '%n Dok.', '%n docs'], soon: ['Скоро · напомнит Butler', 'Bald · Butler erinnert', 'Soon · Butler reminds'],
  recent: ['Недавно добавлено', 'Zuletzt hinzugefügt', 'Recently added'], none: ['Пока никого. Добавьте детей, родителей, дедушек и бабушек.', 'Noch niemand. Fügen Sie Kinder, Eltern, Großeltern hinzu.', 'Nobody yet. Add children, parents, grandparents.'],
  rem: ['Напоминания Butler', 'Butler-Erinnerungen', 'Butler reminders'], rem_on: ['сроки – в ваших «Сроках»', 'Fristen erscheinen in Ihren «Fristen»', 'deadlines show in your «Deadlines»'], rem_off: ['выключены – документы просто хранятся', 'aus – die Dokumente liegen einfach sicher', 'off – the documents are simply kept'],
  mem: ['Память', 'Andenken', 'Memory'], mem_s: ['без сроков и напоминаний, как реликвия', 'ohne Fristen und Erinnerungen, wie ein Erbstück', 'no deadlines or reminders, like an heirloom'],
  pdocs: ['Документы', 'Dokumente', 'Documents'], nodocs: ['Пока нет документов. Нажмите «Добавить» и отсканируйте.', 'Noch keine Dokumente. Tippen Sie auf «Hinzufügen» und scannen Sie.', 'No documents yet. Tap «Add» and scan.'],
  addDoc: ['Добавить', 'Hinzufügen', 'Add'], print: ['Печать', 'Drucken', 'Print'], photo: ['Фото', 'Foto', 'Photo'], edit: ['Изменить', 'Bearbeiten', 'Edit'],
  cam: ['Снять камерой', 'Mit der Kamera', 'Take a photo'], gal: ['Выбрать из галереи', 'Aus der Galerie', 'From the gallery'], old: ['Как старое фото', 'Wie ein altes Foto', 'Like an old photo'], delph: ['Убрать фото', 'Foto entfernen', 'Remove photo'],
  newp: ['Новый человек', 'Neue Person', 'New person'], who: ['Кем приходится', 'Verwandtschaft', 'Relationship'], name: ['Имя', 'Name', 'Name'], years: ['Годы жизни (по желанию)', 'Lebensjahre (wenn Sie möchten)', 'Years of life (optional)'],
  save: ['Сохранить', 'Speichern', 'Save'], cancel: ['Отмена', 'Abbrechen', 'Cancel'], whose: ['Чей документ?', 'Wessen Dokument?', 'Whose document?'], saved: ['Сохранено ✓', 'Gespeichert ✓', 'Saved ✓'],
  scanFor: ['Следующий скан будет записан на: %n', 'Der nächste Scan wird %n zugeordnet', 'The next scan will go to %n'], del: ['Убрать из семьи', 'Aus der Familie entfernen', 'Remove from family'], delQ: ['Убрать? Документы останутся у вас.', 'Entfernen? Die Dokumente bleiben bei Ihnen.', 'Remove? The documents stay with you.'],
  r_father: ['Отец', 'Vater', 'Father'], r_mother: ['Мать', 'Mutter', 'Mother'], r_brother: ['Брат', 'Bruder', 'Brother'], r_sister: ['Сестра', 'Schwester', 'Sister'], r_son: ['Сын', 'Sohn', 'Son'], r_daughter: ['Дочь', 'Tochter', 'Daughter'],
  r_grandfather: ['Дедушка', 'Großvater', 'Grandfather'], r_grandmother: ['Бабушка', 'Großmutter', 'Grandmother'], r_ggf: ['Прадедушка', 'Urgroßvater', 'Great-grandfather'], r_ggm: ['Прабабушка', 'Urgroßmutter', 'Great-grandmother'],
  r_spouse: ['Супруг(а)', 'Ehepartner/in', 'Spouse'], r_grandson: ['Внук', 'Enkel', 'Grandson'], r_granddaughter: ['Внучка', 'Enkelin', 'Granddaughter'], r_uncle: ['Дядя', 'Onkel', 'Uncle'], r_aunt: ['Тётя', 'Tante', 'Aunt'], r_cousinm: ['Двоюродный брат', 'Cousin', 'Cousin (male)'], r_cousinf: ['Двоюродная сестра', 'Cousine', 'Cousin (female)'], r_nephew: ['Племянник', 'Neffe', 'Nephew'], r_niece: ['Племянница', 'Nichte', 'Niece'], r_mil: ['Тёща / свекровь', 'Schwiegermutter', 'Mother-in-law'], r_fil: ['Тесть / свёкор', 'Schwiegervater', 'Father-in-law'],
  r_other: ['Другой', 'Andere', 'Other'],
};
const fdt = (k, o) => { let s = cv5n(FD_S[k] || ['', k, k]); if (o) for (const x in o) s = s.split('%' + x).join(o[x]); return s; };
const FD_REL = ['father', 'mother', 'brother', 'sister', 'son', 'daughter', 'grandfather', 'grandmother', 'ggf', 'ggm', 'spouse', 'grandson', 'granddaughter', 'uncle', 'aunt', 'cousinm', 'cousinf', 'nephew', 'niece', 'mil', 'fil', 'other'];
const FD_KID = new Set(['son', 'daughter', 'grandson', 'granddaughter']);
const FD_COL = { father: '#3C7BC4', mother: '#8B6FD0', brother: '#3F9FA3', sister: '#D65A69', son: '#4A84D6', daughter: '#D65A69', grandfather: '#9C8A55', grandmother: '#B07A5A', ggf: '#9C8A55', ggm: '#9C8A55', spouse: '#C2557A', grandson: '#4E9E5F', granddaughter: '#E0A92E', other: '#6B7A95' };
const fdPpl = () => { try { return Va().filter(p => p && (p.fam || p.cat === 'family') && p.status !== 'deleted'); } catch { return []; } };
const FD_RX = [['father', /\b(papa|vater|vati|father|dad|отец|папа)\b/i], ['mother', /\b(mama|mutter|mutti|mother|mum|mom|мать|мама)\b/i], ['brother', /\b(bruder|brother|брат)\b/i], ['sister', /\b(schwester|sister|сестра)\b/i], ['son', /\b(sohn|son|сын)\b/i], ['daughter', /\b(tochter|daughter|дочь|дочка)\b/i], ['grandfather', /\b(opa|großvater|grandfather|grandpa|дедушка|дед)\b/i], ['grandmother', /\b(oma|großmutter|grandmother|grandma|бабушка)\b/i], ['spouse', /\b(ehefrau|ehemann|frau|mann|wife|husband|жена|муж|супруг[а]?)\b/i]];
const fdRel = p => { if (p.fam && p.fam.rel === 'other' && p.fam.relTxt) return 'other'; if (p.fam && p.fam.rel && p.fam.rel !== 'other') return p.fam.rel; const t = [p.role, p.fam && p.fam.relTxt].filter(Boolean).join(' '); const h = FD_RX.find(([, r]) => r.test(t)); return h ? h[0] : (p.fam && p.fam.rel) || 'other'; };
const fdName = p => { try { return Ea(p); } catch { return [p.first, p.last].filter(Boolean).join(' ') || '—'; } };
const fdRelL = p => { const r = fdRel(p); if (r === 'other' && p.fam && p.fam.relTxt) return p.fam.relTxt; return FD_S['r_' + r] ? fdt('r_' + r) : (p.fam && p.fam.relTxt) || fdt('r_other'); };
const fdRemOn = p => p.fdRem === undefined ? (FD_KID.has(fdRel(p)) && !p.fdMem) : (!!p.fdRem && !p.fdMem);
const fdDocs = id => { try { return Ke().items.filter(d => !d.del && !d.trash && d.who === id); } catch { return []; } };
const fdIni = p => (fdName(p).split(/\s+/).map(w => w[0] || '').join('').slice(0, 2) || '?').toUpperCase();
/* v185: people from the old family area keep only photo:true, the picture itself lies in the store – fetch it; until then (or if it is gone) the initials */
function fdPh(p) {
  if (!p || p === 'me' || !p.photo) return ''; if (typeof p.photo === 'string') return p.photo.length > 30 ? p.photo : '';
  const t = wi.photo[p.id]; if (t) return t;
  if (t === undefined && !wi.busy['fd' + p.id]) { wi.busy['fd' + p.id] = 1; fl('photo', p.id).then(n => { delete wi.busy['fd' + p.id]; wi.photo[p.id] = (n && n.img) || ''; if (wi.photo[p.id]) document.querySelectorAll(`[data-fdav="${CSS.escape(p.id)}"]`).forEach(e => { e.classList.add('ph'); e.style.backgroundImage = `url('${wi.photo[p.id]}')`; }); }).catch(() => { delete wi.busy['fd' + p.id]; wi.photo[p.id] = ''; }); }
  return '';
}
function fdAv(p, s, extra) {
  const pic = fdPh(p);
  const c = p === 'me' ? '#1F7A47' : (FD_COL[fdRel(p)] || '#6B7A95');
  const ph = pic ? ` style="--c:${c};width:${s}px;height:${s}px;background-image:url('${pic}')"` : ` style="--c:${c};width:${s}px;height:${s}px"${p !== 'me' && p.photo ? ` data-fdav="${i(p.id)}"` : ''}`;
  const cl = 'fdav' + (pic ? ' ph' : '') + (p !== 'me' && p.fdMem ? ' mem' : '') + (p !== 'me' && pic && p.fdOld ? ' old' : '') + (extra ? ' ' + extra : '');
  return `<span class="${cl}"${ph}><b>${i(p === 'me' ? fdt('me') : fdIni(p))}</b></span>`;
}
const FD_G = {
  cam: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><circle cx="12" cy="13" r="3.2"/><path d="M9 7l1.5-2.5h3L15 7"/>', gal: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>', bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  print: '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  fam: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19c.6-3.4 2.7-5.5 5.5-5.5s4.9 2.1 5.5 5.5M13.5 15c2.8-.6 5.3.9 6 4"/>',
};
const fdSv = (k, w) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FD_G[k]}</svg>`;
const fdDate = k => { try { return new Date(k.slice(0, 10) + 'T12:00:00').toLocaleDateString(he(), { day: '2-digit', month: '2-digit', year: 'numeric' }); } catch { return k; } };
const fdDocRow = (d, pre) => `<button type="button" class="fdrow" data-act="dzopen" data-id="${i(d.id)}">${(typeof iknF === 'function' ? iknF('doc', '#4A84D6') : '')}<span class="fdtx"><b>${i((pre ? pre + ' · ' : '') + (d.title || '—'))}</b><small>${i([d.party, d.end ? '→ ' + fdDate(d.end) : ''].filter(Boolean).join(' · ') || ' ')}</small></span><em>›</em></button>`;
function fdOverview() {
  const P = fdPpl(), today = new Date().toISOString().slice(0, 10), lim = rsAddFd(today, 200);
  const grid = P.map(p => `<button type="button" class="fdp" data-act="fmdopen" data-id="${i(p.id)}">${fdAv(p, 62)}${p.fdMem ? '<i class="fdst">✦</i>' : !fdRemOn(p) ? '<i class="fdz">z</i>' : ''}<b>${i(p.first || fdName(p))}</b><small>${i(fdRelL(p))} · ${i(fdt('docs', { n: fdDocs(p.id).length }))}</small></button>`).join('')
    + `<button type="button" class="fdp" data-act="fmdnew"><span class="fdav add"><b>＋</b></span><b>${i(fdt('add'))}</b><small>&nbsp;</small></button>`;
  const soon = []; P.filter(fdRemOn).forEach(p => fdDocs(p.id).forEach(d => { if (d.end && d.end >= today && d.end <= lim) soon.push([d, p]); }));
  soon.sort((a, b) => a[0].end < b[0].end ? -1 : 1);
  const ids = new Set(P.map(p => p.id)); let rec = [];
  try { rec = Ke().items.filter(d => !d.del && !d.trash && ids.has(d.who)).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 4); } catch { }
  const pn = d => { const p = P.find(x => x.id === d.who); return p ? (p.first || fdName(p)) : ''; };
  return `<p class="fdlead">${i(fdt('lead'))}</p><div class="dhcard fdgrid">${grid}</div>${P.length ? '' : `<p class="fdnone">${i(fdt('none'))}</p>`}`
    + `<button type="button" class="fdpplk" data-act="go" data-to="kon">${i(fdt('pplS'))}</button>`
    + (soon.length ? `<h3 class="fdsec">${i(fdt('soon'))}</h3><div class="dhcard fdlst">${soon.slice(0, 5).map(([d, p]) => { const n = stDays(d.end); return `<button type="button" class="fdrow" data-act="dzopen" data-id="${i(d.id)}"><span class="fdring" style="--c:${n <= 30 ? '#E0533C' : n <= 90 ? '#E3963A' : '#2E9E5B'};--p:${Math.max(8, 100 - n / 2)}"><b>${n}</b></span><span class="fdtx"><b>${i((d.title || '—') + ' · ' + (p.first || fdName(p)))}</b><small>→ ${i(fdDate(d.end))}</small></span><em>›</em></button>`; }).join('')}</div>` : '')
    + (rec.length ? `<h3 class="fdsec">${i(fdt('recent'))}</h3><div class="dhcard fdlst">${rec.map(d => fdDocRow(d, pn(d))).join('')}</div>` : '');
}
const rsAddFd = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
function fdPerson(p) {
  const D = fdDocs(p.id).sort((a, b) => (b.ts || 0) - (a.ts || 0)), on = fdRemOn(p);
  return `<div class="fdhero"><button type="button" class="fdphb" data-act="fmdph" data-id="${i(p.id)}">${fdAv(p, 78)}<i class="fdcam">${fdSv('cam', 14)}</i></button><div class="fdtx"><h2>${i(fdName(p))}</h2><small>${i([fdRelL(p), p.fdYears].filter(Boolean).join(' · '))} · ${i(fdt('docs', { n: D.length }))}</small>${p.fdMem ? `<span class="fdmb">✦ ${i(fdt('mem'))}</span>` : ''}</div></div>`
    + (p.fdMem ? '' : `<button type="button" class="fdtg" data-act="fmdrem" data-id="${i(p.id)}">${fdSv('bell', 20)}<span class="fdtx"><b>${i(fdt('rem'))}</b><small>${i(on ? fdt('rem_on') : fdt('rem_off'))}</small></span><span class="pgtg${on ? ' on' : ''}"><i></i></span></button>`)
    + `<div class="fdbar"><button type="button" class="dkk" data-act="fmdscan" data-id="${i(p.id)}"><span>${fdSv('cam', 21)}</span><b>${i(fdt('addDoc'))}</b></button><button type="button" class="dkk" data-act="fmdph" data-id="${i(p.id)}"><span>${fdSv('gal', 21)}</span><b>${i(fdt('photo'))}</b></button><button type="button" class="dkk" data-act="fmdmem" data-id="${i(p.id)}"><span>${fdSv('star', 21)}</span><b>${i(fdt('mem'))}</b></button><button type="button" class="dkk" data-act="fmdedit" data-id="${i(p.id)}"><span>${fdSv('pen', 21)}</span><b>${i(fdt('edit'))}</b></button></div>`
    + `<h3 class="fdsec">${i(fdt('pdocs'))}</h3><div class="dhcard fdlst">${D.length ? D.map(d => fdDocRow(d)).join('') : `<p class="fdnone">${i(fdt('nodocs'))}</p>`}</div>`;
}
function fdForm(p) {
  const rel = m.fdRelPick || '', rn = m.fdRelOwn || (rel && rel !== 'other' ? fdt('r_' + rel) : '');
  return `<div class="dhcard fdform"><h3 class="fdsec">${i(p ? fdName(p) : fdt('newp'))}</h3><label>${i(fdt('who'))}</label><button type="button" class="field knsel fdrel" data-act="fmdrel"><b class="${rn ? '' : 'no'}">${i(rn || kxnL('pick'))}</b><em>▾</em></button>
<label>${i(fdt('name'))}</label><input class="field fdin" data-fd="name" value="${i(p ? fdName(p) : '')}" autocomplete="off"><label>${i(fdt('years'))}</label><input class="field fdin" data-fd="years" value="${i(p ? p.fdYears || '' : '')}" placeholder="1931 – 2009" autocomplete="off">
<div class="fdbtns">${p ? `<button type="button" class="fddel" data-act="fmddel" data-id="${i(p.id)}">${i(fdt('del'))}</button>` : `<button type="button" class="fdcan" data-act="fmdcancel">${i(fdt('cancel'))}</button>`}<button type="button" class="fdsave" data-act="fmdsave" data-id="${i(p ? p.id : '')}">${i(fdt('save'))}</button></div></div>`;
}
function fdScreen() {
  const P = fdPpl(), p = m.fdp && P.find(x => x.id === m.fdp);
  let body = m.fdForm ? fdForm(m.fdForm === 'new' ? null : p) : p ? fdPerson(p) : fdOverview();
  const title = p && !m.fdForm ? (p.first || fdName(p)) : fdt('t');
  return `<div class="screen dhome fdscr${p && p.fdMem && !m.fdForm ? ' fdmem' : ''}"><div class="sub-hdr"><button class="iconbtn" data-act="fmdback" aria-label="back">${_('back')}</button><div class="ttl"><h2>${i(title)}</h2></div>${!p && !m.fdForm ? `<button type="button" class="iconbtn" data-act="fmdnew" aria-label="+">＋</button>` : '<span></span>'}</div>${body}<input type="file" accept="image/*" class="fdfile" hidden><input type="file" accept="image/*" capture="environment" class="fdfilec" hidden></div>`;
}
(Hooks.h.screen = Hooks.h.screen || []).unshift(() => { try { if (m.route === 'fdoc') return fdScreen(); } catch (e) { Hooks.err('fdscreen', e); } });
const fdP = id => fdPpl().find(x => x.id === id);
Hooks.act('fmdopen', d => { m.fdp = d.id; m.fdForm = null; if (m.route !== 'fdoc') R('fdoc'); else v(); });
Hooks.act('fmdback', () => { if (m.fdForm) { m.fdForm = null; v(); return; } if (m.fdp) { m.fdp = null; v(); return; } try { back(); } catch { R('home'); } });
Hooks.act('fmdnew', () => { m.fdForm = 'new'; m.fdRelPick = ''; m.fdRelOwn = ''; if (m.route !== 'fdoc') R('fdoc'); else v(); });
Hooks.act('fmdedit', d => { m.fdp = d.id; m.fdForm = 'edit'; const p = fdP(d.id); m.fdRelPick = p ? fdRel(p) : ''; m.fdRelOwn = p && p.fam && m.fdRelPick === 'other' ? p.fam.relTxt || '' : ''; v(); });
Hooks.act('fmdcancel', () => { m.fdForm = null; v(); });
Hooks.act('fmdrel', () => kxnPickR(m.fdRelOwn ? '' : m.fdRelPick, m.fdRelOwn, (r, t) => { m.fdRelPick = t ? 'other' : r; m.fdRelOwn = t; const b = document.querySelector('.fdrel b'); if (b) { b.textContent = t || fdt('r_' + r); b.className = ''; } }));
Hooks.act('fmdsave', d => {
  try {
    const val = k => (document.querySelector(`.fdin[data-fd="${k}"]`) || {}).value || '';
    const name = val('name').trim(); if (!name) { const f = document.querySelector('.fdin[data-fd="name"]'); f && f.focus(); return; }
    const parts = name.split(/\s+/); const rel = m.fdRelPick || 'other';
    let p = d.id && fdP(d.id);
    if (!p) { p = { id: V(), first: parts.length > 1 ? parts.slice(0, -1).join(' ') : name, last: parts.length > 1 ? parts[parts.length - 1] : '', cat: 'family', imp: 'h', status: 'active', notes: [], hist: [], files: [], v2: 1 }; Va().push(p); }
    else { p.first = parts.length > 1 ? parts.slice(0, -1).join(' ') : name; p.last = parts.length > 1 ? parts[parts.length - 1] : ''; }
    p.fam = Object.assign({}, p.fam || {}, { rel, relTxt: rel === 'other' ? m.fdRelOwn || '' : '', circle: (p.fam && p.fam.circle) || 'kin' }); p.fdYears = val('years').trim();
    if (/[–-]\s*\d{4}/.test(p.fdYears) && p.fdMem === undefined) p.fdMem = true;
    m.fdp = p.id; m.fdForm = null; $(); v(); try { T(fdt('saved')); } catch { }
  } catch (e) { Hooks.err('fdsave', e); }
});
Hooks.act('fmddel', d => { try { if (!confirm(fdt('delQ'))) return; const p = fdP(d.id); if (!p) return; p.fam = null; if (p.cat === 'family') p.cat = 'other'; m.fdp = null; m.fdForm = null; $(); v(); } catch (e) { Hooks.err('fddel', e); } });
Hooks.act('fmdrem', d => { const p = fdP(d.id); if (!p) return; p.fdRem = !fdRemOn(p); $(); v(); });
Hooks.act('fmdmem', d => { const p = fdP(d.id); if (!p) return; p.fdMem = !p.fdMem; if (p.fdMem && p.photo && p.fdOld === undefined) p.fdOld = true; $(); v(); });
Hooks.act('fmdscan', d => { const p = fdP(d.id); if (!p) return; g.fdNext = { id: p.id, at: Date.now() }; $(); try { T(fdt('scanFor', { n: p.first || fdName(p) })); } catch { } R('sc9'); });
/* photo: small sheet with camera / gallery / old look / remove */
Hooks.act('fmdph', d => {
  const p = fdP(d.id), sc = document.querySelector('.screen.fdscr'); if (!p || !sc) return;
  const w = document.createElement('div'); w.className = 'dksheet fdsh';
  w.innerHTML = `<div class="dkveil" data-dkx="1"></div><div class="dksh"><i class="dkgrab"></i><div class="fdshh">${fdAv(p, 84)}<b>${i(fdName(p))}</b></div>
<button type="button" class="dkshr" data-fdph="cam"><span class="dkri">${fdSv('cam', 19)}</span><span class="dkst"><b>${i(fdt('cam'))}</b></span></button>
<button type="button" class="dkshr" data-fdph="gal"><span class="dkri">${fdSv('gal', 19)}</span><span class="dkst"><b>${i(fdt('gal'))}</b></span></button>
${p.photo ? `<button type="button" class="dkshr" data-fdph="old"><span class="dkri">${fdSv('star', 19)}</span><span class="dkst"><b>${i(fdt('old'))}</b></span><span class="pgtg${p.fdOld ? ' on' : ''}"><i></i></span></button><button type="button" class="dkshr del" data-fdph="del"><span class="dkri">${fdSv('trash', 19)}</span><span class="dkst"><b>${i(fdt('delph'))}</b></span></button>` : ''}
<button type="button" class="dkshc" data-dkx="1">${i(fdt('cancel'))}</button></div>`;
  w.dataset.pid = p.id; sc.appendChild(w); requestAnimationFrame(() => w.classList.add('on'));
});
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-fdph]'); if (!b) return; const sh = b.closest('.fdsh'), p = sh && fdP(sh.dataset.pid); if (!p) return;
  const k = b.dataset.fdph;
  if (k === 'cam' || k === 'gal') { const inp = document.querySelector(k === 'cam' ? '.screen.fdscr .fdfilec' : '.screen.fdscr .fdfile'); if (!inp) return; inp.dataset.pid = p.id; inp.value = ''; inp.click(); sh.remove(); return; }
  if (k === 'old') { p.fdOld = !p.fdOld; $(); sh.remove(); v(); return; }
  if (k === 'del') { delete p.photo; $(); sh.remove(); v(); }
}, true);
document.addEventListener('change', e => {
  const inp = e.target; if (!inp.matches || !inp.matches('.fdfile,.fdfilec')) return; const f = inp.files && inp.files[0], p = fdP(inp.dataset.pid); if (!f || !p) return;
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => { try { const S = 320, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = Math.max(S / img.width, S / img.height), w = img.width * k, h = img.height * k;
    x.drawImage(img, (S - w) / 2, (S - h) / 2, w, h); p.photo = c.toDataURL('image/jpeg', .82); URL.revokeObjectURL(url); $(); v(); } catch (er) { Hooks.err('fdphoto', er); } };
  img.src = url;
}, true);
/* the next scan after «Hinzufügen» in a person's folder belongs to that person */
Hooks.on('render', () => {
  try {
    const n = g.fdNext; if (!n) return; if (Date.now() - n.at > 20 * 60e3) { delete g.fdNext; return; }
    const d = Ke().items.filter(x => (x.ts || 0) > n.at - 2000).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0];
    if (d && (!d.who || d.who === 'me')) { d.who = n.id; delete g.fdNext; $(); }
  } catch (e) { Hooks.err('fdnext', e); }
});
/* «Wessen Dokument?» on top of every document */
Hooks.on('render', () => {
  try {
    if (m.route !== 'bdoc') return; const sc = document.querySelector('.screen.dzv'); if (!sc || sc.querySelector('.fdwho')) return;
    const P = fdPpl(); if (!P.length) return; const d = Ke().items.find(x => x.id === m.bdid); if (!d) return;
    const cur = d.who || 'me';
    const row = document.createElement('div'); row.className = 'fdwho';
    row.innerHTML = `<small>${i(fdt('whose'))}</small><div class="fdwr">${['me'].concat(P).map(p => { const id = p === 'me' ? 'me' : p.id; return `<button type="button" class="fdwb${cur === id ? ' on' : ''}" data-act="fmdwho" data-id="${i(id)}">${fdAv(p, 40)}<b>${i(p === 'me' ? fdt('me') : (p.first || fdName(p)))}</b></button>`; }).join('')}<button type="button" class="fdwb" data-act="fmdnew">${'<span class="fdav add" style="width:40px;height:40px"><b>＋</b></span>'}<b>${i(fdt('add'))}</b></button></div>`;
    const a = sc.querySelector('.dkbar') || sc.querySelector('.dkhero') || sc.querySelector('.bghd'); if (a) a.after(row);
  } catch (e) { Hooks.err('fdwho', e); }
});
Hooks.act('fmdwho', d => { try { const x = Ke().items.find(z => z.id === m.bdid); if (!x) return; x.who = d.id; $(); document.querySelectorAll('.fdwb').forEach(b => b.classList.toggle('on', b.dataset.id === d.id)); } catch (e) { Hooks.err('fdwhoset', e); } });
/* Fristen: documents of people with reminders off (or «Andenken») stay quiet */
try {
  const _dl = stDlAll; stDlAll = function () {
    const L2 = _dl.apply(this, arguments);
    try { const quiet = new Set(fdPpl().filter(p => !fdRemOn(p)).map(p => p.id)); if (!quiet.size) return L2;
      const qd = new Set(Ke().items.filter(d => quiet.has(d.who)).map(d => d.id));
      return L2.filter(t => { const m2 = /data-id="([^"]+)"/.exec(t.act || ''); return !(m2 && qd.has(m2[1])) && !(t.id && qd.has(t.id)); }); } catch { return L2; }
  };
} catch (e) { Hooks.err('fddl', e); }
/* entry: tile in «Alle Bereiche» next to Reisen */
Hooks.on('render', () => {
  try {
    if (m.route !== 'dall') return; const gr = document.querySelector('.screen.brall .dhgrid.brg'); if (!gr || gr.querySelector('.fdtile')) return;
    gr.querySelectorAll(':scope>.brt[data-to="people"]').forEach(x => x.remove()); /* one tile only: contacts stay in «Kontakte» */
    const brm = document.querySelector('.screen.brall .brm'); if (brm && !brm.querySelector('[data-to="people"]')) { const k = document.createElement('button'); k.type = 'button'; k.className = 'brw stdall fdppl'; k.dataset.act = 'go'; k.dataset.to = 'people';
      k.innerHTML = `<span class="fbcalm"><svg class="dhi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8.5" r="3"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M3.5 19c.7-3.2 2.8-5 5.5-5s4.8 1.8 5.5 5M15 14.2c2.6-.3 4.6 1.3 5.3 4.3"/></svg></span><span>${i(fdt('ppl'))}</span>`;
      const nz = brm.querySelector('[data-to="notiz"]'); nz ? nz.after(k) : brm.appendChild(k); }
    const b = document.createElement('button'); b.type = 'button'; b.className = 'dht brt fdtile'; b.dataset.act = 'go'; b.dataset.to = 'fdoc';
    b.innerHTML = `<span class="ddf ikf" style="--c:#C2557A">${fdSv('fam', 22)}</span><b>${i(fdt('t'))}</b>${fdPpl().length ? `<em>${fdPpl().length}</em>` : ''}`; gr.appendChild(b);
  } catch (e) { Hooks.err('fdtile', e); }
});
Hooks.css('docs-familie', `
.fdlead{margin:0 6px 10px;font-size:14px!important;color:#4A5468}
.fdav{position:relative;flex:none;display:grid;place-items:center;border-radius:50%;font:800 17px var(--body);color:color-mix(in srgb,var(--c) 75%,#000);background-size:cover;background-position:center;
 background-color:#fff;background-image:radial-gradient(120% 90% at 30% 20%,rgba(255,255,255,.95),color-mix(in srgb,var(--c) 28%,rgba(255,255,255,.6)) 55%,color-mix(in srgb,var(--c) 50%,rgba(255,255,255,.45)));
 box-shadow:0 0 0 2px rgba(255,255,255,.95),0 0 0 3.5px color-mix(in srgb,var(--c) 42%,#fff),inset 0 2px 0 rgba(255,255,255,.9),0 8px 16px color-mix(in srgb,var(--c) 25%,transparent)}
.fdav.ph b{display:none}.fdav.ph{box-shadow:0 0 0 2.5px #fff,0 0 0 4px color-mix(in srgb,var(--c) 45%,#fff),0 8px 16px rgba(0,0,0,.18)}
.fdav.mem:not(.ph){filter:sepia(.35) saturate(.85)}.fdav.mem{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #D9C58F,0 0 14px rgba(217,197,143,.6)}.fdav.old{filter:sepia(.75) contrast(.9) brightness(1.03)}
.fdav.add{width:62px;height:62px;color:#1E9A3A;background:rgba(255,255,255,.75);box-shadow:0 0 0 2px #fff,0 0 0 3.5px rgba(150,190,225,.6)}.fdav.add b{font:400 26px var(--body)}
.fdgrid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));row-gap:14px;padding:16px 6px!important}
.fdp{position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;border:0;background:none;padding:0;font-family:var(--body);color:var(--ink);min-width:0}
.fdp b{font:700 13px var(--body);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fdp small{font-size:11px!important;line-height:1.2!important;color:#5B6475;text-align:center}
.fdp:active .fdav{transform:translateY(2px) scale(.93)}.fdav{transition:transform .16s cubic-bezier(.34,1.56,.64,1)}
.fdz,.fdst{position:absolute;top:-2px;right:calc(50% - 36px);width:20px;height:20px;border-radius:10px;display:grid;place-items:center;font:800 11px var(--body);font-style:normal;box-shadow:0 0 0 2px #fff}
.fdz{color:#fff;background:#8A93A5}.fdst{color:#7A5410;background:#FFE7A6}
.fdsec{font:800 12.5px var(--body);letter-spacing:.06em;text-transform:uppercase;margin:14px 6px 6px!important;color:#3A4456}
.fdlst{padding:2px 14px!important}.fdrow{display:flex;width:100%;align-items:center;gap:11px;padding:9px 0;border:0;border-bottom:1px solid rgba(120,130,160,.14);background:none;text-align:left;font-family:var(--body);color:var(--ink)}.fdrow:last-child{border-bottom:0}
.fdrow>em{font-style:normal;color:#9AA3B5;font-size:20px}.fdtx{flex:1;min-width:0;display:flex;flex-direction:column}.fdtx b{font:700 15px var(--body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fdtx small{font-size:12.5px!important;line-height:1.3!important;color:#5B6475}
.fdring{flex:none;position:relative;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--c) calc(var(--p)*1%),rgba(140,150,170,.18) 0)}.fdring:before{content:"";position:absolute;inset:4px;border-radius:50%;background:#fff}.fdring b{position:relative;font:800 13px var(--body);color:var(--c)}
.fdpplk{display:block;width:100%;margin:2px 0 4px;padding:10px 14px;border:0;border-radius:16px;text-align:left;font:700 13.5px var(--body);color:#1F5F96;background:rgba(255,255,255,.6)}:root[data-bd="dunkel"] .fdpplk{background:rgba(255,255,255,.06);color:#9FD6FF}
.fdnone{margin:10px 6px;font-size:14px!important;color:#5B6475}
.fdhero{display:flex;gap:14px;align-items:center;margin:4px 4px 12px}.fdhero h2{font:800 22px var(--body);margin:0;color:var(--ink)}
.fdphb{position:relative;border:0;background:none;padding:0}.fdcam{position:absolute;right:-2px;bottom:-2px;width:28px;height:28px;border-radius:14px;display:grid;place-items:center;color:#1A2A40;background:linear-gradient(165deg,#fff,#dcecfb);box-shadow:0 0 0 2px #fff,0 2px 6px rgba(0,0,0,.2)}
.fdmb{align-self:flex-start;margin-top:6px;font:800 12px var(--body);padding:4px 10px;border-radius:12px;color:#7A5410;background:linear-gradient(180deg,#FFF4D6,#FFE7A6)}
.fdtg{display:flex;width:100%;align-items:center;gap:12px;padding:12px 14px;margin:0 0 12px;border:0;border-radius:20px;text-align:left;font-family:var(--body);color:#1A2A40;background:rgba(255,255,255,.88);box-shadow:0 0 0 1px #fff,0 6px 14px rgba(60,90,140,.08)}
.fdbar{display:flex;justify-content:space-around;gap:4px;padding:12px 6px;margin:0 0 6px;border-radius:24px;background:rgba(255,255,255,.82);border:1px solid #fff;box-shadow:0 8px 20px rgba(60,90,140,.08)}
.screen.fdmem{background:radial-gradient(60% 25% at 85% 4%,rgba(246,231,195,.9) 0,transparent 70%),linear-gradient(180deg,rgba(245,240,230,.95),rgba(238,231,218,.95))!important}
.fdform{padding:14px!important}.fdform label{display:block;font:700 12.5px var(--body);color:#5B6475;margin:10px 2px 6px}
.fdchips{display:flex;flex-wrap:wrap;gap:7px}.fdchips button{border:0;font:700 13.5px var(--body);padding:8px 13px;border-radius:16px;background:#fff;color:#1A2030;box-shadow:0 0 0 1.5px rgba(150,190,225,.55)}.fdchips button.on{background:#1F7A47!important;color:#fff!important;box-shadow:none}
.fdin{width:100%}.fdbtns{display:flex;gap:10px;margin-top:14px}.fdbtns button{flex:1;padding:13px;border:0;border-radius:16px;font:800 15px var(--body)}
.fdsave{color:#fff;background:linear-gradient(180deg,#34A866,#1F7A47)}.fdcan{background:#fff;color:#1A2030;box-shadow:0 0 0 1px rgba(120,140,170,.3)}.fddel{background:#FFF0F0;color:#C0303F}
.fdwho{margin:0 0 12px;padding:10px 12px;border-radius:20px;background:rgba(255,255,255,.82);border:1px solid #fff}.fdwho>small{display:block;font:800 11.5px var(--body)!important;letter-spacing:.05em;text-transform:uppercase;color:#3A4456;margin:0 2px 8px}
.fdwr{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding:3px 3px 2px}.fdwr::-webkit-scrollbar{display:none}
.fdwb{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;border:0;background:none;padding:0;font-family:var(--body)}.fdwb b{font:600 11.5px var(--body);color:var(--ink);max-width:62px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fdwb.on:not(#fx),.fdwb:not(#fx){background:none!important;box-shadow:none!important;color:var(--ink)!important}.fdwb.on .fdav{box-shadow:0 0 0 2.5px #fff,0 0 0 5px #2E9E5B,0 6px 14px rgba(46,158,91,.35)}.fdwb.on b{color:#1F7A47!important;font-weight:800}
.fdshh{display:flex;flex-direction:column;align-items:center;gap:8px;margin:4px 0 8px}.fdshh b{font:800 16px var(--body)}
.fdtile .ddf{margin:0 auto 4px}
:root[data-bd="dunkel"] .fdlead,:root[data-bd="dunkel"] .fdp small,:root[data-bd="dunkel"] .fdtx small,:root[data-bd="dunkel"] .fdnone{color:#9AA3B5!important}
:root[data-bd="dunkel"] .fdsec{color:#C8D2E0}:root[data-bd="dunkel"] :is(.fdtg,.fdbar,.fdwho){background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);box-shadow:none;color:#E6EDF5}
:root[data-bd="dunkel"] .fdring:before{background:#141C28}:root[data-bd="dunkel"] .fdchips button{background:rgba(255,255,255,.08);color:#fff}
:root[data-bd="dunkel"] .screen.fdmem{background:radial-gradient(60% 25% at 85% 4%,rgba(217,197,143,.18) 0,transparent 70%),linear-gradient(180deg,#14120E,#1A1712)!important}
`);
