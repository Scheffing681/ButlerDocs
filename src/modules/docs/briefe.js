/* ===== Butler Docs: «Briefe» – letters straight into Butler (v148) =====
   Own address <name>@butlerx.de and a QR link for uploads. A Cloudflare Worker (server/briefe-worker.js) encrypts every
   letter for THIS phone at once (RSA-OAEP + AES-GCM); the app fetches, decrypts here and deletes it on the server.
   Everything lands in «Briefe» first (the hall): a label (Arzt, Anwalt, Versicherung …), one line «Kurz gesagt».
   The user decides: Speichern (Butler suggests the area, or any folder, or a new folder) · Kalender · Löschen.
   Nothing goes into the folders by itself. Read letters that were not saved disappear after 30 days.
   Data: g.brf = {srv, addr, name, tok, slug, key(private JWK), items[], rules{sender:{zl,f}}, got{}, seen{}}.
   Attachments are kept in the app's file store (nr/ni/yl) until saved or deleted. */
const BRF_S={
 t:['Письма','Briefe','Letters'],
 fIn:['Входящие','Eingegangen','Received'],pay:['%a перевести','%a überweisen','Transfer %a'],ibanC:['IBAN','IBAN','IBAN'],call:['Позвонить','Anrufen','Call'],aptC:['Термин в календарь','Termin eintragen','Add appointment'],
 payT:['Перевод','Überweisung','Transfer'],payee:['Получатель','Empfänger','Recipient'],amtL:['Сумма','Betrag','Amount'],purp:['Назначение','Verwendungszweck','Reference'],copyAll:['Скопировать всё','Alles kopieren','Copy all'],giro:['GiroCode – отсканируйте приложением банка (или сохраните снимок экрана и откройте его в банке).','GiroCode – mit der Banking-App scannen (oder Bildschirmfoto in der Banking-App öffnen).','GiroCode – scan it with your banking app (or open a screenshot in the banking app).'],payNo:['Butler не отправляет деньги сам – проверьте данные в банке.','Butler überweist nichts selbst – bitte Daten in der Banking-App prüfen.','Butler never sends money itself – please check the details in your banking app.'],
 tr:['Перевести','Übersetzen','Translate'],read:['Читать вслух','Vorlesen','Read aloud'],sheet:['Весь лист','Ganzes Blatt','Full page'],tapFull:['Нажмите — весь лист','Tippen = ganzer Brief','Tap = full page'],
 trD:['Переведено с немецкого → %l','Übersetzt aus Deutsch → %l','Translated from German → %l'],orig:['Оригинал','Original','Original'],trWeb:['Перевод на этом iPhone недоступен. Открыть в Google Переводчике? Текст письма будет передан Google.','Übersetzen ist auf diesem iPhone nicht eingebaut. Im Google Übersetzer öffnen? Der Brieftext geht dabei an Google.','Translation isn’t built into this iPhone. Open in Google Translate? The letter text is sent to Google.'],trOpen:['Открыть переводчик','Übersetzer öffnen','Open translator'],trBusy:['Перевожу …','Übersetze …','Translating …'],
 rdNo:['Чтение вслух на этом устройстве недоступно','Vorlesen ist auf diesem Gerät nicht verfügbar','Read aloud isn’t available on this device'],
 snz:['Позже','Später','Later'],snzT:['Напомнить позже','Später erinnern','Remind me later'],snzEv:['Сегодня вечером','Heute Abend','This evening'],snzMo:['Завтра утром','Morgen früh','Tomorrow morning'],snzWe:['В выходные','Wochenende','Weekend'],snzNw:['На следующей неделе','Nächste Woche','Next week'],snzPick:['Выбрать дату …','Datum wählen …','Pick a date …'],snzOk:['Вернётся %d','Kommt zurück: %d','Comes back: %d'],snzN:['Позже %n','Später %n','Later %n'],snzBack:['Вернуть сейчас','Jetzt zurückholen','Bring back now'],snzHint:['Письмо исчезнет из «Входящих» и вернётся наверх в выбранное время.','Der Brief verschwindet bis dahin aus dem Eingang und kommt dann oben wieder.','The letter leaves the inbox until then and comes back on top.'],
 thr:['Переписка','Gespräch','Conversation'],thrN:['%n письма','%n Briefe','%n letters'],sentL:['отправлено','gesendet','sent'],tIn:['Входящие','Eingang','Inbox'],tOut:['Отправленные','Gesendet','Sent'],tDrf:['Черновики','Entwürfe','Drafts'],tArc:['Сохранённые','Gespeichert','Saved'],allRead:['Все прочитаны','Alle gelesen','All read'],toMe:['кому: мне (%a)','an: mich (%a)','to: me (%a)'],star:['Важное','Wichtig','Important'],starOn:['Отмечено как важное – не удалится само','Als wichtig markiert – löscht sich nicht selbst','Marked important – won’t delete itself'],asPdf:['Как PDF','Als PDF','As PDF'],print:['Печать','Drucken','Print'],inDocs:['В документы','In Dokumente','To documents'],pdfAtt:['Вложения в PDF','Anhänge mit ins PDF','Attachments in the PDF'],pdfSig:['Печатать подпись','Signatur mitdrucken','Print signature'],pdfMk:['Готовлю PDF …','PDF wird erstellt …','Creating PDF …'],pdfHd:['Почта · как PDF','E-Mail · als PDF','E-mail · as PDF'],pdfFt:['Butler Docs · получено через %a','Butler Docs · empfangen über %a','Butler Docs · received via %a'],pdfPg:['Стр. %n / %m','Seite %n / %m','Page %n / %m'],date:['Дата','Datum','Date'],subjL:['Тема','Betreff','Subject'],attL:['Вложения','Anhänge','Attachments'],toL:['Кому','An','To'],fwdT:['Переслать','Weiterleiten','Forward'],fwdHd:['---------- Пересланное письмо ----------','---------- Weitergeleitete Nachricht ----------','---------- Forwarded message ----------'],fwdAtt:['Вложения так не уйдут – для них «Поделиться» или «Как PDF».','Anhänge gehen so nicht mit – dafür «Teilen» oder «Als PDF».','Attachments don’t go this way – use «Share» or «As PDF».'],more2:['Ещё','Mehr','More'],addPaper:['Бумажное письмо','Papierbrief','Paper letter'],filt:['Фильтр','Filter','Filter'],pullH:['↓ Потяните вниз — обновить (и само при открытии)','↓ Ziehen = aktualisieren (lädt auch selbst)','↓ Pull = refresh (also loads by itself)'],known:['Знакомый','Bekannt','Known'],inF:['В папку','In Ordner','To folder'],inFT:['В какую папку?','In welchen Ordner?','Which folder?'],savedN:['Сохранено: %n','%n gespeichert','%n saved'],toK:['В контакты','Zu Kontakten','Add to contacts'],toKd:['Добавлено в контакты','Zu Kontakten hinzugefügt','Added to contacts'],asNote:['В заметку','Als Notiz','As note'],noteD:['Сохранено как заметка','Als Notiz gespeichert','Saved as a note'],fwd:['Переслать','Weiterleiten','Forward'],sendTo:['Отправить другому …','Senden an …','Send to …'],toP:['Адрес получателя','E-Mail des Empfängers','Recipient e-mail'],me:['Я','Ich','Me'],q:['Поиск по письмам …','Briefe durchsuchen …','Search letters …'],sel:['Выбрать','Auswählen','Select'],selAll:['Выбрать все','Alle auswählen','Select all'],selNone:['Снять все','Keine','None'],selN:['Выбрано: %n','%n ausgewählt','%n selected'],selDone:['Готово','Fertig','Done'],
 markRead:['Прочитано','Gelesen','Read'],delN:['Удалить (%n)','Löschen (%n)','Delete (%n)'],delNQ:['Точно удалить %n?','Wirklich %n löschen?','Really delete %n?'],delDone:['Удалено: %n','%n gelöscht','%n deleted'],selHint:['Документы, уже сохранённые в папки, останутся на месте.','Bereits gespeicherte Dokumente bleiben in ihren Ordnern.','Documents already saved stay in their folders.'],
 pull:['Отпустите, чтобы обновить','Loslassen zum Aktualisieren','Release to refresh'],reply:['Ответить','Antworten','Reply'],menu:['Ещё','Mehr','More'],shareAtt:['Поделиться (с вложениями)','Teilen (mit Anhang)','Share (with attachments)'],copyTxt:['Скопировать текст','Text kopieren','Copy text'],unread:['Отметить непрочитанным','Als ungelesen markieren','Mark as unread'],
 isMe:['Это мой адрес','Das ist meine Adresse','This is my address'],notMe:['Это не мой адрес','Nicht meine Adresse','Not my address'],block:['Заблокировать отправителя','Absender blockieren','Block sender'],blockQ:['Письма от %a больше не попадут в почту, уже пришедшие удалятся. Нажмите ещё раз для подтверждения.','Briefe von %a kommen nicht mehr in die Post, vorhandene werden gelöscht. Zum Bestätigen noch einmal tippen.','Letters from %a will no longer reach your mail; existing ones are deleted. Tap again to confirm.'],
 blocked:['Отправитель заблокирован','Absender blockiert','Sender blocked'],blockL:['Заблокированные отправители','Blockierte Absender','Blocked senders'],unblock:['Разблокировать','Freigeben','Unblock'],sigH:['Подпись скрыта','Signatur ausgeblendet','Signature hidden'],
 repT:['Ответ','Antwort','Reply'],repTo:['Кому: %a','An: %a','To: %a'],repVia:['Уйдёт через Вашу почтовую программу (например, Gmail). Отправка прямо с %a появится позже.','Wird über Ihre Mail-App gesendet (z. B. Gmail). Senden direkt von %a kommt später.','Sent through your mail app (e.g. Gmail). Sending directly from %a comes later.'],
 repSend:['Отправить','Senden','Send'],repDraft:['Как черновик','Als Entwurf','As draft'],repSaved:['Черновик сохранён','Entwurf gespeichert','Draft saved'],repWrote:['%d, %n написал(а):','Am %d schrieb %n:','On %d, %n wrote:'],repPh:['Ваш ответ …','Ihre Antwort …','Your reply …'],noHit:['Ничего не найдено','Nichts gefunden','Nothing found'],neu:['%n новых','%n neu','%n new'],neu1:['1 новое','1 neu','1 new'],
 all:['Все','Alle','All'],fNew:['Новые','Neu','New'],fUnk:['Незнакомые','Unbekannt','Unknown'],
 none:['Писем пока нет. Дайте свой адрес врачу, адвокату или страховой — письма появятся здесь.','Noch keine Briefe. Geben Sie Ihre Adresse an Arzt, Anwalt oder Versicherung – die Briefe erscheinen hier.','No letters yet. Give your address to your doctor, lawyer or insurer – letters will appear here.'],
 setT:['Свой адрес для писем','Eigene Adresse für Briefe','Your own address for letters'],
 setS:['Врач, адвокат или страховая пишут на него — письмо приходит прямо в Butler, зашифрованное только для этого телефона.','Arzt, Anwalt oder Versicherung schreiben an diese Adresse – der Brief kommt direkt in Butler, nur für dieses Telefon verschlüsselt.','Your doctor, lawyer or insurer writes to it – the letter comes straight into Butler, encrypted for this phone only.'],
 setB:['Настроить адрес','Adresse einrichten','Set up the address'],
 my:['Мой адрес','Meine Adresse','My address'],nameH:['ВАШЕ ИМЯ (ОДИН РАЗ)','IHR NAME (EINMALIG)','YOUR NAME (ONCE)'],
 nameP:['например ivan.petrov','z. B. scheffing.aleksandr','e.g. scheffing.aleksandr'],
 nameRule:['Латиница, цифры, точка или дефис, 3–40 знаков.','Kleinbuchstaben, Ziffern, Punkt oder Bindestrich, 3–40 Zeichen.','Lower-case letters, digits, dot or hyphen, 3–40 characters.'],
 chk:['проверяю…','wird geprüft …','checking …'],free:['свободно','frei','available'],taken:['уже занято','schon vergeben','already taken'],bad:['так нельзя','nicht möglich','not allowed'],
 off:['Сервер butlerx.de ещё не готов. Попробуйте позже.','Der Server butlerx.de ist noch nicht bereit. Bitte später noch einmal.','The butlerx.de server is not ready yet. Please try again later.'],
 code:['Код настройки','Einrichtungscode','Setup code'],codeH:['Для этого сервера нужен код настройки.','Für diesen Server ist ein Einrichtungscode nötig.','This server needs a setup code.'],
 create:['Создать адрес','Adresse anlegen','Create the address'],making:['Создаю ключ и адрес…','Schlüssel und Adresse werden erstellt …','Creating key and address …'],
 made:['Адрес готов: %a','Adresse bereit: %a','Address ready: %a'],
 lock:['Письма шифруются на сервере для этого телефона и удаляются там после получения.','Briefe werden auf dem Server für dieses Telefon verschlüsselt und dort nach dem Abholen gelöscht.','Letters are encrypted on the server for this phone and deleted there once fetched.'],
 copy:['Копировать','Kopieren','Copy'],copied:['Скопировано','Kopiert','Copied'],share:['Поделиться','Teilen','Share'],
 qrT:['МОЙ QR-КОД','MEIN QR-CODE','MY QR CODE'],qrS:['Для загрузки без e-mail: в приёмной сканируют код и отправляют файл прямо вам.','Zum Hochladen ohne E-Mail: in der Praxis den Code scannen und die Datei direkt an Sie senden.','For uploads without e-mail: the office scans the code and sends the file straight to you.'],
 qrNew:['Новый QR-код','Neuer QR-Code','New QR code'],qrNewQ:['Старый код перестанет работать. Создать новый?','Der alte Code funktioniert dann nicht mehr. Neuen erzeugen?','The old code will stop working. Create a new one?'],qrMade:['Новый QR-код готов','Neuer QR-Code bereit','New QR code ready'],
 fetch:['Забрать письма','Briefe abholen','Fetch letters'],fetching:['Забираю письма…','Briefe werden abgeholt …','Fetching letters …'],got:['Новых писем: %n','Neue Briefe: %n','New letters: %n'],gotNone:['Новых писем нет','Keine neuen Briefe','No new letters'],
 netErr:['Сервер недоступен. Письма подождут там.','Server nicht erreichbar. Die Briefe warten dort.','Server not reachable. The letters wait there.'],
 drop:['Удалить адрес','Adresse löschen','Delete the address'],dropQ:['Адрес и все ещё не забранные письма будут удалены. Точно?','Adresse und alle noch nicht abgeholten Briefe werden gelöscht. Sicher?','The address and all letters not yet fetched will be deleted. Sure?'],dropped:['Адрес удалён','Adresse gelöscht','Address deleted'],
 sum:['Коротко','Kurz gesagt','In short'],att:['Вложения','Anhänge','Attachments'],more:['Показать всё письмо','Ganzen Brief zeigen','Show the whole letter'],
 save:['Сохранить','Speichern','Save'],cal:['В календарь','Kalender','Calendar'],del:['Удалить','Löschen','Delete'],delQ:['Ещё раз — удалить','Nochmal tippen – löschen','Tap again to delete'],deleted:['Письмо удалено','Brief gelöscht','Letter deleted'],
 left:['удалится через %n дн.','löscht sich in %n T.','deletes in %n d'],keep:['Ничего не нажали — письмо остаётся здесь и через 30 дней после прочтения удалится само.','Nichts gewählt – der Brief bleibt hier und löscht sich 30 Tage nach dem Lesen selbst.','Nothing chosen – the letter stays here and deletes itself 30 days after reading.'],
 savedIn:['Сохранено: %f','Gespeichert: %f','Saved: %f'],open:['Открыть документ','Dokument öffnen','Open the document'],
 whereT:['Куда сохранить?','Wohin speichern?','Where to save?'],sugg:['предложение','Vorschlag','suggestion'],otherA:['Другой раздел …','Anderer Bereich …','Another area …'],
 otherF:['Другая папка …','Andere Mappe …','Another folder …'],allF:['все папки ›','alle Mappen ›','all folders ›'],newF:['Создать папку','Neue Mappe anlegen','Create a folder'],
 withTxt:['Сохранить и текст письма','Text der E-Mail mitspeichern','Save the e-mail text too'],always:['Всегда так для %s','Immer so für %s','Always like this for %s'],
 saveIn:['Сохранить в «%f»','In «%f» speichern','Save in «%f»'],saving:['Сохраняю…','Wird gespeichert …','Saving …'],
 nfT:['Новая папка','Neue Mappe','New folder'],nfName:['НАЗВАНИЕ','NAME','NAME'],nfNameP:['например Врач – мелочи','z. B. Arzt – Kleinigkeiten','e.g. Doctor – small things'],nfIc:['ЗНАЧОК И ЦВЕТ','SYMBOL & FARBE','ICON & COLOUR'],
 nfWo:['ГДЕ?','WO?','WHERE?'],nfIn:['В разделе «%a»','In „%a“','In «%a»'],nfOwn:['Отдельная папка','Eigene Mappe','Separate folder'],nfFut:['Письма от %s предлагать сюда','Briefe von %s künftig hier vorschlagen','Suggest this folder for letters from %s'],
 nfGo:['Создать и сохранить','Anlegen & speichern','Create & save'],nfNeed:['Впишите название','Bitte einen Namen eingeben','Please enter a name'],
 calT:['Внести дату','Termin eintragen','Add the date'],calFound:['Butler нашёл: %d','Butler hat gefunden: %d','Butler found: %d'],calDate:['Дата','Datum','Date'],calTime:['Время','Uhrzeit','Time'],calWhat:['Что','Was','What'],
 calGo:['В календарь','In den Kalender','To the calendar'],calOk:['Внесено в «Сроки»','In «Fristen» eingetragen','Added to «Deadlines»'],termin:['Приём','Termin','Appointment'],frist:['Срок','Frist','Deadline'],
 l_arzt:['Врач','Arzt','Doctor'],l_anwalt:['Адвокат','Anwalt','Lawyer'],l_vers:['Страховка','Versicherung','Insurance'],l_bank:['Банк','Bank','Bank'],l_steuer:['Налоги','Steuer','Tax'],
 l_amt:['Ведомство','Behörde','Office'],l_arbeit:['Работа','Arbeit','Work'],l_privat:['Личное','Privat','Private'],l_firma:['Фирма','Firma','Company'],l_up:['QR-загрузка','QR-Upload','QR upload'],
 unk:['Незнакомый · проверить','Unbekannt · prüfen','Unknown · check'],due:['Срок найден','Frist erkannt','Deadline found'],pdf:['PDF','PDF','PDF'],
 today:['сегодня','heute','today'],yest:['вчера','gestern','yesterday'],noSubj:['(без темы)','(ohne Betreff)','(no subject)'],
 from:['От','Von','From'],to:['кому','an','to'],
 add:['Добавить письмо','Brief hinzufügen','Add a letter'],write:['Написать письмо','Brief schreiben','Write a letter'],
 setS2:['Письма от врача, адвоката, страховой придут сюда сами','Briefe von Arzt, Anwalt, Versicherung kommen von selbst hierher','Letters from your doctor, lawyer or insurer arrive here by themselves'],
 none0:['Писем пока нет. Сфотографируйте бумажное письмо или настройте свой адрес — Butler разберёт срок и что делать.','Noch keine Briefe. Fotografieren Sie einen Papierbrief oder richten Sie Ihre Adresse ein – Butler findet Frist und nächste Schritte.','No letters yet. Photograph a paper letter or set up your address – Butler finds the deadline and next steps.'],
 s_pap:['бумага','Papier','paper'],s_paste:['вставлено','eingefügt','pasted'],s_mail:['e-mail','E-Mail','e-mail'],s_sent:['отправлено','gesendet','sent'],s_draft:['черновик','Entwurf','draft'],s_draftF:['Написанные','Geschrieben','Written'],
 done:['готово','erledigt','done'],letter:['Письмо','Brief','Letter'],neuL:['%n новых писем','%n Briefe neu','%n new letters'],neu1L:['1 новое письмо','1 Brief neu','1 new letter'],
 todo:['Что сделать','Was ist zu tun','What to do'],req:['Нужные документы','Benötigte Unterlagen','Documents needed'],reqOk:['есть','vorhanden','there'],reqMiss:['не хватает','fehlt','missing'],steps:['Документы и шаги','Unterlagen & nächste Schritte','Documents & next steps'],legal:['Подсказка, не юридическая консультация.','Ein Hinweis, keine Rechtsberatung.','A hint, not legal advice.'],
 keyLost:['Это письмо зашифровано для другого ключа и не открывается.','Dieser Brief ist für einen anderen Schlüssel verschlüsselt und lässt sich nicht öffnen.','This letter was encrypted for another key and cannot be opened.']};
const brfT=(k,o)=>{let s=cv5n(BRF_S[k]||[k]);if(o)for(const p in o)s=s.split('%'+p).join(o[p]);return s};
const BRF_DAY=864e5,BRF_KEEP=30;
function brfD(){const B=g.brf=g.brf||{};B.items=B.items||[];B.rules=B.rules||{};B.got=B.got||{};B.seen=B.seen||{};return B}
const brfSrv=()=>String(brfD().srv||'https://butlerx.de').replace(/\/+$/,'');
const brfDom=()=>{try{return new URL(brfSrv()).hostname.replace(/^www\./,'')}catch{return'butlerx.de'}};
const brfLow=s=>String(s||'').toLowerCase().trim();
['brf','brfo','brfa','brfpdf','brfr','brft'].forEach(r=>{try{Te.includes(r)||Te.push(r);OD_OK.add(r)}catch{}});

/* ---------- server ---------- */
async function brfApi(path,body,bin){const B=brfD(),h={};if(B.tok){h['X-Box']=B.name;h.Authorization='Bearer '+B.tok}
 if(body){h['Content-Type']='application/json'}
 const r=await fetch(brfSrv()+path,{method:body?'POST':'GET',headers:h,body:body?JSON.stringify(body):void 0,cache:'no-store'});
 if(bin){if(!r.ok)throw Object.assign(new Error('http '+r.status),{st:r.status});return new Uint8Array(await r.arrayBuffer())}
 let j={};try{j=await r.json()}catch{}if(!r.ok)throw Object.assign(new Error(j.err||('http '+r.status)),{st:r.status,err:j.err});return j}

/* ---------- keys ---------- */
let brfPriv=null;
async function brfKey(){if(brfPriv)return brfPriv;const B=brfD();if(!B.key)throw new Error('nokey');
 brfPriv=await crypto.subtle.importKey('jwk',B.key,{name:'RSA-OAEP',hash:'SHA-256'},false,['decrypt']);return brfPriv}
async function brfNewKey(){const k=await crypto.subtle.generateKey({name:'RSA-OAEP',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['encrypt','decrypt']);
 const pub=await crypto.subtle.exportKey('jwk',k.publicKey),priv=await crypto.subtle.exportKey('jwk',k.privateKey);return{pub:{kty:pub.kty,n:pub.n,e:pub.e},priv}}
async function brfOpenBox(u8){if(u8[0]!==1)throw new Error('fmt');const wl=(u8[1]<<8)|u8[2],wk=u8.subarray(3,3+wl),iv=u8.subarray(3+wl,15+wl),ct=u8.subarray(15+wl);
 const raw=await crypto.subtle.decrypt({name:'RSA-OAEP'},await brfKey(),wk);const aes=await crypto.subtle.importKey('raw',raw,'AES-GCM',!1,['decrypt']);
 return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv},aes,ct))}

/* ---------- MIME ---------- */
const brfBin=u8=>{let s='';for(let k=0;k<u8.length;k+=32768)s+=String.fromCharCode.apply(null,u8.subarray(k,k+32768));return s};
const brfU8=s=>{const a=new Uint8Array(s.length);for(let k=0;k<s.length;k++)a[k]=s.charCodeAt(k)&255;return a};
function brfDec(u8,cs){cs=brfLow(cs||'utf-8').replace(/^(x-|cp)/,'windows-').replace(/^latin-?1$|^us-ascii$/,'iso-8859-1');try{return new TextDecoder(cs).decode(u8)}catch{try{return new TextDecoder('utf-8').decode(u8)}catch{return brfBin(u8)}}}
function brfQP(s,hdr){if(hdr)s=s.replace(/_/g,' ');s=s.replace(/=\r?\n/g,'');const out=[];for(let k=0;k<s.length;k++){const c=s[k];if(c==='='&&/^[0-9A-Fa-f]{2}$/.test(s.substr(k+1,2))){out.push(parseInt(s.substr(k+1,2),16));k+=2}else out.push(c.charCodeAt(0)&255)}return new Uint8Array(out)}
const brfB64=s=>{let c=String(s).replace(/[^A-Za-z0-9+/]/g,'');if(c.length%4===1)c=c.slice(0,-1);while(c.length%4)c+='=';try{return brfU8(atob(c))}catch{return new Uint8Array(0)}};
function brfWords(s){s=String(s||'');s=s.replace(/(=\?[^?]+\?[bBqQ]\?[^?]*\?=)\s+(?==\?)/g,'$1');
 s=s.replace(/=\?([^?*]+)(?:\*[^?]*)?\?([bBqQ])\?([^?]*)\?=/g,(m0,cs,e,t)=>brfDec(/b/i.test(e)?brfB64(t):brfQP(t,1),cs));
 if(/[\x80-\xff]/.test(s)){try{const d=new TextDecoder('utf-8',{fatal:!0}).decode(brfU8(s));s=d}catch{}}return s.trim()}
function brfHead(str){const H={};str.replace(/\r?\n[ \t]+/g,' ').split(/\r?\n/).forEach(l=>{const c=l.indexOf(':');if(c<1)return;const k=l.slice(0,c).trim().toLowerCase();if(!(k in H))H[k]=l.slice(c+1).trim()});return H}
function brfParam(v,name){v=String(v||'');const ext=[];const re=new RegExp(';\\s*'+name+'\\*(\\d+)?(\\*)?\\s*=\\s*("([^"]*)"|[^;]*)','gi');let mm;
 while((mm=re.exec(v)))ext.push({i:+(mm[1]||0),e:!!mm[2]||(!mm[1]&&/\*=/.test(mm[0])),v:mm[4]!=null?mm[4]:mm[3].trim()});
 if(ext.length){ext.sort((a,b)=>a.i-b.i);let cs='utf-8';const parts=ext.map((x,k)=>{let t=x.v;if(x.e){if(k===0){const q=t.split("'");if(q.length>=3){cs=q[0]||cs;t=q.slice(2).join("'")}}try{return brfDec(brfU8(unescape(t)),cs)}catch{return t}}return t});return parts.join('')}
 const m2=v.match(new RegExp(';\\s*'+name+'\\s*=\\s*("([^"]*)"|[^;]*)','i'));return m2?brfWords(m2[2]!=null?m2[2]:m2[1].trim()):''}
function brfPart(str,depth,out){const sp=str.search(/\r?\n\r?\n/);const hs=sp<0?str:str.slice(0,sp),body=sp<0?'':str.slice(sp).replace(/^\r?\n\r?\n/,'');const H=brfHead(hs);
 const ct=H['content-type']||'text/plain',type=brfLow(ct.split(';')[0]),cte=brfLow(H['content-transfer-encoding']),disp=brfLow((H['content-disposition']||'').split(';')[0]);
 if(type.startsWith('multipart/')&&depth<8){const b=brfParam(ct,'boundary');if(b){const segs=body.split('--'+b);for(let k=1;k<segs.length;k++){let sg=segs[k];if(sg.startsWith('--'))break;brfPart(sg.replace(/^[ \t]*\r?\n/,''),depth+1,out)}return out}}
 if(type==='message/rfc822'&&depth<8){brfPart(body,depth+1,out);return out}
 const bytes=cte==='base64'?brfB64(body):cte==='quoted-printable'?brfQP(body):brfU8(body);
 const fn=brfParam(H['content-disposition'],'filename')||brfParam(ct,'name');
 if((type==='text/plain'||type==='text/html')&&disp!=='attachment'&&!fn){out.txt.push({type,t:brfDec(bytes,brfParam(ct,'charset'))})}
 else if(bytes.length){out.att.push({n:fn||('anhang.'+(type.split('/')[1]||'bin')).replace(/[^\w.]+/g,''),ty:type,b:bytes,inl:disp==='inline'||!!H['content-id']})}
 return out}
function brfHtml2Txt(h){try{const d=new DOMParser().parseFromString(String(h).replace(/<(br|\/p|\/div|\/tr|\/h\d|\/li)[^>]*>/gi,'$&\n'),'text/html');d.querySelectorAll('style,script,head').forEach(e=>e.remove());return(d.body&&d.body.textContent||'').replace(/ /g,' ').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()}catch{return String(h).replace(/<[^>]+>/g,' ')}}
function brfAddr(v){v=brfWords(v);const m2=v.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>/);if(m2)return{n:m2[1].trim(),a:brfLow(m2[2])};const a=(v.match(/[^\s<>"]+@[^\s<>"]+/)||[''])[0];return{n:'',a:brfLow(a)}}
function brfParse(u8){const str=brfBin(u8),sp=str.search(/\r?\n\r?\n/),H=brfHead(sp<0?str:str.slice(0,sp));const out=brfPart(str,0,{txt:[],att:[]});
 const pl=out.txt.find(x=>x.type==='text/plain'),ht=out.txt.find(x=>x.type==='text/html');let text=pl?pl.t:ht?brfHtml2Txt(ht.t):'';
 text=text.replace(/\r\n/g,'\n').replace(/\n{4,}/g,'\n\n\n').trim();const f=brfAddr(H.from||''),d=Date.parse(H.date||'');
 const att=out.att.filter(a=>!(a.inl&&/^image\//.test(a.ty)&&a.b.length<40000));
 return{from:f.a,fromN:f.n,subj:brfWords(H.subject||''),at:isFinite(d)?d:0,text,att,up:/^1/.test(H['x-butler-upload']||'')}}

/* ---------- understanding ---------- */
const BRF_LRX=[['up',/^upload@/],['arzt',/praxis|dr\.?\s?med|arzt|ärzt|aerzt|klinik|krankenhaus|labor|zahn|physio|therap|apothek|hausarzt|facharzt|mvz|doctolib/i],
 ['anwalt',/kanzlei|rechtsanw|anwalt|anwält|notar|advokat|law|legal/i],['steuer',/finanzamt|elster|steuerber|steuerkanzlei|lohnsteuer|steuer/i],
 ['vers',/versicher|allianz|huk|ergo|axa|debeka|generali|signal-?iduna|r\+v|lvm|zurich|krankenkasse|\baok\b|barmer|\btk\b|techniker|dak|ikk|bkk|police|beitrag/i],
 ['bank',/bank|sparkasse|volksbank|commerz|ing-?diba|\bing\b|dkb|n26|paypal|comdirect|postbank|kredit|darlehen|konto/i],
 ['amt',/stadt|gemeinde|landkreis|landratsamt|bürgeramt|buergeramt|jobcenter|arbeitsagentur|familienkasse|bundes|behörde|behoerde|gericht|polizei|rentenversicherung|\.bund\.de|\.gov/i],
 ['arbeit',/personal|lohn|gehalt|arbeitgeber|hr@|human resources|bewerbung/i]];
const BRF_CAT={med:'arzt',adv:'anwalt',fin:'vers',gov:'amt',job:'arbeit',per:'privat',firm:'firma'};
const BRF_LZ={arzt:'ges',anwalt:'vtr',steuer:'steu',vers:'vers',bank:'fin',amt:'beh',arbeit:'arb',privat:'pers',firma:'vtr',up:'son'};
const BRF_LC={arzt:'#D9534F',anwalt:'#6A52C2',steuer:'#C98A12',vers:'#2A5DA8',bank:'#2E7D4F',amt:'#5B7BB5',arbeit:'#E3873A',privat:'#3F9FA3',firma:'#7A8590',up:'#1F6B47'};
let brfKp=null,brfKpT=0;
function brfContacts(){if(brfKp&&Date.now()-brfKpT<4000)return brfKp;brfKp=new Map();brfKpT=Date.now();try{kpAll().forEach(c=>{if(c.mail)brfKp.set(brfLow(c.mail),c)})}catch{}return brfKp}
const brfDomOf=a=>String(a||'').split('@')[1]||'';
function brfRule(it){const B=brfD();return B.rules[it.from]||B.rules['@'+brfDomOf(it.from)]||null}
function brfMine(){const B=brfD(),s=new Set((B.mine||[]).map(brfLow));try{if(g.user&&g.user.email)s.add(brfLow(g.user.email))}catch{}if(B.addr)s.add(brfLow(B.addr));return s}
function brfLab(it){if(it.up)return{k:'up',known:1};if(it.from&&brfMine().has(it.from))return{k:'',known:1,me:1};const c=brfContacts().get(it.from);const known=!!c||!!brfD().seen[it.from]||!!brfRule(it);
 const txt=[it.fromN,it.from,it.subj].join(' ');let k=c?BRF_CAT[c.cat]||'':'';
 if(k==='vers'&&/bank|sparkasse|kredit/i.test(txt))k='bank';if(k==='anwalt'&&/steuer/i.test(txt))k='steuer';
 if(!k)for(const[q,rx]of BRF_LRX)if(rx.test(txt)){k=q;break}
 if(!k&&known)k='privat';return{k,known}}
function brfArea(it){const r=brfRule(it);if(r&&r.zl)return r.zl;let z='son';try{z=zlArea({title:it.subj,party:it.fromN,snip:(it.text||'').slice(0,1500)})}catch{}
 if(z&&z!=='son')return z;const l=brfLab(it).k;return BRF_LZ[l]||'son'}
const BRF_SIG=/^(sent from|sent with|sent via|gesendet von|gesendet mit|von meinem .{1,40}gesendet|get outlook for|outlook für|envoyé de|enviado desde|inviato da|wysłane z|отправлено (с|из)|--\s*$|__+\s*$)/i;
function brfSig(t){t=String(t||'');const L=t.split('\n');for(let k=Math.max(1,L.length-14);k<L.length;k++){if(BRF_SIG.test(L[k].trim())){const sig=L.slice(k).join('\n').trim();const app=(sig.match(/proton\s?mail|gmail|outlook|iphone|ipad|android|samsung|yahoo|gmx|web\.de|t-online|thunderbird/i)||[''])[0];return{body:L.slice(0,k).join('\n').replace(/\s+$/,''),sig,app}}}return{body:t,sig:'',app:''}}
const brfSumOf=it=>{const b=brfSig(it.text).body;return(b!==String(it.text||'')?brfSum(it.subj,b):'')||it.sum||it.subj||brfT('noSubj')};
function brfSum(subj,text){const L2=String(text||'').split('\n').map(s=>s.trim());const keep=[];let sig=0;
 for(const l of L2){if(!l||/^>/.test(l))continue;if(BRF_SIG.test(l)||/^(mit freundlichen|freundliche grüße|viele grüße|beste grüße|best regards|kind regards|с уважением)/i.test(l)){sig=1;break}
  if(/^(sehr geehrte|hallo|liebe[rs]?\b|guten (tag|morgen)|hi\b|dear|здравствуйте|добрый)/i.test(l)&&l.length<90)continue;keep.push(l);if(keep.join(' ').length>220)break}
 let s=keep.join(' ').replace(/\s+/g,' ').trim();const m2=s.match(/^(.{40,220}?(?:[^\d\s.]|\d{4})[.!?])(\s+[A-ZÄÖÜА-Я„"(]|$)/);if(m2)s=m2[1];else if(s.length>200)s=s.slice(0,197).replace(/\s\S*$/,'')+' …';
 return s||String(subj||'')}
function brfYmd(dd,mm,yy){const now=new Date();let y=yy?(+yy<100?2000+ +yy:+yy):now.getFullYear();let d=new Date(y,+mm-1,+dd);if(!yy&&d<new Date(now.getFullYear(),now.getMonth(),now.getDate()-1))d=new Date(y+1,+mm-1,+dd);
 if(isNaN(d)||d.getDate()!==+dd)return'';return x(d)}
const BRF_MON={januar:1,jan:1,februar:2,feb:2,märz:3,maerz:3,mrz:3,april:4,apr:4,mai:5,juni:6,jun:6,juli:7,jul:7,august:8,aug:8,september:9,sep:9,sept:9,oktober:10,okt:10,november:11,nov:11,dezember:12,dez:12};
function brfTermin(text){const t=String(text||'');
 const re=/(termin|untersuchung|behandlung|sprechstunde|besprechung|vorstellung|erscheinen|appointment|приём|прием)[^\n]{0,80}?(?:(\d{1,2})\.\s?(\d{1,2})\.(?:\s?(\d{2,4}))?|(\d{1,2})\.\s?([a-zäöü]{3,9})\.?\s?(\d{4})?)(?:[^\n]{0,24}?(\d{1,2})[:.](\d{2})\s*(?:uhr|h)?)?/i;
 const m2=t.match(re);if(!m2)return null;let d='';if(m2[2])d=brfYmd(m2[2],m2[3],m2[4]);else{const mo=BRF_MON[brfLow(m2[6])];if(mo)d=brfYmd(m2[5],mo,m2[7])}
 if(!d)return null;const tm=m2[8]?String(m2[8]).padStart(2,'0')+':'+m2[9]:'';return{d,tm}}
function brfUnderstand(rec){let cls={};try{cls=scClassify([rec.subj,rec.text].join('\n'))||{}}catch{}
 rec.sum=brfSum(rec.subj,rec.text);rec.due=cls.due||'';rec.dueK=cls.dueK||'';if(cls.amt)rec.amt=cls.amt;
 const tr=brfTermin(rec.subj+'\n'+rec.text);if(tr){rec.term=tr.d;rec.tm=tr.tm}brfAn(rec);return rec}
function brfAn(rec){if(rec.an)return rec.an;let A={};try{A=BK([rec.subj,rec.text].filter(Boolean).join('\n'))||{}}catch{}
 rec.an={k:A.kinds||[],r:A.req||[],ref:A.ref||''};if(!rec.due&&A.due){rec.due=A.due;rec.dueA=!!A.dueA}if(!rec.term&&A.appt&&A.appt.d){rec.term=A.appt.d;rec.tm=A.appt.t||''}if(!rec.amt&&A.amount)rec.amt=A.amount;const t=[rec.subj,rec.text].join(' ');const K=rec.an.k;
 if(!K.includes('pay')&&(rec.amt||rec.due)&&/zahlbar|bitte (?:zahlen|überweisen)|beitragsrechnung|rechnungsbetrag|fällig|zu zahlen/i.test(t))K.push('pay');if(!K.includes('appt')&&rec.term)K.push('appt');return rec.an}

/* ---------- storing ---------- */
async function brfStore(M,id,meta){const att=[];for(const a of M.att.slice(0,20)){if(a.b.length>20*1024*1024)continue;try{const r=await nr(new Blob([a.b],{type:a.ty}));if(r)att.push({n:a.n,ty:a.ty,s:a.b.length,ref:r})}catch(e){Hooks.err('brfatt',e)}}
 const full=String(M.text||'').slice(0,200000);const rec={id:'b'+id,sid:id,at:M.at||(meta&&meta.at)||Date.now(),got:Date.now(),from:M.from,fromN:M.fromN,subj:M.subj,text:full,att,up:M.up?1:0,read:0};
 brfUnderstand(rec);if(full.length>BRF_TXT){try{if(await ao('btx',rec.id,{t:full})){rec.text=full.slice(0,BRF_TXT);rec.tlen=full.length}}catch{}}return rec}
const BRF_TXT=2500,brfTx={};
async function brfFull(it){if(!it.tlen)return it.text||'';if(brfTx[it.id])return brfTx[it.id];try{const r=await fl('btx',it.id);if(r&&r.t)return brfTx[it.id]=r.t}catch{}return it.text||''}
const brfFree=it=>{(it.att||[]).forEach(a=>{if(!a.moved&&a.ref)try{yl(a.ref)}catch{}});if(it.tlen)try{To('btx',it.id)}catch{}};
function brfTidy(){const B=brfD(),now=Date.now();let n=0;B.items.forEach(it=>{if(it.snz&&it.snz<=now){delete it.snz;it.read=0;delete it.readAt;it.bump=now;n++}});B.items=B.items.filter(it=>{const old=!it.mp&&(!it.star&&(it.readAt&&now-it.readAt>BRF_KEEP*BRF_DAY)||(it.saved&&now-(it.saved.at||0)>BRF_KEEP*BRF_DAY));if(old){brfFree(it);n++}return!old});
 for(const k in B.got)if(now-B.got[k]>90*BRF_DAY)delete B.got[k];if(n)$();return n}

/* ---------- fetching ---------- */
let brfBusy=0,brfLast=0;
async function brfSync(loud){const B=brfD();if(!B.tok||!B.key||brfBusy)return;brfBusy=1;let n=0;if(loud)T(brfT('fetching'));
 try{const L2=(await brfApi('/api/list')).items||[];L2.sort((a,b)=>String(a.id).localeCompare(String(b.id)));const done=[];
  for(const q of L2){if(B.got[q.id]){done.push(q.id);continue}
   try{const box=await brfApi('/api/msg?id='+encodeURIComponent(q.id),null,1);const raw=await brfOpenBox(box);const rec=await brfStore(brfParse(raw),q.id,q);
    if(B.block&&B.block[rec.from]){brfFree(rec);B.got[q.id]=Date.now();done.push(q.id);continue}B.items.unshift(rec);B.got[q.id]=Date.now();n++;$();done.push(q.id)}
   catch(e){if(e&&e.st===404){done.push(q.id);continue}if(e&&(e.name==='OperationError'||e.message==='fmt')){B.items.unshift({id:'b'+q.id,sid:q.id,at:q.at||Date.now(),got:Date.now(),from:'',fromN:'?',subj:brfT('keyLost'),text:'',att:[],read:0,bad:1});B.got[q.id]=Date.now();done.push(q.id);$();continue}Hooks.err('brfmsg',e)}}
  if(done.length)try{await brfApi('/api/del',{ids:done})}catch(e){Hooks.err('brfdel',e)}
  brfLast=Date.now();if(loud||n)T(n?brfT('got',{n}):brfT('gotNone'))}
 catch(e){if(loud)T(brfT('netErr'));if(e&&e.st&&e.st!==401)Hooks.err('brfsync',e)}
 finally{brfBusy=0;brfTidy();if(/^brf|^post$|^dall$|^home$/.test(m.route||''))v()}}
/* fetch by itself: when the app opens and every 10 minutes while it is open */
Hooks.on('render',()=>{try{const B=brfD();if(B.tok&&m.logged&&!brfBusy&&Date.now()-brfLast>6e5){brfLast=Date.now();setTimeout(()=>brfSync(0),1500)}}catch{}});
document.addEventListener('visibilitychange',()=>{try{if(document.visibilityState==='visible'&&brfD().tok&&m.logged&&Date.now()-brfLast>6e4){brfLast=Date.now();brfSync(0)}}catch{}});

/* ---------- QR code (byte mode, level M, versions 1–10) ---------- */
function brfQr(text,fm){const data=[...new TextEncoder().encode(text)];const EC=[10,16,26,18,24,16,18,22,22,26],NB=[1,1,1,2,2,4,4,4,5,5];
 const raw=v=>{let r=(16*v+128)*v+64;if(v>=2){const na=Math.floor(v/7)+2;r-=(25*na-10)*na-55;if(v>=7)r-=36}return r};
 let ver=1;for(;ver<=10;ver++){const cap=Math.floor(raw(ver)/8)-EC[ver-1]*NB[ver-1];if(4+(ver<10?8:16)+data.length*8<=cap*8)break}if(ver>10)return null;
 const size=ver*4+17,ecl=EC[ver-1],nb=NB[ver-1],total=Math.floor(raw(ver)/8),cap=total-ecl*nb;
 const bits=[];const put=(v,n)=>{for(let k=n-1;k>=0;k--)bits.push((v>>>k)&1)};put(4,4);put(data.length,ver<10?8:16);data.forEach(b=>put(b,8));
 put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);const cw=[];for(let k=0;k<bits.length;k+=8)cw.push(parseInt(bits.slice(k,k+8).join(''),2));for(let p=0xEC;cw.length<cap;p^=0xEC^0x11)cw.push(p);
 const mul=(a,b)=>{let z=0;for(let k=7;k>=0;k--){z=(z<<1)^((z>>>7)*0x11D);z^=((b>>>k)&1)*a}return z&255};
 const gen=[];for(let k=0;k<ecl-1;k++)gen.push(0);gen.push(1);let root=1;for(let k=0;k<ecl;k++){for(let j=0;j<gen.length;j++){gen[j]=mul(gen[j],root);if(j+1<gen.length)gen[j]^=gen[j+1]}root=mul(root,2)}
 const rem=d=>{const r=gen.map(()=>0);for(const b of d){const f=b^r.shift();r.push(0);gen.forEach((c,k)=>r[k]^=mul(c,f))}return r};
 const nShort=nb-total%nb,sLen=Math.floor(total/nb),blocks=[];for(let k=0,o=0;k<nb;k++){const dl=sLen-ecl+(k<nShort?0:1),d=cw.slice(o,o+dl);o+=dl;const e=rem(d);if(k<nShort)d.push(0);blocks.push(d.concat(e))}
 const fin=[];for(let k=0;k<blocks[0].length;k++)blocks.forEach((b,j)=>{if(k!==sLen-ecl||j>=nShort)fin.push(b[k])});
 const M=[],F=[];for(let y=0;y<size;y++){M.push(new Array(size).fill(0));F.push(new Array(size).fill(0))}
 const set=(xx,yy,on)=>{M[yy][xx]=on?1:0;F[yy][xx]=1};
 for(let k=0;k<size;k++){set(6,k,k%2===0);set(k,6,k%2===0)}
 const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=cx+dx,yy=cy+dy;if(xx>=0&&xx<size&&yy>=0&&yy<size)set(xx,yy,d!==2&&d!==4)}};
 finder(3,3);finder(size-4,3);finder(3,size-4);
 if(ver>1){const na=Math.floor(ver/7)+2,step=Math.ceil((ver*4+4)/(na*2-2))*2,pos=[6];for(let p=size-7;pos.length<na;p-=step)pos.splice(1,0,p);
  pos.forEach((a,ia)=>pos.forEach((b,ib)=>{if((ia===0&&ib===0)||(ia===0&&ib===na-1)||(ia===na-1&&ib===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}))}
 const fmt=mask=>{const dd=(0<<3)|mask;let r=dd;for(let k=0;k<10;k++)r=(r<<1)^((r>>>9)*0x537);const b=((dd<<10)|r)^0x5412,bit=k=>(b>>>k)&1;
  for(let k=0;k<=5;k++)set(8,k,bit(k));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let k=9;k<15;k++)set(14-k,8,bit(k));
  for(let k=0;k<8;k++)set(size-1-k,8,bit(k));for(let k=8;k<15;k++)set(8,size-15+k,bit(k));set(8,size-8,1)};
 fmt(0);if(ver>=7){let r=ver;for(let k=0;k<12;k++)r=(r<<1)^((r>>>11)*0x1F25);const b=(ver<<12)|r;for(let k=0;k<18;k++){const bt=(b>>>k)&1,a=size-11+k%3,c=Math.floor(k/3);set(a,c,bt);set(c,a,bt)}}
 let k2=0;for(let right=size-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const xx=right-j,up=((right+1)&2)===0,yy=up?size-1-vert:vert;if(!F[yy][xx]&&k2<fin.length*8){M[yy][xx]=(fin[k2>>>3]>>>(7-(k2&7)))&1;k2++}}}
 const MK=[(x2,y2)=>(x2+y2)%2===0,(x2,y2)=>y2%2===0,(x2)=>x2%3===0,(x2,y2)=>(x2+y2)%3===0,(x2,y2)=>(Math.floor(x2/3)+Math.floor(y2/2))%2===0,(x2,y2)=>x2*y2%2+x2*y2%3===0,(x2,y2)=>(x2*y2%2+x2*y2%3)%2===0,(x2,y2)=>((x2+y2)%2+x2*y2%3)%2===0];
 const apply=mk=>{for(let y=0;y<size;y++)for(let xx=0;xx<size;xx++)if(!F[y][xx]&&MK[mk](xx,y))M[y][xx]^=1};
 const score=()=>{let s=0,dark=0;for(let y=0;y<size;y++){let run=1;for(let xx=0;xx<size;xx++){dark+=M[y][xx];if(xx&&M[y][xx]===M[y][xx-1]){run++;if(run===5)s+=3;else if(run>5)s++}else run=1;
   if(y&&xx&&M[y][xx]===M[y-1][xx]&&M[y][xx]===M[y][xx-1]&&M[y][xx]===M[y-1][xx-1])s+=3}}
  for(let xx=0;xx<size;xx++){let run=1;for(let y=1;y<size;y++){if(M[y][xx]===M[y-1][xx]){run++;if(run===5)s+=3;else if(run>5)s++}else run=1}}
  const row=a=>{const t=a.join('');let c=0,p=-1;while((p=t.indexOf('1011101',p+1))>=0)if(t.slice(Math.max(0,p-4),p)==='0000'||t.slice(p+7,p+11)==='0000')c++;return c};
  for(let y=0;y<size;y++)s+=40*row(M[y]);for(let xx=0;xx<size;xx++)s+=40*row(M.map(r=>r[xx]));
  s+=Math.floor(Math.abs(dark*20-size*size*10)/(size*size))*10;return s};
 let best=0,bs=1e9;if(fm>=0)best=fm;else for(let mk=0;mk<8;mk++){apply(mk);fmt(mk);const s=score();if(s<bs){bs=s;best=mk}apply(mk)}
 apply(best);fmt(best);return M}
function brfQrSvg(text){const M=brfQr(text);if(!M)return'';const n=M.length,q=4;let p='';M.forEach((r,y)=>r.forEach((c,xx)=>{if(c)p+=`M${xx+q} ${y+q}h1v1h-1z`}));
 return`<svg class="brfqr" viewBox="0 0 ${n+2*q} ${n+2*q}" role="img" aria-label="QR"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#111"/></svg>`}
const brfUpUrl=()=>brfSrv()+'/u/'+brfD().slug;

/* ---------- screens ---------- */
const BRF_MAIL='<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.8 7l8.2 6 8.2-6"/>';
const brfIc=(p,c)=>`<svg class="brfi${c?' '+c:''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const brfEur=a=>{const n=parseFloat(String(a).replace(/\.(?=\d{3}\b)/g,'').replace(',','.'));return isFinite(n)?n.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €':String(a)};
const brfNew=()=>brfD().items.filter(it=>!it.read).length;
function brfWhen(ts){if(!ts)return'';const d=new Date(ts),now=new Date();const same=(a,b)=>a.toDateString()===b.toDateString();
 if(same(d,now))return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');const y=new Date(now);y.setDate(y.getDate()-1);if(same(d,y))return brfT('yest');
 return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+(d.getFullYear()!==now.getFullYear()?String(d.getFullYear()).slice(2):'')}
const brfIni=it=>{const s=(it.fromN||it.from||'?').replace(/^(dr\.?|prof\.?)\s+/i,'').trim();const w=s.split(/[\s.@_-]+/).filter(Boolean);return((w[0]||'?')[0]+((w[1]||'')[0]||'')).toUpperCase()};
const brfName=it=>it.fromN||it.from||'—';
function brfChip(k,extra){if(!k)return'';return`<span class="brfl" style="--c:${BRF_LC[k]||'#7A8590'}">${i(brfT('l_'+k))}${extra||''}</span>`}
function brfStar(it){return it.star?'<span class="brfst on" data-bra="star" data-id="'+i(it.id)+'">★</span>':'<span class="brfst" data-bra="star" data-id="'+i(it.id)+'">☆</span>'}
function brfRow(it,o){o=o||{};const L2=brfLab(it),now=Date.now(),left=it.readAt&&!it.star?Math.max(0,BRF_KEEP-Math.floor((now-it.readAt)/BRF_DAY)):0;
 const dd=it.due||it.term,chips=[it.snz?`<span class="brfl snz">⏰ ${i(brfWhenL(it.snz))}</span>`:'',dd&&!it.saved?`<span class="brfl due">${i((it.term?brfT('termin'):brfT('frist'))+' '+String(dd).slice(8,10)+'.'+String(dd).slice(5,7)+'.')}</span>`:'',(it.att||[]).length?`<span class="brfl att">📎 ${(it.att||[]).length>1?it.att.length+' ':''}${i(/pdf/.test((it.att[0]||{}).ty||'')?brfT('pdf'):brfT('att'))}</span>`:'',
  L2.me?`<span class="brfl me">${i(brfT('me'))}</span>`:'',!L2.known&&!it.up?`<span class="brfl unk">${i(brfT('unk'))}</span>`:'',it.saved?`<span class="brfl ok">✓ ${i(brfSavedName(it))}</span>`:'',it.readAt&&!it.saved&&!it.star?`<span class="brfl dim">${i(brfT('left',{n:left}))}</span>`:''].join('');
 const nm=it.fromN||(it.up?brfName(it):(it.from||'').split('@')[0])||brfName(it);
 return`<button type="button" class="brfrow brfm${it.read?'':' new'}" data-bra="${o.n?'thr':'open'}" data-id="${i(it.id)}"${o.n?` data-k="${i(o.thr)}"`:''}><span class="brfav" style="background:${it.bad?'#9AA3AD':BRF_LC[L2.k]||'#8C9AA8'}">${i(it.up?'⇪':brfIni(it))}</span>
 <span class="brft"><span class="brff"><b>${it.read?'':'<i class="brfdot"></i>'}${i(nm)}</b><small>${o.n?`<em class="brfcnt">${o.n}</em> `:''}${i(brfWhen(it.bump||it.at))}</small></span><span class="brfsj">${i(it.subj||brfT('noSubj'))}</span><span class="brfs">${i(brfSumOf(it))}</span>${chips?`<span class="brfls">${chips}</span>`:''}</span>${it.bad?'':brfStar(it)}</button>`}
function brfSavedName(it){const s=it.saved;if(!s)return'';const f=s.f&&Vs(s.f),fn=f?Ri(f):s.fn||'';let a='';try{if(s.zl)a=zlt('a_'+s.zl)}catch{}return s.pick?(a&&fn?a+' › '+fn:fn||a):a||fn}
/* one «Post»: letters to the own address, QR uploads, photographed and pasted letters (g.mail), written letters (g.drafts) */
const brfMLab=x=>{const t=[x.from,x.ref,(x.text||'').slice(0,400)].join(' ');let k='';for(const[q,rx]of BRF_LRX)if(q!=='up'&&rx.test(t)){k=q;break}return k};
const brfInMail=()=>{try{return Bd().filter(x=>x&&!x.brf)}catch{return g.mail||[]}};
function brfRowM(x){const k=brfMLab(x),done=x.status==='done',d=x.doc&&Ke().items.find(q=>q.id===x.doc),src=d&&(d.pages||[]).length?'📷 '+brfT('s_pap'):'📋 '+brfT('s_paste');
 const sum=brfSum('',x.text||'')||(x.kinds||[]).map(c=>{try{return ze('w_'+c)}catch{return''}}).filter(q=>q&&!/^w_/.test(q)).join(' · ')||x.ref||'';
 const due=x.due&&!done?`<span class="brfl warn">⏰ ${i(vA(x.due))}</span>`:'';
 return`<button type="button" class="brfrow${done?' done':''}" data-bra="mopen" data-id="${i(x.id)}"><span class="brfav" style="background:${BRF_LC[k]||'#8A93A0'}">${i(brfIni({fromN:x.from||'?'}))}</span>
 <span class="brft"><span class="brff"><b>${i(x.from||brfT('letter'))}</b><small>${i(brfWhen(x.ts))}</small></span><span class="brfsj">${i(x.ref||brfT('letter'))}</span><span class="brfs">${i(sum)}</span><span class="brfls">${brfChip(k)}${due}<span class="brfl src">${i(src)}</span>${done?`<span class="brfl ok">✓ ${i(brfT('done'))}</span>`:''}</span></span></button>`}
function brfRowW(x){return`<button type="button" class="brfrow done" data-bra="wopen" data-id="${i(x.id)}"><span class="brfav" style="background:#7A8590">✎</span>
 <span class="brft"><span class="brff"><b>${i(x.to||'—')}</b><small>${i(brfWhen(x.at))}</small></span><span class="brfsj">${i(x.subj||'—')}</span><span class="brfs">${i(String(x.text||'').split('\n')[0].slice(0,120))}</span><span class="brfls"><span class="brfl src">✎ ${i(x.sent?brfT('s_sent'):brfT('s_draft'))}</span></span></span></button>`}
const BRF_I={"in": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/></svg>", "out": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 3L10 14\"/><path d=\"M21 3l-7 18-4-7-7-4z\"/></svg>", "drf": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6\"/></svg>", "arc": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"1\"/><path d=\"M5 9v10h14V9M10 13h4\"/></svg>", "srch": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/></svg>", "flt": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7h10M18 7h2M4 17h4M12 17h8\"/><circle cx=\"16\" cy=\"7\" r=\"2\"/><circle cx=\"10\" cy=\"17\" r=\"2\"/></svg>", "pen": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 20h4L19 9l-4-4L4 16z\"/></svg>", "cam": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 8h3l2-3h6l2 3h3v11H4z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/></svg>", "trash": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13\"/></svg>", "dots": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"5\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/></svg>", "back": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg>", "fwd": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 14l5-5-5-5\"/><path d=\"M20 9H10a6 6 0 0 0-6 6v5\"/></svg>", "pdf": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6M8 15h8M8 18h5\"/></svg>", "prn": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 9V3h10v6\"/><rect x=\"3\" y=\"9\" width=\"18\" height=\"8\" rx=\"2\"/><path d=\"M7 14h10v7H7z\"/></svg>", "dl": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v12M7 10l5 5 5-5M5 21h14\"/></svg>", "fold": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></svg>", "x": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg>","rep":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h10a6 6 0 0 1 6 6v5\"/></svg>","copy":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2.5\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/></svg>","shr":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 15V3\"/><path d=\"M7 8l5-5 5 5\"/><path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7\"/></svg>","cal":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/></svg>"};
const brfQs=(...a)=>a.filter(Boolean).join(' ').toLowerCase();
function brfScreen(){const B=brfD();brfTidy();let tab=m.brfF||'in';if(!/^(in|out|drf|arc)$/.test(tab))tab=m.brfF='in';const sub=m.brfSub||'',sel=m.brfSelOn?m.brfSel||(m.brfSel={}):null,qq=brfLow(m.brfQ);
 const D=g.drafts||[];
 let A=B.items.map(it=>{const L2=brfLab(it);return{key:'b:'+it.id,at:it.bump||it.at||0,st:it.star?1:0,tab:it.saved?'arc':'in',neu:!it.read,due:!!(it.due||it.term)&&!it.saved,unk:!L2.known&&!it.up,me:!!L2.me,q:brfQs(it.fromN,it.from,it.subj,brfSumOf(it),(it.text||'').slice(0,600)),sv:!it.bad&&!it.saved,h:()=>brfRow(it)}})
  .filter(a=>{const it=B.items.find(q=>'b:'+q.id===a.key);return sub==='snz'?!!(it&&it.snz):!(it&&it.snz)});
 if(sub!=='snz'){const G={};A.forEach(a=>{if(a.tab!=='in')return;const it=B.items.find(q=>'b:'+q.id===a.key);if(!it||it.up||it.bad)return;const k=brfTk(it);(G[k]=G[k]||[]).push([a,it])});
  for(const k in G){const L=G[k],sent=D.filter(x=>x.sent&&brfTkW(x)===k);if(L.length+sent.length<2)continue;L.sort((p,q)=>(q[1].bump||q[1].at||0)-(p[1].bump||p[1].at||0));const[h,last]=L[0],n=L.length+sent.length,ids=L.map(z=>z[0].key);
   A=A.filter(a=>!ids.includes(a.key)||a===h);Object.assign(h,{key:'t:'+k,at:Math.max(last.bump||last.at||0,...sent.map(x=>x.at||0)),neu:L.some(z=>!z[1].read),st:L.some(z=>z[1].star)?1:0,q:L.map(z=>z[0].q).join(' '),sv:0,h:()=>brfRow(last,{n,thr:k})})}}
  A=A.concat(brfInMail().map(x=>({key:'m:'+x.id,at:x.ts||0,st:0,tab:'in',neu:0,due:!!x.due&&x.status!=='done',unk:0,q:brfQs(x.from,x.ref,(x.text||'').slice(0,600)),h:()=>brfRowM(x)})))
  .concat(D.map(x=>({key:'w:'+x.id,at:x.at||0,st:0,tab:x.sent?'out':'drf',neu:0,due:0,unk:0,q:brfQs(x.to,x.subj,(x.text||'').slice(0,400)),h:()=>brfRowW(x)})));
 const cnt=t=>A.filter(a=>a.tab===t).length,nNew=A.filter(a=>a.tab==='in'&&a.neu).length;
 const nSnz=B.items.filter(q=>q.snz).length;A=A.filter(a=>sub==='snz'?a.key[0]==='b':a.tab===tab);if(sub==='new')A=A.filter(a=>a.neu);else if(sub==='due')A=A.filter(a=>a.due);else if(sub==='unk')A=A.filter(a=>a.unk);else if(sub==='star')A=A.filter(a=>a.st);
 A.sort((a,b)=>b.st-a.st||b.at-a.at);m.brfVis=A.map(a=>a.key);
 const ns=sel?Object.keys(sel).length:0,TB={in:'tIn',out:'tOut',drf:'tDrf',arc:'tArc'};
 const top=sel?`<div class="brfselh"><button type="button" class="brfbtn s" data-bra="selall">${i(ns&&ns>=A.length?brfT('selNone'):brfT('selAll'))}</button><b id="brfseln">${i(brfT('selN',{n:ns}))}</b><button type="button" class="brfbtn p" data-bra="seldone">${i(brfT('selDone'))}</button></div>`
  :`<div class="sub-hdr"><button class="iconbtn" data-act="bgback" aria-label="back">${_('back')}</button><div class="ttl"><h2>Post</h2></div>${B.tok?`<button class="iconbtn brfsync" data-bra="sync" aria-label="${i(brfT('fetch'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4.5h-4.5"/></svg></button>`:'<span></span>'}</div>
  <div class="brfmt"><span class="brfmtl">${B.tok?`<button type="button" class="brfpill" data-bra="addr">✉ ${i(B.addr)} ›</button>`:''}</span><button type="button" class="brfib" data-bra="qon" aria-label="${i(brfT('q'))}">${BRF_I.srch}</button><button type="button" class="brfib${sub?' on':''}" data-bra="filt" aria-label="${i(brfT('filt'))}">${BRF_I.flt}</button><button type="button" class="brfib" data-poa="photo" aria-label="${i(brfT('addPaper'))}">${BRF_I.cam}</button><button type="button" class="brfib p" data-poa="write" aria-label="${i(brfT('write'))}">${BRF_I.pen}</button></div>`;
 const rows=A.map(a=>{const on=sel&&sel[a.key];return`<div class="brfsw${on?' sel':''}" data-key="${i(a.key)}" data-q="${i(a.q)}"${a.sv?' data-sv="1"':''}><button type="button" class="brfswb l" data-bra="swdel" data-key="${i(a.key)}">🗑<b>${i(brfT('del'))}</b></button>${a.sv?`<button type="button" class="brfswb r" data-bra="swsave" data-key="${i(a.key)}">📁<b>${i(brfT('save'))}</b></button>`:''}<div class="brfswi">${sel?`<span class="brfck" data-bra="open">${on?'✓':''}</span>`:''}${a.h()}</div></div>`}).join('');
 const showQ=m.brfQOn||qq;
 return`<div class="screen dhome brfw powr brfmail${sel?' brfselm':''}"><div class="brfptr" id="brfptr">↓</div>${top}
 ${B.tok||sel?'':`<button type="button" class="brfaddr set" data-bra="addr">${brfIc(BRF_MAIL)}<span><b>${i(brfT('setT'))}</b><small>${i(brfT('setS2'))}</small></span><em>${i(brfT('setB'))} ›</em></button>`}
 ${sel?'':`<div class="brftabs">${Object.keys(TB).map(k=>`<button type="button" class="${tab===k?'on':''}" data-bra="f" data-k="${k}">${BRF_I[k]}<span>${i(brfT(TB[k]))}</span>${k==='in'&&nNew?`<em>${nNew}</em>`:''}</button>`).join('')}</div>`}
 ${showQ&&!sel?`<div class="brfqs"><label class="brfq">${BRF_I.srch}<input id="brfq" type="search" value="${i(m.brfQ||'')}" placeholder="${i(brfT('q'))}" autocomplete="off" enterkeyhint="search"></label></div>`:''}
 ${m.brfFOn&&!sel?`<div class="brfcs">${[['','all'],['new','fNew'],['due','frist'],['unk','fUnk'],['star','star']].map(([k,t])=>`<button type="button" class="brfc${sub===k?' on':''}" data-bra="sub" data-k="${k}">${i(brfT(t))}</button>`).join('')}</div>`:''}
 ${sel?'':`<div class="brflh"><b>${i(brfT(TB[tab]))} (${A.length})</b><span>${tab==='in'&&(nSnz||sub==='snz')?`<button type="button" class="brflink${sub==='snz'?' on':''}" data-bra="sub" data-k="${sub==='snz'?'':'snz'}">⏰ ${i(brfT('snzN',{n:nSnz}))}</button>`:''}${tab==='in'&&nNew&&sub!=='snz'?`<button type="button" class="brflink" data-bra="allread">✓ ${i(brfT('allRead'))}</button>`:''}${A.length?`<button type="button" class="brflink" data-bra="selon">${i(brfT('sel'))}</button>`:''}</span></div>`}
 ${A.length?`<div class="brfcard brflist">${rows}</div><p class="brfnone brfnohit"${qq&&!A.some(a=>a.q.includes(qq))?'':' hidden'}>${i(brfT('noHit'))}</p>`:`<p class="brfnone">${i(tab==='in'?(B.tok?brfT('none'):brfT('none0')):brfT('noHit'))}</p>`}
 ${B.tok&&!sel?`<p class="brfhint">${i(brfT('pullH'))}</p>`:''}
 ${sel?`<p class="brfnote">${i(brfT('selHint'))}</p><div class="brfselbar"><button type="button" class="brfbtn s" data-bra="selfold">📁 ${i(brfT('inF'))}</button><button type="button" class="brfbtn s" data-bra="selread">✓ ${i(brfT('markRead'))}</button><button type="button" class="brfbtn r" data-bra="seldel" id="brfseldel"${ns?'':' disabled'}>🗑 ${i(m.brfSelQ?brfT('delNQ',{n:ns}):brfT('delN',{n:ns}))}</button></div>`:''}</div>`}
const brfIsImg=a=>/^image\/(jpe?g|png|gif|webp|heic)/i.test(a.ty||'')||/\.(jpe?g|png|gif|webp)$/i.test(a.n||'');
function brfOpenScreen(){const B=brfD(),it=B.items.find(q=>q.id===m.brfId);if(!it){m.route='post';return brfScreen()}
 const L2=brfLab(it),full=m.brfFull===it.id,raw=full&&it.tlen?(brfTx[it.id]||it.text):it.text||'',SG=brfSig(raw),txt=m.brfSigOn===it.id?raw:SG.body,long=(it.tlen||txt.length)>900;
 if(full&&it.tlen&&!brfTx[it.id])brfFull(it).then(()=>{m.route==='brfo'&&v()});
 const facts=[it.term?`📅 ${brfT('termin')}: ${vA(it.term)}${it.tm?' · '+it.tm:''}`:'',it.due?`⏰ ${brfT('frist')}: ${vA(it.due)}`:'',it.amt?`💶 ${brfEur(it.amt)}`:''].filter(Boolean);
 const atts=(it.att||[]).map((a,k)=>{const ext=(a.n.split('.').pop()||'').slice(0,4).toUpperCase()||'BIN';return`<button type="button" class="brfth${brfIsImg(a)?' img':''}" data-bra="att" data-k="${k}"${a.moved?' disabled':''}>${brfIsImg(a)&&!a.moved?`<img alt="" data-ref="${i(a.ref)}" data-ty="${i(a.ty||'')}">`:`<i>${i(ext)}</i>`}<span><b>${i(a.n)}</b><small>${i(Math.max(1,Math.round(a.s/1024))+' KB')}</small></span></button>`}).join('');
 const canRep=!it.up&&!it.bad&&/@/.test(it.from||''),showSum=!it.bad&&(facts.length||brfLow(brfSumOf(it)).replace(/[\s.!?]+/g,' ').trim()!==brfLow(txt).replace(/[\s.!?]+/g,' ').trim()&&txt.length>160);
 const nm=it.fromN||(it.from||'').split('@')[0]||brfName(it),dt=new Date(it.at||Date.now());
 const B2=(a,ic,t,c)=>`<button type="button" class="brfmb${c?' '+c:''}" data-bra="${a}">${BRF_I[ic]}<span>${i(t)}</span></button>`;
 return`<div class="screen dhome brfw brfo brfmail"><div class="brfobar"><button type="button" class="brfib" data-act="go" data-to="post" aria-label="back">${BRF_I.back}</button><b>${i(brfT(it.saved?'tArc':'tIn'))}</b>${it.saved||it.bad?'':`<button type="button" class="brfib" data-bra="snz" aria-label="${i(brfT('snz'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M5 3L2 6M19 3l3 3"/></svg></button>`}<button type="button" class="brfib${m.brfDel===it.id?' warn':''}" data-bra="del" aria-label="${i(brfT('del'))}">${BRF_I.trash}</button>${it.bad||it.saved?'':`<button type="button" class="brfib" data-bra="save" aria-label="${i(brfT('save'))}">${BRF_I.arc}</button>`}<button type="button" class="brfib" data-bra="more" aria-label="${i(brfT('menu'))}">${BRF_I.dots}</button></div>
 ${it.snz?`<div class="brftrb"><span>⏰ ${i(brfT('snzOk',{d:brfWhenL(it.snz)}))}</span><button type="button" class="brflink" data-bra="unsnz" data-id="${i(it.id)}">${i(brfT('snzBack'))}</button></div>`:''}${m.brfDel===it.id?`<p class="brfrule warn">${i(brfT('delQ'))} – ${i(brfT('del'))}?</p>`:''}
 <div class="brfsnd"><span class="brfav" style="background:${BRF_LC[L2.k]||'#B9C6D2'}">${i(it.up?'⇪':brfIni(it))}</span><span class="brfsm"><b>${i(it.from&&!it.up?it.from:nm)}</b><small><span>${it.fromN?i(it.fromN)+' · ':''}${i(brfT('toMe',{a:B.addr||'Butler'}))}</span><span>${i((w=>/:/.test(w)?w:w+', '+String(dt.getHours()).padStart(2,'0')+':'+String(dt.getMinutes()).padStart(2,'0'))(brfWhen(it.at)))}</span></small></span>${it.bad?'':brfStar(it)}</div>
 <div class="brfmeta">${brfChip(L2.k)}${L2.me?`<span class="brfl me">${i(brfT('me'))}</span>`:''}${!L2.known&&!it.up?`<span class="brfl unk">${i(brfT('unk'))}</span>`:''}${it.star?`<span class="brfl star">★ ${i(brfT('star'))}</span>`:''}</div>
 <h3 class="brfsubj">${i(it.subj||brfT('noSubj'))}</h3>
 ${it.bad?'':brfSmartRow(it)}${it.bad?'':`<div class="brftools"><button type="button" data-bra="trn">🌐 ${i(brfT('tr'))}</button><button type="button" data-bra="speak">🔊 ${i(brfT('read'))}</button><button type="button" data-bra="reader">⤢ ${i(brfT('sheet'))}</button></div>`}
 <div class="brfcard brfbody">${showSum?`<div class="brfsum"><b>${i(brfT('sum'))}</b><p>${i(brfSumOf(it))}</p>${facts.length?`<p class="brffacts">${facts.map(i).join('<br>')}</p>`:''}</div>`:''}${it.bad?'':brfTodo(it)}
 ${txt?`<div class="brftext brftap${long&&!full?' cut':''}" data-bra="reader">${i(txt)}</div>${long&&!full?`<button type="button" class="brflink" data-bra="full">${i(brfT('more'))}</button>`:''}`:''}
 ${atts?`<div class="brfths">${atts}</div>`:''}
 ${SG.sig?`<button type="button" class="brfsig" data-bra="sig">${m.brfSigOn===it.id?'⌃':'⌄'} ${i(brfT('sigH'))}${SG.app?' · '+i(SG.app):''}</button>`:''}
 ${it.saved?`<button type="button" class="brfsaved" data-bra="doc">✓ ${i(brfT('savedIn',{f:brfSavedName(it)}))} · ${i(brfT('open'))} ›</button>`:''}</div>
 ${it.bad?'':`<div class="brfmg3">${canRep?B2('reply','rep',brfT('reply'),'p'):''}${B2('fwd','fwd',brfT('fwdT'))}${B2('pdf','pdf',brfT('asPdf'),'x')}</div>
 <div class="brfmg4">${B2('copyit','copy',brfT('copy'))}${B2('print','prn',brfT('print'))}${it.saved?B2('cal','cal',brfT('cal')):B2('save','dl',brfT('save'))}${B2('shareit','shr',brfT('share'))}</div>`}
 ${it.saved||it.star?'':`<p class="brfnote">${i(brfT('keep'))}</p>`}</div>`}
function brfTodo(it){let an;try{an=brfAn(it)}catch{return''}if(!an)return'';const W=(an.k||[]).filter(c=>c!=='unk').map(c=>{try{return ze('w_'+c)+(c==='pay'&&it.amt?' – '+brfEur(it.amt):'')}catch{return''}}).filter(Boolean);
 const Q=(an.r||[]).map(r=>{let u={ok:!1},nm=r.k;try{u=Y1(r);nm=pw(r.k)+(r.n?' · '+z(ze('months'),{n:r.n}):'')}catch{}return`<div class="brfreq ${u.ok?'ok':'miss'}"><span>${u.ok?'✅':'⚠️'}</span><b>${i(nm)}</b><small>${i(u.ok?brfT('reqOk'):brfT('reqMiss'))}</small></div>`}).join('');
 if(!W.length&&!Q&&!it.due)return'';
 return`<div class="brftodo">${W.length?`<b>${i(brfT('todo'))}</b>${W.map(w=>`<p>• ${i(w)}</p>`).join('')}`:''}${Q?`<b>${i(brfT('req'))}</b>${Q}`:''}<button type="button" class="brflink" data-bra="steps">${i(brfT('steps'))} ›</button><small class="brflegal">${i(brfT('legal'))}</small></div>`}
async function brfSteps(it){try{let r=it.mid&&J1(it.mid);if(!r){const text=await brfFull(it);r=Object.assign({id:V(),ts:it.at||Date.now(),doc:it.saved?it.saved.id:'',text:[it.subj,text].filter(Boolean).join('\n').slice(0,2e4),status:'open',brf:it.id},BK([it.subj,text].filter(Boolean).join('\n')));
  r.from=brfNm(it)||r.from;if(!r.due&&it.due)r.due=it.due;Bd().unshift(r);it.mid=r.id;$()}xl(r.id)}catch(e){Hooks.err('brfsteps',e)}}
function brfAddrScreen(){const B=brfD();
 if(!B.tok){const st=m.brfChk||{};const nm=m.brfName||'';const msg=!nm?'':st.n!==nm||st.busy?brfT('chk'):st.off?brfT('off'):!st.valid?brfT('bad'):st.free?'✓ '+brfT('free'):'✗ '+brfT('taken');
  return`<div class="screen dhome brfw brfa"><div class="sub-hdr"><button class="iconbtn" data-act="bgback" aria-label="back">${_('back')}</button><div class="ttl"><h2>${i(brfT('my'))}</h2></div><span></span></div>
  <div class="brfcard brfpad"><div class="brfh">${i(brfT('nameH'))}</div><label class="brfinp"><input id="brfname" value="${i(nm)}" placeholder="${i(brfT('nameP'))}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="email" maxlength="40"><span>@${i(brfDom())}</span></label>
  <small class="brfst${st.free&&st.n===nm?' ok':st.n===nm&&!st.busy?' no':''}" id="brfst">${i(msg)}</small><p class="brfrule">${i(brfT('nameRule'))}</p>
  ${m.brfCode?`<div class="brfh">${i(brfT('code'))}</div><label class="brfinp"><input id="brfcode" autocomplete="off" value="${i(m.brfCodeV||'')}"></label><p class="brfrule">${i(brfT('codeH'))}</p>`:''}
  <button type="button" class="brfbtn p" data-bra="create"${st.free&&st.n===nm&&!m.brfMaking?'':' disabled'}>${i(m.brfMaking?brfT('making'):brfT('create'))}</button></div>
  <p class="brfnote">🔒 ${i(brfT('lock'))}</p></div>`}
 return`<div class="screen dhome brfw brfa"><div class="sub-hdr"><button class="iconbtn" data-act="bgback" aria-label="back">${_('back')}</button><div class="ttl"><h2>${i(brfT('my'))}</h2></div><span></span></div>
 <div class="brfcard brfpad brfme"><b class="brfbig">${i(B.addr)}</b><div class="brfrowb"><button type="button" class="brfbtn s" data-bra="copy">${i(brfT('copy'))}</button><button type="button" class="brfbtn s" data-bra="share">${i(brfT('share'))}</button></div></div>
 <div class="brfcard brfpad brfqrc"><div class="brfh">${i(brfT('qrT'))}</div>${B.slug?brfQrSvg(brfUpUrl()):''}<p class="brfrule">${i(brfT('qrS'))}</p>
 <div class="brfrowb"><button type="button" class="brfbtn s" data-bra="qrshare">${i(brfT('share'))}</button><button type="button" class="brfbtn s" data-bra="qrnew">${i(m.brfQrQ?brfT('qrNewQ'):brfT('qrNew'))}</button></div></div>
 <button type="button" class="brfbtn p wide" data-bra="sync">${i(brfT('fetch'))}</button>
 ${Object.keys(B.block||{}).length?`<div class="brfcard brfpad"><div class="brfh">${i(brfT('blockL'))}</div>${Object.keys(B.block).map(a=>`<div class="brfblk"><span>${i(a)}</span><button type="button" class="brflink" data-bra="unblock" data-a="${i(a)}">${i(brfT('unblock'))}</button></div>`).join('')}</div>`:''}
 <p class="brfnote">🔒 ${i(brfT('lock'))}</p><button type="button" class="brflink danger" data-bra="drop">${i(m.brfDropQ?brfT('dropQ'):brfT('drop'))}</button></div>`}
(Hooks.h.screen=Hooks.h.screen||[]).unshift(()=>{try{if(m.route==='brf'||m.route==='post')return pcHall();if(m.route==='brfo')return brfOpenScreen();if(m.route==='brfa')return brfAddrScreen();if(m.route==='brfpdf')return brfPdfScreen();if(m.route==='brfr')return brfReaderScreen();if(m.route==='brft')return brfThrScreen()}catch(e){Hooks.err('brfscreen',e)}});

/* ---------- v151: select several, swipe, pull to refresh, search, reply, menu ---------- */
let brfSwT=0,brfSwOpen=null;
const brfSubjN=t=>brfLow(String(t||'').replace(/^\s*((re|aw|antw|wg|fwd?|tr)\s*(\[\d+\])?\s*:\s*)+/i,'')).replace(/\s+/g,' ').trim();
const brfTk=it=>(it.from||'')+'|'+brfSubjN(it.subj);
const brfTkW=x=>brfLow(String(x.to||'').replace(/.*<([^>]+)>.*/,'$1'))+'|'+brfSubjN(x.subj);
function brfByKey(key){const k=String(key||''),t=k[0],id=k.slice(2);if(t==='b')return{t,it:brfD().items.find(q=>q.id===id)};if(t==='m')return{t,it:(g.mail||[]).find(q=>q&&q.id===id)};if(t==='w')return{t,it:(g.drafts||[]).find(q=>q.id===id)};if(t==='t')return{t,its:brfD().items.filter(q=>brfTk(q)===k.slice(2))};return{t}}
function brfDropKeys(keys){const B=brfD(),S=new Set(keys),TK=new Set(keys.filter(k=>k[0]==='t').map(k=>k.slice(2)));let n=0;B.items.forEach(it=>{if(TK.has(brfTk(it))&&!it.saved)S.add('b:'+it.id)});
 B.items=B.items.filter(it=>{if(S.has('b:'+it.id)){brfFree(it);n++;return!1}return!0});
 if(g.mail)g.mail=g.mail.filter(x=>{if(x&&S.has('m:'+x.id)){n++;return!1}return!0});
 if(g.drafts)g.drafts=g.drafts.filter(x=>{if(S.has('w:'+x.id)){n++;return!1}return!0});$();return n}
function brfSelPaint(){const S=m.brfSel||{},n=Object.keys(S).length;document.querySelectorAll('.brfselm .brfsw').forEach(w=>{const on=!!S[w.dataset.key];w.classList.toggle('sel',on);const c=w.querySelector('.brfck');if(c)c.textContent=on?'✓':''});
 const h=document.getElementById('brfseln');if(h)h.textContent=brfT('selN',{n});const d=document.getElementById('brfseldel');if(d){m.brfSelQ=0;d.disabled=!n;d.textContent='🗑 '+brfT('delN',{n})}
 const al=document.querySelector('[data-bra=selall]');if(al)al.textContent=n&&n>=(m.brfVis||[]).length?brfT('selNone'):brfT('selAll')}
function brfSelTog(w){const S=m.brfSel=m.brfSel||{},k=w.dataset.key;if(S[k])delete S[k];else S[k]=1;brfSelPaint()}
function brfSelStart(key){brfSwClose();m.brfSelOn=1;m.brfSel={};if(key)m.brfSel[key]=1;m.brfSelQ=0;try{navigator.vibrate&&navigator.vibrate(12)}catch{}v()}
function brfSwClose(){if(brfSwOpen){const r=brfSwOpen.querySelector('.brfswi');if(r)r.style.transform='';brfSwOpen.classList.remove('l','r');brfSwOpen=null}}
/* touch: swipe a row left (delete) or right (save), hold for selection, pull the list down to fetch */
(()=>{let st=null;
 document.addEventListener('touchstart',e=>{const sc=e.target.closest&&e.target.closest('.brfw.powr');if(!sc||e.touches.length!==1)return;const t=e.touches[0],w=e.target.closest('.brfsw');
  st={x:t.clientX,y:t.clientY,w,dx:0,dy:0,mode:'',top:(document.scrollingElement||document.documentElement).scrollTop<=0&&(sc.scrollTop||0)<=0,lp:0};
  if(w&&!m.brfSelOn&&!e.target.closest('.brfswb'))st.lp=setTimeout(()=>{if(st&&!st.mode){st.mode='hold';brfSwT=Date.now();brfSelStart(w.dataset.key)}},560)},{passive:true});
 document.addEventListener('touchmove',e=>{if(!st)return;const t=e.touches[0];st.dx=t.clientX-st.x;st.dy=t.clientY-st.y;
  if(!st.mode&&(Math.abs(st.dx)>9||Math.abs(st.dy)>9)){clearTimeout(st.lp);st.mode=st.w&&!m.brfSelOn&&Math.abs(st.dx)>Math.abs(st.dy)*1.3?'sw':st.top&&st.dy>0&&!m.brfSelOn&&brfD().tok?'pull':'no';if(st.mode==='sw'&&brfSwOpen&&brfSwOpen!==st.w)brfSwClose()}
  if(st.mode==='sw'){e.cancelable&&e.preventDefault();const r=st.w.querySelector('.brfswi'),base=st.w.classList.contains('l')?-96:st.w.classList.contains('r')?96:0;let d=base+st.dx;if(!st.w.dataset.sv&&d>0)d=0;d=Math.max(-130,Math.min(130,d));r.style.transition='none';r.style.transform=`translateX(${d}px)`;st.w.classList.toggle('pl',d<0);st.w.classList.toggle('pr',d>0)}
  else if(st.mode==='pull'){const p=document.getElementById('brfptr');if(p){const h=Math.min(90,st.dy*.5);p.style.height=h+'px';p.style.opacity=Math.min(1,h/60);p.textContent=h>=55?'↻ '+brfT('pull'):'↓'}}},{passive:false});
 document.addEventListener('touchend',()=>{if(!st)return;clearTimeout(st.lp);const s2=st;st=null;
  if(s2.mode==='sw'){brfSwT=Date.now();const w=s2.w,r=w.querySelector('.brfswi'),base=w.classList.contains('l')?-96:w.classList.contains('r')?96:0,d=base+s2.dx;r.style.transition='';w.classList.remove('l','r');
   if(d<-60){w.classList.add('l');r.style.transform='translateX(-96px)';brfSwOpen=w}else if(d>60&&w.dataset.sv){w.classList.add('r');r.style.transform='translateX(96px)';brfSwOpen=w}else{r.style.transform='';if(brfSwOpen===w)brfSwOpen=null}}
  else if(s2.mode==='pull'){const p=document.getElementById('brfptr');const go=p&&parseFloat(p.style.height)>=55;if(p){p.style.height='';p.style.opacity=''}if(go){brfLast=0;brfSync(1)}}},{passive:true});
 document.addEventListener('touchcancel',()=>{if(st)clearTimeout(st.lp);st=null},{passive:true})})();
document.addEventListener('input',e=>{const t=e.target;if(!t||t.id!=='brfq')return;m.brfQ=t.value;brfFilterRows()});
function brfFilterRows(){const q=brfLow(m.brfQ);let k=0;document.querySelectorAll('.brfw.powr .brfsw').forEach(w=>{const ok=!q||String(w.dataset.q||'').includes(q);w.hidden=!ok;if(ok)k++});const nh=document.querySelector('.brfw.powr .brfnohit');if(nh)nh.hidden=!(q&&!k)}
const brfThumb={};
function brfThumbs(){document.querySelectorAll('.brfo img[data-ref]:not([src])').forEach(async im=>{const ref=im.dataset.ref;try{if(!brfThumb[ref]){const b64=await ni(ref);if(!b64)return;brfThumb[ref]=URL.createObjectURL(new Blob([brfU8(atob(b64))],{type:im.dataset.ty||'image/jpeg'}))}im.src=brfThumb[ref]}catch(e){Hooks.err('brfthumb',e)}})}
Hooks.on('render',()=>{try{if(brfSp.on&&m.route!=='brfr')brfSpStop();if(m.route==='post'||m.route==='brf'){if(m.brfQ)brfFilterRows();const B=brfD();if(B.tok&&m.logged&&!brfBusy&&Date.now()-brfLast>6e4){brfLast=Date.now();setTimeout(()=>brfSync(0),400)}}else{if(m.brfSelOn){m.brfSelOn=0;m.brfSel={}}brfSwOpen=null}
 if(m.route==='brfo')brfThumbs()}catch(e){Hooks.err('brfv151',e)}});
const brfShut=()=>{try{m.sheet=null;v()}catch{}};
async function brfShareIt(it){try{const text=[it.subj,brfSig(await brfFull(it)).body].filter(Boolean).join('\n\n');const files=[];
  for(const a of(it.att||[]).filter(a=>!a.moved).slice(0,6)){try{const b64=await ni(a.ref);if(b64)files.push(new File([brfU8(atob(b64))],a.n,{type:a.ty||'application/octet-stream'}))}catch{}}
  if(files.length&&navigator.canShare&&navigator.canShare({files})){await navigator.share({title:it.subj||'',text,files});return}
  await brfShare(text,it.subj||'')}catch(e){if(!e||e.name!=='AbortError')Hooks.err('brfshareit',e)}}
function brfBlock(addr){const B=brfD();addr=brfLow(addr);if(!addr)return;B.block=B.block||{};B.block[addr]=Date.now();B.items.filter(it=>it.from===addr).forEach(brfFree);B.items=B.items.filter(it=>it.from!==addr);$();T(brfT('blocked'))}
function brfMoreSheet(it){const me=brfMine().has(it.from),can=!!it.from&&!it.up&&/@/.test(it.from);let q=0;
 H(brfT('menu'),`<div class="brfw brfmenu">
 <button type="button" data-m="share">↗ ${i(brfT('shareAtt'))}</button><button type="button" data-m="copy">⧉ ${i(brfT('copyTxt'))}</button><button type="button" data-m="unread">● ${i(brfT('unread'))}</button>${it.bad?'':`<button type="button" data-m="cal">📅 ${i(brfT('cal'))}</button>`}
 ${can&&!me&&!brfContacts().get(it.from)?`<button type="button" data-m="kon">👤 ${i(brfT('toK'))}</button>`:''}${can?`<button type="button" data-m="me">${me?'✕':'👤'} ${i(me?brfT('notMe'):brfT('isMe'))}</button>`:''}${can&&!me?`<button type="button" class="x" data-m="block">⛔ ${i(brfT('block'))}</button><p class="brfrule" hidden id="brfblq">${i(brfT('blockQ',{a:it.from}))}</p>`:''}</div>`,el=>{
  el.addEventListener('click',async e=>{const b=e.target.closest('[data-m]');if(!b)return;const k=b.dataset.m,B=brfD();
   if(k==='share'){brfShut();brfShareIt(it);return}
   if(k==='cal'){brfShut();setTimeout(()=>brfCalSheet(it),80);return}
   if(k==='copy'){brfCopy([it.subj,brfSig(await brfFull(it)).body].filter(Boolean).join('\n\n'));brfShut();return}
   if(k==='unread'){it.read=0;delete it.readAt;$();brfShut();R('post');return}
   if(k==='kon'){try{Va();g.contacts.push({id:V(),name:it.fromN||it.from,email:it.from,role:''});brfKp=null;$();T(brfT('toKd'))}catch(er){Hooks.err('brfkon',er)}brfShut();return}
   if(k==='me'){B.mine=(B.mine||[]).filter(x=>brfLow(x)!==it.from);if(!me)B.mine.push(it.from);$();brfShut();return}
   if(k==='block'){if(!q){q=1;const p=el.querySelector('#brfblq');if(p)p.hidden=!1;b.textContent='⛔ '+brfT('block')+' ✓?';return}brfShut();brfBlock(it.from);R('post')}})})}
function brfReplySheet(it){const subj=/^(re|aw|antw)\s*:/i.test(it.subj||'')?it.subj:'Re: '+(it.subj||'');let txt='';
 H(brfT('repT'),`<div class="brfw brfnf"><p class="brfrule"><b>${i(brfT('repTo',{a:it.fromN?it.fromN+' <'+it.from+'>':it.from}))}</b><br>${i(subj)}</p>
 <textarea id="brfrt" rows="6" placeholder="${i(brfT('repPh'))}"></textarea><div class="brfquote" id="brfrq"></div>
 <p class="brfrule">${i(brfT('repVia',{a:brfD().addr||'@'+brfDom()}))}</p>
 <label class="brfinp" id="brfrtow" hidden><input id="brfrto" type="email" inputmode="email" autocapitalize="off" placeholder="${i(brfT('toP'))}"></label><div class="brfrowb"><button type="button" class="brfbtn s" data-r="draft">${i(brfT('repDraft'))}</button><button type="button" class="brfbtn s" data-r="to">${i(brfT('sendTo'))}</button><button type="button" class="brfbtn p" data-r="send">${i(brfT('repSend'))}</button></div></div>`,async el=>{
  const body=brfSig(await brfFull(it)).body,qt=brfT('repWrote',{d:new Date(it.at||Date.now()).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}),n:it.fromN||it.from})+'\n'+body.split('\n').slice(0,40).map(l=>'> '+l).join('\n');
  const qe=el.querySelector('#brfrq');if(qe)qe.textContent=qt;
  el.addEventListener('input',e=>{if(e.target.id==='brfrt')txt=e.target.value});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;if(b.dataset.r==='to'){const w=el.querySelector('#brfrtow');w.hidden=!1;w.querySelector('input').focus();return}const toI=el.querySelector('#brfrto'),to=toI&&!el.querySelector('#brfrtow').hidden&&/@/.test(toI.value)?toI.value.trim():it.from,full=(txt.trim()+'\n\n'+qt).slice(0,1800);g.drafts=g.drafts||[];
   if(b.dataset.r==='draft'){g.drafts.unshift({id:V(),to,subj,text:full,at:Date.now(),sent:!1});g.drafts=g.drafts.slice(0,30);$();brfShut();T(brfT('repSaved'));return}
   g.drafts.unshift({id:V(),to,subj,text:full,at:Date.now(),sent:!0});g.drafts=g.drafts.slice(0,30);$();
   const l=document.createElement('a');l.href='mailto:'+encodeURIComponent(to).replace('%40','@')+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(full);l.target='_top';l.rel='noopener';document.body.appendChild(l);try{l.click()}catch{}l.remove();brfShut()});
  setTimeout(()=>{const t=el.querySelector('#brfrt');t&&t.focus()},120)})}

function brfFoldSheet(its){let F=[];try{F=Ke().folders.filter(f=>!f.sp)}catch{}
 H(brfT('inFT'),`<div class="brfw brfsv"><div class="brffg">${F.map(f=>`<button type="button" class="brffo" data-f="${i(f.id)}"><span class="brffi" style="background:${i(f.color||f.col||'#4A84D6')}">${_(f.ic||'doc')}</span><b>${i(Ri(f))}</b></button>`).join('')}</div></div>`,el=>{
  el.addEventListener('click',async e=>{const b=e.target.closest('[data-f]');if(!b)return;let n=0;for(const it of its){try{await brfSave(it,{folder:b.dataset.f,pick:1});n++}catch(er){Hooks.err('brffold',er)}}m.brfSelOn=0;m.brfSel={};brfShut();T(brfT('savedN',{n}))})})}
/* part of a letter: select text with the normal iPhone handles – a Butler bar offers note, forward, deadline */
let brfPartT=0;
document.addEventListener('selectionchange',()=>{clearTimeout(brfPartT);brfPartT=setTimeout(()=>{try{const bar=document.getElementById('brfpart');const sel=document.getSelection(),t=sel?String(sel).trim():'';
 const inL=m.route==='brfo'&&t&&sel.anchorNode&&sel.anchorNode.parentElement&&sel.anchorNode.parentElement.closest('.brfo .brfbody');
 if(!inL){if(bar)bar.remove();return}m.brfPart=t;if(bar)return;const d=document.createElement('div');d.id='brfpart';d.className='brfpart brfw';
 d.innerHTML=`<button type="button" data-bra="pnote">📝 ${i(brfT('asNote'))}</button><button type="button" data-bra="pfwd">↗ ${i(brfT('fwd'))}</button><button type="button" data-bra="pcal">📅 ${i(brfT('frist'))}</button>`;document.body.appendChild(d)}catch(e){Hooks.err('brfpart',e)}},250)});
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('#brfpart'))e.preventDefault()},!0);

/* ---------- as PDF · print · forward ---------- */
const brfPdfC={};
function brfWrapLines(x2,t,w){const out=[];String(t||'').split('\n').forEach(par=>{if(!par.trim()){out.push('');return}let line='';par.split(/(\s+)/).forEach(wd=>{const tst=line+wd;if(x2.measureText(tst).width>w&&line.trim()){out.push(line.trimEnd());line=wd.trimStart()}else line=tst});
 while(x2.measureText(line).width>w&&line.length>1){let k=line.length;while(k>1&&x2.measureText(line.slice(0,k)).width>w)k--;out.push(line.slice(0,k));line=line.slice(k)}out.push(line)});return out}
async function brfImgOf(blob){const u=URL.createObjectURL(blob);try{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=u});return im}finally{setTimeout(()=>URL.revokeObjectURL(u),4000)}}
async function brfPdfPages(it,o){o=o||{};const B=brfD(),P=[],W=FZ_W,Hh=FZ_H,ml=110,mw=W-2*ml;let c,x2,yy;
 const page=()=>{[c,x2]=fzPage();P.push(c);x2.fillStyle='#1F4D35';x2.font='bold 30px Helvetica, Arial, sans-serif';x2.fillText('BUTLER DOCS',ml,70);x2.fillStyle='#7A8896';x2.font='22px Helvetica, Arial, sans-serif';const h=brfT('pdfHd');x2.fillText(h,W-ml-x2.measureText(h).width,76);x2.fillStyle='#1F4D35';x2.fillRect(ml,116,mw,4);x2.fillStyle='#000';yy=150};
 page();const raw=await brfFull(it),SG=brfSig(raw),body=o.sig?raw:SG.body,dt=new Date(it.at||Date.now());
 const atts=(it.att||[]).filter(a=>!a.moved);
 const meta=[[brfT('from'),[it.fromN,it.from&&'<'+it.from+'>'].filter(Boolean).join(' ')],[brfT('toL'),B.addr||''],[brfT('date'),dt.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})],[brfT('subjL'),it.subj||brfT('noSubj')]];
 if(atts.length)meta.push([brfT('attL'),atts.map(a=>a.n).join(', ')]);
 x2.font='24px Helvetica, Arial, sans-serif';for(const[k,vv]of meta){x2.fillStyle='#7A8896';x2.fillText(k,ml,yy);x2.fillStyle='#111';x2.font=(k===brfT('subjL')?'bold ':'')+'24px Helvetica, Arial, sans-serif';const L=brfWrapLines(x2,vv,mw-190);L.forEach((l,j)=>x2.fillText(l,ml+190,yy+j*32));yy+=Math.max(1,L.length)*32+6;x2.font='24px Helvetica, Arial, sans-serif'}
 yy+=26;x2.fillStyle='#111';x2.font='bold 38px Helvetica, Arial, sans-serif';brfWrapLines(x2,it.subj||'',mw).forEach(l=>{x2.fillText(l,ml,yy);yy+=48});yy+=14;
 x2.font='27px Helvetica, Arial, sans-serif';for(const l of brfWrapLines(x2,body,mw)){if(yy>Hh-150){page()}x2.fillStyle='#111';x2.font='27px Helvetica, Arial, sans-serif';x2.fillText(l,ml,yy);yy+=40}
 if(o.att!==false)for(const a of atts){try{const b64=await ni(a.ref);if(!b64)continue;const blob=new Blob([brfU8(atob(b64))],{type:a.ty||''});
   if(brfIsImg(a)){const im=await brfImgOf(blob);page();x2.font='bold 24px Helvetica, Arial, sans-serif';x2.fillText(brfT('attL')+': '+a.n,ml,yy);const sc=Math.min(mw/im.width,(Hh-yy-140)/im.height);x2.drawImage(im,(W-im.width*sc)/2,yy+44,im.width*sc,im.height*sc)}
   else if(/pdf/i.test(a.ty||'')||/\.pdf$/i.test(a.n)){const lib=await Td(),doc=await lib.getDocument({data:brfU8(atob(b64))}).promise;for(let n=1;n<=Math.min(doc.numPages,20);n++){const pg=await doc.getPage(n),vp0=pg.getViewport({scale:1}),sc=Math.min(W/vp0.width,Hh/vp0.height),vp=pg.getViewport({scale:sc});const[pc,px]=fzPage();P.push(pc);px.save();px.translate((W-vp.width)/2,(Hh-vp.height)/2);await pg.render({canvasContext:px,viewport:vp}).promise;px.restore()}}
  }catch(e){Hooks.err('brfpdfatt',e)}}
 P.forEach((pc,k)=>{const px=pc.getContext('2d');px.fillStyle='#8A96A0';px.font='19px Helvetica, Arial, sans-serif';px.fillText(brfT('pdfFt',{a:B.addr||'Butler'}),ml,Hh-60);const t=brfT('pdfPg',{n:k+1,m:P.length});px.fillText(t,W-ml-px.measureText(t).width,Hh-60)});
 return P}
async function brfPdfMake(it){const o={att:m.brfPdfAtt!==0,sig:!!m.brfPdfSig},key=it.id+'|'+o.att+'|'+o.sig;if(brfPdfC.key===key&&brfPdfC.file)return brfPdfC;
 const P=await brfPdfPages(it,o),name=((it.subj||brfName(it)||'Brief').replace(/[\\/:*?"<>|#&']+/g,' ').replace(/\s+/g,' ').trim().replace(/\.pdf$/i,'').slice(0,60)||'Brief')+'.pdf';
 const blob=new Blob([Kn(P)],{type:'application/pdf'});Object.keys(brfPdfC).forEach(k=>delete brfPdfC[k]);Object.assign(brfPdfC,{key,file:new File([blob],name,{type:'application/pdf'}),prev:P.slice(0,12).map(pc=>pc.toDataURL('image/jpeg',.72)),n:P.length});return brfPdfC}
function brfPdfScreen(){const it=brfD().items.find(q=>q.id===m.brfId);if(!it){m.route='post';return brfScreen()}const C=brfPdfC.key&&brfPdfC.key.startsWith(it.id+'|')?brfPdfC:null;
 if(!C&&!m.brfPdfBusy){m.brfPdfBusy=1;brfPdfMake(it).catch(e=>{Hooks.err('brfpdf',e);T('PDF ✕')}).finally(()=>{m.brfPdfBusy=0;m.route==='brfpdf'&&v()})}
 const hasAtt=(it.att||[]).some(a=>!a.moved);
 return`<div class="screen dhome brfw brfpdfw brfmail"><div class="brfobar"><button type="button" class="brfib" data-act="go" data-to="brfo" aria-label="back">${BRF_I.x}</button><b>${i(C?C.file.name:brfT('pdfMk'))}</b>${C?`<small>${C.n} ${C.n===1?'S.':'S.'}</small>`:''}</div>
 <div class="brfpages">${C?C.prev.map(u=>`<img alt="" src="${u}">`).join(''):`<div class="brfpgwait">${i(brfT('pdfMk'))}</div>`}</div>
 ${hasAtt?`<button type="button" class="brfopt" data-bra="pdfatt"><span>${i(brfT('pdfAtt'))}</span><i class="brftg${m.brfPdfAtt!==0?' on':''}"></i></button>`:''}${brfSig(it.text).sig?`<button type="button" class="brfopt" data-bra="pdfsig"><span>${i(brfT('pdfSig'))}</span><i class="brftg${m.brfPdfSig?' on':''}"></i></button>`:''}
 <div class="brfmg3"><button type="button" class="brfmb p" data-bra="pdfprint"${C?'':' disabled'}>${BRF_I.prn}<span>${i(brfT('print'))}</span></button><button type="button" class="brfmb" data-bra="pdfshare"${C?'':' disabled'}>${BRF_I.shr}<span>${i(brfT('share'))}</span></button><button type="button" class="brfmb" data-bra="pdfdoc"${C?'':' disabled'}>${BRF_I.fold}<span>${i(brfT('inDocs'))}</span></button></div></div>`}
async function brfPdfShare(it){const C=await brfPdfMake(it);try{if(navigator.canShare&&navigator.canShare({files:[C.file]})){await navigator.share({files:[C.file],title:C.file.name});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(C.file),l=document.createElement('a');l.href=u;l.download=C.file.name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
async function brfPrint(it){try{const C=await brfPdfMake(it);let f=document.getElementById('brfprt');if(f)f.remove();f=document.createElement('div');f.id='brfprt';f.innerHTML=C.prev.map(u=>`<img alt="" src="${u}">`).join('');document.body.appendChild(f);
  if(C.n>C.prev.length||!window.print){f.remove();return brfPdfShare(it)}setTimeout(()=>{try{window.print()}catch{brfPdfShare(it)}setTimeout(()=>f.remove(),1500)},120)}catch(e){Hooks.err('brfprint',e)}}
async function brfPdfDoc(it){try{const C=await brfPdfMake(it),ref=await nr(C.file);const title=(it.subj||brfName(it)).slice(0,100);
  const n=gt({id:V(),title,kind:'other',party:brfNm(it),start:'',end:'',notice:'',note:brfSumOf(it),files:[{id:ref.id,n:ref.n,name:C.file.name,type:'application/pdf',size:C.file.size,ts:Date.now()}],pages:[],ts:Date.now()});
  n.folder=(brfRule(it)||{}).f||brfDefFolder();n.date=x(new Date(it.at||Date.now()));n.src='brief';Ke().items.push(n);try{Fa.text[n.id]=[it.subj,await brfFull(it)].join('\n');Km(n.id)}catch{}
  it.saved={id:n.id,f:n.folder,fn:'',at:Date.now(),pick:1};$();T('✓ '+brfT('savedIn',{f:brfSavedName(it)}));R('brfo')}catch(e){Hooks.err('brfpdfdoc',e);T('✕')}}
function brfFwdSheet(it){const subj=/^(fwd?|wg)\s*:/i.test(it.subj||'')?it.subj:'Fwd: '+(it.subj||'');let txt='';
 H(brfT('fwdT'),`<div class="brfw brfnf"><label class="brfinp"><input id="brffto" type="email" inputmode="email" autocapitalize="off" placeholder="${i(brfT('toP'))}"></label><p class="brfrule">${i(subj)}</p>
 <textarea id="brfrt" rows="4" placeholder="${i(brfT('repPh'))}"></textarea><div class="brfquote" id="brfrq"></div>${(it.att||[]).length?`<p class="brfrule">📎 ${i(brfT('fwdAtt'))}</p>`:''}
 <p class="brfrule">${i(brfT('repVia',{a:brfD().addr||'@'+brfDom()}))}</p><div class="brfrowb"><button type="button" class="brfbtn s" data-r="pdf">${i(brfT('asPdf'))}</button><button type="button" class="brfbtn p" data-r="send">${i(brfT('repSend'))}</button></div></div>`,async el=>{
  const body=brfSig(await brfFull(it)).body,dt=new Date(it.at||Date.now()).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const qt=[brfT('fwdHd'),brfT('from')+': '+[it.fromN,it.from&&'<'+it.from+'>'].filter(Boolean).join(' '),brfT('date')+': '+dt,brfT('subjL')+': '+(it.subj||''),'',body].join('\n');
  const qe=el.querySelector('#brfrq');if(qe)qe.textContent=qt;el.addEventListener('input',e=>{if(e.target.id==='brfrt')txt=e.target.value});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;if(b.dataset.r==='pdf'){brfShut();brfPdfShare(it);return}
   const to=(el.querySelector('#brffto').value||'').trim(),full=((txt.trim()?txt.trim()+'\n\n':'')+qt).slice(0,1800);g.drafts=g.drafts||[];g.drafts.unshift({id:V(),to,subj,text:full,at:Date.now(),sent:!0});g.drafts=g.drafts.slice(0,30);$();
   const l=document.createElement('a');l.href='mailto:'+encodeURIComponent(to).replace('%40','@')+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(full);l.target='_top';l.rel='noopener';document.body.appendChild(l);try{l.click()}catch{}l.remove();brfShut()});
  setTimeout(()=>{const t=el.querySelector('#brffto');t&&t.focus()},120)})}

/* ---------- v156: smart buttons · reader (pinch zoom) · translate · read aloud · later · conversation ---------- */
function brfIbanOk(x){x=x.replace(/\s/g,'').toUpperCase();if(!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(x))return!1;const r=(x.slice(4)+x.slice(0,4)).replace(/[A-Z]/g,c=>c.charCodeAt(0)-55);let mm=0;for(const ch of r)mm=(mm*10+ +ch)%97;return mm===1}
function brfSmart(it){const t=String(it.text||'')+'\n'+(it.subj||''),o={};
 const ib=t.match(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}(?:[ ]?[A-Z0-9]{1,3})?\b/g)||[];for(const c of ib)if(brfIbanOk(c)){o.iban=c.replace(/\s/g,'').replace(/(.{4})/g,'$1 ').trim();break}
 o.amt=+it.amt||(()=>{const mm=t.match(/(\d{1,3}(?:\.\d{3})*,\d{2})\s?(?:€|EUR)|(?:€|EUR)\s?(\d{1,3}(?:\.\d{3})*,\d{2})/);return mm?+(mm[1]||mm[2]).replace(/\./g,'').replace(',','.'):0})();
 const ph=t.match(/(?:tel(?:efon)?\.?|fon|rufnummer|hotline|rückfragen|erreichen sie uns|anrufen)[^\d+\n]{0,25}(\+?\d[\d /()–-]{5,20}\d)/i)||t.match(/(?:^|\s)((?:\+49|0049|0)[1-9]\d{1,4}[ /-]?\d{3,9}(?:[ -]?\d{1,5})?)(?=\s|$|[.,;])/m);
 if(ph){const d=ph[1].replace(/[^\d+]/g,'');if(d.length>=6&&d.length<=15&&(!o.iban||!o.iban.replace(/\s/g,'').includes(d)))o.tel=ph[1].trim()}
 const rf=t.match(/(?:verwendungszweck|rechnungs-?n(?:r|ummer)\.?|kunden-?n(?:r|ummer)\.?|aktenzeichen|vertrags-?n(?:r|ummer)\.?|referenz)\s*:?\s*([A-Z0-9][A-Z0-9 ./-]{3,30}[A-Z0-9])/i);o.ref=rf?rf[1].trim():(it.an&&it.an.ref)||'';
 o.term=it.term;return o}
function brfSmartRow(it){const o=brfSmart(it),b=[];
 if(o.iban||o.amt&&/(überweis|zahlbar|zahlung|betrag|rechnung|beitrag)/i.test(it.text||''))b.push(`<button type="button" data-bra="pay">💶 ${i(o.amt?brfT('pay',{a:brfEur(o.amt)}):brfT('payT'))}</button>`);
 if(o.iban)b.push(`<button type="button" data-bra="iban">📋 ${i(brfT('ibanC'))}</button>`);
 if(o.tel)b.push(`<a class="brfsmb" href="tel:${i(o.tel.replace(/[^\d+]/g,''))}">📞 ${i(brfT('call'))}</a>`);
 if(o.term)b.push(`<button type="button" data-bra="cal">📅 ${i(brfT('aptC'))}</button>`);
 return b.length?`<div class="brfsmart">${b.join('')}</div>`:''}
function brfPaySheet(it){const o=brfSmart(it),nm=it.fromN||brfNm(it)||'',amt=o.amt?o.amt.toFixed(2):'',ref=o.ref||it.subj||'';
 const giro=['BCD','002','1','SCT','',nm.slice(0,70),(o.iban||'').replace(/\s/g,''),amt?'EUR'+amt:'','','',ref.slice(0,140)].join('\n');let qr='';try{if(o.iban)qr=brfQrSvg(giro)}catch{}
 const row=(l,v)=>v?`<div class="brfpr"><span><small>${i(l)}</small><b>${i(v)}</b></span><button type="button" class="brflink" data-c="${i(v)}">${i(brfT('copy'))}</button></div>`:'';
 H(brfT('payT'),`<div class="brfw brfpay">${row(brfT('payee'),nm)}${row('IBAN',o.iban)}${row(brfT('amtL'),o.amt?brfEur(o.amt):'')}${row(brfT('purp'),ref)}
 <button type="button" class="brfbtn p" data-c="${i([nm,o.iban,o.amt?brfEur(o.amt):'',ref].filter(Boolean).join('\n'))}">${i(brfT('copyAll'))}</button>
 ${qr?`<div class="brfgiro">${qr}<p>${i(brfT('giro'))}</p></div>`:''}<p class="brfrule">${i(brfT('payNo'))}</p></div>`,el=>{el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)brfCopy(b.dataset.c)})})}
function brfSnzOpts(){const n=new Date(),d=(dd,h)=>{const x=new Date(n);x.setDate(x.getDate()+dd);x.setHours(h,0,0,0);return x},O=[];
 if(n.getHours()<18)O.push(['snzEv',d(0,19)]);O.push(['snzMo',d(1,8)]);const sat=(6-n.getDay()+7)%7||7;O.push(['snzWe',d(sat,9)]);const mon=(8-n.getDay())%7||7;O.push(['snzNw',d(mon,8)]);return O}
const brfWhenL=t=>new Date(t).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
function brfSnzSheet(it){const O=brfSnzOpts();
 H(brfT('snzT'),`<div class="brfw brfmenu">${O.map(([k,t])=>`<button type="button" data-t="${+t}"><span>${i(brfT(k))}</span><small>${i(brfWhenL(+t))}</small></button>`).join('')}
 <label class="brfinp"><span>${i(brfT('snzPick'))}</span><input type="datetime-local" id="brfsnzd"></label><p class="brfrule">${i(brfT('snzHint'))}</p></div>`,el=>{
  const go=t=>{if(!(t>Date.now()))return;it.snz=t;it.read=1;it.readAt=it.readAt||Date.now();$();brfShut();T(brfT('snzOk',{d:brfWhenL(t)}));R('post')};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)go(+b.dataset.t)});el.addEventListener('change',e=>{if(e.target.id==='brfsnzd')go(new Date(e.target.value).getTime())})})}
/* translate: built-in Translator API where the browser has one, otherwise Google Translate in the browser (asks first) */
const BRF_LN={ru:'Русский',uk:'Українська',tr:'Türkçe',pl:'Polski',fr:'Français',es:'Español',en:'English',de:'Deutsch',it:'Italiano',ro:'Română',bg:'Български',sr:'Srpski',hr:'Hrvatski'};
const brfTrC={};
function brfTrLang(){const l=String(g.lang||'de').slice(0,2);return l==='de'?'en':l}
async function brfTranslate(it){const to=brfTrLang(),txt=brfSig(await brfFull(it)).body;
 try{if(self.Translator&&Translator.create){m.brfTrBusy=1;v();const tr=await Translator.create({sourceLanguage:'de',targetLanguage:to});const out=[];for(const p of txt.split(/\n{2,}/))out.push(p.trim()?await tr.translate(p):'');brfTrC[it.id]={to,t:out.join('\n\n')};m.brfTrOn=it.id;m.brfTrBusy=0;m.route==='brfr'?v():R('brfr');return}}catch(e){m.brfTrBusy=0;Hooks.err('brftr',e)}
 H(brfT('tr'),`<div class="brfw brfnf"><p class="brfrule">${i(brfT('trWeb'))}</p><div class="brfrowb"><button type="button" class="brfbtn p" data-r="go">${i(brfT('trOpen'))} ↗</button></div></div>`,el=>{el.addEventListener('click',e=>{if(!e.target.closest('[data-r=go]'))return;
  const u='https://translate.google.com/?sl=de&tl='+to+'&op=translate&text='+encodeURIComponent(txt.slice(0,4500));const l=document.createElement('a');l.href=u;l.target='_blank';l.rel='noopener noreferrer';document.body.appendChild(l);l.click();l.remove();brfShut()})})}
/* read aloud with the voice of the device; the sentence being read is highlighted */
const brfSp={on:0,it:null,S:[],k:0,rate:1,pause:0};
function brfSents(t){return String(t||'').replace(/\s+\n/g,'\n').split(/(?<=[.!?:])\s+|\n+/).map(x=>x.trim()).filter(Boolean)}
function brfSpeakLang(t){return/[а-яё]/i.test(t)?'ru-RU':/[ğışçöü]/i.test(t)&&/[ğış]/i.test(t)?'tr-TR':'de-DE'}
async function brfSpeak(it){if(!self.speechSynthesis){T(brfT('rdNo'));return}const tx=m.brfTrOn===it.id&&brfTrC[it.id]?brfTrC[it.id].t:[it.subj,brfSig(await brfFull(it)).body].filter(Boolean).join('.\n');
 speechSynthesis.cancel();Object.assign(brfSp,{on:1,it:it.id,S:brfSents(tx),k:0,pause:0,lang:brfSpeakLang(tx)});if(m.route!=='brfr')R('brfr');else v();brfSpNext()}
function brfSpNext(){if(!brfSp.on||brfSp.pause)return;if(brfSp.k>=brfSp.S.length){brfSp.on=0;m.route==='brfr'&&v();return}const u=new SpeechSynthesisUtterance(brfSp.S[brfSp.k]);u.lang=brfSp.lang;u.rate=brfSp.rate;
 try{const vs=speechSynthesis.getVoices().filter(x=>x.lang&&x.lang.replace('_','-').startsWith(brfSp.lang.slice(0,2)));if(vs.length)u.voice=vs.find(x=>/premium|enhanced|siri/i.test(x.name))||vs[0]}catch{}
 u.onend=()=>{if(!brfSp.on||brfSp.pause)return;brfSp.k++;brfSpPaint();brfSpNext()};u.onerror=()=>{};speechSynthesis.speak(u);brfSpPaint()}
function brfSpPaint(){document.querySelectorAll('.brfrd .brfsn').forEach((e,k)=>e.classList.toggle('on',brfSp.on&&k===brfSp.k));const p=document.querySelector('.brfrd .brfspbar i');if(p)p.style.width=(brfSp.S.length?Math.round(100*brfSp.k/brfSp.S.length):0)+'%';const pp=document.querySelector('[data-bra=sppl]');if(pp)pp.textContent=brfSp.pause?'▶':'❚❚'}
function brfSpStop(){brfSp.on=0;brfSp.pause=0;try{speechSynthesis.cancel()}catch{}}
/* full page reader */
function brfReaderScreen(){const B=brfD(),it=B.items.find(q=>q.id===m.brfId);if(!it){m.route='post';return brfScreen()}if(it.tlen&&!brfTx[it.id])brfFull(it).then(()=>{m.route==='brfr'&&v()});
 const raw=it.tlen?(brfTx[it.id]||it.text):it.text||'',tr=m.brfTrOn===it.id&&brfTrC[it.id],body=tr?tr.t:brfSig(raw).body,fs=B.fs||19,dt=new Date(it.at||Date.now());
 const txt=brfSp.on&&brfSp.it===it.id?brfSp.S.slice(it.subj&&!tr?1:0).map(x=>`<span class="brfsn">${i(x)}</span>`).join(' '):i(body);
 return`<div class="screen brfw brfrd" style="--fs:${fs}px"><div class="brfrbar"><button type="button" class="brfib" data-bra="rclose" aria-label="close">${BRF_I.x}</button><b>${i(it.subj||brfT('noSubj'))}</b><button type="button" class="brfaz" data-bra="fsm">A−</button><button type="button" class="brfaz b" data-bra="fsp">A+</button></div>
 <div class="brfrh"><b>${i(it.from&&!it.up?it.from:brfName(it))}</b><br>${i(brfT('toMe',{a:B.addr||'Butler'}))} · ${i(dt.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}))}</div>
 ${tr?`<div class="brftrb"><span>🌐 ${i(brfT('trD',{l:BRF_LN[tr.to]||tr.to}))}</span><button type="button" class="brflink" data-bra="trorig">${i(brfT('orig'))}</button></div>`:''}${m.brfTrBusy?`<p class="brfrule">${i(brfT('trBusy'))}</p>`:''}
 <div class="brfrt" id="brfrt2">${txt}</div>
 <div class="brfrtools"><button type="button" data-bra="trn">🌐 ${i(brfT('tr'))}</button><button type="button" data-bra="speak">🔊 ${i(brfT('read'))}</button></div>
 ${brfSp.on&&brfSp.it===it.id?`<div class="brfsp"><div class="brfspc"><span>🔊 ${i(brfT('read'))}</span><button type="button" data-bra="sprate">${String(brfSp.rate).replace('.',',')}×</button></div><div class="brfspbar"><i style="width:${brfSp.S.length?Math.round(100*brfSp.k/brfSp.S.length):0}%"></i></div><div class="brfspc"><button type="button" data-bra="spb">⏮</button><button type="button" class="pp" data-bra="sppl">${brfSp.pause?'▶':'❚❚'}</button><button type="button" data-bra="spf">⏭</button><button type="button" data-bra="spx">✕</button></div></div>`
 :`<div class="brfrbot"><button type="button" class="brfmb" data-bra="copyit">${BRF_I.copy}<span>${i(brfT('copy'))}</span></button><button type="button" class="brfmb" data-bra="print">${BRF_I.prn}<span>${i(brfT('print'))}</span></button><button type="button" class="brfmb x" data-bra="pdf">${BRF_I.pdf}<span>${i(brfT('asPdf'))}</span></button></div>`}</div>`}
function brfFs(d){const B=brfD();B.fs=Math.max(13,Math.min(40,Math.round((B.fs||19)+d)));const r=document.querySelector('.brfrd');if(r)r.style.setProperty('--fs',B.fs+'px');$()}
(()=>{let P=null,dn=null;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 document.addEventListener('touchstart',e=>{const r=e.target.closest&&e.target.closest('.brfrd');if(!r)return;if(e.touches.length===2){P={d:dist(e.touches),fs:brfD().fs||19};dn=null}else if(e.touches.length===1&&(document.scrollingElement||document.documentElement).scrollTop<=0)dn={y:e.touches[0].clientY,x:e.touches[0].clientX}},{passive:true});
 document.addEventListener('touchmove',e=>{if(P&&e.touches.length===2){e.cancelable&&e.preventDefault();const f=Math.max(13,Math.min(40,P.fs*dist(e.touches)/P.d)),r=document.querySelector('.brfrd');if(r)r.style.setProperty('--fs',f.toFixed(1)+'px');P.cur=f}},{passive:false});
 document.addEventListener('touchend',e=>{if(P&&e.touches.length<2){if(P.cur){const B=brfD();B.fs=Math.round(P.cur);$()}P=null}else if(dn&&e.changedTouches[0]){const dy=e.changedTouches[0].clientY-dn.y,dx=Math.abs(e.changedTouches[0].clientX-dn.x);const sel=String(document.getSelection()||'');if(dy>140&&dx<60&&!sel&&m.route==='brfr'){brfSpStop();R('brfo')}dn=null}},{passive:true});
 ['gesturestart','gesturechange'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.closest&&e.target.closest('.brfrd'))e.preventDefault()},{passive:false}))})();
/* conversation */
function brfThrScreen(){const B=brfD(),k=m.brfThr||'',its=B.items.filter(q=>brfTk(q)===k&&!q.snz),sent=(g.drafts||[]).filter(x=>x.sent&&brfTkW(x)===k);if(!its.length){m.route='post';return brfScreen()}
 its.forEach(q=>{if(!q.read){q.read=1;q.readAt=Date.now()}});setTimeout($,50);const L=its.map(q=>({at:q.at||0,me:0,q})).concat(sent.map(x=>({at:x.at||0,me:1,x}))).sort((a,b)=>a.at-b.at),last=its.slice().sort((a,b)=>(b.at||0)-(a.at||0))[0];
 return`<div class="screen dhome brfw brfthr brfmail"><div class="brfobar"><button type="button" class="brfib" data-act="go" data-to="post" aria-label="back">${BRF_I.back}</button><b>${i(last.fromN||last.from.split('@')[0])} · ${L.length}</b></div>
 <h3 class="brfsubj">${i(String(last.subj||'').replace(/^\s*((re|aw|wg|fwd?)\s*:\s*)+/i,''))}</h3><div class="brfbubs">${L.map(e=>e.me?`<div class="brfbub me"><small>${i(brfT('me'))} · ${i(brfWhen(e.at))} · ${i(brfT('sentL'))}</small>${i(String(e.x.text||'').split(/\n>|\n\n(?:Am |On |----------)/)[0].trim().slice(0,600))}</div>`
  :`<button type="button" class="brfbub" data-bra="open" data-id="${i(e.q.id)}"><small>${i(e.q.fromN||e.q.from.split('@')[0])} · ${i(brfWhen(e.at))}</small>${i(brfSig(e.q.text).body.slice(0,600))}${(e.q.att||[]).length?`<span class="brfl att">📎 ${i(e.q.att.map(a=>a.n).join(', '))}</span>`:''}${e.q.due?`<span class="brfl due">${i(brfT('frist')+' '+String(e.q.due).slice(8,10)+'.'+String(e.q.due).slice(5,7)+'.')}</span>`:''}</button>`).join('')}</div>
 <div class="brfthrin"><input id="brfthrt" placeholder="${i(brfT('repPh'))}" autocomplete="off"><button type="button" class="brfbtn p" data-bra="thrsend" data-id="${i(last.id)}">${i(brfT('repSend'))}</button></div></div>`}
function brfThrSend(it){const inp=document.getElementById('brfthrt'),t=(inp&&inp.value||'').trim();if(!t)return;const subj=/^(re|aw)\s*:/i.test(it.subj||'')?it.subj:'Re: '+(it.subj||'');
 const dt=new Date(it.at||Date.now()).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}),full=(t+'\n\n'+brfT('repWrote',{d:dt,n:it.fromN||it.from})+'\n'+brfSig(it.text).body.split('\n').slice(0,30).map(l=>'> '+l).join('\n')).slice(0,1800);
 g.drafts=g.drafts||[];g.drafts.unshift({id:V(),to:it.from,subj,text:full,at:Date.now(),sent:!0});g.drafts=g.drafts.slice(0,30);$();
 const l=document.createElement('a');l.href='mailto:'+encodeURIComponent(it.from).replace('%40','@')+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(full);l.target='_top';l.rel='noopener';document.body.appendChild(l);try{l.click()}catch{}l.remove();v()}

/* ---------- actions ---------- */
let brfChkT=0;
function brfCheckName(nm){m.brfChk={n:nm,busy:1};clearTimeout(brfChkT);if(!nm)return;brfChkT=setTimeout(async()=>{try{const r=await brfApi('/api/check?n='+encodeURIComponent(nm));if(m.brfName===nm)m.brfChk={n:nm,valid:!!r.valid,free:!!r.free}}
 catch(e){if(m.brfName===nm)m.brfChk={n:nm,off:1}}if(m.route==='brfa'){const st=document.getElementById('brfst');if(st&&document.activeElement&&document.activeElement.id==='brfname'){brfPaintSt()}else v()}},450)}
function brfPaintSt(){const st=document.getElementById('brfst'),c=m.brfChk||{},nm=m.brfName||'',b=document.querySelector('.brfa [data-bra=create]');if(!st)return;
 st.textContent=!nm?'':c.n!==nm||c.busy?brfT('chk'):c.off?brfT('off'):!c.valid?brfT('bad'):c.free?'✓ '+brfT('free'):'✗ '+brfT('taken');st.className='brfst'+(c.n===nm&&!c.busy?(c.free?' ok':' no'):'');if(b)b.disabled=!(c.free&&c.n===nm)}
document.addEventListener('input',e=>{const t=e.target;if(!t)return;if(t.id==='brfname'){const nm=brfLow(t.value).replace(/[^a-z0-9._-]/g,'');if(nm!==t.value)t.value=nm;m.brfName=nm;brfCheckName(nm);brfPaintSt()}if(t.id==='brfcode')m.brfCodeV=t.value});
async function brfCreate(){const B=brfD(),nm=m.brfName;if(!nm||m.brfMaking)return;m.brfMaking=1;v();
 try{const k=await brfNewKey();const r=await brfApi('/api/register',{n:nm,pub:k.pub,code:m.brfCodeV||''});
  Object.assign(B,{addr:r.addr,name:nm,tok:r.tok,slug:r.slug,key:k.priv,at:Date.now()});brfPriv=null;m.brfCode=0;$();T(brfT('made',{a:r.addr}))}
 catch(e){if(e&&e.err==='code'){m.brfCode=1}else if(e&&e.err==='taken'){m.brfChk={n:nm,valid:1,free:0}}else if(!e||!e.st)T(brfT('off'));else T(brfT('bad'));Hooks.err('brfreg',e)}
 m.brfMaking=0;v()}
async function brfShare(text,title){try{if(navigator.share){await navigator.share({title,text});return}}catch(e){if(e&&e.name==='AbortError')return}brfCopy(text)}
async function brfCopy(t){try{await navigator.clipboard.writeText(t);T(brfT('copied'))}catch{T(t)}}
async function brfOpenAtt(a){try{const b64=await ni(a.ref);if(!b64)return;const blob=new Blob([brfU8(atob(b64))],{type:a.ty||'application/octet-stream'});const u=URL.createObjectURL(blob);
 if(!window.open(u,'_blank')){const l=document.createElement('a');l.href=u;l.download=a.n;l.target='_blank';l.rel='noopener';document.body.appendChild(l);l.click();l.remove()}setTimeout(()=>URL.revokeObjectURL(u),6e4)}catch(e){Hooks.err('brfopenatt',e)}}
function brfDelete(it){const B=brfD();brfFree(it);B.items=B.items.filter(q=>q!==it);$();T(brfT('deleted'))}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bra]');if(!b||!b.closest('.brfw'))return;const a=b.dataset.bra,B=brfD();
 try{const it=B.items.find(q=>q.id===(b.dataset.id||m.brfId));
  if(/^(open|mopen|wopen|thr)$/.test(a)&&!b.closest('.brfthr')){if(m.brfSelOn){const w=b.closest('.brfsw');if(w)brfSelTog(w);return}if(Date.now()-brfSwT<450)return;if(brfSwOpen){brfSwClose();return}}
  if(a==='selon'){brfSelStart('');return}
  if(a==='seldone'){m.brfSelOn=0;m.brfSel={};v();return}
  if(a==='selall'){const S=m.brfSel=m.brfSel||{},vis=[...document.querySelectorAll('.brfselm .brfsw')].filter(w=>!w.hidden).map(w=>w.dataset.key);if(Object.keys(S).length>=vis.length)m.brfSel={};else vis.forEach(k=>S[k]=1);brfSelPaint();return}
  if(a==='selfold'){const its=Object.keys(m.brfSel||{}).map(brfByKey).filter(r=>r.t==='b'&&r.it&&!r.it.bad&&!r.it.saved).map(r=>r.it);if(its.length)brfFoldSheet(its);return}
  if(a==='selread'){Object.keys(m.brfSel||{}).forEach(k=>{const r=brfByKey(k);(r.its||(r.t==='b'&&r.it?[r.it]:[])).forEach(q=>{if(!q.read){q.read=1;q.readAt=Date.now()}})});$();m.brfSelOn=0;m.brfSel={};v();return}
  if(a==='seldel'){const ks=Object.keys(m.brfSel||{});if(!ks.length)return;if(!m.brfSelQ){m.brfSelQ=1;b.textContent='🗑 '+brfT('delNQ',{n:ks.length});return}const n=brfDropKeys(ks);m.brfSelOn=0;m.brfSel={};m.brfSelQ=0;T(brfT('delDone',{n}));v();return}
  if(a==='swdel'){const k=b.dataset.key;brfSwOpen=null;const n=brfDropKeys([k]);if(n)T(k[0]==='b'?brfT('deleted'):brfT('delDone',{n}));v();return}
  if(a==='swsave'){const r=brfByKey(b.dataset.key);brfSwClose();if(r.t==='b'&&r.it)brfSaveSheet(r.it);return}
  if(a==='thr'){m.brfThr=b.dataset.k;R('brft');return}
  if(a==='open'){m.brfId=b.dataset.id;const q=B.items.find(z=>z.id===m.brfId);if(q&&!q.read){q.read=1;q.readAt=Date.now();$()}R('brfo');return}
  if(a==='f'){m.brfF=b.dataset.k;m.brfSub='';v();return}
  if(a==='qon'){m.brfQOn=!m.brfQOn;if(!m.brfQOn)m.brfQ='';v();if(m.brfQOn)setTimeout(()=>{const q=document.getElementById('brfq');q&&q.focus()},60);return}
  if(a==='filt'){m.brfFOn=!m.brfFOn;if(!m.brfFOn)m.brfSub='';v();return}
  if(a==='sub'){m.brfSub=b.dataset.k;v();return}
  if(a==='allread'){B.items.forEach(q=>{if(!q.read&&!q.saved){q.read=1;q.readAt=Date.now()}});$();v();return}
  if(a==='star'){const q=B.items.find(z=>z.id===b.dataset.id);if(q){q.star=q.star?0:1;$();if(q.star)T(brfT('starOn'))}v();return}
  if(a==='addr'){R('brfa');return}
  if(a==='mopen'){try{xl(b.dataset.id)}catch(er){Hooks.err('brfmopen',er)}return}
  if(a==='wopen'){try{f5(b.dataset.id)}catch(er){Hooks.err('brfwopen',er)}return}
  if(a==='sync'){brfLast=0;brfSync(1);return}
  if(a==='create'){brfCreate();return}
  if(a==='unblock'){if(B.block)delete B.block[b.dataset.a];$();v();return}
  if(a==='copy'){brfCopy(B.addr);return}
  if(a==='share'){brfShare(B.addr,brfT('my'));return}
  if(a==='qrshare'){brfShare(brfUpUrl(),brfT('qrT'));return}
  if(a==='qrnew'){if(!m.brfQrQ){m.brfQrQ=1;v();setTimeout(()=>{m.brfQrQ=0},5000);return}m.brfQrQ=0;brfApi('/api/slug',{}).then(r=>{B.slug=r.slug;$();T(brfT('qrMade'));v()}).catch(()=>T(brfT('netErr')));return}
  if(a==='drop'){if(!m.brfDropQ){m.brfDropQ=1;v();setTimeout(()=>{m.brfDropQ=0},6000);return}m.brfDropQ=0;brfApi('/api/drop',{}).then(()=>{['addr','name','tok','slug','key'].forEach(k=>delete B[k]);brfPriv=null;$();T(brfT('dropped'));R('post')}).catch(()=>T(brfT('netErr')));return}
  if(!it)return;
  if(a==='full'){m.brfFull=it.id;v();return}
  if(a==='sig'){m.brfSigOn=m.brfSigOn===it.id?0:it.id;v();return}
  if(a==='more'){brfMoreSheet(it);return}
  if(a==='reply'){brfReplySheet(it);return}
  if(a==='shareit'){brfShareIt(it);return}
  if(a==='fwd'){brfFwdSheet(it);return}
  if(a==='reader'){if(String(document.getSelection()||''))return;m.brfTrOn=0;R('brfr');return}
  if(a==='rclose'){brfSpStop();R('brfo');return}
  if(a==='fsp'||a==='fsm'){brfFs(a==='fsp'?2:-2);return}
  if(a==='trn'){if(m.brfTrOn===it.id&&brfTrC[it.id]){if(m.route!=='brfr')R('brfr');return}brfTranslate(it);return}
  if(a==='trorig'){m.brfTrOn=0;v();return}
  if(a==='speak'){brfSpeak(it);return}
  if(a==='sppl'){if(brfSp.pause){brfSp.pause=0;brfSpNext()}else{brfSp.pause=1;speechSynthesis.cancel()}brfSpPaint();return}
  if(a==='spf'||a==='spb'){brfSp.k=Math.max(0,Math.min(brfSp.S.length-1,brfSp.k+(a==='spf'?1:-1)));brfSp.pause=0;speechSynthesis.cancel();setTimeout(brfSpNext,60);return}
  if(a==='spx'){brfSpStop();v();return}
  if(a==='sprate'){const R2=[0.8,1,1.25,1.5];brfSp.rate=R2[(R2.indexOf(brfSp.rate)+1)%R2.length];b.textContent=String(brfSp.rate).replace('.',',')+'×';speechSynthesis.cancel();setTimeout(brfSpNext,60);return}
  if(a==='pay'){brfPaySheet(it);return}
  if(a==='iban'){const o=brfSmart(it);if(o.iban)brfCopy(o.iban.replace(/\s/g,''));return}
  if(a==='snz'){brfSnzSheet(it);return}
  if(a==='unsnz'){const q=B.items.find(z=>z.id===b.dataset.id);if(q){delete q.snz;q.bump=Date.now();q.read=0;$()}v();return}
  if(a==='thrsend'){brfThrSend(it);return}
  if(a==='pdf'){R('brfpdf');return}
  if(a==='print'||a==='pdfprint'){brfPrint(it);return}
  if(a==='pdfshare'){brfPdfShare(it);return}
  if(a==='pdfdoc'){brfPdfDoc(it);return}
  if(a==='pdfatt'){m.brfPdfAtt=m.brfPdfAtt===0?1:0;v();return}
  if(a==='pdfsig'){m.brfPdfSig=m.brfPdfSig?0:1;v();return}
  if(a==='pnote'||a==='pfwd'||a==='pcal'){const t=m.brfPart||'';document.getElementById('brfpart')?.remove();if(!t||!it)return;
   if(a==='pnote'){try{nzqNew({text:t+'\n\n— '+brfName(it)+(it.subj?' · '+it.subj:'')});T(brfT('noteD'))}catch(er){Hooks.err('brfnote',er)}}else if(a==='pfwd')brfShare(t,it.subj||'');else brfCalSheet(it);return}
  if(a==='copyit'){brfFull(it).then(t=>brfCopy([it.subj,brfSig(t).body].filter(Boolean).join('\n\n')));return}
  if(a==='att'){const q=it.att[+b.dataset.k];q&&brfOpenAtt(q);return}
  if(a==='del'){if(m.brfDel!==it.id){m.brfDel=it.id;v();setTimeout(()=>{if(m.brfDel===it.id){m.brfDel=0;m.route==='brfo'&&v()}},4000);return}m.brfDel=0;brfDelete(it);R('post');return}
  if(a==='save'){brfSaveSheet(it);return}
  if(a==='cal'){brfCalSheet(it);return}
  if(a==='steps'){brfSteps(it);return}
  if(a==='doc'){const d=it.saved&&Ke().items.find(q=>q.id===it.saved.id);if(d){try{m.bdid=d.id;R('bdoc')}catch{}}return}
 }catch(er){Hooks.err('brfact',er)}});

/* ---------- save ---------- */
const brfDefFolder=()=>{try{return(Ke().folders.find(f=>!f.sp)||Ke().folders[0]||{}).id}catch{return void 0}};
const brfNm=it=>(it.fromN||it.from||'').replace(/<.*$/,'').trim()||it.from;
function brfSaveSheet(it){const sug=brfArea(it),rule=brfRule(it),hasAtt=(it.att||[]).some(a=>!a.moved);
 const st={kind:rule&&rule.f&&!rule.zl?'f':'zl',zl:sug,f:rule&&rule.f||'',txt:!hasAtt,always:!!rule};
 const opt=(sel,ic,label,right,attr)=>`<button type="button" class="brfopt${sel?' sel':''}" ${attr}>${ic}<span>${i(label)}</span>${right?`<small>${right}</small>`:''}</button>`;
 const fName=id=>{const f=Vs(id);return f?Ri(f):''};
 const paint=el=>{const cur=st.kind==='zl'?zlt('a_'+st.zl):fName(st.f);const showAreas=st.moreA;
  el.querySelector('.brfsv').innerHTML=`${opt(st.kind==='zl'&&st.zl===sug,zlIco(sug,'s'),zlt('a_'+sug),st.kind==='zl'&&st.zl===sug?i(brfT('sugg'))+' ✓':i(brfT('sugg')),`data-z="${sug}"`)}
   ${st.kind==='zl'&&st.zl!==sug?opt(1,zlIco(st.zl,'s'),zlt('a_'+st.zl),'✓',`data-z="${st.zl}"`):''}
   ${st.kind==='f'?opt(1,`<span class="brffd" style="background:${i(((Vs(st.f)||{}).col)||'#8A93A0')}"></span>`,fName(st.f),'✓',`data-ff="${i(st.f)}"`):''}
   ${showAreas?`<div class="brfgrid">${ZL_A.filter(a=>a[0]!==sug&&a[0]!==st.zl).map(a=>`<button type="button" class="brfmini" data-z="${a[0]}">${zlIco(a[0],'s')}<span>${i(zlt('a_'+a[0]))}</span></button>`).join('')}</div>`:opt(0,'<span class="brfplus">⋯</span>',brfT('otherA'),'','data-more="a"')}
   ${st.moreF?`<div class="brfgrid">${Ke().folders.filter(f=>f.sp!=='pay').map(f=>`<button type="button" class="brfmini" data-ff="${i(f.id)}"><span class="brffd" style="background:${i(f.col||'#8A93A0')}"></span><span>${i(Ri(f))}</span></button>`).join('')}</div>`:opt(0,'<span class="brfplus">📂</span>',brfT('otherF'),i(brfT('allF')),'data-more="f"')}
   ${opt(0,'<span class="brfplus new">＋</span>',brfT('newF'),'','data-nf="1"')}
   <label class="brftg"><span>${i(brfT('withTxt'))}</span><input type="checkbox" data-tg="txt"${st.txt?' checked':''}><i></i></label>
   ${it.up?'':`<label class="brftg"><span>${i(brfT('always',{s:brfNm(it)}))}</span><input type="checkbox" data-tg="always"${st.always?' checked':''}><i></i></label>`}
   <button type="button" class="brfbtn p wide" data-go="1">${i(brfT('saveIn',{f:cur}))}</button>`};
 H(brfT('whereT'),`<div class="brfsv brfw"></div>`,el=>{paint(el);el.addEventListener('click',async e=>{const b=e.target.closest('button,input');if(!b||!el.contains(b))return;
  if(b.dataset.z){st.kind='zl';st.zl=b.dataset.z;st.moreA=0;paint(el);return}
  if(b.dataset.ff){st.kind='f';st.f=b.dataset.ff;st.moreF=0;paint(el);return}
  if(b.dataset.more==='a'){st.moreA=1;paint(el);return}if(b.dataset.more==='f'){st.moreF=1;paint(el);return}
  if(b.dataset.tg){st[b.dataset.tg]=b.checked;return}
  if(b.dataset.nf){el.remove();brfNewFolderSheet(it,st);return}
  if(b.dataset.go){b.disabled=!0;b.textContent=brfT('saving');try{await brfSave(it,{zl:st.kind==='zl'?st.zl:'',folder:st.kind==='f'?st.f:'',withText:st.txt,always:st.always});el.remove();v()}catch(er){Hooks.err('brfsave',er);b.disabled=!1}}})})}
const BRF_FIC=['doc','person','bank','chart','book','star','card','chat'];
function brfNewFolderSheet(it,st0){const sug=st0&&st0.zl||brfArea(it);const ns={name:'',col:(Vm&&Vm[0])||'#4A84D6',ic:'doc',where:'zl',fut:!it.up};
 const cols=(typeof Vm!=='undefined'&&Vm.length?Vm:['#4A84D6','#D65A69','#4E9E5F','#E0A92E','#8B6FD0','#3F9FA3']).slice(0,8);
 const paint=el=>{el.querySelector('.brfnf').innerHTML=`<div class="brfh">${i(brfT('nfName'))}</div><label class="brfinp"><input id="brfnfn" value="${i(ns.name)}" placeholder="${i(brfT('nfNameP'))}" maxlength="40"></label>
  <div class="brfh">${i(brfT('nfIc'))}</div><div class="brfcols">${cols.map(c=>`<button type="button" class="brfcol${ns.col===c?' on':''}" data-col="${i(c)}" style="background:${i(c)}" aria-label="${i(c)}"></button>`).join('')}</div>
  <div class="brfics">${BRF_FIC.map(k=>`<button type="button" class="brfic${ns.ic===k?' on':''}" data-ic="${k}">${_(k)}</button>`).join('')}</div>
  <div class="brfh">${i(brfT('nfWo'))}</div>
  <button type="button" class="brfopt${ns.where==='zl'?' sel':''}" data-w="zl">${zlIco(sug,'s')}<span>${i(brfT('nfIn',{a:zlt('a_'+sug)}))}</span>${ns.where==='zl'?'<small>✓</small>':''}</button>
  <button type="button" class="brfopt${ns.where==='own'?' sel':''}" data-w="own"><span class="brffd" style="background:${i(ns.col)}"></span><span>${i(brfT('nfOwn'))}</span>${ns.where==='own'?'<small>✓</small>':''}</button>
  ${it.up?'':`<label class="brftg"><span>${i(brfT('nfFut',{s:brfNm(it)}))}</span><input type="checkbox" data-tg="fut"${ns.fut?' checked':''}><i></i></label>`}
  <button type="button" class="brfbtn p wide" data-go="1">${i(brfT('nfGo'))}</button>`};
 H(brfT('nfT'),`<div class="brfnf brfw"></div>`,el=>{paint(el);el.addEventListener('input',e=>{if(e.target.id==='brfnfn')ns.name=e.target.value});
  el.addEventListener('click',async e=>{const b=e.target.closest('button,input');if(!b||!el.contains(b))return;
   if(b.dataset.col){ns.col=b.dataset.col;paint(el);return}if(b.dataset.ic){ns.ic=b.dataset.ic;paint(el);return}if(b.dataset.w){ns.where=b.dataset.w;paint(el);return}
   if(b.dataset.tg){ns.fut=b.checked;return}
   if(b.dataset.go){const nm=String(ns.name||'').trim();if(!nm){T(brfT('nfNeed'));const q=el.querySelector('#brfnfn');q&&q.focus();return}
    b.disabled=!0;b.textContent=brfT('saving');try{const f={id:V(),name:nm.slice(0,40),col:ns.col,ic:ns.ic,sp:''};Ke().folders.push(f);$();
     await brfSave(it,{zl:ns.where==='zl'?sug:'',folder:f.id,own:ns.where==='own',withText:st0?st0.txt:!(it.att||[]).length,always:ns.fut});el.remove();v()}catch(er){Hooks.err('brfnf',er);b.disabled=!1}}})})}
async function brfSave(it,o){const B=brfD(),folder=o.folder||(brfRule(it)||{}).f||brfDefFolder();
 const title=(it.subj||'').trim()||brfName(it);
 const n=gt({id:V(),title:title.slice(0,100),kind:'other',party:brfNm(it),start:'',end:'',notice:'',note:it.sum||'',files:[],pages:[],ts:Date.now()});
 n.folder=folder;n.date=x(new Date(it.at||Date.now()));if(o.zl)n.zl=o.zl;n.src='brief';Ke().items.push(n);$();
 const imgs=[],rest=[];(it.att||[]).forEach(a=>{if(a.moved)return;(/^image\/(jpe?g|png|webp|heic|heif)$/.test(a.ty)?imgs:rest).push(a)});
 if(imgs.length){const files=[];for(const a of imgs){try{const b64=await ni(a.ref);if(b64)files.push(new File([brfU8(atob(b64))],a.n,{type:a.ty}))}catch{}}
  if(files.length)try{await xo(n,files,'orig','');imgs.forEach(a=>{try{yl(a.ref)}catch{}a.moved=1})}catch(e){Hooks.err('brfxo',e)}}
 rest.forEach(a=>{n.files.push({id:a.ref.id,n:a.ref.n,name:a.n,type:a.ty||'application/octet-stream',size:a.s,ts:Date.now()});a.moved=1});
 const text=await brfFull(it);if(o.withText||!(it.att||[]).length){const head=[brfT('from')+': '+[it.fromN,it.from&&'<'+it.from+'>'].filter(Boolean).join(' '),it.subj,new Date(it.at||Date.now()).toLocaleString()].filter(Boolean).join('\n');
  try{const r=await nr(new Blob([head+'\n\n'+text],{type:'text/plain'}));if(r)n.files.push({id:r.id,n:r.n,name:(title.replace(/[\\/:*?"<>|]+/g,' ').slice(0,60)||'Brief')+'.txt',type:'text/plain',size:text.length,ts:Date.now()})}catch{}}
 try{if(text){Fa.text[n.id]=(it.subj?it.subj+'\n\n':'')+text;await Km(n.id)}}catch{}
 n.ts=Date.now();const f=Vs(folder);it.saved={id:n.id,zl:o.zl||'',f:folder,pick:!!o.folder,fn:f?Ri(f):'',at:Date.now()};
 if(!it.read){it.read=1;it.readAt=Date.now()}if(it.from&&!it.up){B.seen[it.from]=1;if(o.always)B.rules[it.from]={zl:o.zl||'',f:o.folder||''};else if(B.rules[it.from]&&o.always===!1)delete B.rules[it.from]}
 $();T(brfT('savedIn',{f:brfSavedName(it)}));return n}

/* ---------- calendar ---------- */
function brfCalSheet(it){const d0=it.term||it.due||x(new Date()),t0=it.term?it.tm||'':'',what=(it.term?brfT('termin'):it.due?brfT('frist'):brfT('termin'))+': '+brfNm(it)+(it.subj?' – '+it.subj:'');
 H(brfT('calT'),`<div class="brfnf brfw">${it.term||it.due?`<p class="brfrule">${i(brfT('calFound',{d:vA(d0)+(t0?' · '+t0:'')}))}</p>`:''}
  <div class="brfh">${i(brfT('calWhat'))}</div><label class="brfinp"><input id="brfcw" value="${i(what.slice(0,120))}"></label>
  <div class="brf2"><div><div class="brfh">${i(brfT('calDate'))}</div><label class="brfinp"><input type="date" id="brfcd" value="${i(d0)}"></label></div><div><div class="brfh">${i(brfT('calTime'))}</div><label class="brfinp"><input type="time" id="brfct" value="${i(t0)}"></label></div></div>
  <button type="button" class="brfbtn p wide" data-go="1">${i(brfT('calGo'))}</button></div>`,el=>{el.querySelector('[data-go]').onclick=()=>{const d=el.querySelector('#brfcd').value,t=el.querySelector('#brfct').value,w=el.querySelector('#brfcw').value.trim()||what;if(!d)return;
  g.tasks=g.tasks||[];g.tasks.push({id:V(),t:w,due:d,time:t||'',prio:it.due&&!it.term?1:0,proj:'',done:!1,src:'brief'});if(!it.read){it.read=1;it.readAt=Date.now()}it.cal=d;$();el.remove();T(brfT('calOk'));v()}})}

/* ---------- entrances: Post screen, Mehr, Start badge, search ---------- */
/* the Post screen itself is drawn by post.js (poScreen) on several paths – it becomes the one «Post» */
try{poScreen=function(){return pcHall()}}catch(e){Hooks.err('brfpo',e)}
/* entrances: «Mehr» – badge on the one «Post», Profil gets its own icon; Start «Eingang» counts new letters too */
Hooks.on('render',()=>{try{const n=brfNew();
 const t=document.querySelector('.screen.brall [data-to="post"]');if(t){let e=t.querySelector('.brfbdg');if(n){if(!e){e=document.createElement('em');e.className='brfbdg';t.appendChild(e)}e.textContent=n}else if(e)e.remove()}
 const pr=document.querySelector('.screen.brall .brm [data-to="profile"] svg');if(pr&&!pr.dataset.brf){pr.dataset.brf=1;pr.innerHTML='<circle cx="12" cy="8.3" r="3.6"/><path d="M5 19.5c.9-3.6 3.6-5.6 7-5.6s6.1 2 7 5.6"/>'}
 /* v150: every «Brief» button outside the Post (Dokumente, Start …) opens the one Post, not the old sheet */
 document.querySelectorAll('#app .screen [data-act="mlnew"]').forEach(b=>{if(b.closest('.brfw'))return;b.dataset.act='go';b.dataset.to='post'});
 const eg=document.querySelector('#app .screen button[data-to="eing"].krq');if(eg&&n){const sm=eg.querySelector('small'),em=eg.querySelector('em'),ok=em&&em.classList.contains('ok');
  if(sm&&!sm.dataset.brf){sm.dataset.brf=1;sm.textContent=(n===1?brfT('neu1L'):brfT('neuL',{n}))+(ok?'':' · '+sm.textContent)}if(ok){em.classList.remove('ok');em.textContent=n;eg.dataset.to='post'}}}catch(e){Hooks.err('brfent',e)}});
try{SP_L.unshift(['brf','mail',['Письма','Briefe','Letters'],['письм','почт','адрес','brief','briefe','e-mail','adresse','letter','inbox','qr']])}catch{}
Hooks.css('docs-briefe',`

/* v151 */

/* v156 */
.brfsmart{display:flex!important;gap:7px;overflow-x:auto;overflow-y:hidden;height:auto!important;min-height:50px!important;max-height:none!important;margin:0 0 9px;padding:2px 1px 4px;scrollbar-width:none;flex-wrap:nowrap}.brfsmart>*{height:auto!important;min-height:42px!important;max-height:none!important;display:inline-flex!important;align-items:center;line-height:1.2!important;box-sizing:border-box}.brfsmart::-webkit-scrollbar{display:none}
.brfsmart button,.brfsmart a{flex:none;border:1.5px solid #2E7D52;background:var(--bd-glass,rgba(255,255,255,.95));color:#1F6B47;border-radius:15px;padding:9px 12px;font:700 13.5px var(--body,inherit);text-decoration:none;white-space:nowrap}
:root[data-bd="dunkel"] .brfsmart button,:root[data-bd="dunkel"] .brfsmart a{color:#8FD3AB;border-color:#5BAA7E;background:rgba(255,255,255,.05)}
.brftools,.brfrtools{display:flex!important;gap:6px;margin:0 0 9px;flex-wrap:wrap;height:auto!important}.brftools button,.brfrtools button{height:auto!important;min-height:34px}.brftools button,.brfrtools button{border:0;border-radius:11px;background:color-mix(in srgb,#1F6B47 10%,transparent);color:#1F6B47;font:700 12.5px var(--body,inherit);padding:7px 10px}
:root[data-bd="dunkel"] .brftools button{color:#8FD3AB}
.brftap{cursor:pointer}.brfcnt{display:inline-block;font-style:normal;min-width:20px;height:20px;border-radius:10px;background:rgba(120,140,130,.2);font:800 11.5px/20px var(--body,inherit);text-align:center;padding:0 5px;margin-left:4px;vertical-align:1px}
.brfl.snz{--c:#7A5A00;background:#FFF2CC}
.brfrd{background:#fff;color:#1E2A36;min-height:100vh;min-height:100dvh;margin:0 -16px;padding:calc(12px + env(safe-area-inset-top)) 18px 150px;touch-action:pan-y}
:root[data-bd="dunkel"] .brfrd{background:#11181F;color:#E8EEF2}
.brfrbar{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:6px;background:inherit;padding:6px 0 10px}.brfrbar b{flex:1;text-align:center;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.brfaz{border:0;width:44px;height:38px;border-radius:12px;background:rgba(120,140,130,.14);color:inherit;font:800 14px var(--body,inherit)}.brfaz.b{font-size:18px}
.brfrh{font-size:13px;color:var(--muted);line-height:1.5;border-bottom:1px solid rgba(120,140,130,.2);padding-bottom:10px;margin-bottom:12px}.brfrh b{color:inherit;opacity:.9}
.brfrt{font-size:var(--fs,19px);line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}
.brfsn.on{background:#FFE8A3;border-radius:4px}:root[data-bd="dunkel"] .brfsn.on{background:rgba(255,210,90,.3)}
.brfrtools{margin-top:16px}
.brfrbot{position:fixed;left:14px;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:70;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.brfsp{position:fixed;left:14px;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:70;background:#1E2A36;color:#fff;border-radius:22px;padding:12px 14px;box-shadow:0 12px 30px rgba(0,0,0,.3)}
.brfspc{display:flex;justify-content:space-between;align-items:center;font-size:13px}.brfspc button{border:0;background:none;color:#fff;font:700 15px var(--body,inherit);padding:6px 10px}.brfspc .pp{width:46px;height:46px;border-radius:23px;background:#fff;color:#1E2A36}
.brfspbar{height:5px;border-radius:3px;background:rgba(255,255,255,.2);margin:9px 0}.brfspbar i{display:block;height:100%;border-radius:3px;background:#7CC79C;transition:width .3s}
body:has(.brfrd) nav{visibility:hidden}
.brftrb{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#E7F0FB;color:#2F5D9A;border-radius:12px;padding:9px 12px;font-size:13px;margin:0 0 10px}.brftrb .brflink{margin:0;padding:0}
:root[data-bd="dunkel"] .brftrb{background:rgba(80,140,220,.16);color:#A9C8F0}
.brfpay{display:grid;gap:8px}.brfpr{display:flex;align-items:center;gap:10px;background:rgba(120,140,130,.1);border-radius:14px;padding:10px 12px}.brfpr span{flex:1;min-width:0}.brfpr small{display:block;color:var(--muted);font-size:12px}.brfpr b{display:block;font-size:15px;overflow-wrap:anywhere}.brfpr .brflink{margin:0}
.brfgiro{display:flex;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:10px}.brfgiro svg{width:130px;height:130px;flex:none}.brfgiro p{font-size:12.5px;color:#4A5865;margin:0}
.brfmenu button{display:flex;justify-content:space-between;align-items:center;gap:8px}.brfmenu button small{color:var(--muted);font-weight:500;font-size:13px}
.brfinp{display:grid;gap:5px;font:600 14px var(--body,inherit)}.brfinp input{border:1.5px solid rgba(120,140,130,.4);border-radius:14px;padding:12px;font:15px var(--body,inherit);background:var(--bd-card,#fff);color:inherit;width:100%}
.brfbubs{display:flex;flex-direction:column;gap:10px;margin:4px 0 110px}.brfbub{max-width:86%;align-self:flex-start;text-align:left;border:0;border-radius:18px;padding:10px 13px;background:var(--bd-glass,rgba(255,255,255,.95));font:14px/1.45 var(--body,inherit);color:inherit;white-space:pre-wrap;box-shadow:0 4px 12px rgba(10,40,30,.06)}
.brfbub small{display:block;color:var(--muted);font-size:11.5px;margin-bottom:3px;white-space:normal}.brfbub.me{align-self:flex-end;background:#DDEFE3}:root[data-bd="dunkel"] .brfbub.me{background:rgba(60,150,100,.25)}.brfbub .brfl{margin:6px 4px 0 0;display:inline-block}
.brfthrin{position:fixed;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:60;display:flex;gap:8px;align-items:center;background:var(--bd-glass,rgba(255,255,255,.97));border-radius:24px;padding:7px 7px 7px 14px;box-shadow:0 10px 26px rgba(10,30,40,.18)}
.brfthrin input{flex:1;min-width:0;border:0;background:none;font:15px var(--body,inherit);color:inherit;outline:0}.brfthrin .brfbtn{padding:10px 16px}

/* v155 – Post wie eine Mail-App */
.brfmail .brfib{flex:none;width:42px;height:42px;border:0;border-radius:14px;background:none;display:grid;place-items:center;color:inherit;padding:0}.brfmail .brfib svg{width:22px;height:22px}
.brfmail .brfib.p{background:#2E7D52;color:#fff;box-shadow:0 6px 14px rgba(31,107,71,.3)}.brfmail .brfib.on{background:color-mix(in srgb,#1F6B47 14%,transparent);color:#1F6B47}.brfmail .brfib.warn{background:#FDE3E0;color:#C0392B}
.brfmt{display:flex;align-items:center;gap:4px;margin:-4px 0 10px}.brfmtl{flex:1;min-width:0}.brfmt .brfpill{max-width:100%}
.brftabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:4px;border-radius:20px;background:var(--bd-glass,rgba(255,255,255,.9));box-shadow:0 6px 16px rgba(10,40,30,.07);margin-bottom:12px}
.brftabs button{position:relative;border:0;background:none;border-radius:16px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 2px;font:600 12px var(--body,inherit);color:inherit}.brftabs svg{width:21px;height:21px}
.brftabs button.on{background:#2E7D52;color:#fff;box-shadow:0 6px 14px rgba(31,107,71,.28)}.brftabs em{position:absolute;top:4px;right:10px;min-width:18px;height:18px;border-radius:9px;background:#E3B23C;color:#1E2A36;font:800 11px/18px var(--body,inherit);font-style:normal;padding:0 4px}
.brflh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 4px 8px}.brflh b{font-size:18px}.brflh span{display:flex;gap:14px}.brflh .brflink{padding:4px 0;margin:0;font-size:14px}
.brfrow.brfm{align-items:flex-start}.brfrow.brfm.new{background:color-mix(in srgb,#2E7D52 7%,transparent)}.brfm .brft{min-width:0;flex:1}
.brfsj{display:block;font-weight:700;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:1px}.brfrow.done .brfsj{font-weight:600}
.brfm .brfs{white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;display:block!important;-webkit-line-clamp:unset!important}
.brfst{flex:none;align-self:flex-end;font-size:21px;line-height:1;color:#9AA6B0;padding:6px 2px 2px 6px}.brfst.on{color:#E3B23C}
.brfl.star{--c:#A07A10;background:#FBF0D2}
.brfobar{display:flex;align-items:center;gap:4px;margin:calc(10px + env(safe-area-inset-top)) 0 10px}.brfobar b{flex:1;font-size:18px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.brfobar small{color:var(--muted);font-size:13px;margin-right:6px}
.brfsnd{display:flex;align-items:center;gap:11px;margin:0 2px 8px}.brfsnd .brfav{flex:none;width:44px;height:44px;border-radius:50%}.brfsm{flex:1;min-width:0}.brfsm b{display:block;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.brfsm small{display:flex;justify-content:space-between;gap:8px;color:var(--muted);font-size:12px}.brfsm small span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.brfsm small span:last-child{flex:none}
.brfmail .brfsubj{font-size:25px!important;font-weight:800;margin:4px 2px 10px!important;line-height:1.2}
.brfmail .brfmeta{margin:0 2px 2px}.brfmail .brfmeta:empty{display:none}
.brfmg3,.brfmg4{display:grid;gap:8px;margin:0 0 8px}.brfmg3{grid-template-columns:repeat(auto-fit,minmax(0,1fr))}.brfmg4{grid-template-columns:repeat(4,1fr)}
.brfmb{border:1px solid rgba(120,140,130,.22);background:var(--bd-glass,rgba(255,255,255,.92));border-radius:18px;display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 2px;font:600 12.5px var(--body,inherit);color:inherit}.brfmb svg{width:22px;height:22px}
.brfmb.p{background:#2E7D52;border-color:#2E7D52;color:#fff;box-shadow:0 8px 18px rgba(31,107,71,.28)}.brfmb.x{border:2px solid #2E7D52;color:#1F6B47}.brfmb[disabled]{opacity:.45}
:root[data-bd="dunkel"] .brfmb{background:rgba(255,255,255,.06)}:root[data-bd="dunkel"] .brfmb.x{color:#7CC79C;border-color:#5BAA7E}
.brfpages{display:flex;flex-direction:column;gap:12px;margin:4px 0 12px}.brfpages img{width:100%;border-radius:6px;box-shadow:0 8px 22px rgba(0,0,0,.16);background:#fff}.brfpgwait{height:300px;border-radius:8px;background:#fff;display:grid;place-items:center;color:var(--muted);font-weight:600}
.brfopt{display:flex;align-items:center;justify-content:space-between;width:100%;border:0;border-radius:16px;background:var(--bd-glass,rgba(255,255,255,.92));padding:13px 14px;margin-bottom:8px;font:600 14.5px var(--body,inherit);color:inherit}
.brftg{width:44px;height:26px;border-radius:13px;background:#C9D1D6;position:relative;flex:none}.brftg:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}.brftg.on{background:#2E7D52}.brftg.on:after{left:21px}
#brfprt{display:none}
@media print{body>*:not(#brfprt){display:none!important}#brfprt{display:block!important}#brfprt img{display:block;width:100%;page-break-after:always;break-after:page}@page{margin:0}}

.brfpill{flex:none;border:0;border-radius:999px;padding:6px 12px;background:var(--bd-glass,rgba(255,255,255,.85));color:var(--bd-acc,#1F6B47);font:700 13px var(--body,inherit);max-width:58%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.brfhrow{display:flex;justify-content:flex-end;margin:-4px 0 6px}.brfhrow .brfpill{max-width:100%}
.brfhint{text-align:center;font-size:12.5px;color:var(--muted);margin:-2px 0 8px}
.brfq .brfselb{padding:6px 0 6px 6px}
.brfl.due{--c:#C0392B;background:#FDE3E0}:root[data-bd="dunkel"] .brfl.due{background:rgba(220,80,60,.18)}
.brfo .brfacts{background:var(--bd-glass,rgba(255,255,255,.92));border-radius:22px;padding:6px;gap:4px;box-shadow:0 6px 16px rgba(10,40,30,.08)}
.brfo .brfab{display:flex;align-items:center;justify-content:center;gap:6px;padding:11px 4px;border-radius:16px;background:none!important;box-shadow:none!important;font-size:14px}.brfo .brfab i{font-size:16px}.brfo .brfab.g{background:color-mix(in srgb,#1F6B47 13%,transparent)!important;color:#1F6B47}.brfo .brfab.r{color:#C0392B}
.brfselbar .brfbtn{font-size:13.5px;padding:13px 4px}
.brffg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.brffo{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;font:600 13px var(--body,inherit);color:inherit;padding:6px 2px}.brffo b{font-weight:600;text-align:center;overflow-wrap:anywhere}
.brffi{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;color:#fff}.brffi svg{width:26px;height:26px}
.brfpart{position:fixed;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:80;display:flex;gap:6px;padding:7px;border-radius:22px;background:#1E2A36;box-shadow:0 12px 30px rgba(0,0,0,.3)}
.brfpart button{flex:1;border:0;border-radius:15px;background:rgba(255,255,255,.1);color:#fff;font:700 13.5px var(--body,inherit);padding:11px 4px}
.brfw .brfqs{display:flex;gap:8px;align-items:center;margin:2px 0 4px}.brfq{flex:1;display:flex;align-items:center;gap:8px;height:42px;border-radius:21px;padding:0 14px;background:var(--bd-glass,rgba(255,255,255,.88));box-shadow:0 6px 16px rgba(10,40,30,.07)}
.brfq svg{width:18px;height:18px;flex:none;opacity:.55}.brfq input{flex:1;min-width:0;border:0;background:none;font:500 15px var(--body,inherit);color:inherit;outline:0;padding:0;-webkit-appearance:none}.brfq input::-webkit-search-cancel-button{opacity:.6}
.brfselb{flex:none;border:0;background:none;color:var(--bd-acc,#1F6B47);font:800 14.5px var(--body,inherit);padding:8px 4px}
.brfsw{position:relative;overflow:hidden;border-bottom:1px solid rgba(120,140,130,.18)}.brfsw:last-of-type{border-bottom:0}.brfsw[hidden]{display:none}.brflist .brfsw .brfrow{border-bottom:0}
.brfswi{position:relative;z-index:1;display:flex;align-items:center;gap:8px;background:var(--bd-card,#fff);transition:transform .22s ease;margin:0 -14px;padding:0 14px;touch-action:pan-y}
:root[data-bd="dunkel"] .brfswi{background:#1B2530}
.brfswb{position:absolute;top:0;bottom:0;width:96px;border:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#fff;font-size:19px}.brfswb b{font:800 12px var(--body,inherit)}
.brfswb.l{right:-14px;background:#D0453A;padding-left:0}.brfswb.r{left:-14px;background:#1F6B47}
.brfsw.l .brfswb.l,.brfsw.pl .brfswb.l,.brfsw.r .brfswb.r,.brfsw.pr .brfswb.r{display:flex}
.brfck{flex:none;width:24px;height:24px;border-radius:50%;border:2px solid #A9B5C1;display:grid;place-items:center;color:#fff;font:900 14px/1 var(--body,inherit)}.brfsw.sel .brfck{background:var(--bd-acc,#1F6B47);border-color:var(--bd-acc,#1F6B47)}
.brfselm .brflist{margin-bottom:96px}
.brfselh{position:sticky;top:calc(8px + env(safe-area-inset-top));z-index:5;display:flex;align-items:center;justify-content:space-between;gap:8px;margin:calc(14px + env(safe-area-inset-top)) 0 12px;padding:8px;border-radius:26px;background:var(--bd-glass,rgba(255,255,255,.94));box-shadow:0 8px 22px rgba(10,30,40,.14)}.brfselh .brfbtn{padding:10px 14px;font-size:14px}.brfselh b{font-size:16px;text-align:center;flex:1}
#app:has(.brfselm) nav,body:has(.brfselm) .tabbar{visibility:hidden}
.brfselbar{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:60;display:flex;gap:8px;padding:9px;border-radius:26px;background:var(--bd-glass,rgba(255,255,255,.96));box-shadow:0 12px 30px rgba(10,30,40,.25)}
.brfselbar .brfbtn{flex:1;padding:13px 8px;font-size:14.5px}.brfbtn.r{background:#C0392B;color:#fff}
.brfptr{height:0;opacity:0;overflow:hidden;display:grid;place-items:center;font:700 13.5px var(--body,inherit);color:var(--muted);transition:height .2s,opacity .2s}
.brfl.me{--c:#2F5D9A}
.brfoh .ttl{min-width:0;flex:1;padding:0 58px!important;box-sizing:border-box}.brfoh .ttl h2{font-size:20px!important;line-height:1.25!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.brfoh .ttl small{display:block;color:var(--muted);font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}
.brfmore{font:900 20px/1 var(--body,inherit)!important;letter-spacing:1px}
.brfths{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 6px}.brfth{width:calc(50% - 4px);display:flex;flex-direction:column;border:0;border-radius:14px;overflow:hidden;padding:0;background:rgba(120,140,130,.10);text-align:left;font:inherit;color:inherit}
.brfth img{width:100%;height:120px;object-fit:cover;background:rgba(120,140,130,.16);display:block}.brfth i{height:84px;display:grid;place-items:center;font:900 15px var(--body,inherit);font-style:normal;color:#C0392B;background:repeating-linear-gradient(transparent 0 9px,rgba(120,140,130,.14) 9px 11px)}
.brfth span{padding:7px 10px}.brfth b{display:block;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.brfth small{color:var(--muted);font-size:11.5px}
.brfo .brfsig{font-size:13px!important;line-height:1.3!important}.brfsig{display:block;border:0;border-top:1px solid rgba(120,140,130,.18);background:none;width:100%;text-align:left;color:var(--muted);font:600 13px var(--body,inherit);padding:9px 0 4px;margin-top:6px}
.brfrep{display:flex;gap:8px;margin:2px 0 8px}.brfrep .brfbtn{flex:1;padding:12px 6px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px}.brfrep .brfbtn svg{width:17px;height:17px;flex:none}
.brfo .brftext,.brfo .brfsum p,.brfo .brfsubj{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}
.brfmenu{display:grid;gap:4px}.brfmenu button{border:0;border-radius:14px;background:rgba(120,140,130,.10);text-align:left;font:600 15.5px var(--body,inherit);color:inherit;padding:14px}.brfmenu button.x{color:#C0392B}
.brfnf textarea,.brfnf input,.brfinp input{box-sizing:border-box;max-width:100%}.brfnf textarea{width:100%;border:1.5px solid var(--bd-acc,#1F6B47);border-radius:16px;padding:12px;font:15px/1.45 var(--body,inherit);background:var(--bd-card,#fff);color:inherit;resize:vertical}
.brfquote{white-space:pre-wrap;font-size:13px;line-height:1.45;color:var(--muted);border-left:3px solid rgba(120,140,130,.4);padding:4px 0 4px 10px;margin:10px 0;max-height:150px;overflow:auto}
.brfblk{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px;padding:4px 0}.brfblk span{overflow-wrap:anywhere}
.brfn{display:inline-block;vertical-align:middle;font-size:14px;font-weight:800;background:#2F7BEA;color:#fff;border-radius:999px;padding:2px 10px;margin-left:6px;letter-spacing:0}
.brfw .brfsync svg{width:22px;height:22px}
.brfi{width:26px;height:26px;flex:none}.brfi.big{width:40px;height:40px;color:var(--bd-acc,#1F6B47)}
.brfaddr,.brfpost{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-radius:22px;padding:13px 16px;margin:4px 0 12px;font:inherit;color:inherit;
 background:var(--bd-glass,rgba(255,255,255,.88));box-shadow:0 8px 22px rgba(10,40,30,.10),inset 0 1px 0 rgba(255,255,255,.8)}
.brfaddr span,.brfpost span{flex:1;min-width:0}.brfaddr b,.brfpost b{display:block;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.brfaddr small,.brfpost small{color:var(--muted);font-size:13.5px}
.brfaddr .brfi,.brfpost .brfi{color:var(--bd-acc,#1F6B47)}.brfpost em{font-style:normal;background:#2F7BEA;color:#fff;border-radius:999px;padding:2px 9px;font-weight:800;font-size:13px}.brfpost>i{font-style:normal;font-size:22px;color:var(--muted)}
.brfset{text-align:center;padding:22px 18px;border-radius:26px;background:var(--bd-glass,rgba(255,255,255,.9));box-shadow:0 10px 26px rgba(10,40,30,.12);margin:6px 0 12px}
.brfset b{display:block;font-size:19px;margin:8px 0 6px}.brfset p{font-size:14.5px;line-height:1.45;color:var(--muted);margin:0 0 14px}
.brfbtn{border:0;border-radius:999px;padding:11px 18px;font:700 15px var(--body,inherit);cursor:pointer}.brfbtn.p{background:var(--bd-acc,#1F6B47);color:#fff}.brfbtn.s{background:rgba(120,140,130,.14);color:inherit}
.brfbtn.wide{display:block;width:100%;margin:12px 0 4px;padding:14px}.brfbtn:disabled{opacity:.45}
.brfw .brfcs{display:flex;flex-wrap:nowrap;align-items:center;gap:7px;overflow-x:auto;overflow-y:hidden;height:auto!important;max-height:none!important;min-height:50px;padding:4px 2px 10px;margin:0;scrollbar-width:none}.brfcs::-webkit-scrollbar{display:none}
.brfw .brfc{flex:none;border:0;border-radius:999px;padding:8px 13px!important;height:auto!important;min-height:0!important;line-height:1.25!important;font:700 14px var(--body,inherit)!important;white-space:nowrap;background:var(--bd-glass,rgba(255,255,255,.88));color:inherit}.brfw .brfc.on{background:var(--bd-acc,#1F6B47);color:#fff}
.brfcard{border-radius:24px;background:var(--bd-glass,rgba(255,255,255,.92));box-shadow:0 10px 26px rgba(10,40,30,.10),inset 0 1px 0 rgba(255,255,255,.8);padding:4px 14px;margin-bottom:12px}
.brfcard.brfpad{padding:16px}
.brfrow{display:flex;gap:11px;width:100%;text-align:left;border:0;background:none;padding:12px 0;font:inherit;color:inherit;border-bottom:1px solid rgba(120,140,130,.18);align-items:flex-start}.brfrow:last-child{border-bottom:0}
.brfrow.done:not(.new){opacity:.72}
.brfav{width:42px;height:42px;border-radius:50%;flex:none;display:grid;place-items:center;color:#fff;font-weight:800;font-size:15px}
.brft{flex:1;min-width:0;display:block}.brff{display:flex;justify-content:space-between;gap:8px}.brff b{font-size:15.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.brff small{color:var(--muted);font-size:12.5px;flex:none}
.brfdot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#2F7BEA;margin-right:6px;vertical-align:1px}
.brfs{display:block;font-size:14px;line-height:1.35;color:inherit;opacity:.8;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.brfls{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
.brfl{--c:#7A8590;display:inline-block;font-size:11.5px;font-weight:800;border-radius:999px;padding:2px 9px;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}
.brfl.warn{--c:#B66A0E}.brfl.att{--c:#5A6570}.brfl.unk{--c:#B66A0E;background:#FFF1DC}.brfl.ok{--c:#1F6B47}.brfl.dim{--c:#8A93A0;font-weight:700}
:root[data-bd="dunkel"] .brfl.unk{background:rgba(255,180,80,.16)}
.brftop{display:flex;gap:8px;margin:2px 0 10px}.brftop .brfbtn{flex:1;padding:13px 8px;font-size:15px}.brfbtn.w{background:var(--bd-glass,rgba(255,255,255,.92));color:inherit;box-shadow:0 6px 16px rgba(10,40,30,.08)}
.brfaddr.set b{white-space:normal}.brfaddr.set em{font-style:normal;font-weight:800;font-size:13px;color:var(--bd-acc,#1F6B47);flex:none}.brfl.src{--c:#5A6570}
.brftodo{border-radius:16px;background:rgba(120,140,130,.08);padding:10px 13px;margin:4px 0 10px}.brftodo>b{display:block;font-size:13px;margin:4px 0 4px}.brftodo p{margin:2px 0;font-size:14px;line-height:1.4}
.brfreq{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:14px}.brfreq b{flex:1;font-weight:600}.brfreq small{font-weight:700;font-size:12px}.brfreq.ok small{color:#1F6B47}.brfreq.miss small{color:#B66A0E}.brflegal{display:block;color:var(--muted);font-size:12px;margin-top:2px}
.brfnone,.brfnote{font-size:14.5px;line-height:1.45;color:var(--muted);margin:10px 4px}
.brfbody{padding:14px 16px}.brfmeta{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.brfmeta small{color:var(--muted);font-size:12.5px}
.brfsubj{font-size:18px!important;margin:10px 0 8px!important;line-height:1.3}
.brfsum{border:2px solid color-mix(in srgb,#D9534F 30%,transparent);border-radius:18px;padding:10px 13px;margin:6px 0 10px}.brfsum b{font-size:13px}.brfsum p{margin:4px 0 0;font-size:14.5px;line-height:1.42}.brffacts{font-weight:700}
.brftext{white-space:pre-wrap;font-size:14.5px;line-height:1.5;color:inherit;opacity:.9;overflow-wrap:anywhere;margin:6px 0}.brftext.cut{max-height:260px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 70%,transparent)}
.brflink{border:0;background:none;color:var(--bd-acc,#1F6B47);font:700 14px var(--body,inherit);padding:6px 0}.brflink.danger{color:#B33;display:block;margin:14px auto}
.brfatts{display:grid;gap:8px;margin:10px 0}.brfatt{display:flex;gap:10px;align-items:center;border:0;border-radius:14px;background:rgba(120,140,130,.10);padding:9px 10px;text-align:left;font:inherit;color:inherit}
.brfatt i{font-style:normal;background:#E24C4C;color:#fff;border-radius:8px;padding:6px 6px;font-weight:800;font-size:10.5px;min-width:32px;text-align:center}.brfatt b{display:block;font-size:14px;overflow-wrap:anywhere}.brfatt small{color:var(--muted);font-size:12px}
.brfsaved{display:block;width:100%;border:0;border-radius:14px;background:color-mix(in srgb,#1F6B47 12%,transparent);color:#1F6B47;font:700 14px var(--body,inherit);padding:10px;margin:8px 0;text-align:left}
:root[data-bd="dunkel"] .brfsaved{color:#8FE0B5}
.brfacts{display:flex;gap:8px;margin:12px 0 6px}.brfab{flex:1;text-align:center;border:0;border-radius:18px;padding:10px 4px;font:800 13px var(--body,inherit);color:inherit;background:linear-gradient(165deg,rgba(255,255,255,.95),rgba(220,233,248,.9));box-shadow:0 0 0 1.5px rgba(255,255,255,.9),0 0 0 2.5px #C5D6EC}
.brfab i{display:block;font-style:normal;font-size:21px;margin-bottom:3px}.brfab.g{color:#1F5C3A;background:linear-gradient(165deg,#fff,#D6EEDD);box-shadow:0 0 0 1.5px #fff,0 0 0 2.5px #A9D7B6}.brfab.r{color:#B33}
:root[data-bd="dunkel"] .brfab{background:rgba(255,255,255,.08);box-shadow:0 0 0 1px rgba(255,255,255,.2)}:root[data-bd="dunkel"] .brfab.g{color:#8FE0B5}
.brfh{font-size:12.5px;font-weight:800;letter-spacing:.08em;color:var(--muted);margin:10px 2px 6px}
.brfinp{display:flex;align-items:center;border:2px solid var(--bd-acc,#1F6B47);border-radius:14px;overflow:hidden;background:var(--card,#fff)}
.brfinp input{flex:1;min-width:0;border:0;background:none;font:600 16px var(--body,inherit);padding:11px 12px;color:inherit;outline:none}.brfinp span{padding:11px 10px;background:rgba(120,140,130,.12);font-weight:700;color:var(--muted);font-size:15px}
.brfst{display:block;margin:6px 2px 0;font-weight:700;color:var(--muted)}.brfst.ok{color:#1F6B47}.brfst.no{color:#B33}.brfrule{font-size:13px;color:var(--muted);margin:6px 2px;line-height:1.4}
.brfme{text-align:center}.brfbig{display:block;font-size:19px;overflow-wrap:anywhere;margin:4px 0 12px}.brfrowb{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}
.brfqrc{text-align:center}.brfqrc .brfh{text-align:left}.brfqr{width:200px;height:200px;display:block;margin:6px auto;border-radius:14px}
.brfsv,.brfnf{padding:2px 2px 8px}
.brfopt{display:flex;align-items:center;gap:11px;width:100%;border:0;border-radius:16px;padding:10px 12px;margin-bottom:8px;background:var(--card,#fff);font:700 15px var(--body,inherit);color:inherit;text-align:left;box-shadow:0 1px 0 rgba(0,0,0,.04)}
.brfopt span:not([class]){flex:1}.brfopt small{color:var(--bd-acc,#1F6B47);font-weight:700;font-size:12.5px}.brfopt.sel{outline:3px solid var(--bd-acc,#1F6B47)}
.brfopt .brfplus{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:rgba(120,140,130,.13);font-size:17px}.brfopt .brfplus.new{background:color-mix(in srgb,#1F6B47 16%,transparent);color:#1F6B47;font-weight:800}
.brffd{width:22px;height:22px;border-radius:7px;flex:none;display:inline-block}
.brfgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 8px}.brfmini{display:flex;align-items:center;gap:8px;border:0;border-radius:14px;padding:8px;background:var(--card,#fff);font:600 13px var(--body,inherit);color:inherit;text-align:left}
.brftg{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:var(--card,#fff);margin-bottom:8px;font-size:14px;font-weight:600}.brftg span{flex:1}
.brftg input{position:absolute;opacity:0;width:1px;height:1px}.brftg i{width:44px;height:26px;border-radius:999px;background:#C9D1CC;position:relative;flex:none;transition:background .15s}
.brftg i:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .15s}.brftg input:checked+i{background:var(--bd-acc,#1F6B47)}.brftg input:checked+i:after{transform:translateX(18px)}
.brfcols{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}.brfcol{width:32px;height:32px;border-radius:50%;border:0}.brfcol.on{outline:3px solid var(--ink,#14181F);outline-offset:2px}
.brfics{display:flex;gap:6px;flex-wrap:wrap}.brfic{width:42px;height:42px;border-radius:13px;border:0;background:var(--card,#fff);display:grid;place-items:center;color:inherit}.brfic.on{outline:3px solid var(--bd-acc,#1F6B47)}.brfic svg{width:22px;height:22px}.brfic{color:var(--ink,#14181F)}
.brf2{display:grid;grid-template-columns:1.3fr 1fr;gap:8px}
`);
