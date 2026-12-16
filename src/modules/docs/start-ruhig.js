/* v165: also waits for the fonts (max 0.7 s). v164: a calm start – the app shows itself only once the screen has settled.
   On iPhone (home-screen app) the safe-area at the top is sometimes reported a moment late, so the first picture is drawn
   a few points too high and then jumps down. We keep the page invisible for that moment (at most 0.6 s) and fade it in. */
(()=>{const H=document.documentElement;if(H.classList.contains('bxrdy'))return;H.classList.add('bxboot');
 const pr=document.createElement('div');pr.style.cssText='position:fixed;top:0;left:0;width:1px;height:0;padding-top:env(safe-area-inset-top,0px);pointer-events:none;visibility:hidden';
 const show=()=>{H.classList.remove('bxboot');H.classList.add('bxrdy');try{pr.remove()}catch{}};
 const go=()=>{try{document.body.appendChild(pr)}catch{return show()}let last=-1,same=0,fr=!document.fonts;const t0=performance.now();try{document.fonts.ready.then(()=>{fr=!0})}catch{fr=!0}
  const tick=()=>{const v2=pr.offsetHeight+'|'+innerHeight+'|'+innerWidth;if(v2===last)same++;else{same=0;last=v2}
   if((same>=5&&fr&&performance.now()-t0>120)||performance.now()-t0>700)return show();requestAnimationFrame(tick)};requestAnimationFrame(tick)};
 if(document.body)setTimeout(go,0);else addEventListener('DOMContentLoaded',go)})();
Hooks.css('docs-start-ruhig','html.bxboot body{opacity:0}html.bxrdy body{animation:bxrdy .2s ease-out}@keyframes bxrdy{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion:reduce){html.bxrdy body{animation:none}}');
