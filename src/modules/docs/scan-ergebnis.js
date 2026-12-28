/* ===== Butler Docs: Scan → Ergebnis (v111) =====
   Right after the scan, on top of the card «Der Butler hat erkannt», a box «Das Wichtigste»:
   - Von (sender) · Zu zahlen / Erstattung · Frist (with «in 5 Tagen», «heute», «überfällig») · Zeichen (Aktenzeichen, Kundennummer …);
   - one line «what to do now»: pay by …, check the Bescheid (Einspruch until …), finish by …, nothing to do – just file it;
     a Mahnung (reminder to pay) is said plainly;
   - the tax: a Lohnsteuerbescheinigung, Steuerbescheid, Beitragsbescheinigung or Kindergeld letter gets its usual German name
     as title, so the Steuer-Check of that year finds it by itself, and the box says so;
   - «Brief erklären»: the letter in a few plain sentences, built from what was read (no internet, nothing sent anywhere);
   - the gold button says what it does: «Ablegen & Frist eintragen» when a deadline will be added.
   Scan → check → one tap. Butler only reads the text; the box asks to check the original. */
const ERG_S={sum:['Главное','Das Wichtigste','The key points'],from:['От','Von','From'],pay:['К оплате','Zu zahlen','To pay'],refund:['Возврат','Erstattung','Refund'],
 dl:['Срок','Frist','Deadline'],ref:['Номер','Zeichen','Reference'],
 today:['сегодня','heute','today'],tmw:['завтра','morgen','tomorrow'],inN:['через %n дн.','in %n Tagen','in %n days'],late:['просрочено','überfällig','overdue'],
 aPay:['Оплатить %a € до %d.','Bis %d %a € überweisen.','Pay %a € by %d.'],
 aObj:['Проверьте решение. Обжаловать можно до %d.','Bescheid prüfen. Einspruch ist bis %d möglich.','Check the notice. An objection is possible until %d.'],
 aDue:['Сделать до %d.','Bis %d erledigen.','Get it done by %d.'],
 aReq:['Отправить недостающие документы до %d.','Fehlende Unterlagen bis %d schicken.','Send the missing papers by %d.'],aReq0:['Просят прислать документы.','Es werden Unterlagen verlangt.','Papers are asked for.'],
 aRef:['Ничего делать не нужно — придёт возврат %a €. Просто сохранить.','Nichts zu tun – %a € kommen zurück. Nur aufbewahren.','Nothing to do – %a € come back. Just keep it.'],
 aNone:['Ничего делать не нужно — просто сохранить.','Nichts zu tun – nur ablegen.','Nothing to do – just file it.'],
 aDun:['Это напоминание об оплате! Оплатите быстро или свяжитесь с отправителем.','Das ist eine Mahnung! Bitte schnell zahlen oder beim Absender melden.','This is a payment reminder! Please pay soon or contact the sender.'],
 rem:['Батлер напомнит вовремя.','Butler erinnert Sie rechtzeitig.','Butler reminds you in time.'],
 tax:['Учитывается в налогах за %y — появится в налоговой проверке.','Zählt für die Steuer %y – erscheint im Steuer-Check.','Counts for the tax %y – shows in the tax check.'],
 exp:['Объяснить письмо','Brief erklären','Explain a letter'],
 eWho:['Вам написал(а): %o.','%o hat Ihnen geschrieben.','%o has written to you.'],
 eInv:['Это счёт: нужно заплатить %a €.','Es ist eine Rechnung: Sie sollen %a € zahlen.','It is an invoice: you are asked to pay %a €.'],
 eBes:['Это налоговое решение: финансовое ведомство рассчитало ваш налог.','Es ist ein Steuerbescheid: das Finanzamt hat Ihre Steuer berechnet.','It is a tax assessment: the tax office has worked out your tax.'],
 eRef:['Вы получите обратно %a €.','Sie bekommen %a € zurück.','You get %a € back.'],
 eNach:['Нужно доплатить %a €.','Sie müssen %a € nachzahlen.','You have to pay %a € more.'],
 eDl:['Важно: до %d.','Wichtig: bis %d.','Important: by %d.'],
 eObj:['Если решение кажется неверным, до %d можно подать возражение (Einspruch).','Wenn Sie den Bescheid für falsch halten, können Sie bis %d Einspruch einlegen.','If you think the notice is wrong, you can object until %d.'],
 eDun:['Это напоминание: прежний платёж не оплачен. Если не ответить, могут добавиться сборы.','Es ist eine Mahnung: eine frühere Zahlung ist offen. Wer nicht reagiert, muss mit Gebühren rechnen.','It is a reminder: an earlier payment is open. Without a reply, fees may follow.'],
 eLate:['Если не оплатить, обычно приходит напоминание со сборами.','Wer nicht zahlt, bekommt meist eine Mahnung mit Gebühren.','Not paying usually brings a reminder with fees.'],
 eNone:['Батлер не нашёл ни срока, ни суммы — обычно письмо достаточно сохранить.','Butler hat keine Frist und keinen Betrag gefunden – meist reicht es, den Brief abzulegen.','Butler found no deadline and no amount – usually it is enough to file the letter.'],
 eChk:['Батлер читает только текст — сверьте с оригиналом.','Butler liest nur den Text – bitte im Original prüfen.','Butler only reads the text – please check the original.'],
 saveDl:['Сохранить и записать срок','Ablegen & Frist eintragen','File & add deadline']};
const ergt=(k,o)=>{let s=cv5n(ERG_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
/* the tax papers the Steuer-Check looks for by their title (steuerzentrum.js) */
const ERG_TAX=[[/lohnsteuerbescheinigung|ausdruck der elektronischen lohnsteuer/i,'Lohnsteuerbescheinigung'],[/beitragsbescheinigung|bescheinigung (?:über|ueber) (?:die )?(?:beitr|zulage)|riester|r(?:ü|ue)rup/i,'Beitragsbescheinigung'],
 [/kindergeld|familienkasse/i,'Kindergeld']];
/* called at the end of scClassify (scanner.js): adds year, Mahnung, tax and a better title */
function ergEnrich(c,t){t=String(t||'');c.tx=t;c.yr=(t.match(/(?:f(?:ü|ue)r|Jahr|Kalenderjahr|Veranlagungszeitraum|Bescheinigungszeitraum)\s*:?\s*(?:\d{2}\.\d{2}\.)?\s*(20\d\d)/i)||[])[1]||'';
 c.dun=/\b(?:\d\.\s*)?mahnung\b|zahlungserinnerung|letzte erinnerung/i.test(t);
 if(c.dun&&!/mahnung|erinnerung/i.test(c.title||''))c.title=[c.org&&c.org.length<48?c.org:'','Mahnung'].filter(Boolean).join(' · ');
 /* v181 – an office asks for papers: that is not a Steuerbescheid */
 if(!c.dun&&/(?:anforderung|nachreichung|einreichung) (?:von|der|fehlender) (?:\w+ )?unterlagen|(?:fehlende[nr]?|folgende[nr]?|noch) (?:\w+ )?unterlagen|reichen sie .{0,60}(?:unterlagen|nachweise)/i.test(t)&&!/bescheid (?:für|fuer) 20\d\d/i.test(t)){c.req=1;c.title=[c.org&&c.org.length<48?c.org:'','Unterlagen einreichen'].filter(Boolean).join(' · ')}
 if(c.type==='taxnote'){c.tax=c.yr||'?';return c}
 for(const[re,nm]of ERG_TAX)if(re.test(t)){const y=c.yr||String(new Date().getFullYear()-1);c.tax=y;if(!new RegExp(nm,'i').test(c.title||''))c.title=[nm,y].join(' ')+(c.org&&c.org.length<40?' · '+c.org:'');break}
 return c}
const ergDate=k=>{try{return new Date(k+'T12:00:00').toLocaleDateString(he(),{day:'numeric',month:'long'})}catch{return k}};
const ergEur=a=>String(a||'').replace('.',',');
function ergWhen(k){let n=0;try{n=stDays(k)}catch{n=Math.round((new Date(k+'T12:00:00')-new Date(bdYmd(new Date())+'T12:00:00'))/864e5)}
 return n<0?{t:ergt('late'),c:'r'}:n===0?{t:ergt('today'),c:'r'}:n===1?{t:ergt('tmw'),c:'y'}:{t:ergt('inN',{n}),c:n<=7?'y':'g'}}
function ergAction(c){const d=c.due?ergDate(c.due):'',a=ergEur(c.amt);
 if(c.dun)return ergt('aDun');
 if(c.req)return c.due?ergt('aReq',{d}):ergt('aReq0');
 if(c.dueK==='objection'&&c.due)return ergt('aObj',{d});
 if(c.sign==='-'&&c.amt&&c.due)return ergt('aPay',{a,d});
 if(c.due)return ergt('aDue',{d});
 if(c.sign==='+'&&c.amt)return ergt('aRef',{a});
 return ergt('aNone')}
function ergExplain(c){const a=ergEur(c.amt),d=c.due?ergDate(c.due):'',S=[];
 if(c.org)S.push(ergt('eWho',{o:c.org}));
 if(c.dun)S.push(ergt('eDun'));
 if(c.type==='taxnote')S.push(ergt('eBes'));else if(c.type==='invoice'&&c.amt&&c.sign==='-')S.push(ergt('eInv',{a}));
 if(c.amt&&c.sign==='+')S.push(ergt('eRef',{a}));else if(c.amt&&c.sign==='-'&&c.type!=='invoice')S.push(ergt('eNach',{a}));
 if(c.dueK==='objection'&&c.due)S.push(ergt('eObj',{d}));else if(c.due)S.push(ergt('eDl',{d}));
 if(c.sign==='-'&&c.amt&&!c.dun)S.push(ergt('eLate'));
 if(!c.amt&&!c.due&&!c.dun)S.push(ergt('eNone'));
 S.push(ergt('eChk'));return S}
/* the box on the card (scanner.js, step 7) */
function ergCard(c){if(!c)return'';const row=(l,v,cls)=>v?`<div class="ergr"><span>${i(l)}</span><b class="${cls||''}">${v}</b></div>`:'';const w=c.due?ergWhen(c.due):null;
 return`<div class="ergbox"><p class="ergh">${i(ergt('sum'))}</p>
  ${row(ergt('from'),c.org?i(c.org):'')}
  ${c.amt?row(c.sign==='+'?ergt('refund'):ergt('pay'),i(ergEur(c.amt))+' €',c.sign==='+'?'ok':''):''}
  ${w?row(ergt('dl'),`${i(ergDate(c.due))} <em class="ergw ${w.c}">${i(w.t)}</em>`):''}
  ${row(ergt('ref'),c.num?i(c.num):'')}
  <p class="ergact ${c.dun?'r':''}">${i(ergAction(c))}${c.due&&c.remind?' '+i(ergt('rem')):''}</p>
  ${c.tax?`<p class="ergtax">${i(ergt('tax',{y:c.tax==='?'?'':c.tax}).replace('  ',' '))}</p>`:''}
  <details class="ergexp"><summary>${i(ergt('exp'))}</summary>${ergExplain(c).map(s=>`<p>${i(s)}</p>`).join('')}</details></div>`}
Hooks.css('docs-scan-ergebnis',`.ergbox{margin:0 0 14px;padding:14px 16px;border-radius:16px;background:var(--card,var(--surface,#fff));border:1px solid var(--line,#ddd);color:var(--ink,inherit)}
.ergh{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--bd-acc,var(--green))}
.ergr{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:5px 0;border-bottom:1px solid var(--line,#eee);font-size:15px}.ergr:last-of-type{border-bottom:0}
.ergr span{color:var(--muted,#667)}.ergr b{text-align:right;font-weight:600;min-width:0;overflow-wrap:anywhere}.ergr b.ok{color:var(--bd-acc,var(--green))}
.ergw{font-style:normal;font-size:12.5px;font-weight:700;margin-left:6px;padding:2px 7px;border-radius:9px;background:var(--bg-neutral,rgba(127,127,127,.15))}.ergw.r{color:#c2412a}.ergw.y{color:#9a6a10}.ergw.g{color:var(--bd-acc,var(--green))}
:root[data-bd="dunkel"] .ergw.r,:root[data-sm] .ergw.r{color:#ff9c80}:root[data-bd="dunkel"] .ergw.y,:root[data-sm] .ergw.y{color:#f0c35a}
.ergact{margin:10px 0 0;font-size:15.5px;font-weight:600;line-height:1.4}.ergact.r{color:#c2412a}:root[data-bd="dunkel"] .ergact.r{color:#ff9c80}
.ergtax{margin:8px 0 0;font-size:14px;color:var(--bd-acc,var(--green))}
.ergexp{margin-top:10px}.ergexp>summary{cursor:pointer;font-weight:600;color:var(--bd-acc,var(--green));list-style:none}.ergexp>summary::-webkit-details-marker{display:none}.ergexp>summary::before{content:'› ';}
.ergexp[open]>summary::before{content:'⌄ '}.ergexp p{margin:6px 0 0;font-size:15px;line-height:1.45}`);
