// v145 – Automatic versions («Zeitmaschine»): once a day the whole data state is kept in the phone's database (IndexedDB
// bdocs-core, keys D:YYYY-MM-DD), the last 7 days. «Sicherheit» → «Automatische Versionen» lists them; restoring one first keeps
// the current state as P:<time> (the last 3), so a restore can itself be undone. Page pictures live in their own database and
// are not touched. Nothing leaves the phone.
const VS_S = {
  row: ['Автоматические версии', 'Automatische Versionen', 'Automatic versions'],
  rowS: ['последние 7 дней · на этом телефоне', 'die letzten 7 Tage · auf diesem Telefon', 'the last 7 days · on this phone'],
  t: ['Вернуть состояние', 'Stand zurückholen', 'Restore a state'],
  lead: ['Каждый день приложение само сохраняет состояние данных. Если что-то удалили или изменили по ошибке, можно вернуть день. Фотографии страниц остаются как есть.', 'Die App hält jeden Tag selbst einen Stand Ihrer Daten fest. Wurde etwas versehentlich gelöscht oder geändert, holen Sie einen Tag zurück. Die Seitenbilder bleiben, wie sie sind.', 'Every day the app keeps a state of your data by itself. If something was deleted or changed by mistake, bring a day back. Page pictures stay as they are.'],
  none: ['Версий ещё нет – первая появится сегодня.', 'Noch keine Versionen – die erste entsteht heute.', 'No versions yet – the first is made today.'],
  cnt: ['%d док. · %c договоров · %t задач', '%d Dok. · %c Verträge · %t Aufgaben', '%d docs · %c contracts · %t tasks'],
  before: ['перед восстановлением', 'vor dem Zurückholen', 'before a restore'],
  q: ['Вернуть данные к состоянию «%w»? Текущее состояние сохранится, его тоже можно будет вернуть.', 'Daten auf den Stand „%w“ zurücksetzen? Der jetzige Stand wird vorher gesichert und lässt sich ebenfalls zurückholen.', 'Reset the data to “%w”? The current state is kept first and can be brought back too.'],
  go: ['Вернуть', 'Zurückholen', 'Restore'], no: ['Отмена', 'Abbrechen', 'Cancel'],
  ok: ['Состояние «%w» восстановлено', 'Stand „%w“ zurückgeholt', 'State “%w” restored'], err: ['Не получилось – данные не изменены', 'Hat nicht geklappt – nichts wurde geändert', 'That did not work – nothing was changed'],
};
const vst = (k, o) => { let s = cv5n(VS_S[k] || [k]); if (o) for (const p in o) s = s.split('%' + p).join(o[p]); return s; };
let vsDb = null;
const vsOpen = () => vsDb ? Promise.resolve(vsDb) : new Promise(res => { try { const r = indexedDB.open('bdocs-core', 1); r.onupgradeneeded = () => { try { r.result.createObjectStore('kv'); } catch { } }; r.onsuccess = () => { vsDb = r.result; res(vsDb); }; r.onerror = () => res(null); r.onblocked = () => res(null); } catch { res(null); } });
const vsReq = (mode, fn) => vsOpen().then(db => db ? new Promise(res => { try { const tx = db.transaction('kv', mode), st = tx.objectStore('kv'), q = fn(st); tx.oncomplete = () => res(q ? q.result : true); tx.onerror = tx.onabort = () => res(null); } catch { res(null); } }) : null);
const vsDay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const vsCount = s => { try { const items = ((s.cats || []).flatMap(c => c.items || [])); return { d: items.filter(x => x && !x.type && !x.del).length, c: items.filter(x => x && x.type === 'ins' && !x.del).length, t: (s.tasks || []).filter(x => !x.done).length }; } catch { return { d: 0, c: 0, t: 0 }; } };
let vsDone = '';
/* v146: with «Verstärkter Schutz» a version is stored sealed ({sealed}) instead of as plain JSON */
const vsBx = () => window.__bdx && window.__bdx.key ? window.__bdx : null;
const vsPack = async (json, n) => { const X = vsBx(); return X ? { ts: Date.now(), n, sealed: await X.seal(json) } : { ts: Date.now(), json, n }; };
const vsJson = async rec => { if (!rec) return null; if (rec.json) return rec.json; if (rec.sealed) { const X = vsBx(); return X ? X.openStr(rec.sealed) : null; } return null; };
async function vsSnap() {
  try {
    if (!m.logged || !g || !g.cats) return; const day = vsDay(); if (vsDone === day) return; vsDone = day;
    const have = await vsReq('readonly', st => st.get('D:' + day)); if (have) return;
    const rec = await vsPack(JSON.stringify(g), vsCount(g)); await vsReq('readwrite', st => st.put(rec, 'D:' + day));
    await vsPrune();
  } catch (e) { Hooks.err('vssnap', e); }
}
async function vsPrune() {
  const keys = (await vsReq('readonly', st => st.getAllKeys())) || [];
  const D = keys.filter(k => /^D:/.test(k)).sort().reverse(), P = keys.filter(k => /^P:/.test(k)).sort().reverse();
  const del = D.slice(7).concat(P.slice(3)); if (del.length) await vsReq('readwrite', st => { del.forEach(k => st.delete(k)); return null; });
}
/* the morning state: the first render after sign-in each day; and once more on a save, in case the app stayed open over midnight */
Hooks.on('render', () => { if (m.logged && vsDone !== vsDay()) setTimeout(vsSnap, 1500); });
Hooks.on('save', () => { if (vsDone !== vsDay()) setTimeout(vsSnap, 50); });
const vsWhen = k => { if (/^P:/.test(k)) { const d = new Date(+k.slice(2)); return vst('before') + ' · ' + d.toLocaleString(he(), { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); } const d = new Date(k.slice(2) + 'T12:00:00'); return d.toLocaleDateString(he(), { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }); };
async function vsList() {
  const keys = ((await vsReq('readonly', st => st.getAllKeys())) || []).filter(k => /^[DP]:/.test(k)).sort((a, b) => (b.slice(2) > a.slice(2) ? 1 : -1));
  const rows = [];
  for (const k of keys) { const rec = await vsReq('readonly', st => st.get(k)); if (rec && (rec.json || rec.sealed)) rows.push({ k, n: rec.n || { d: 0, c: 0, t: 0 } }); }
  rows.sort((a, b) => (/^P:/.test(a.k) ? +a.k.slice(2) : Date.parse(a.k.slice(2))) < (/^P:/.test(b.k) ? +b.k.slice(2) : Date.parse(b.k.slice(2))) ? 1 : -1);
  H(vst('t'), `<div class="vsl"><p class="dnnote">${i(vst('lead'))}</p>${rows.length ? `<div class="dhcard odl">${rows.map(r => `<button type="button" class="odr zlr vsrow" data-vs="${i(r.k)}">${iknF('clock', '#5B7BB5', 's')}<span><b>${i(vsWhen(r.k))}</b><small>${i(vst('cnt', { d: r.n.d, c: r.n.c, t: r.n.t }))}</small></span>${dhi('chev', 'sm')}</button>`).join('')}</div>` : `<p class="dhnone">${i(vst('none'))}</p>`}</div>`, el => {
    el.addEventListener('click', e => { const b = e.target.closest('[data-vs]'); if (!b) return; e.preventDefault(); el.remove(); vsAsk(b.dataset.vs); });
  });
}
function vsAsk(k) {
  H(vst('t'), `<div class="bsvys"><p class="dnnote">${i(vst('q', { w: vsWhen(k) }))}</p><button type="button" class="bsvplus" data-vsgo="1">${i(vst('go'))}</button><button type="button" class="linkbtn" data-vsno="1">${i(vst('no'))}</button></div>`, el => {
    el.addEventListener('click', async e => {
      if (e.target.closest('[data-vsno]')) { e.preventDefault(); el.remove(); return; }
      if (!e.target.closest('[data-vsgo]')) return; e.preventDefault(); el.remove();
      try {
        const rec = await vsReq('readonly', st => st.get(k)); const js = await vsJson(rec); if (!js) throw new Error('none');
        const next = JSON.parse(js); if (!next || !Array.isArray(next.cats)) throw new Error('bad');
        const keep = await vsPack(JSON.stringify(g), vsCount(g)); const ok = await vsReq('readwrite', st => st.put(keep, 'P:' + Date.now())); if (!ok) throw new Error('keep');
        await vsPrune(); g0(next); $(); vsDone = vsDay(); try { tlxLog('restore', vsWhen(k)); } catch { }
        v(); T(vst('ok', { w: vsWhen(k) }));
      } catch (er) { Hooks.err('vsrestore', er); T(vst('err')); }
    });
  });
}
Hooks.act('vslist', () => { vsList(); });
/* the row in «Sicherheit», under «Sicherung jetzt» */
Hooks.on('render', () => {
  try {
    if (m.route !== 'bsxs') return; const bk = document.querySelector('.screen [data-act="pvbk"].bsxr'); if (!bk || document.querySelector('.screen .vsrowi')) return;
    bk.insertAdjacentHTML('afterend', `<button type="button" class="odr zlr bsxr vsrowi" data-act="vslist">${iknF('clock', '#5B7BB5', 's')}<span><b>${i(vst('row'))}</b><small>${i(vst('rowS'))}</small></span>${dhi('chev', 'sm')}</button>`);
  } catch (e) { Hooks.err('vsrow', e); }
});

/* v146: seal or open every stored version at once (used when «Verstärkter Schutz» is switched on or off) */
async function vsConvert(seal) {
  const X = window.__bdx; if (!X || !X.key) return;
  const keys = ((await vsReq('readonly', st => st.getAllKeys())) || []).filter(k => /^[DP]:/.test(k));
  for (const k of keys) {
    const rec = await vsReq('readonly', st => st.get(k)); if (!rec) continue;
    if (seal && rec.json) { const s = await X.seal(rec.json); await vsReq('readwrite', st => st.put({ ts: rec.ts, n: rec.n, sealed: s }, k)); }
    else if (!seal && rec.sealed) { const json = await X.openStr(rec.sealed); await vsReq('readwrite', st => st.put({ ts: rec.ts, n: rec.n, json }, k)); }
  }
}
