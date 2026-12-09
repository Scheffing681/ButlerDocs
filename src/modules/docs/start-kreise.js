// v123 – eine Reihe: links «Butler rät» als halbe Karte, rechts zwei kleine Glasquadrate «Wichtig» und «Notfall» (statt zwei großer Karten).
const KR_S = { imp: ['Важно', 'Wichtig', 'Important'], eg: ['Входящие', 'Eingang', 'Inbox'], egN: ['%n проверить', '%n neu prüfen', '%n to check'], eg0: ['всё проверено', 'alles geprüft', 'all checked'], nf: ['Экстренное', 'Notfall', 'Emergency'], calm: ['Всё спокойно. Butler напомнит, когда что-то понадобится.', 'Alles ruhig. Butler meldet sich, wenn etwas zu tun ist.', 'All calm. Butler speaks up when something needs doing.'], rat: ['Butler советует', 'Butler rät', 'Butler suggests'] };
const KR_STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>';
const KR_INB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 13l3-8h11l3 8v5.5a1.5 1.5 0 0 1-1.5 1.5h-14a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M3.5 13h5l1 2h5l1-2h5"/></svg>';
const KR_CROSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"/></svg>';
Hooks.on('screen', h => {
  try {
    if (typeof h !== 'string' || m.route !== 'home' || !h.includes('class="snhero"') || h.includes('class="krrow"')) return h;
    let n = 0; try { n = (typeof egList === 'function' ? egList() : []).filter(z => z.s !== 'ok').length; } catch { }
    const s = h.match(/class="stcard snstep"[\s\S]*?<small>(\d+)\D+(\d+)<\/small>/); const nf = s ? +s[1] : 0, nt = s ? +s[2] : 8;
    const sq = `<div class="krst">
<button type="button" class="krq kreg" data-act="go" data-to="eing"><span class="krc kri">${KR_INB}${n ? `<em>${n}</em>` : '<em class="ok">✓</em>'}</span><b>${i(cv5n(KR_S.eg))}<small>${i(n ? cv5n(KR_S.egN).replace('%n', n) : cv5n(KR_S.eg0))}</small></b></button>
<button type="button" class="krq" data-act="stfull"><span class="krc krn" style="--p:${Math.round(100 * nf / (nt || 8))}">${KR_CROSS}</span><b>${i(cv5n(KR_S.nf))}<small>${nf}/${nt}</small></b></button></div>`;
    const row = `<div class="krrow"><div class="krl"><div class="stcard krcalm"><div class="sgh"><b>${i(cv5n(KR_S.rat))}</b></div><p>${i(cv5n(KR_S.calm))}</p></div></div>${sq}</div>`;
    const at = h.indexOf('<div class="stcard sgimp"');
    return at > 0 ? h.slice(0, at) + row + h.slice(at) : h;
  } catch (e) { Hooks.err('kreise', e); return h; }
});
// the real «Butler rät» card moves into the left half when there is one
Hooks.on('render', () => { try { const l = document.querySelector('.screen.sgs .krrow .krl'); const b = document.querySelector('.screen.sgs > .stcard.brcard'); if (l && b) { l.innerHTML = ''; l.appendChild(b); } } catch (e) { Hooks.err('krmove', e); } });
Hooks.css('docs-start-kreise', `
.krrow{display:flex;gap:10px;align-items:stretch}
.krl{flex:1;min-width:0;display:flex}
.krl>.stcard{flex:1;margin:0!important;padding:14px!important;display:flex;flex-direction:column;gap:8px}
.krl .sgh{margin:0!important}.krl .sgh b{font-size:12px!important;letter-spacing:.1em;text-transform:uppercase;color:#B08A2E}
.krl p{margin:0;font-size:13.5px!important;line-height:1.4}
.krl .brr{display:flex;flex-direction:column;gap:10px}.krl .brb{display:flex;gap:6px;flex-wrap:wrap}.krl .brb button{min-height:34px!important;padding:0 12px!important;font-size:13px!important}
.krst{flex:none;width:96px;display:flex;flex-direction:column;gap:10px}
.krq{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 6px;border-radius:22px;cursor:pointer;color:var(--ink);box-sizing:border-box;
 background:var(--bd-glass,rgba(255,255,255,.84));border:1px solid var(--bd-edge,rgba(255,255,255,.9));-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 12px 30px rgba(10,40,30,.12),inset 0 1.5px 0 rgba(255,255,255,.8)}
.krq b{font:700 12.5px var(--body);display:flex;flex-direction:column;align-items:center;line-height:1.2}.krq b small{font-weight:600;font-size:11.5px;color:var(--muted)}
.krq .krc{width:42px;height:42px}.krq .krc svg{width:20px;height:20px}
.krq .krn::before{-webkit-mask:radial-gradient(circle,transparent 23px,#000 24px);mask:radial-gradient(circle,transparent 23px,#000 24px)}
.screen.sgs .stcard.sgimp:not(#krx),.screen.sgs .stcard.snstep:not(#krx){display:none!important}
.krw{display:flex;gap:14px;margin-top:14px}
.krb{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;padding:0;cursor:pointer;color:var(--ink);font:600 12px var(--body)}
.krb small{font-size:12px;font-weight:600;color:var(--ink)}
.krc{position:relative;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;box-sizing:border-box;
 background:rgba(255,255,255,.45);border:1px solid rgba(255,255,255,.85);-webkit-backdrop-filter:blur(16px) saturate(1.6);backdrop-filter:blur(16px) saturate(1.6);
 box-shadow:0 10px 24px rgba(10,40,30,.16),inset 1.5px 1.5px 0 rgba(255,255,255,.95),inset 0 0 14px rgba(255,255,255,.3)}
:root[data-bd="dunkel"] .krc{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2);box-shadow:0 10px 24px rgba(0,0,0,.4),inset 1.5px 1.5px 0 rgba(255,255,255,.25)}
.krc svg{width:24px;height:24px}
.kri{color:#C9921F}.krn{color:#D9534F}
.krc em{position:absolute;right:-4px;top:-4px;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#E07A2B;color:#fff;font:700 11.5px var(--body);font-style:normal;display:grid;place-items:center;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.krc em.ok{background:#2F8F72}
.krn::before{content:"";position:absolute;inset:-4px;border-radius:50%;background:conic-gradient(#D9534F calc(var(--p)*1%),rgba(127,127,127,.18) 0);-webkit-mask:radial-gradient(circle,transparent 29px,#000 30px);mask:radial-gradient(circle,transparent 29px,#000 30px)}
`);
// Dokumente: the old list «Alle Dokumente» (the same areas as the folders above) and the «Meine Mappen» card go;
// at the bottom stay only the most recent documents.
const KR_Z = { rec: ['Недавние документы', 'Zuletzt hinzugefügt', 'Recently added'], none: ['Пока нет документов – нажмите «Камера» или «Файл».', 'Noch keine Dokumente – tippen Sie auf «Kamera» oder «Datei».', 'No documents yet – tap «Camera» or «File».'] };
Hooks.on('render', () => {
  try {
    if (m.route !== 'archive') return; const b = document.querySelector('.screen .ddbody'); if (!b || !b.querySelector('.gkcf') || b.querySelector('.krrec')) return;
    let D = []; try { D = zlDocs().slice().sort((a, c) => (c.ts || 0) - (a.ts || 0)).slice(0, 6); } catch { }
    const list = D.length ? `<div class="dhcard odl">${D.map(d => zlRowDoc(d)).join('')}</div>` : `<div class="dhcard"><p class="dhnone">${i(cv5n(KR_Z.none))}</p></div>`;
    const at = b.querySelector('.odh.zlah');
    const html = `<div class="krrec"><div class="odh">${i(cv5n(KR_Z.rec))}</div>${list}</div>`;
    at ? at.insertAdjacentHTML('beforebegin', html) : b.insertAdjacentHTML('beforeend', html);
  } catch (e) { Hooks.err('krrec', e); }
});
Hooks.css('docs-dok-aufgeraeumt', `
.screen .ddbody>.odh.zlah:not(#krx),.screen .ddbody>.zlcats:not(#krx),.screen .ddbody>.zlmore:not(#krx),.screen .ddbody>:has([data-to="mpx"]):not(.ddqa):not(.gsar):not(#krx),.screen .ddbody>[data-to="mpx"]:not(#krx),.screen .ddbody>:has([data-act="mpxnew"]):not(#krx){display:none!important}
.krrec{margin-top:6px}
`);
