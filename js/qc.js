/* v3 · quality control (Premiere). Every number here was measured on the delivered Detty December files, 23 Dec 2026 (ffmpeg ebur128):
   TV: 18 files (TVC_MNET 8, SQUEEZEBACK with sound 9, ESPN master 1), all −23.0 LUFS, highest peak −5.6 dBTP
   SOCIAL: 18 files, −16.0 / −16.2 / −16.3 LUFS, highest peak −1.0 dBTP · DOOH: 32 files, no audio track
   Curves: momentary loudness of the 30″, five values a second (TVC_MNET_030_H…HERO.mov, SOCIAL_9x16_1080x1920_30s.mp4) */
const QC={tv:[-40,-21.8,-22.3,-21.2,-22.1,-22.7,-22.5,-23.5,-24.7,-25.2,-26.4,-26.6,-26,-25.2,-24,-24.4,-27.7,-28.8,-27.2,-21.8,-20,-21.9,-19.6,-19.2,-23.9,-25.5,-24.8,-24.7,-26.8,-30.4,-31.9,-28,-23.7,-23.1,-24,-24.5,-25,-26.2,-24.7,-22.1,-23.2,-25.1,-25.4,-25,-23.8,-25.6,-26.4,-25.9,-22.5,-21.2,-21.8,-23.4,-26.1,-24,-22.2,-22.2,-24.1,-23.9,-24.3,-25.4,-25.2,-26.5,-28,-22.2,-21.2,-22.8,-22.2,-24,-25.7,-24.8,-25,-24.3,-24,-24.5,-25.3,-28,-22.9,-22.2,-25,-25.6,-28.7,-28.6,-24.5,-22,-22.3,-23,-17.6,-17.6,-22.6,-24.9,-28.1,-27.4,-16.1,-15.6,-19.7,-19.8,-20,-19.6,-22.2,-22.9,-20.4,-17.8,-18.4,-22.7,-21.5,-21.8,-25.1,-24.7,-21.9,-21.8,-25.5,-22.9,-21.4,-19.2,-19.4,-23.5,-23.6,-22.6,-19.9,-19.6,-21.1,-23.9,-28.4,-27.3,-25.4,-23.8,-24.8,-26.4,-26.9,-23.1,-22.8,-24.1,-24.4,-25.6,-25.1,-25.3,-26.2,-29.4,-25.6,-25.5,-29,-27.8,-27.1,-28.5,-29.8,-29.8,-27.1,-25,-27.7,-38.7],
 web:[-40,-14.7,-15.2,-14.1,-15,-15.6,-15.4,-16.4,-17.6,-18,-19.1,-19.2,-18.6,-17.6,-16.4,-16.7,-20.1,-21.4,-19.9,-14.9,-13.1,-15,-12.7,-12.3,-16.9,-18.4,-17.6,-17.4,-19.5,-23.1,-24.5,-20.6,-16.5,-15.8,-16.6,-17,-17.5,-18.7,-17.2,-14.5,-15.7,-17.5,-17.8,-17.4,-16.2,-18,-18.8,-18.4,-15.3,-13.9,-14.3,-15.9,-18.6,-16.7,-14.8,-14.7,-16.6,-16.4,-16.8,-17.8,-17.7,-18.9,-20.5,-14.7,-13.7,-15.3,-14.7,-16.4,-18.2,-17.3,-17.4,-16.7,-16.4,-17,-17.7,-20.4,-15.3,-14.6,-17.4,-18,-21.1,-21.1,-17,-14.5,-14.9,-15.7,-11.7,-11.7,-15.4,-17.7,-21,-20.5,-10.5,-9.9,-13.1,-13.1,-13.3,-13.1,-15.6,-16.4,-13.9,-11.8,-12.5,-16.1,-15,-15.2,-18.5,-18.2,-15.3,-15.2,-19,-16.4,-14.9,-12.9,-13.1,-17,-17.1,-16.2,-13.6,-13.2,-14.6,-17.4,-21.9,-20.7,-18.8,-17.3,-18.3,-19.8,-20.4,-16.6,-16.3,-17.6,-18,-18.6,-17.8,-18.3,-17,-15.9,-14.7,-14.9,-16.4,-17.8,-20.5,-24,-27.7,-32.2,-37.8,-40,-40,-40]};
function qcHTML(){
  const W=1000,H=300,Y=v=>H-(Math.max(-40,Math.min(-6,v))+40)/34*H,pts=a=>a.map((v,i)=>(i/(a.length-1)*W).toFixed(1)+','+Y(v).toFixed(1)).join(' ');
  return `<div class="tile qc">
   <div class="qc-l"><div class="qc-v"><video src="media/dd/vid/v82_final.mp4" muted loop playsinline preload="auto"></video><i class="qc-scan"></i><div class="qc-f">Frame <b>0001</b> <span>of 1800</span></div></div>
    <ul class="qc-ck">${['Faces','Hands','Logo','Legal line','Cuts','TV signal'].map(x=>`<li><svg viewBox="0 0 24 24"><path d="M5 13l5 5L19 7"/></svg>${x}</li>`).join('')}</ul>
    <div class="qc-bug"><b>Caught at 17.267 s</b><span>a torn picture on TV screens. Fixed before it aired.</span></div></div>
   <div class="qc-r"><div class="qc-g"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line class="t w" x1="0" x2="${W}" y1="${Y(-16)}" y2="${Y(-16)}"/><line class="t v" x1="0" x2="${W}" y1="${Y(-23)}" y2="${Y(-23)}"/><polyline class="w" points="${pts(QC.web)}"/><polyline class="v" points="${pts(QC.tv)}"/></svg>
     <em class="w" style="top:${Y(-16)/H*100}%">−16 online</em><em class="v" style="top:${Y(-23)/H*100}%">−23 TV</em><i class="qc-ph"></i><small>The same 30 seconds, two mixes · measured loudness</small></div>
    <div class="qc-n"><div class="v"><small>TV</small><b data-n="-23.0">−40.0</b><i>LUFS · loudness</i><span><strong>18 TV files</strong>every one at −23.0</span></div>
     <div class="w"><small>Online</small><b data-n="-16.0">−40.0</b><i>LUFS · loudness</i><span><strong>18 social files</strong>−16.0 to −16.3</span></div>
     <div class="m"><small>Outdoor</small><b>Mute</b><i>&nbsp;</i><span><strong>32 screen files</strong>no sound at all</span></div></div></div></div>`}
function qcRun(s){
  const T=s.querySelector('.tile.qc');if(!T)return {kill(){}};
  const v=T.querySelector('video'),fr=T.querySelector('.qc-f b'),ph=T.querySelector('.qc-ph'),sfx=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  let raf=0,last=-1;v.currentTime=0;v.muted=true;v.play().catch(()=>{});
  const loop=()=>{raf=requestAnimationFrame(loop);const t=v.currentTime||0,n=Math.min(1800,Math.floor(t*60)+1);if(n===last)return;last=n;fr.textContent=String(n).padStart(4,'0');ph.style.left=Math.min(100,t/30*100)+'%'};loop();
  const L=[...T.querySelectorAll('polyline')],len=L.map(p=>p.getTotalLength());L.forEach((p,i)=>gsap.set(p,{strokeDasharray:len[i]*2,strokeDashoffset:len[i]*2}));
  const tl=gsap.timeline();
  tl.add(()=>sfx('w3'),.5).to(L,{strokeDashoffset:0,duration:2.4,ease:'power1.inOut',stagger:.35},.5)
    .from(T.querySelectorAll('.qc-g line,.qc-g em'),{opacity:0,duration:.5,stagger:.08},2.2)
    .from(T.querySelectorAll('.qc-n>div'),{opacity:0,y:24,duration:.6,stagger:.35,ease:'power3.out'},2.6)
    .from(T.querySelectorAll('.qc-ck li'),{opacity:0,x:-14,duration:.4,stagger:.3,ease:'power3.out'},1)
    .from(T.querySelectorAll('.qc-ck svg'),{scale:0,transformOrigin:'50% 50%',duration:.4,stagger:.3,ease:'back.out(3)'},1.2)
    .add(()=>sfx('detail'),4.6).from(T.querySelector('.qc-bug'),{opacity:0,y:18,duration:.6,ease:'power3.out'},4.6);
  T.querySelectorAll('.qc-n b[data-n]').forEach((b,i)=>{const o={n:-40},e=+b.dataset.n,p=()=>b.textContent='−'+Math.abs(o.n).toFixed(1);p();tl.to(o,{n:e,duration:1.5,ease:'power2.out',onUpdate:p},2.7+i*.35)});
  return {kill(){tl.progress(1,true).kill();cancelAnimationFrame(raf);v.pause()}}}
