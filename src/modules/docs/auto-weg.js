// v193 – Fahrt-Rechner für «Mein Auto»: Orte, Straßennetz (km gerundet) und Maut. Rechnet ohne Internet; nur ein Ort,
// der hier fehlt, wird bei OpenStreetMap gesucht (Schalter «Adressen» in der Sicherheit gilt).
// Preise: Stand 29.12.2026 (ASFINAG 2027, DARS, HAC, ADAC u. a.) – überall als «ungefähr» gezeigt. Länder ohne geprüften Preis stehen in MKW_ASK.
// Ort: Name|русский|Breite,Länge|Land|weitere Namen
const MKW_N = `Berlin|Берлин|52.52,13.4|DE
Hamburg|Гамбург|53.55,10|DE
Bremen|Бремен|53.08,8.8|DE
Hannover|Ганновер|52.37,9.73|DE|Hanover
Köln|Кёльн|50.94,6.96|DE|Cologne,Koeln,Кельн
Düsseldorf|Дюссельдорф|51.23,6.78|DE|Duesseldorf
Dortmund|Дортмунд|51.51,7.47|DE
Frankfurt|Франкфурт|50.11,8.68|DE|Frankfurt am Main,Франкфурт-на-Майне
Stuttgart|Штутгарт|48.78,9.18|DE
Karlsruhe|Карлсруэ|49.01,8.4|DE
München|Мюнхен|48.14,11.58|DE|Munich,Muenchen,Münih
Nürnberg|Нюрнберг|49.45,11.08|DE|Nuremberg,Nuernberg
Leipzig|Лейпциг|51.34,12.37|DE
Dresden|Дрезден|51.05,13.74|DE
Kassel|Кассель|51.31,9.49|DE
Erfurt|Эрфурт|50.98,11.03|DE
Würzburg|Вюрцбург|49.79,9.95|DE|Wuerzburg
Aschaffenburg|Ашаффенбург|49.97,9.15|DE
Ulm|Ульм|48.4,9.99|DE
Freiburg|Фрайбург|47.99,7.85|DE
Saarbrücken|Саарбрюккен|49.23,7|DE
Mannheim|Мангейм|49.49,8.47|DE|Маннгейм
Regensburg|Регенсбург|49.02,12.1|DE
Passau|Пассау|48.57,13.45|DE
Rostock|Росток|54.09,12.1|DE
Kiel|Киль|54.32,10.13|DE
Augsburg|Аугсбург|48.37,10.9|DE
Magdeburg|Магдебург|52.12,11.63|DE
Mainz|Майнц|50,8.27|DE
Flensburg|Фленсбург|54.78,9.44|DE
Aachen|Ахен|50.78,6.08|DE
Bielefeld|Билефельд|52.02,8.53|DE
Münster|Мюнстер|51.96,7.63|DE
Salzburg|Зальцбург|47.8,13.04|AT
Linz|Линц|48.3,14.29|AT
Wien|Вена|48.21,16.37|AT|Vienna,Viyana,Wiedeń,Vienne,Viena,Відень,Beč
Graz|Грац|47.07,15.44|AT
Klagenfurt|Клагенфурт|46.62,14.31|AT
Villach|Филлах|46.61,13.86|AT
Innsbruck|Инсбрук|47.27,11.4|AT
Bregenz|Брегенц|47.5,9.75|AT
Basel|Базель|47.56,7.59|CH
Zürich|Цюрих|47.38,8.54|CH|Zurich
Bern|Берн|46.95,7.45|CH
Genf|Женева|46.2,6.14|CH|Genève,Geneva
Lugano|Лугано|46,8.95|CH
Bolzano|Больцано|46.5,11.35|IT|Bozen
Verona|Верона|45.44,10.99|IT
Milano|Милан|45.46,9.19|IT|Mailand,Milan
Torino|Турин|45.07,7.69|IT|Turin
Genova|Генуя|44.41,8.93|IT|Genua,Genoa
Venezia|Венеция|45.44,12.33|IT|Venedig,Venice,Mestre
Udine|Удине|46.07,13.24|IT
Trieste|Триест|45.65,13.77|IT|Triest,Trst
Bologna|Болонья|44.49,11.34|IT
Firenze|Флоренция|43.77,11.26|IT|Florenz,Florence
Roma|Рим|41.9,12.5|IT|Rom,Rome,Rzym
Napoli|Неаполь|40.85,14.27|IT|Neapel,Naples
Bari|Бари|41.12,16.87|IT
Ljubljana|Любляна|46.05,14.51|SI|Laibach
Maribor|Марибор|46.55,15.65|SI
Zagreb|Загреб|45.81,15.98|HR|Agram
Rijeka|Риека|45.33,14.44|HR
Pula|Пула|44.87,13.85|HR
Zadar|Задар|44.12,15.24|HR
Split|Сплит|43.51,16.44|HR
Dubrovnik|Дубровник|42.65,18.09|HR
Osijek|Осиек|45.55,18.69|HR
Sarajevo|Сараево|43.86,18.41|BA
Banja Luka|Баня-Лука|44.77,17.19|BA
Beograd|Белград|44.79,20.45|RS|Belgrad,Belgrade,Београд
Novi Sad|Нови-Сад|45.25,19.85|RS
Niš|Ниш|43.32,21.9|RS|Nis,Nisch
Podgorica|Подгорица|42.43,19.26|ME
Skopje|Скопье|42,21.43|MK|Üsküp
Prishtina|Приштина|42.66,21.17|XK|Pristina,Priština
Tirana|Тирана|41.33,19.82|AL
Thessaloniki|Салоники|40.64,22.94|GR|Selanik
Athen|Афины|37.98,23.73|GR|Athens,Atina,Ateny
Sofia|София|42.7,23.32|BG|Sofya
Plovdiv|Пловдив|42.14,24.75|BG|Filibe
Burgas|Бургас|42.5,27.47|BG
Varna|Варна|43.21,27.91|BG
Edirne|Эдирне|41.68,26.56|TR
Istanbul|Стамбул|41.01,28.98|TR|İstanbul
Arad|Арад|46.19,21.31|RO
Timișoara|Тимишоара|45.76,21.23|RO|Timisoara,Temeswar
Cluj-Napoca|Клуж-Напока|46.77,23.6|RO|Cluj,Klausenburg
Sibiu|Сибиу|45.8,24.15|RO|Hermannstadt
București|Бухарест|44.43,26.1|RO|Bukarest,Bucharest,Bucuresti,Bükreş
Iași|Яссы|47.16,27.59|RO|Iasi
Oradea|Орадя|47.05,21.92|RO
Budapest|Будапешт|47.5,19.04|HU|Budapeszt,Budapeşte
Győr|Дьёр|47.69,17.63|HU|Györ,Gyor
Szeged|Сегед|46.25,20.15|HU
Debrecen|Дебрецен|47.53,21.63|HU
Bratislava|Братислава|48.15,17.11|SK|Pressburg
Košice|Кошице|48.72,21.26|SK|Kosice,Kaschau
Žilina|Жилина|49.22,18.74|SK|Zilina
Praha|Прага|50.08,14.44|CZ|Prag,Prague,Prag
Brno|Брно|49.2,16.61|CZ|Brünn
Plzeň|Пльзень|49.75,13.38|CZ|Pilsen,Plzen
Ostrava|Острава|49.83,18.28|CZ
Warszawa|Варшава|52.23,21.01|PL|Warschau,Warsaw,Varşova
Poznań|Познань|52.41,16.93|PL|Posen,Poznan
Wrocław|Вроцлав|51.11,17.03|PL|Breslau,Wroclaw
Kraków|Краков|50.06,19.94|PL|Krakau,Krakow
Katowice|Катовице|50.26,19.02|PL|Kattowitz
Gdańsk|Гданьск|54.35,18.65|PL|Danzig,Gdansk
Szczecin|Щецин|53.43,14.55|PL|Stettin
Łódź|Лодзь|51.76,19.46|PL|Lodz
Lublin|Люблин|51.25,22.57|PL
Rzeszów|Жешув|50.04,22|PL|Rzeszow
Lwiw|Львов|49.84,24.03|UA|Львів,Lviv,Lwów,Lemberg
Uschhorod|Ужгород|48.62,22.29|UA|Uzhhorod
Kyjiw|Киев|50.45,30.52|UA|Київ,Kyiv,Kiew,Kiev
Kaunas|Каунас|54.9,23.9|LT
Vilnius|Вильнюс|54.69,25.28|LT|Wilna
Riga|Рига|56.95,24.11|LV|Rīga
Tallinn|Таллин|59.44,24.75|EE|Таллинн
Amsterdam|Амстердам|52.37,4.9|NL
Rotterdam|Роттердам|51.92,4.48|NL
Bruxelles|Брюссель|50.85,4.35|BE|Brüssel,Brussels,Brussel
Antwerpen|Антверпен|51.22,4.4|BE|Antwerp
Liège|Льеж|50.63,5.57|BE|Lüttich
Luxembourg|Люксембург|49.61,6.13|LU|Luxemburg
Paris|Париж|48.86,2.35|FR|Paryż
Strasbourg|Страсбург|48.57,7.75|FR|Straßburg
Metz|Мец|49.12,6.18|FR
Dijon|Дижон|47.32,5.04|FR
Lyon|Лион|45.76,4.84|FR
Marseille|Марсель|43.3,5.37|FR
Nice|Ницца|43.7,7.27|FR|Nizza
Montpellier|Монпелье|43.61,3.88|FR
Toulouse|Тулуза|43.6,1.44|FR
Bordeaux|Бордо|44.84,-0.58|FR
Nantes|Нант|47.22,-1.55|FR
Lille|Лилль|50.63,3.06|FR
Barcelona|Барселона|41.39,2.17|ES
Valencia|Валенсия|39.47,-0.38|ES
Zaragoza|Сарагоса|41.65,-0.88|ES
Madrid|Мадрид|40.42,-3.7|ES
San Sebastián|Сан-Себастьян|43.32,-1.98|ES|Donostia
Sevilla|Севилья|37.39,-5.98|ES
Málaga|Малага|36.72,-4.42|ES|Malaga
Lisboa|Лиссабон|38.72,-9.14|PT|Lissabon,Lisbon
Porto|Порту|41.15,-8.61|PT
Kolding|Кольдинг|55.49,9.47|DK
Odense|Оденсе|55.4,10.39|DK
København|Копенгаген|55.68,12.57|DK|Kopenhagen,Copenhagen
Malmö|Мальмё|55.6,13|SE
Göteborg|Гётеборг|57.71,11.97|SE|Gothenburg
Stockholm|Стокгольм|59.33,18.07|SE
Oslo|Осло|59.91,10.75|NO`;
// Straße: A|B|km|Aufteilung nach Ländern (sonst Land von A)|Sondermaut Schlüssel:€
const MKW_E = `Aachen|Köln|70
Köln|Düsseldorf|40
Düsseldorf|Dortmund|70
Köln|Dortmund|95
Dortmund|Münster|70
Dortmund|Bielefeld|110
Bielefeld|Hannover|110
Münster|Bremen|170
Bremen|Hamburg|125
Hamburg|Kiel|97
Hamburg|Flensburg|160
Hamburg|Rostock|185
Hannover|Hamburg|150
Hannover|Bremen|125
Hannover|Magdeburg|148
Magdeburg|Berlin|155
Magdeburg|Leipzig|125
Hannover|Kassel|165
Dortmund|Kassel|165
Kassel|Erfurt|135
Kassel|Frankfurt|193
Kassel|Würzburg|210
Köln|Frankfurt|190
Köln|Mainz|185
Frankfurt|Mainz|43
Frankfurt|Mannheim|82
Mainz|Mannheim|80
Frankfurt|Aschaffenburg|45
Aschaffenburg|Würzburg|78
Würzburg|Nürnberg|110
Würzburg|Stuttgart|155
Würzburg|Ulm|165
Würzburg|Erfurt|190
Nürnberg|Regensburg|110
Regensburg|Passau|120
Regensburg|München|125
Nürnberg|München|170
Nürnberg|Leipzig|280
Nürnberg|Stuttgart|210
Frankfurt|Erfurt|255
Erfurt|Leipzig|145
Erfurt|Dresden|215
Leipzig|Dresden|115
Leipzig|Berlin|190
Dresden|Berlin|195
Berlin|Hamburg|290
Berlin|Rostock|230
Mannheim|Karlsruhe|66
Mannheim|Stuttgart|130
Mannheim|Saarbrücken|130
Karlsruhe|Stuttgart|80
Karlsruhe|Strasbourg|82|DE75,FR7|0
Karlsruhe|Freiburg|137
Strasbourg|Freiburg|85|FR5,DE80|0
Freiburg|Basel|70|DE68,CH2
Stuttgart|Ulm|92
Ulm|Augsburg|80
Augsburg|München|80
Ulm|Bregenz|125|DE118,AT7
Stuttgart|Zürich|225|DE165,CH60
München|Salzburg|145|DE140,AT5
München|Innsbruck|163|DE95,AT68
München|Bregenz|190|DE183,AT7
Passau|Linz|100|DE15,AT85
Regensburg|Plzeň|160|DE85,CZ75
Nürnberg|Plzeň|205|DE130,CZ75
Dresden|Praha|150|DE45,CZ105
Dresden|Wrocław|270|DE105,PL165
Berlin|Szczecin|150|DE130,PL20
Berlin|Poznań|275|DE95,PL180|a2:14
Berlin|Wrocław|345|DE160,PL185
Flensburg|Kolding|85|DE8,DK77
Saarbrücken|Luxembourg|100|DE60,LU40
Saarbrücken|Metz|70|DE5,FR65
Luxembourg|Köln|205|LU35,DE170
Luxembourg|Mainz|220|LU35,DE185
Aachen|Liège|55|DE5,BE50
Düsseldorf|Rotterdam|220|DE70,NL150
Düsseldorf|Amsterdam|230|DE75,NL155
Münster|Amsterdam|240|DE75,NL165
Salzburg|Linz|130
Linz|Wien|185
Linz|Graz|220|AT220|a9:18
Salzburg|Villach|185|AT185|a10:15
Villach|Klagenfurt|40
Klagenfurt|Graz|135
Wien|Graz|195
Villach|Ljubljana|100|AT20,SI80|a11:9
Graz|Maribor|70|AT48,SI22
Villach|Udine|125|AT25,IT100
Innsbruck|Bolzano|120|AT38,IT82|a13:12.5
Innsbruck|Bregenz|200|AT200|s16:13
Salzburg|Innsbruck|185|DE110,AT75
Bregenz|Zürich|125|AT10,CH115
Wien|Bratislava|80|AT68,SK12
Wien|Győr|125|AT70,HU55
Wien|Brno|145|AT75,CZ70
Basel|Zürich|87
Basel|Bern|100
Zürich|Bern|125
Bern|Genf|160
Zürich|Lugano|205
Basel|Lugano|265
Lugano|Milano|78|CH28,IT50
Basel|Dijon|250|CH5,FR245
Genf|Lyon|150|CH5,FR145
Genf|Torino|255|CH5,FR100,IT150|mb:55.5
Strasbourg|Metz|165
Metz|Paris|330
Metz|Luxembourg|65|FR35,LU30|0
Metz|Dijon|265
Strasbourg|Dijon|330
Dijon|Lyon|195
Dijon|Paris|315
Paris|Lyon|465
Lyon|Marseille|315
Lyon|Montpellier|305
Marseille|Nice|205
Marseille|Montpellier|170
Montpellier|Barcelona|345|FR190,ES155
Paris|Lille|225
Paris|Nantes|385
Paris|Bordeaux|585
Nantes|Bordeaux|345
Bordeaux|San Sebastián|235|FR215,ES20
Bordeaux|Toulouse|245
Toulouse|Montpellier|245
Toulouse|Barcelona|395|FR240,ES155
Paris|Bruxelles|310|FR210,BE100
Lille|Bruxelles|115|FR15,BE100|0
Lyon|Torino|310|FR210,IT100|fr:55.5
Nice|Genova|195|FR35,IT160
Barcelona|Valencia|350
Barcelona|Zaragoza|310
Zaragoza|Madrid|315
Zaragoza|San Sebastián|270
San Sebastián|Madrid|450
Madrid|Valencia|355
Madrid|Sevilla|530
Madrid|Málaga|530
Valencia|Málaga|620
Madrid|Lisboa|625|ES400,PT225
San Sebastián|Porto|745|ES580,PT165
Porto|Lisboa|315
Liège|Bruxelles|98
Liège|Luxembourg|165|BE140,LU25
Bruxelles|Antwerpen|45
Antwerpen|Rotterdam|100|BE35,NL65
Rotterdam|Amsterdam|78
Bolzano|Verona|155
Verona|Milano|160
Verona|Venezia|120
Verona|Bologna|145
Venezia|Bologna|155
Venezia|Udine|125
Venezia|Trieste|160
Udine|Trieste|75
Milano|Torino|142
Milano|Genova|145
Torino|Genova|170
Milano|Bologna|215
Bologna|Firenze|105
Firenze|Roma|275
Genova|Firenze|230
Roma|Napoli|225
Napoli|Bari|265
Bologna|Bari|670
Trieste|Ljubljana|95|IT15,SI80
Trieste|Rijeka|75|IT15,SI30,HR30|0
Trieste|Pula|120|IT15,SI30,HR75|hr:7.4
Ljubljana|Zagreb|140|SI115,HR25|hr:1
Ljubljana|Maribor|130
Ljubljana|Rijeka|115|SI85,HR30
Maribor|Zagreb|115|SI50,HR65|hr:7
Zagreb|Rijeka|165|HR165|hr:10.1
Rijeka|Pula|105|HR105|hr:8
Zagreb|Zadar|285|HR285|hr:17.6
Rijeka|Zadar|290|HR290|hr:18.7
Zadar|Split|160|HR160|hr:8.8
Split|Dubrovnik|230|HR230|hr:7.4
Zagreb|Osijek|285|HR285|hr:18
Zagreb|Beograd|395|HR275,RS120|hr:18,rs:4.5
Zagreb|Banja Luka|190|HR130,BA60|hr:9
Zagreb|Budapest|345|HR100,HU245|hr:6.5
Banja Luka|Sarajevo|240
Osijek|Sarajevo|240|HR60,BA180
Split|Sarajevo|250|HR70,BA180
Dubrovnik|Podgorica|150|HR40,ME110
Sarajevo|Podgorica|230|BA110,ME120
Podgorica|Tirana|165|ME25,AL140
Beograd|Novi Sad|95|RS95|rs:3
Novi Sad|Szeged|130|RS115,HU15|rs:4.5
Beograd|Niš|240|RS240|rs:10
Beograd|Sarajevo|300|RS170,BA130
Beograd|Timișoara|155|RS95,RO60
Niš|Sofia|165|RS105,BG60|rs:5.5
Niš|Skopje|215|RS165,MK50|rs:8
Niš|Prishtina|130|RS80,XK50
Skopje|Prishtina|90|MK25,XK65
Skopje|Tirana|290|MK170,AL120
Skopje|Thessaloniki|235|MK165,GR70
Thessaloniki|Athen|500
Thessaloniki|Edirne|420|GR410,TR10
Sofia|Thessaloniki|295|BG185,GR110
Sofia|Plovdiv|145
Plovdiv|Edirne|175|BG155,TR20
Plovdiv|Burgas|255
Burgas|Varna|130
Edirne|Istanbul|240
Sofia|București|385|BG315,RO70
Varna|București|270|BG200,RO70
Győr|Budapest|125
Bratislava|Győr|75|SK20,HU55
Budapest|Szeged|175
Budapest|Debrecen|230
Budapest|Košice|265|HU245,SK20
Szeged|Arad|105|HU50,RO55
Arad|Timișoara|55
Arad|Sibiu|275
Sibiu|București|280
Debrecen|Oradea|70|HU55,RO15
Oradea|Cluj-Napoca|155
Cluj-Napoca|Sibiu|175
Cluj-Napoca|Iași|390
București|Iași|390
Debrecen|Uschhorod|140|HU115,UA25
Košice|Uschhorod|100|SK95,UA5
Bratislava|Žilina|200
Bratislava|Brno|130|SK70,CZ60
Žilina|Košice|260
Žilina|Ostrava|110|SK45,CZ65
Žilina|Katowice|165|SK60,PL105
Plzeň|Praha|92
Praha|Brno|205
Praha|Linz|240|CZ195,AT45
Praha|Wrocław|280|CZ160,PL120
Brno|Ostrava|170
Ostrava|Katowice|90|CZ20,PL70
Poznań|Łódź|215|PL215|a2:19
Łódź|Warszawa|135
Wrocław|Katowice|195
Wrocław|Poznań|185
Wrocław|Łódź|215
Katowice|Kraków|80|PL80|a4:8.5
Katowice|Łódź|205
Kraków|Rzeszów|165
Rzeszów|Lwiw|170|PL95,UA75
Szczecin|Gdańsk|360
Szczecin|Poznań|265
Gdańsk|Łódź|340|PL340|a1:7
Gdańsk|Warszawa|340
Warszawa|Kraków|295
Warszawa|Lublin|175
Lublin|Rzeszów|170
Lublin|Lwiw|215|PL130,UA85
Lwiw|Kyjiw|540
Uschhorod|Lwiw|270
Warszawa|Kaunas|400|PL290,LT110
Kaunas|Vilnius|103
Kaunas|Riga|270|LT160,LV110
Riga|Tallinn|310|LV115,EE195
Kolding|Odense|70
Odense|København|165|DK165|sb:31.5
København|Malmö|42|DK17,SE25|oe:63
Malmö|Göteborg|275
Malmö|Stockholm|615
Göteborg|Stockholm|470
Göteborg|Oslo|295|SE180,NO115`;
/* Vignetten: Land → [gültig Tage, €] …, Seite */
const MKW_V = { AT: [[[10, 13], [61, 32.6], [365, 108.9]], 'asfinag.at'], CH: [[[365, 43]], 'via.admin.ch'], SI: [[[7, 16], [30, 32], [365, 117.5]], 'evinjeta.dars.si'], CZ: [[[10, 12.5], [30, 20], [365, 106]], 'edalnice.cz'], SK: [[[10, 10.8], [30, 17.1], [365, 90]], 'eznamka.sk'], HU: [[[10, 19], [30, 31]], 'ematrica.nemzetiutdij.hu'], RO: [[[10, 8]], 'roviniete.ro'], BG: [[[7, 10]], 'bgtoll.bg'] };
const MKW_KM = { FR: [.09, 'autoroutes.fr'], IT: [.083, 'autostrade.it'] };
/* Sondermaut: Land, Name, Seite */
const MKW_X = { a9: 'AT|A9 Pyhrn|asfinag.at', a10: 'AT|A10 Tauern|asfinag.at', a11: 'AT|A11 Karawanken|asfinag.at', a13: 'AT|A13 Brenner|asfinag.at', s16: 'AT|S16 Arlberg|asfinag.at', mb: 'FR|Mont Blanc|tunnelmb.net', fr: 'FR|Fréjus|sftrf.fr', hr: 'HR||hac.hr', rs: 'RS||putevi-srbije.rs', a1: 'PL|A1|a1.com.pl', a2: 'PL|A2|autostrada-a2.pl', a4: 'PL|A4|autostrada-a4.com.pl', sb: 'DK|Storebælt|storebaelt.dk', oe: 'DK|Øresund|oresundsbron.com' };
const MKW_ASK = ['ES', 'PT', 'GR', 'BA', 'MK', 'AL', 'ME', 'TR', 'XK', 'NO', 'SE', 'BE'];
let mkwG = null;
const mkwLow = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/ı/g, 'i').replace(/[^a-zа-яіїєґ0-9]+/g, ' ').trim();
function mkwNet() {
  if (mkwG) return mkwG; const N = {}, IX = {};
  MKW_N.split('\n').forEach(l => { const [n, ru, c, cc, al] = l.split('|'), [la, lo] = c.split(',').map(Number); N[n] = { n, ru, la, lo, cc, e: [] }; [n, ru, ...(al || '').split(',')].forEach(x => { const k = mkwLow(x); if (k) IX[k] = n; }); });
  MKW_E.split('\n').forEach(l => { const [a, b, km, sp, x] = l.split('|'); if (!N[a] || !N[b]) { Hooks.err('mkwnet', new Error(l)); return; }
    const cc = sp ? sp.split(',').map(z => [z.slice(0, 2), +z.slice(2)]) : [[N[a].cc, +km]], t = x === '0' ? { free: 1 } : { x: x ? x.split(',').map(z => { const p = z.split(':'); return [p[0], +p[1]]; }) : [] };
    N[a].e.push([b, +km, cc, t]); N[b].e.push([a, +km, cc, t]); });
  return mkwG = { N, IX };
}
const mkwAir = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.lo - a.lo) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const mkwNames = () => { const ru = g.lang === 'ru'; return Object.values(mkwNet().N).map(x => ru ? x.ru : x.n).sort((a, b) => a.localeCompare(b, he())); };
/* a place: from the list, otherwise from OpenStreetMap */
async function mkwPlace(q) {
  const { N, IX } = mkwNet(), k = mkwLow(q); if (!k) return null; if (IX[k]) return N[IX[k]];
  const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&q=${encodeURIComponent(q)}`); if (!r.ok) throw new Error('geo ' + r.status);
  const j = (await r.json())[0]; if (!j) return null; return { n: q, la: +j.lat, lo: +j.lon, cc: String((j.address || {}).country_code || '').toUpperCase(), x: 1 };
}
/* the way: list of [km, [[cc, km]…], {x, free}] */
function mkwWay(A, B) {
  const { N } = mkwNet(), E = { };
  const near = p => { if (!p.x) return [[p.n, 0, []]]; const L = Object.values(N).map(z => [z.n, Math.round(mkwAir(p, z) * 1.28), z.cc]).sort((a, b) => a[1] - b[1]); const own = L.filter(z => z[2] === p.cc).slice(0, 4), any = L.slice(0, 2); return [...new Map([...own, ...any].map(z => [z[0], z])).values()].filter(z => z[1] < 900).map(z => [z[0], z[1], z[1] ? [[p.cc || z[2], z[1]]] : []]); };
  const S = near(A), T2 = new Map(near(B).map(z => [z[0], z])), D = {}, P = {}, Q = new Set();
  S.forEach(([n, km, cc]) => { D[n] = km; P[n] = [null, [km, cc, {}]]; Q.add(n); });
  while (Q.size) { let u = null; Q.forEach(z => { if (u === null || D[z] < D[u]) u = z; }); Q.delete(u); if (E[u]) continue; E[u] = 1; for (const [w, km, cc, t] of N[u].e) if (!(w in D) || D[u] + km < D[w]) { D[w] = D[u] + km; P[w] = [u, [km, cc, t]]; Q.add(w); } }
  let best = null; T2.forEach(([n, km, cc]) => { if (n in D && (!best || D[n] + km < best.km)) best = { km: D[n] + km, n, last: [km, cc, {}] }; });
  const air = mkwAir(A, B); if ((A.x || B.x) && air < 260 && (!best || air * 1.28 < best.km)) { const km = Math.round(air * 1.28), cc = A.cc === B.cc ? [[A.cc, km]] : [[A.cc, km / 2], [B.cc, km / 2]]; return { km, L: [[km, cc, {}]], via: [] }; }
  if (!best) return null; const L = [best.last], via = []; let u = best.n; while (u) { via.unshift(u); L.unshift(P[u][1]); u = P[u][0]; } return { km: Math.round(best.km), L: L.filter(z => z[0]), via };
}
const mkwCC = cc => { try { return new Intl.DisplayNames([he()], { type: 'region' }).of(cc) || cc; } catch { return cc; } };
/* tolls for the way: rows {cc, k:'v'|'km'|'x', n, eur, url}; ask = countries where we only say «please check» */
function mkwToll(W, rt, days) {
  const C = {}, F = {}, X = {}, R2 = []; W.L.forEach(([, cc, t]) => { cc.forEach(([c, km]) => { C[c] = (C[c] || 0) + km; if (!t.free) F[c] = (F[c] || 0) + km; }); (t.x || []).forEach(([k, e]) => { X[k] = (X[k] || 0) + e; }); });
  const d = rt ? Math.max(1, days || 1) : 1;
  for (const c in C) { const V2 = MKW_V[c]; if (V2 && C[c] > 15) { const one = V2[0].filter(z => z[0] >= d).sort((a, b) => a[1] - b[1])[0], two = V2[0][0], o = one && (!rt || one[1] <= two[1] * 2) ? { eur: one[1], nd: one[0], n: 1 } : { eur: two[1] * 2, nd: two[0], n: 2 }; R2.push({ cc: c, k: 'v', nd: o.nd, n: o.n, eur: o.eur, url: V2[1] }); } }
  for (const c in F) if (MKW_KM[c] && F[c] > 20) R2.push({ cc: c, k: 'km', eur: Math.round(F[c] * MKW_KM[c][0] * (rt ? 2 : 1)), url: MKW_KM[c][1] });
  const G2 = {}; for (const k in X) { const [cc, nm, url] = MKW_X[k].split('|'); const q = cc + nm; G2[q] = G2[q] || { cc, k: 'x', nm, eur: 0, url }; G2[q].eur += X[k] * (rt ? 2 : 1); }
  R2.push(...Object.values(G2)); return { rows: R2, sum: R2.reduce((s, r) => s + r.eur, 0), ask: MKW_ASK.filter(c => C[c] > 15), C };
}
