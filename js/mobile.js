/* v3 · phones: swipe left/right turns the page (it sends the same → / ← the keyboard does, so the
   curtain, the details and the finale steps all work), taps start the sound, lighter video loading. */
(()=>{
const phone=matchMedia('(max-width:820px), (max-height:500px) and (pointer:coarse)').matches;
const touch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
if(!touch&&!phone)return;
document.body.classList.add('touch');
const key=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));

/* on a phone the details are always shown, so one swipe = one page (no hidden step that looks like the page is stuck) */
const openAll=()=>document.querySelectorAll('.scene.on').forEach(s=>{if(s.querySelector('.cine-det')&&!s.classList.contains('det-open'))s.classList.add('det-open')});
new MutationObserver(openAll).observe(document.getElementById('app')||document.body,{subtree:true,attributes:true,attributeFilter:['class']});openAll();
/* wording for fingers */
const ct=document.querySelector('.cur-txt span');if(ct)ct.innerHTML='Tap to raise the curtain';

/* swipe: horizontal and quick = turn the page; vertical = the page scrolls by itself */
let sx=0,sy=0,st=0,ok=false;
addEventListener('touchstart',e=>{if(e.touches.length!==1){ok=false;return}const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();
  ok=!(e.target.closest&&e.target.closest('#toc,.abcd .ab-tl,canvas[data-turn],input,.code'));},{passive:true});
addEventListener('touchend',e=>{if(!ok)return;ok=false;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy,dt=Date.now()-st;
  if(dt<700&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){
    const br=e.target.closest&&e.target.closest('.brief');if(br&&br._st)return; /* the open brief: swipes read it */
    key(dx<0?'ArrowRight':'ArrowLeft')}},{passive:true});

/* the open brief scrolls with the finger */
let by=0,bim=null;
addEventListener('touchstart',e=>{const br=e.target.closest&&e.target.closest('.brief');if(!br||!br._st){bim=null;return}
  const pg=br._st===2?br.querySelector('.p2'):br.querySelector('.p1');bim=pg&&pg.querySelector('img');if(!bim)return;gsap.killTweensOf(bim);by=e.touches[0].clientY},{passive:true});
addEventListener('touchmove',e=>{if(!bim)return;e.preventDefault();const y=e.touches[0].clientY,d=y-by;by=y;
  const hid=window.briefHid?briefHid(bim):0,cur=gsap.getProperty(bim,'y')||0;gsap.set(bim,{y:Math.min(0,Math.max(-hid,cur+d))})},{passive:false});

/* sound: iOS only unlocks audio inside a touch */
const unlock=()=>{try{window.cineAC&&cineAC.state!=='running'&&cineAC.resume()}catch(e){}};
addEventListener('touchend',unlock,{passive:true});

/* a phone should not pull every video at once: only the page on screen (and the next one) loads */
if(phone){
  /* the brief sits under the text on a phone, not centred on the right */
  const fixBrief=()=>document.querySelectorAll('.full .brief').forEach(b=>gsap.set(b,{yPercent:0,y:0}));fixBrief();setInterval(fixBrief,800);
  const scenesL=[...document.querySelectorAll('.scene')];
  scenesL.forEach((s,i)=>{if(i>1)s.querySelectorAll('video').forEach(v=>{if(v.preload==='auto')v.preload='metadata'})});
  const warm=()=>{const i=typeof cur==='number'?cur:0;[i,i+1].forEach(k=>{const s=scenesL[k];if(s)s.querySelectorAll('video').forEach(v=>{if(v.preload!=='auto')v.preload='auto'})})};
  setInterval(warm,1200);
}
})();
