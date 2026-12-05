// v104 – Butler-Knopf: goldenes «B» mit Schallwellen (Monogramm + Stimme)
const BKN_SVG="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><text x="3.4" y="17.6" font-family="Georgia,\'Times New Roman\',serif" font-size="15" fill="#E0C27A">B</text><path d="M15.5 9q2 3 0 6M18.5 7q3.6 5 0 10" stroke="#E0C27A" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>');
Hooks.css('docs-butler-knopf',`.bdorb .bdob,.bnorb .bdob{position:relative;background:radial-gradient(circle at 34% 28%,#2F6B49 0%,#1E3A2B 70%)!important;border:2px solid #C9A452;box-sizing:border-box;box-shadow:0 0 0 4px color-mix(in srgb,var(--bg,#fff) 90%,transparent),0 8px 22px rgba(30,58,43,.38),inset 0 0 0 3px #1E3A2B,inset 0 0 0 4px rgba(201,164,82,.35)!important}
.bdorb .bdob::after,.bnorb .bdob::after{content:""!important;position:absolute;inset:0;background:url("${BKN_SVG}") center/62% no-repeat;text-shadow:none}
:root[data-bd="dunkel"] .bdorb .bdob{box-shadow:0 0 0 4px rgba(8,18,22,.9),0 0 26px rgba(201,164,82,.28),inset 0 0 0 3px #1E3A2B,inset 0 0 0 4px rgba(201,164,82,.35)!important}
.bdorb .bdob::before{content:"";position:absolute;inset:-2px;border-radius:50%;border:1.5px solid rgba(201,164,82,.55);opacity:0;pointer-events:none}
.bdorb.on .bdob::before{animation:bkn7wave 2.2s ease-out infinite}
@keyframes bkn7wave{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.35);opacity:0}}
@media (prefers-reduced-motion:reduce){.bdorb.on .bdob::before{animation:none}}`);
