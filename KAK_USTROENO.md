# Butler Docs — как устроено приложение

Для владельца, Александра Адольфовича Шеффинга. Здесь описано, из каких частей состоит приложение, в каком порядке оно запускается и где в коде лежит каждый экран. Версия описания: v169.

## 1. Из чего состоит приложение

| Часть | Где лежит | Что делает |
|---|---|---|
| Страница | `index.html` | Открывается в Safari или с иконки на iPhone. Подключает `app.css` и `app.js`. |
| Внешний вид | `app.css` + стили внутри модулей (`Hooks.css(...)`) | Цвета, стекло, шрифты. |
| Программа | `app.js` (≈ 8 МБ) | **Собранный файл.** Руками его не правят: он склеивается из `src/` командой `node build.js`. |
| Ядро | `src/00-core.js` | Основа от Butler: данные, экраны, вход, сканер, документы. Код сжат и плохо читается. |
| Модули | `src/modules/**` (≈ 165 файлов) | Всё, что сделано для Butler Docs. Каждый модуль меняет или добавляет одну часть. |
| Порядок модулей | `src/order.txt` | Сверху вниз: в этом порядке модули попадают в `app.js`. Порядок важен. |
| Конец | `src/99-end.js` | Последняя строка: первый показ экрана. |
| Языки | `src/modules/i18n/*.js`, `tools/i18n*` | Переводы (de, en, ru, tr, uk, pl, fr, es и др.). |
| Офлайн | `sw.js`, `manifest.webmanifest`, `icons/` | Работа без интернета и иконка на главном экране. |
| Сервер почты и ИИ | `server/briefe-worker.js`, `server/wrangler.toml` | Cloudflare Worker «butler-briefe» на butlerx.de: принимает письма, QR-загрузки, ИИ (`/api/ai`) и распознавание речи (`/api/stt`). |
| Проверки | `tests/smoke.js`, `tests/bump.js`, `tests/overlap.js` | 765 автоматических проверок, номер версии, проверка порядка модулей. |
| Для App Store (на будущее) | `native/` | Заготовка нативного приложения (Capacitor, чтение чипа NFC). |

## 2. Как запускается приложение, шаг за шагом

1. **iPhone открывает `index.html`.** Строгие правила безопасности (CSP) разрешают загружать код только с вашего же адреса.
2. **Загружается `app.js`.** Сначала ядро (`00-core.js`), потом все модули по `order.txt`. Модули не запускаются сами по себе: они «подключаются» к ядру через `Hooks` (`src/modules/hooks/registry.js`):
   - `Hooks.on('screen', …)`: поменять или добавить экран;
   - `Hooks.on('render', …)`: что-то сделать после показа экрана;
   - `Hooks.act('имя', …)`: что делает кнопка с `data-act="имя"`;
   - `Hooks.css('имя', '…')`: стили модуля.
3. **Спокойный старт** (`docs/start-ruhig.js`): экран невидим, пока iPhone не сообщит верхний край и не загрузит шрифты (не дольше 0,7 с). Поэтому при запуске ничего не прыгает.
4. **Чтение данных.** Все данные лежат в одном объекте `g` и сохраняются функцией `$()` в браузерную базу с приставкой `bdocs:`. Если включена «Усиленная защита», они хранятся зашифрованными.
5. **Вход** (`signin/*`, `compact-login-face-id.js`): код или Face ID. В `g.pw` хранится отпечаток пароля входа, это имя больше ни для чего не используется.
6. **Первый запуск:** выбор языка (`languages-start.js`), пароль для резервной копии (`sicherung.js`), «Перенести со старого телефона» (`move-phone.js`).
7. **Показ экрана.** Функция `v()` рисует экран, имя которого лежит в `m.route`. Переход на другой экран: `R('имя')`. Кнопка «назад» берёт предыдущий экран из `m.hist`.

## 3. Экраны: от первого до последнего

### Нижняя панель
Start · Dokumente · кнопка **B** (Butler) · Fristen · Mehr (`home/bottom-bar-and-layout.js`, `docs/nav-edit.js`).

### Start — `route: home`
- Приветствие, «Neue Mappe», карточка **«Butler rät»** (сроки и подсказки, `start-kreise.js`, `mappe-sache.js`), «Eingang», «Notfall».
- «Ihre Bereiche»: 8 стеклянных папок (`glas-start.js`).

### Dokumente — `route: archive`
- Поиск по названию и тексту, сканер (`scanner/scanner.js`, `scan-glas.js`).
- Ряд «Ihre Bereiche»: первая плитка «Meine Mappen», за ней **все 14 разделов** (`glas-kompakt.js`, `glas-start.js`).
- Быстрые кнопки: Brief · Mappen · Frist · Notiz · **Formular**.
- «Zuletzt hinzugefügt».
- Раздел (`route: zla`, `zentrale.js`): 14 разделов жизни, документы по видам.
- Документ (`route: bdoc`): просмотр, «Butler hat gelesen», страницы (`seiten.js`), просмотр во весь экран.

### Fristen — `route: dsrok`
Все сроки, светофор (`fristen-ampel.js`, `eingang-fristen.js`), календарь (`calendar/personal-calendar.js`, `kalender-nz.js`).

### Mehr — `route: dall`
«Alle Bereiche» (`bereiche.js`, `mehr-glas.js`): Kalender, Aufgaben, Lebensbuch, Tresor, Notizen, Kontakte, Mappen, Profil, Reisen, **Passwörter**, Familien-Dokumente.

### Post — `route: post` (`docs/briefe.js`)
- Своя почта `имя@butlerx.de`: письма приходят на сервер и шифруются для вашего телефона.
- Вкладки Eingang / Gesendet / Entwürfe / Archiv, поиск, выбор нескольких, свайп.
- Письмо (`brfo`): «Kurz gesagt», умные кнопки (оплатить, GiroCode, позвонить, записать срок), перевод, чтение вслух, PDF и печать, «Später».
- **«Butler prüft»** и **«In Mappe ablegen»** (`mappe-sache.js`).

### Meine Mappen — `route: mpx / mpxd` (`mappen.js`, `mappe-sache.js`)
- Папка на одно дело.
- Вкладки «Was ich brauche» (ссылки на документы) и «Schriftverkehr» (письма только этой папки).
- Карточка Butler: срок, что есть, чего нет.
- «Sache abschließen»: важное сохраняется, остальное удаляется.

### Formular — `route: ff / ffl` (`formular.js`)
Фото или PDF бланка → Butler-KI находит поля → заполнение поле за полем с объяснением и предупреждениями → подпись пальцем → PDF / печать / в документы.

### Passwörter — `route: pwx / pwxe` (`passwoerter.js`)
- Свой код или Face ID при каждом открытии.
- Шифрование AES-256-GCM, данные в `g.pwbox`.
- Закрывается само: через 2 минуты, при уходе с экрана, когда приложение уходит в фон.

### Sicherheit — `route: bsxs` (`sicherheit.js`)
Face ID, «Усиленная защита» с ключом восстановления, журнал, строка «Passwörter».

### Butler (кнопка B) — `butler-stimme.js`, `stimme-gespraech.js`, `stimme-whisper.js`, `ki-test.js`, `mappe-sache.js`
- **Голос.** Butler записывает фразу, отправляет на сервер (`/api/stt`, Whisper) и получает текст. Язык определяется сам (AUTO).
- **Простые команды без ИИ:** «öffne Versicherungen», «Kontakte», «zurück», «rückgängig», «was steht heute an», «merk dir …», «Formular ausfüllen».
- **Поиск сначала в ваших документах.** Если подходит несколько, Butler показывает кнопки и запоминает выбор (`g.bxMem`).
- **Остальное решает ИИ** (`/api/ai`, Llama 4 Scout, 150 запросов в день на адрес). Он сам вызывает инструменты: open_place, open_document, add_task, email_compose, letter_save и др.

## 4. Где лежат данные (объект `g`)

| Ключ | Что внутри |
|---|---|
| `g.arc` | документы (`Ke().items`) и папки |
| `g.tasks`, `g.cal…` | задачи, календарь |
| `g.contacts` | контакты |
| `g.brf` | почта: адрес, токен, ключ, письма |
| `g.mpx` | Mappen |
| `g.ff` | заполненные формуляры |
| `g.pwbox` | ящик паролей (только зашифрованный) |
| `g.bxMem` | что Butler запомнил |
| `g.sec` | Face ID, защита |
| `g.me` | ваш профиль |

## 5. Как вносить изменения

```bash
node tests/bump.js           # следующий номер версии
node build.js                # склеить src → app.js
node --check app.js          # проверка, что код целый
node tools/i18n-extract.js   # найти новые тексты для переводов
node tools/i18n-build.js tr pl fr es uk
timeout 595 node tests/smoke.js   # 765 проверок (≈ 7 минут)
git add -A && git commit -m "vNNN: …" && git push origin glas/v118 && git push origin glas/v118:main
```

Правила:
- `app.js` руками не править, только `src/`.
- Новый модуль нужно вписать в конец `src/order.txt`.
- Модули видят функции ядра напрямую. Короткие имена вроде `g`, `m`, `R`, `v`, `$`, `H`, `T`, `i`, `V` заняты, их нельзя использовать для своих переменных.
- Сервер обновляется отдельно: содержимое `server/briefe-worker.js` вставить в Cloudflare → Workers → butler-briefe → «Code bearbeiten» → «Bereitstellen».

## 6. Сервер (Cloudflare, butlerx.de)

- **Email Routing** передаёт письма `…@butlerx.de` в Worker. Worker шифрует их ключом вашего телефона и хранит в KV `BOX` не дольше 30 дней.
- `/u/<код>`: страница QR-загрузки, через неё другие могут прислать вам документ.
- `/api/ai`: ИИ, `/api/stt`: распознавание речи. Обоим нужна привязка Workers AI `AI`.
- Секрет `REG_CODE` (код для новых адресов) хранится только в Cloudflare и в чат не пересылается.
