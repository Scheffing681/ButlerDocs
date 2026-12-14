// v146 – «Verstärkter Schutz» in «Sicherheit»: switch on (app code + recovery key), switch off, change the code.
// The key handling lives in index.html (window.__bdx, before the app starts). Here: the page pictures and files (vt, Ic) are
// sealed and opened transparently while the key is open, and existing data is converted when the protection changes.
const BDX_S = {
  row: ['Усиленная защита', 'Verstärkter Schutz', 'Enhanced protection'],
  on: ['включена · всё зашифровано, при запуске – код', 'an · alles verschlüsselt, beim Start der Code', 'on · everything encrypted, code at start'],
  off: ['зашифровать все данные на телефоне', 'alle Daten auf dem Telefon verschlüsseln', 'encrypt all data on the phone'],
  needCode: ['Сначала задайте код приложения – им будут открываться данные.', 'Legen Sie zuerst einen App-Code fest – mit ihm werden die Daten geöffnet.', 'Set an app code first – it opens the data.'],
  t1: ['Включить усиленную защиту', 'Verstärkten Schutz einschalten', 'Switch on enhanced protection'],
  p1: ['Документы, договоры, заметки, фото страниц и файлы будут храниться на телефоне зашифрованными. При каждом запуске приложение спросит код (Face ID при запуске не работает).', 'Dokumente, Verträge, Notizen, Seitenbilder und Dateien werden auf dem Telefon verschlüsselt gespeichert. Bei jedem Start fragt die App nach dem Code (Face ID geht beim Start nicht).', 'Documents, contracts, notes, page pictures and files are stored encrypted on the phone. The app asks for the code at every start (Face ID does not work at start).'],
  p2: ['Важно: без кода и без ключа восстановления данные не откроет никто – ни Вы, ни Butler, ни поддержка.', 'Wichtig: Ohne Code und ohne Wiederherstellungsschlüssel kann niemand die Daten öffnen – weder Sie noch Butler noch ein Support.', 'Important: without the code and without the recovery key nobody can open the data – not you, not Butler, not any support.'],
  cur: ['Текущий код приложения', 'Aktueller App-Code', 'Current app code'], wrong: ['Неверный код', 'Falscher Code', 'Wrong code'], next: ['Дальше', 'Weiter', 'Next'],
  t2: ['Ключ восстановления', 'Wiederherstellungsschlüssel', 'Recovery key'],
  p3: ['Если забудете код, этот ключ откроет данные. Запишите его на бумаге или сохраните вне телефона. Здесь он больше не будет показан.', 'Wenn Sie den Code vergessen, öffnet dieser Schlüssel die Daten. Schreiben Sie ihn auf Papier oder speichern Sie ihn außerhalb des Telefons. Er wird hier nicht noch einmal gezeigt.', 'If you forget the code, this key opens the data. Write it on paper or keep it outside the phone. It will not be shown here again.'],
  copy: ['Скопировать', 'Kopieren', 'Copy'], copied: ['Скопировано', 'Kopiert', 'Copied'], save: ['Сохранить файлом', 'Als Datei sichern', 'Save as a file'],
  conf: ['Для проверки введите последние 4 знака ключа', 'Zur Kontrolle: die letzten 4 Zeichen des Schlüssels', 'To check: the last 4 characters of the key'],
  confBad: ['Не совпадает – посмотрите ключ ещё раз', 'Stimmt nicht – sehen Sie den Schlüssel noch einmal an', 'Does not match – look at the key again'],
  go: ['Включить защиту', 'Schutz einschalten', 'Switch on protection'], busy: ['Шифрую… %n из %m', 'Verschlüssele… %n von %m', 'Encrypting… %n of %m'],
  done: ['Усиленная защита включена', 'Verstärkter Schutz ist an', 'Enhanced protection is on'], fail: ['Не получилось – данные не изменены', 'Hat nicht geklappt – nichts wurde geändert', 'That did not work – nothing was changed'],
  t3: ['Выключить усиленную защиту', 'Verstärkten Schutz ausschalten', 'Switch off enhanced protection'],
  p4: ['Данные снова будут храниться на телефоне без шифрования.', 'Die Daten werden wieder unverschlüsselt auf dem Telefon gespeichert.', 'The data will be stored unencrypted on the phone again.'],
  offGo: ['Выключить', 'Ausschalten', 'Switch off'], busyOff: ['Расшифровываю… %n из %m', 'Entschlüssele… %n von %m', 'Decrypting… %n of %m'], offDone: ['Усиленная защита выключена', 'Verstärkter Schutz ist aus', 'Enhanced protection is off'],
  t4: ['Сменить код', 'Code ändern', 'Change the code'], p5: ['Пока включена усиленная защита, код нельзя выключить – только сменить.', 'Solange der verstärkte Schutz an ist, lässt sich der Code nur ändern, nicht ausschalten.', 'While enhanced protection is on, the code can only be changed, not switched off.'],
  n1: ['Новый код (4–8 цифр)', 'Neuer Code (4–8 Ziffern)', 'New code (4–8 digits)'], n2: ['Ещё раз', 'Noch einmal', 'Once more'], nErr: ['Коды не совпадают или неверная длина', 'Codes ungleich oder falsche Länge', 'Codes differ or wrong length'],
  chOk: ['Код изменён', 'Code geändert', 'Code changed'], newRec: ['Новый ключ восстановления', 'Neuer Wiederherstellungsschlüssel', 'New recovery key'],
  recOk: ['Новый ключ действует, старый больше не подходит', 'Der neue Schlüssel gilt, der alte nicht mehr', 'The new key is valid, the old one no longer'],
  recFile: ['Butler Docs – ключ восстановления', 'Butler Docs – Wiederherstellungsschlüssel', 'Butler Docs – recovery key'],
};
const bdxT = (k, o) => { let s = cv5n(BDX_S[k] || [k]); if (o) for (const p in o) s = s.split('%' + p).join(o[p]); return s; };
const bdX = () => window.__bdx || null;
const bdxOn = () => { const X = bdX(); return !!(X && X.on() && X.key); };

/* ---------- page pictures and files: sealed while the key is open ---------- */
try {
  const vP = vt.put.bind(vt), vG = vt.get.bind(vt), iP = Ic.put.bind(Ic), iG = Ic.get.bind(Ic);
  vt.put = async function (k, val) { const X = bdX(); if (X && X.key && val instanceof Blob) { const s = await X.seal(new Uint8Array(await val.arrayBuffer())); return vP(k, { bdx: 1, ty: val.type || '', iv: s.iv, ct: s.ct }); } return vP(k, val); };
  vt.get = async function (k) { const val = await vG(k); if (val && val.bdx === 1) { const X = bdX(); if (!X || !X.key) return null; return new Blob([await X.open(val)], { type: val.ty || '' }); } return val; };
  Ic.put = async function (k, val) { const X = bdX(); if (X && X.key && val != null && !(val && val.bdx)) { let js = null; try { js = JSON.stringify(val); } catch { } if (js != null) { const s = await X.seal(js); return iP(k, { bdx: 2, iv: s.iv, ct: s.ct }); } } return iP(k, val); };
  Ic.get = async function (k) { const val = await iG(k); if (val && val.bdx === 2) { const X = bdX(); if (!X || !X.key) return null; return JSON.parse(await X.openStr(val)); } return val; };
  window.__bdxRaw = { vP, vG, iP, iG };
} catch (e) { Hooks.err('bdxwrap', e); }

/* convert everything stored: seal=true on switching on, false on switching off; returns the number of items */
async function bdConvert(seal, prog) {
  const X = bdX(), Rw = window.__bdxRaw; const vk = (await vt.tx('readonly', st => st.getAllKeys())) || []; let ik = []; try { ik = (await Ic.keys()) || []; } catch { }
  const all = vk.length + ik.length; let n = 0; const tick = () => { n++; if (prog && (n % 5 === 0 || n === all)) prog(n, all); };
  for (const k of vk) { const val = await Rw.vG(k);
    if (seal && val instanceof Blob) { const s = await X.seal(new Uint8Array(await val.arrayBuffer())); await Rw.vP(k, { bdx: 1, ty: val.type || '', iv: s.iv, ct: s.ct }); }
    else if (!seal && val && val.bdx === 1) { await Rw.vP(k, new Blob([await X.open(val)], { type: val.ty || '' })); }
    tick(); }
  for (const k of ik) { const val = await Rw.iG(k);
    if (seal && val != null && !(val && val.bdx)) { let js = null; try { js = JSON.stringify(val); } catch { } if (js != null) { const s = await X.seal(js); await Rw.iP(k, { bdx: 2, iv: s.iv, ct: s.ct }); } }
    else if (!seal && val && val.bdx === 2) { await Rw.iP(k, JSON.parse(await X.openStr(val))); }
    tick(); }
  try { await vsConvert(seal); } catch (e) { Hooks.err('bdxvs', e); }
  return all;
}
const bdB64 = b => { const u = new Uint8Array(b); let s = ''; for (let j = 0; j < u.length; j += 32768) s += String.fromCharCode.apply(null, u.subarray(j, j + 32768)); return btoa(s); };

async function bdEnable(code, rec, prog) {
  const X = bdX(); if (!X) throw new Error('nobdx');
  const raw = crypto.getRandomValues(new Uint8Array(32)), key = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
  const cfg = { on: 1, v: 1, lang: g.lang, at: Date.now(), wc: await X.wrap(raw, code, 310000), wr: await X.wrap(raw, X.normRec(rec), 100000) };
  const json = JSON.stringify(g), s = await X.seal(json, key), ts = Date.now();
  await X.idb('readwrite', st => { st.put({ ts, iv: s.iv, ct: s.ct }, 'E'); return null; });
  const back = await X.idb('readonly', st => st.get('E')); if (!back || (await X.openStr(back, key)) !== json) throw new Error('verify');
  /* proven readable: from now on the data lives only sealed */
  localStorage.setItem('bdx', JSON.stringify(cfg)); X.key = key; X.plain = json;
  try { Storage.prototype.removeItem.call(localStorage, 'concierge.v1'); } catch { }
  await X.idb('readwrite', st => { st.delete('S'); return null; });
  await bdConvert(true, prog);
}
async function bdDisable(prog) {
  const X = bdX(); await bdConvert(false, prog);
  const json = JSON.stringify(g); X.key = null; X.plain = null;
  localStorage.setItem('concierge.v1', json); try { window.coreSave && window.coreSave(json, g.ts || Date.now(), true); } catch { }
  await new Promise(r => setTimeout(r, 400));
  await X.idb('readwrite', st => { st.delete('E'); return null; }); localStorage.removeItem('bdx');
}
async function bdRewrapCode(code) { const X = bdX(), c = X.cfg(); const raw = await crypto.subtle.exportKey('raw', X.key); c.wc = await X.wrap(raw, code, 310000); localStorage.setItem('bdx', JSON.stringify(c)); }
async function bdNewRec() { const X = bdX(), c = X.cfg(), rec = X.newRec(); const raw = await crypto.subtle.exportKey('raw', X.key); c.wr = await X.wrap(raw, X.normRec(rec), 100000); localStorage.setItem('bdx', JSON.stringify(c)); return rec; }

/* ---------- the sheets ---------- */
const bdFld = (k, ph) => `<input class="field" type="password" inputmode="numeric" autocomplete="off" data-${k} placeholder="${i(ph || '')}">`;
function bdRecSheet(rec, onOk, title) {
  H(title || bdxT('t2'), `<div class="bsvys bdxrec"><p class="dnnote">${i(bdxT('p3'))}</p><div class="bdxkey">${i(rec)}</div>
    <div class="bdxbtns"><button type="button" class="bsvplus" data-cp>${i(bdxT('copy'))}</button><button type="button" class="bsvplus" data-sv>${i(bdxT('save'))}</button></div>
    <label class="bsvl">${i(bdxT('conf'))}</label><input class="field" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="4" data-cf><small class="verr" data-ce></small>
    <button type="button" class="dcadd gold" data-go>${i(onOk ? bdxT('go') : 'OK')}</button></div>`, el => {
    el.classList.add('bsvsh');
    el.querySelector('[data-cp]').onclick = () => { try { navigator.clipboard.writeText(rec).then(() => T(bdxT('copied'))).catch(() => T(rec)); } catch { T(rec); } };
    el.querySelector('[data-sv]').onclick = async () => { try { const d = await bhost.use('downloads'); d && d.save({ filename: 'butler-docs-schluessel.txt', data: bdxT('recFile') + '\n\n' + rec + '\n' }); } catch { } };
    el.querySelector('[data-go]').onclick = async ev => {
      const b = ev.currentTarget, last = rec.replace(/-/g, '').slice(-4), got = (el.querySelector('[data-cf]').value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (got !== last) { el.querySelector('[data-ce]').textContent = bdxT('confBad'); return; }
      if (!onOk) { el.remove(); return; }
      b.disabled = true; await onOk(el, b);
    };
  });
}
function bdOnFlow() {
  const o = bsxD(); if (!o.pin) { T(bdxT('needCode')); vnxRunAct('bsxcode'); return; }
  H(bdxT('t1'), `<div class="bsvys"><p class="dnnote">${i(bdxT('p1'))}</p><p class="dnnote">⚠ ${i(bdxT('p2'))}</p><label class="bsvl">${i(bdxT('cur'))}</label>${bdFld('c0')}<small class="verr" data-ce></small><button type="button" class="dcadd gold" data-go>${i(bdxT('next'))}</button></div>`, el => {
    el.classList.add('bsvsh');
    el.querySelector('[data-go]').onclick = async () => {
      const code = el.querySelector('[data-c0]').value.trim(); if (await bsxHash(code) !== o.pin) { el.querySelector('[data-ce]').textContent = bdxT('wrong'); return; }
      el.remove(); const rec = bdX().newRec();
      bdRecSheet(rec, async (sh, b) => {
        try { await bdEnable(code, rec, (n, m) => { b.textContent = bdxT('busy', { n, m }); }); try { tlxLog('code', bdxT('done')); } catch { } sh.remove(); v(); T(bdxT('done')); }
        catch (e) { Hooks.err('bdxon', e); try { if (bdX().key && !localStorage.getItem('bdx')) bdX().key = null; } catch { } sh.remove(); v(); T(bdxT('fail')); }
      });
    };
  });
}
function bdOffFlow() {
  H(bdxT('t3'), `<div class="bsvys"><p class="dnnote">${i(bdxT('p4'))}</p><label class="bsvl">${i(bdxT('cur'))}</label>${bdFld('c0')}<small class="verr" data-ce></small><button type="button" class="dcadd gold" data-go>${i(bdxT('offGo'))}</button></div>`, el => {
    el.classList.add('bsvsh');
    el.querySelector('[data-go]').onclick = async ev => {
      const b = ev.currentTarget, code = el.querySelector('[data-c0]').value.trim(), X = bdX();
      try { await X.unwrap(X.cfg().wc, code); } catch { el.querySelector('[data-ce]').textContent = bdxT('wrong'); return; }
      b.disabled = true;
      try { await bdDisable((n, m) => { b.textContent = bdxT('busyOff', { n, m }); }); try { tlxLog('code', bdxT('offDone')); } catch { } el.remove(); v(); T(bdxT('offDone')); }
      catch (e) { Hooks.err('bdxoff', e); el.remove(); v(); T(bdxT('fail')); }
    };
  });
}
function bdCodeFlow() {
  H(bdxT('t4'), `<div class="bsvys"><p class="dnnote">${i(bdxT('p5'))}</p><label class="bsvl">${i(bdxT('cur'))}</label>${bdFld('c0')}<label class="bsvl">${i(bdxT('n1'))}</label>${bdFld('c1')}<label class="bsvl">${i(bdxT('n2'))}</label>${bdFld('c2')}<small class="verr" data-ce></small>
   <button type="button" class="dcadd gold" data-go>${i(bdxT('t4'))}</button><button type="button" class="linkbtn" data-nr>${i(bdxT('newRec'))}</button></div>`, el => {
    el.classList.add('bsvsh'); const o = bsxD(), e = el.querySelector('[data-ce]');
    const check = async () => { if (await bsxHash(el.querySelector('[data-c0]').value.trim()) !== o.pin) { e.textContent = bdxT('wrong'); return false; } return true; };
    el.querySelector('[data-go]').onclick = async () => {
      if (!(await check())) return; const a = el.querySelector('[data-c1]').value.trim(), b = el.querySelector('[data-c2]').value.trim();
      if (!/^\d{4,8}$/.test(a) || a !== b) { e.textContent = bdxT('nErr'); return; }
      try { await bdRewrapCode(a); o.pin = await bsxHash(a); if (o.ges) { try { kgG().pin = await kgHash(a); } catch { } } $(); el.remove(); v(); T(bdxT('chOk')); } catch (er) { Hooks.err('bdxcode', er); T(bdxT('fail')); }
    };
    el.querySelector('[data-nr]').onclick = async () => { if (!(await check())) return; try { const rec = await bdNewRec(); el.remove(); bdRecSheet(rec, null, bdxT('newRec')); T(bdxT('recOk')); } catch (er) { Hooks.err('bdxrec', er); T(bdxT('fail')); } };
  });
}
Hooks.act('bdxtog', () => { bdxOn() ? bdOffFlow() : bdOnFlow(); });
/* while the protection is on, «App-Code» changes the code instead of switching it off */
document.addEventListener('click', e => { try { const a = e.target.closest && e.target.closest('[data-act="bsxcode"]'); if (!a || !bdxOn()) return; e.preventDefault(); e.stopImmediatePropagation(); bdCodeFlow(); } catch { } }, true);
/* a new code chosen with the recovery key at start becomes the app code */
Hooks.on('render', () => { try { const nc = window.__bdxNewCode; if (!nc) return; delete window.__bdxNewCode; bsxHash(nc).then(h => { bsxD().pin = h; $(); }); } catch (e) { Hooks.err('bdxnc', e); } });
/* the row in «Sicherheit», under the app code */
Hooks.on('render', () => {
  try {
    if (m.route !== 'bsxs') return; const sc = document.querySelector('.screen'); if (!sc || sc.querySelector('.bdxrow')) return;
    const row = [...sc.querySelectorAll('[data-act="bsxcode"]')].map(x => x.closest('.bsxr')).find(Boolean); if (!row) return; const on = bdxOn();
    row.insertAdjacentHTML('afterend', `<div class="odr zlr bsxr bdxrow">${iknF('lock', on ? '#2F7A4E' : '#8A93A0', 's')}<span><b>${i(bdxT('row'))}</b><small>${i(on ? bdxT('on') : bdxT('off'))}</small></span><button type="button" class="bsxtg${on ? ' on' : ''}" data-act="bdxtog" role="switch" aria-checked="${on}" aria-label="${i(bdxT('row'))}"></button></div>`);
  } catch (e) { Hooks.err('bdxrow', e); }
});
Hooks.css('docs-schutz', `.bdxkey{font:700 19px ui-monospace,Menlo,monospace;letter-spacing:.04em;text-align:center;padding:16px 10px;border-radius:16px;background:rgba(46,125,79,.08);border:1px dashed rgba(46,125,79,.45);color:var(--ink);word-break:break-all;margin:6px 0 10px;user-select:all}
.bdxbtns{display:flex;gap:8px;margin-bottom:10px}.bdxbtns .bsvplus{flex:1}`);
