/* v187: i18n/back.js – every module text as [en, ru, de]. Butler stores some texts once (tasks, calendar entries, history);
   src/modules/docs/namen.js finds such a stored text here and shows it in the present language. Run after i18n-extract.js. */
const fs=require('fs'),path=require('path'),S=require('./i18n-strings.json');const L=[];
for(const en in S){const{ru,de}=S[en];if(en.length<4&&de.length<4||en.length>140)continue;if(!/\p{L}{3}/u.test(de))continue;L.push([en,ru,de])}
fs.writeFileSync(path.join(__dirname,'..','src','modules','i18n','back.js'),`/* tools/i18n-back.js – do not edit by hand */\nwindow.I18N_BK=${JSON.stringify(L)};\n`);console.log('back',L.length);
