/* ===== v161: Butler hears with Whisper on the own server (any language, no iPhone speech engine) =====
   The phone records the phrase itself (microphone → 16 kHz WAV), notices the pause, sends it to /api/stt.
   Falls back to the old iPhone recognition when the server has no /api/stt yet or the mic is refused. */
const BXW_S={wait:['Распознаю …','Ich verstehe …','Understanding …'],tap:['Нажмите на круг, когда закончите','Tippen Sie auf den Kreis, wenn Sie fertig sind','Tap the circle when you are done'],
 old:['Серверное распознавание ещё не включено – работаю через iPhone','Server-Erkennung noch nicht aktiv – nutze die iPhone-Erkennung','Server recognition not active yet – using the iPhone recognition'],
 lim:['Лимит распознавания на сегодня исчерпан','Tageslimit der Spracherkennung erreicht','Daily speech limit reached'],mic:['Нет доступа к микрофону','Kein Zugriff auf das Mikrofon','No microphone access']};
const bxwt=k=>cv5n(BXW_S[k]||[k]);
let bxwS=null,bxwCtx=null;
function bxwOk(){try{const B=brfD();return!!(B&&B.tok)&&g.sttOff!==1&&!window.bxwBroken&&!window.__bxvNoSR&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&!!(window.AudioContext||window.webkitAudioContext)}catch{return!1}}
function bxwEnd(){const S=bxwS;bxwS=null;if(!S)return null;clearInterval(S.tick);clearTimeout(S.tmax);try{S.proc.disconnect();S.src.disconnect()}catch{}try{S.stream.getTracks().forEach(t=>t.stop())}catch{}if(bxvRec&&bxvRec.bxw)bxvRec=null;try{const o=bxvEl&&bxvEl.querySelector('.bxvorb');if(o){o.classList.remove('on');o.style.transform=''}}catch{}return S}
function bxwWav(chunks,rate){let n=0;for(const c of chunks)n+=c.length;const all=new Float32Array(n);let o=0;for(const c of chunks){all.set(c,o);o+=c.length}
 const R=16000,ratio=rate/R,len=Math.floor(n/ratio),pcm=new Int16Array(len);for(let k=0;k<len;k++){const a=Math.floor(k*ratio),b=Math.min(n,Math.floor((k+1)*ratio));let s=0;for(let j=a;j<b;j++)s+=all[j];s=b>a?s/(b-a):all[a]||0;pcm[k]=Math.max(-1,Math.min(1,s))*32767}
 const buf=new ArrayBuffer(44+len*2),d=new DataView(buf),w=(p,t)=>{for(let k=0;k<t.length;k++)d.setUint8(p+k,t.charCodeAt(k))};w(0,'RIFF');d.setUint32(4,36+len*2,!0);w(8,'WAVEfmt ');d.setUint32(16,16,!0);d.setUint16(20,1,!0);d.setUint16(22,1,!0);d.setUint32(24,R,!0);d.setUint32(28,R*2,!0);d.setUint16(32,2,!0);d.setUint16(34,16,!0);w(36,'data');d.setUint32(40,len*2,!0);new Int16Array(buf,44).set(pcm);
 const u=new Uint8Array(buf);let s='';for(let k=0;k<u.length;k+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(k,k+0x8000));return btoa(s)}
/* Whisper sometimes "hears" these in near-silence */
const BXW_GHOST=/^(untertitel|subtitles|thank you for watching|danke fürs zuschauen|vielen dank\.?$|продолжение следует|редактор субтитров|субтитры|\.+$|you$)/i;
async function bxwSend(S){const w=bxvEl;if(!w)return;const h=w.querySelector('.bxvh'),q=w.querySelector('.bxvq');h.textContent=bxwt('wait');
 let j={},ok=!1,st=0;try{const B=brfD(),lg=g.voiceLang&&g.voiceLang!=='auto'?g.voiceLang:'';const r=await fetch((B.srv||'https://butlerx.de')+'/api/stt',{method:'POST',headers:{'Content-Type':'application/json','X-Box':B.name,Authorization:'Bearer '+B.tok},body:JSON.stringify({audio:bxwWav(S.chunks,S.rate),lang:lg,fix:lg?1:0})});st=r.status;j=await r.json().catch(()=>({}));ok=r.ok}catch(e){j={err:'net'}}
 if(bxvEl!==w)return;
 if(!ok){if(j.err==='noai'||st===404||(st===401&&!j.err)){window.bxwBroken=1;try{T(bxwt('old'))}catch{}h.textContent=bxvt('again');return}if(j.err==='limit'){try{T(bxwt('lim'))}catch{}window.bxwBroken=1}h.textContent=bxvt('heard');return}
 const t=String(j.text||'').trim();if(!t||BXW_GHOST.test(t)){try{if(typeof bxcSilent==='function'&&bxcSilent())return}catch{}h.textContent=bxvt('heard');return}
 q.hidden=!1;q.textContent='„'+t+'“';window.bxcVia='v';bxvGo(t)}
async function bxwListen(){const w=bxvEl;if(!w)return;if(bxwS){const S=bxwEnd();if(S&&S.speech)return bxwSend(S);return}
 const orb=w.querySelector('.bxvorb'),h=w.querySelector('.bxvh'),hint=w.querySelector('.bxvhint');try{w.querySelector('.bxvin').hidden=!0}catch{}
 const AC=window.AudioContext||window.webkitAudioContext;try{if(!bxwCtx||bxwCtx.state==='closed')bxwCtx=new AC();if(bxwCtx.state!=='running')await bxwCtx.resume()}catch{}
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}})}catch(e){window.bxwBroken=1;try{T(bxwt('mic'))}catch{}return bxwOldListen()}
 if(bxvEl!==w){stream.getTracks().forEach(t=>t.stop());return}
 if(bxwCtx.state!=='running'){stream.getTracks().forEach(t=>t.stop());window.bxcAuto=0;orb.classList.remove('on');h.textContent=cv5n(['Нажмите на круг, чтобы говорить','Tippen Sie auf den Kreis, um zu sprechen','Tap the circle to speak']);hint.textContent='';return}
 const src=bxwCtx.createMediaStreamSource(stream),proc=bxwCtx.createScriptProcessor(4096,1,1),S={stream,src,proc,chunks:[],rate:bxwCtx.sampleRate,speech:0,quiet:0,floor:0,nf:0,t0:Date.now(),len:0};bxwS=S;
 bxvRec={bxw:1,abort(){if(bxwS===S)bxwEnd()},stop(){if(bxwS===S){bxwEnd();if(S.speech)bxwSend(S)}}};
 orb.classList.add('on');h.textContent=bxvt('listen');hint.textContent=bxwt('tap');
 proc.onaudioprocess=e=>{if(bxwS!==S)return;const d=e.inputBuffer.getChannelData(0);let s=0;for(let k=0;k<d.length;k++)s+=d[k]*d[k];const rms=Math.sqrt(s/d.length),dt=d.length/S.rate*1000;
  if(S.len<350){S.floor+=rms;S.nf++}const thr=Math.max(0.014,(S.nf?S.floor/S.nf:0)*2.6);S.len+=dt;
  if(rms>thr){S.speech=1;S.quiet=0}else if(S.speech)S.quiet+=dt;
  S.chunks.push(new Float32Array(d));if(!S.speech&&S.chunks.length>8)S.chunks.shift();/* keep ~0.7 s before speech */
  try{orb.style.transform='scale('+(1+Math.min(.18,rms*3))+')'}catch{}
  if(S.speech&&S.quiet>(typeof bxcPend!=='undefined'&&bxcPend?1100:1700)){bxwEnd();bxwSend(S)}else if(!S.speech&&S.len>8000){bxwEnd();try{if(typeof bxcSilent==='function'&&bxcSilent())return}catch{}h.textContent=bxvt('heard');hint.textContent=''}};
 src.connect(proc);proc.connect(bxwCtx.destination);
 S.tmax=setTimeout(()=>{if(bxwS===S){bxwEnd();if(S.speech)bxwSend(S)}},20000)}
const bxwOldListen=bxvListen;
bxvListen=function(retry){if(bxwOk())return bxwListen();return bxwOldListen(retry)};
/* after Butler spoke: a short pause, so the iPhone switches from speaker back to microphone */
{const _la=bxcListenAgain;bxcListenAgain=function(){setTimeout(()=>{if(bxvEl&&!bxwS)_la()},bxwOk()?250:700)}}
/* the mic button: while listening it means “I am done” (Whisper) or “start again” (iPhone) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.bxv [data-v=mic]');if(!b||bxwOk()||!bxvRec)return;e.stopImmediatePropagation();try{bxvRec.abort()}catch{}bxvRec=null;try{bxvClr()}catch{}setTimeout(()=>bxwOldListen(1),120)},!0);
/* closing the voice screen frees the microphone */
{const _c=bxvClose;bxvClose=function(){bxwEnd();return _c.apply(this,arguments)}}
Hooks.css('stimme-whisper','.bxvorb{transition:transform .08s linear}');
