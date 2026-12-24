/* v3 · cinematic layer. Loaded after v2.js; v2 stays untouched.
   Keys: → / Space / PageDown next · ← / PageUp back · D details · G grain · S sound effects · M all pages */
(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const body=document.body;

/* ---------- SFX: Web Audio, every transition (earshot, audio/cine) ---------- */
const AC=new (window.AudioContext||window.webkitAudioContext)();const BUF={};
const GAIN={w1:1,w2:.8,w3:.65,act:.75,push:.9,detail:.6,curtain:1.25,curtain_down:1.1,tick:.55,rise:.7,tq1:.8,tq2:.85,tq3:.9,tq4:.8,tq5:.9};let MASTER=.5,sfxOn=true;window.cineAC=AC;
Object.keys(GAIN).forEach(n=>fetch('audio/cine/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>BUF[n]=d).catch(()=>{}));
function sfx(n,at=0){if(!sfxOn||!BUF[n])return;if(AC.state!=='running')AC.resume();const s=AC.createBufferSource(),g=AC.createGain();s.buffer=BUF[n];g.gain.value=MASTER*GAIN[n];s.connect(g).connect(AC.destination);s.start(AC.currentTime+at)}
window.cineSfx=sfx;
let rot=0;const whoosh=()=>['w1','w2','w3'][rot++%3];
addEventListener('pointerdown',()=>AC.state!=='running'&&AC.resume(),{capture:true});
addEventListener('keydown',()=>AC.state!=='running'&&AC.resume(),{capture:true});
/* sound is on from the first key or click (the S key still mutes the effects) */
const soundUp=()=>{if(typeof soundOn!=='undefined'&&!soundOn){const b=document.getElementById('sound');if(b)b.click()}removeEventListener('keydown',soundUp,true);removeEventListener('pointerdown',soundUp,true)};
addEventListener('keydown',soundUp,{capture:true});addEventListener('pointerdown',soundUp,{capture:true});
/* every reveal is heard: a soft tick per element that fades in, a rise under big titles */
let lastTick=0,tickN=0,tickWin=0;
/* fires when the tween really starts (also inside timelines), only for things fading in on the page on screen */
const playReveal=(targets,st)=>{try{if(!sfxOn)return;
  const els=gsap.utils.toArray(targets).filter(el=>el&&el.closest&&!el.classList.contains('scene')&&el.closest('.scene.on')&&!el.closest('.ci,[data-special=fanout]'));if(!els.length)return;
  const now=performance.now();if(now-tickWin>1500){tickWin=now;tickN=0}if(tickN>8)return;
  const big=els.some(el=>/^H[12]$/.test(el.tagName)||el.classList.contains('t')||el.classList.contains('bigstep'));
  const n=Math.min(els.length,st?5:1);
  for(let i=0;i<n;i++){const at=i*st;if(now+at*1000-lastTick<70)continue;lastTick=now+at*1000;tickN++;sfx(big&&i===0?'rise':'tick',at)}}catch(e){}};
const wrapVars=(targets,from)=>{if(!from||typeof from!=='object'||from.opacity===undefined||+from.opacity>=.5)return;return true};
const hookArgs=(args,fromIdx,toIdx)=>{const t=args[0],from=args[fromIdx],to=args[toIdx]||from;if(!wrapVars(t,from)||!to||typeof to!=='object')return;
  const st=to.stagger?(typeof to.stagger==='number'?to.stagger:(to.stagger.each||.08)):0,prev=to.onStart;
  to.onStart=function(){playReveal(t,st);if(prev)return prev.apply(this,arguments)}};
['from','fromTo'].forEach(m=>{const o=gsap[m].bind(gsap);gsap[m]=function(){hookArgs(arguments,1,m==='fromTo'?2:1);return o.apply(gsap,arguments)}});
const TL=gsap.core.Timeline.prototype;['from','fromTo'].forEach(m=>{const o=TL[m];TL[m]=function(){hookArgs(arguments,1,m==='fromTo'?2:1);return o.apply(this,arguments)}});

/* ---------- nothing plays on after its page: every sound still going when the page turns fades out ---------- */
const HEARD=new Set(),nativePlay=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){if(this.tagName==='AUDIO'){HEARD.add(this);if(this._hush){this._hush.kill();this._hush=null;if(this.volume===this._last)this.volume=this._v0}}return nativePlay.apply(this,arguments)};
function hushAll(d=.6){HEARD.forEach(a=>{if(a.paused||a._hush)return;a._v0=a.volume;a._last=-1;
  a._hush=gsap.to(a,{volume:0,duration:d,ease:'sine.out',onUpdate(){a._last=a.volume},onComplete(){a._hush=null;a.pause();a.volume=a._v0}})})}
document.getElementById('sound').addEventListener('click',()=>{if(!soundOn)hushAll(.2)});

/* ---------- overlays ---------- */
const mk=(tag,id,cls)=>{const e=document.createElement(tag);if(id)e.id=id;if(cls)e.className=cls;body.appendChild(e);return e};
const amb=document.createElement('canvas');amb.id='amb';amb.width=64;amb.height=36;body.insertBefore(amb,body.firstChild);const ambv=document.createElement('div');ambv.id='ambv';amb.after(ambv);const ax=amb.getContext('2d');
let ambSrc=null;
function ambFor(s){ambSrc=null;const off=!s||s.classList.contains('ci')||s.classList.contains('full')||s.dataset.kind==='film'||s.dataset.kind==='impossible';
  if(!off)ambSrc=s.querySelector('.tile video,.fig video,.stage img,.tile img,.fo-m video,video,img:not(.logo)');body.classList.toggle('amb-on',!!ambSrc)}
setInterval(()=>{const m=ambSrc;if(!m||innerWidth<820)return;try{if(m.tagName==='VIDEO'&&m.readyState<2)return;if(m.tagName==='IMG'&&!m.complete)return;ax.globalAlpha=.35;ax.drawImage(m,0,0,64,36)}catch(e){}},300);
const streak=mk('div','streak'),cflash=mk('div','cflash'),grain=mk('div','grain');
const lbT=mk('div',null,'lbox t'),lbB=mk('div',null,'lbox b');
const toast=mk('div','acttoast'),ctoast=mk('div','ctoast'),dethint=mk('div','dethint');dethint.textContent='+ details · D';
(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),im=x.createImageData(256,256);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);grain.style.backgroundImage=`url(${c.toDataURL()})`})();
const say=t=>{ctoast.textContent=t;gsap.killTweensOf(ctoast);gsap.timeline().to(ctoast,{opacity:1,duration:.2}).to(ctoast,{opacity:0,duration:.5},1.4)};

/* ---------- acts ---------- */
const ACTS=['Overture','The delivery','Production','The edit','The result'];
const firstOf=ch=>{const x=sInfo.find(x=>x.ch===ch);return x?x.i:1e9};
const START=[0,scenes.findIndex(s=>s.dataset.id==='stage'),scenes.findIndex(s=>s.classList.contains('dsw'))+1,firstOf('Premiere'),scenes.findIndex(s=>s.dataset.title==='The screen'||s.dataset.kind==='finale')];
const actOf=i=>{let a=0;START.forEach((s,k)=>{if(i>=s)a=k});return a};
const acts=mk('div','acts');acts.innerHTML=ACTS.map(()=>'<i><b></b></i>').join('');
function paintActs(i){const a=actOf(i);[...acts.children].forEach((el,k)=>{const end=(START[k+1]??scenes.length),len=end-START[k];el.firstChild.style.transform=`scaleX(${k<a?1:k>a?0:((i-START[k]+1)/len)})`})}
const ROMAN=['I','II','III','IV','V'];
function actToast(a){toast.innerHTML=`<em>Act ${ROMAN[a]}</em>${ACTS[a]}`;gsap.killTweensOf(toast);gsap.timeline().fromTo(toast,{opacity:0,y:16},{opacity:1,y:0,duration:.5,ease:'power3.out'},.5).to(toast,{opacity:0,duration:.6},2.8)}

/* ---------- letterbox on cinematic scenes ---------- */
const isCine=s=>s&&!s.classList.contains('spot')&&(/* the spot keeps its legal lines: no black bars over it */s.classList.contains('ci')||s.classList.contains('full')||s.dataset.kind==='impossible'||s.dataset.kind==='film'||(s.dataset.kind==='finale'&&s.classList.contains('fs')));
function letterbox(on){gsap.to([lbT,lbB],{scaleY:on?1:0,duration:.8,ease:'power3.inOut'})}

/* ---------- details: one big idea on screen, the rest on D or the next press ---------- */
const DET=['.bill .srcs']; /* char skills, the stand and the shoot list stay on screen (Alex, 22 Dec) */
function markDetails(){DET.forEach(q=>$$(q).forEach(e=>e.classList.add('cine-det')))}markDetails();
const hasDet=s=>s&&!!s.querySelector('.cine-det')&&!s.classList.contains('det-open');
function openDet(s){s.classList.add('det-open');dethint.classList.remove('on');sfx('detail');if(s.dataset.kind==='char'&&typeof fitRight==='function')fitRight(s)}
function hint(s){dethint.classList.toggle('on',hasDet(s))}

/* ---------- the transition: zoom through + green light streak + SFX ---------- */
const nativeEnter=enter;
function swapTo(prev,next){
  if(prev){prev.classList.remove('on','det-open');gsap.set(prev,{opacity:0,scale:1});killLoops(prev);prev.querySelectorAll('video').forEach(v=>v.pause());
    if(prev.dataset.kind==='finale'){gsap.to(music,{volume:0,duration:1,onComplete:()=>music.pause()});finaleReset(prev)}
    if(prev.classList.contains('ci'))introLeave();hushAll()}
  next.classList.add('on');nativeEnter(next);afterEnter(next);gsap.delayedCall(1,()=>$$('.scene:not(.on) video').forEach(v=>{if(!v.paused)v.pause()}))}
go=function(n){
  if(cur===0&&(n<0||n===0)){lowerCurtain();return}
  /* wheel, arrows on the page: same steps as the → key */
  if(cur===0&&n===1&&!quietNext){if(busy){rush();return}if(introState==='idle')startIntro();else if(introState==='playing')showAll();else enterHall();return}
  if(n<0||n>=scenes.length||n===cur)return;if(busy)rush();
  const prev=scenes[cur],next=scenes[n],dir=n>cur?1:-1;
  const actChange=prev&&actOf(n)!==actOf(cur);
  if(!prev){swapTo(null,next);gsap.set(next,{opacity:1})}
  else{busy=true;if(quietNext)quietNext=false;else sfx(actChange?'act':whoosh());
    pageTl=gsap.timeline({onComplete:()=>busy=false});pageTl
      .to(prev,{scale:dir>0?1.28:.86,opacity:0,duration:.46,ease:'power2.in'},0)
      .fromTo(streak,{xPercent:dir>0?-190:190,opacity:1},{xPercent:dir>0?190:-190,duration:.62,ease:'power3.inOut'},.1)
      .set(streak,{opacity:0},.72)
      .fromTo(cflash,{opacity:0},{opacity:actChange?1:.7,duration:.1,yoyo:true,repeat:1},.38)
      .add(()=>swapTo(prev,next),.44)
      .fromTo(next,{scale:dir>0?.9:1.16,opacity:0},{scale:1,opacity:1,duration:.75,ease:'power3.out'},.44);
    if(actChange&&!next.classList.contains('ci'))actToast(actOf(n))}
  cur=n;[...nav.children].forEach((d,i)=>d.classList.toggle('on',i===n));
  document.getElementById('sname').textContent=next.dataset.title||(next.dataset.id?CHARS.find(c=>c.id===next.dataset.id).name:'');
  paintActs(n);letterbox(isCine(next));
  body.classList.toggle('cine-intro',next.classList.contains('ci')&&introState!=='ready');body.classList.toggle('ci-on',next.classList.contains('ci'));
};
/* ---------- the fusion: the questions, back-and-forth and fixes of the Claude × Gemini chats pour out of the blast ---------- */
const FUS_C=['Is the soprano\'s mouth in sync with her voice?','Give me timecodes of every frozen frame.','Does the face match the character sheet?','Cut on the downbeat at 20.364 s.','One take at a time, 720p, sound on.','Pin the official end card inside the saber frame.','VO loudest, SFX under it, music lowest.','TV master: −23 LUFS, EBU R128.','2 masters → 108 files. Check every frame rate.','Lip-sync offset +160 ms. Trimming the clip start.','Where does the viewer get bored?','ARRI Alexa 35 · Cooke S7/i 50 mm · T2.8','Block it in Blender first, then video-to-video.','Which shot breaks continuity?','Is the logo untouched? No outline, no recolour.','Does every movement have its sound?','Rebuild the hall in 3D with the real camera move.','Hook in the first 2 seconds — does it land?','What does a viewer read first on this card?','Read the whole brief: goals, formats, reference.'];
const FUS_G=['NOT OK: freeze at 20.4–21.6 s.','APPROVED. Nothing frozen outside the soprano shots.','The neon outline on the logo has to go.','Lips on the notes. Offset inside 40 ms.','Cards are readable now.','The soprano is never seen singing. Missed payoff.','Freeze at 27.9–29.0 s. The conductors stop.','Sync is clean on the long held note.','End card sits clean. No neon edges left.','Too static at 27.9 s. Give the conductors a downbeat.','Generated voice lags 160 ms behind ours.','Mouth opens at 1.0 s, closes by 4.2 s.','Every SFX lands within 40 ms. In sync.','Same face in all three close-ups. Natural.','Soloist and Media Encoder vanish in the applause.','The timeline card says nothing. Show the LUFS meter.','Branding appears before 5 s. ABCD pass.','No jump cuts, no glitches in 34 s.','Her face moves like a loop. Regenerate, don\'t patch.','Faces match the sheets. Ship it.'];
function fusionRain(s){const v=$('video',s);if(!v)return;let lay=$('.fus-rain',s);if(!lay){lay=document.createElement('div');lay.className='fus-rain';s.appendChild(lay)}lay.innerHTML='';
  let raf2=0,last=0,ci=0,gi=0,lastT=-1,lastTick=0;
  const one=(i)=>{const isC=i%2===0,txt=isC?FUS_C[ci++%FUS_C.length]:FUS_G[gi++%FUS_G.length];
    const b=document.createElement('div');b.className='fb '+(isC?'c':'g');b.innerHTML=`<i>${isC?'Claude':'Gemini'}</i>${txt}`;lay.appendChild(b);
    /* a fountain from the touching batons: thrown up and out to the sides, clear of the giant in the middle, then falling */
    const W=innerWidth,H=innerHeight,ox=W*.5,oy=H*.74,sd=isC?-1:1,dx=sd*W*(.16+Math.random()*.32),up=-(H*(.3+Math.random()*.32));
    const dur=3+Math.random()*1.6,rot=sd*(4+Math.random()*12),sc=(.62+Math.random()*.3)*(innerWidth<820?.85:1);
    gsap.set(b,{x:ox,y:oy,xPercent:-50,yPercent:-50,scale:.2,rotation:0,autoAlpha:0});
    gsap.timeline({onComplete:()=>b.remove()})
      .to(b,{autoAlpha:1,scale:sc,duration:.25,ease:'back.out(2)'},0)
      .to(b,{x:ox+dx*.6,duration:dur*.42,ease:'power1.out'},0).to(b,{y:oy+up,rotation:rot*.4,duration:dur*.42,ease:'power2.out'},0)
      .to(b,{x:ox+dx*1.25,duration:dur*.58,ease:'none'},dur*.42).to(b,{y:H*1.15,rotation:rot,duration:dur*.58,ease:'power2.in'},dur*.42)
      .to(b,{autoAlpha:0,duration:.4},dur-.4);
    const n=performance.now();if(n-lastTick>110){lastTick=n;sfx('tick')}};
  /* rate follows the clip: a first burst on the blast (1.29 s), the downpour while the giant conducts (2.25 s →) */
  const rate=t=>t<1.29?0:t<1.9?12:t<2.25?5:t<5.6?8:4;
  let acc=0,i=0;
  const loop=ts=>{raf2=requestAnimationFrame(loop);if(!s.classList.contains('on')){cancelAnimationFrame(raf2);return}
    const t=v.currentTime;if(t<lastT-.5){lay.innerHTML='';acc=0}lastT=t;
    const dt=last?Math.min(.1,(ts-last)/1000):0;last=ts;if(v.paused&&!v.ended)return;
    acc+=rate(v.ended?99:t)*dt*(v.ended?0:1)*(innerWidth<820?.4:1);while(acc>=1){acc-=1;one(i++)}};
  raf2=requestAnimationFrame(loop);
  const L=loops.get(s);if(L)L.push({kill(){cancelAnimationFrame(raf2);lay.innerHTML=''}})}
function afterEnter(s){hint(s);ambFor(s);if(s.classList.contains('fusion'))fusionRain(s);
  if(s.dataset.kind==='finale')finaleEnter(s);
  if(s.classList.contains('ci'))introEnter();
  if(s.classList.contains('full')){const im=s.querySelector('.img');if(im){killLoops(s);loops.get(s).push(gsap.fromTo(im,{scale:1.18,xPercent:-2},{scale:1.02,xPercent:1.5,duration:22,ease:'none'}))}}
}

/* ---------- intro: the curtain rises on the orchestra tuning up, the title lands on its first chord ---------- */
const ci=$('.ci'),cv=$('.ci-v'),cbg=$('.ci-bg'),arm=$('.ci-arm'),cfl=$('.ci-flash');
const [cLogo,cKick,cH1,cP,cGo]=$$('.ci-txt>*'),[condL,condR]=$$('.ci-cond');
const wag=new Audio('audio/site/opening_B_v01.mp3?v=1');wag.preload='auto';
/* Suno B, 126 BPM: builds under the curtain, drops on the title, stops when the talk moves on */
const T0=9.603,CUE={logo:11.505,kick:13.406,title:15.307,go:19.109,fadeFrom:59,fadeTo:59.3};/* cues sit on the downbeats of the track, the title on the drop */
let quietNext=false;let introState='idle',raf=0,fired={},tStart=0;
function introEnter(){introReset()}
/* every time the talk comes back to page 1, the curtain is down again and waits for → */
function introReset(){cancelAnimationFrame(raf);introState='idle';fired={};
  gsap.killTweensOf([wag,cbg,cLogo,cKick,cH1,cP,cGo,condL,condR]);try{wag.pause();cv.pause();cv.currentTime=0}catch(e){}
  gsap.set([cLogo,cKick,cH1,cP,cGo],{opacity:0,clearProps:'transform,letterSpacing'});gsap.set([condL,condR],{opacity:0,x:0,y:0});
  gsap.set(ci.querySelector('.ci-txt'),{opacity:1,y:0});gsap.set(cbg,{opacity:0,scale:1.08,x:0});
  gsap.set($('.cur',arm),{yPercent:0});gsap.set($('.cur-val',arm),{yPercent:0});gsap.set($('.cur-fab',arm),{scaleY:1});gsap.set($('.cur-txt',arm),{opacity:1,y:0});
  gsap.set(arm,{opacity:1,display:'flex'});body.classList.add('cine-intro')}
/* ← on the title page lowers the curtain again (page 1 is curtain + title) */
function lowerCurtain(){if(introState==='idle'||busy)return;busy=true;cancelAnimationFrame(raf);gsap.to(wag,{volume:0,duration:1,onComplete:()=>wag.pause()});
  sfx('curtain_down');const c=$('.cur',arm),val=$('.cur-val',arm),ctx=$('.cur-txt',arm);
  gsap.set(arm,{display:'flex',opacity:1});gsap.set(ctx,{opacity:0});gsap.set($('.cur-fab',arm),{scaleY:1});
  gsap.timeline({onComplete:()=>{busy=false;introReset()}})
    .fromTo(val,{yPercent:-120},{yPercent:0,duration:.7,ease:'power2.out'},0)
    .fromTo(c,{yPercent:-106},{yPercent:0,duration:1.6,ease:'bounce.out'},.1)
    .to(ci.querySelector('.ci-txt'),{opacity:0,duration:.6},.2)
    .to(ctx,{opacity:1,y:0,duration:.6},1.4)}
function introLeave(){cancelAnimationFrame(raf);if(introState==='playing'){gsap.to(wag,{volume:0,duration:.6,onComplete:()=>wag.pause()})}}
function startIntro(){if(introState!=='idle')return;introState='playing';AC.resume();fired={};
  sfx('curtain');const cur=$('.cur',arm),val=$('.cur-val',arm),ctx=$('.cur-txt',arm);
  gsap.to(ctx,{opacity:0,y:-20,duration:.5,ease:'power2.in'});
  gsap.timeline({onComplete:()=>gsap.set(arm,{display:'none'})})
    .to($('.cur-fab',arm),{scaleY:.93,transformOrigin:'50% 0%',duration:2.8,ease:'power1.in'},0)
    .to(cur,{yPercent:-106,duration:2.9,ease:'power2.inOut'},.15)
    .to(val,{yPercent:-120,duration:1.1,ease:'power2.in'},2.4);
  tStart=performance.now();wag.currentTime=T0;wag.volume=0;wag.play().catch(()=>{});gsap.to(wag,{volume:.85,duration:1.2});
  /* the push-in ends exactly on the drop, then the camera drifts back and forth: never a frozen frame */
  cv.currentTime=0;cv.loop=true;gsap.delayedCall(15.307-T0-4.5,()=>{if(introState!=='idle'&&ci.classList.contains('on'))cv.play().catch(()=>{})});
  gsap.fromTo(cbg,{opacity:0,scale:1.08},{opacity:1,duration:2.2,ease:'power2.out'});gsap.to(cbg,{scale:1.22,duration:40,ease:'none'});
  tick()}
/* if the sound is late or blocked, the titles still come on time */
function tick(){raf=requestAnimationFrame(tick);const t=Math.max(wag.currentTime,T0+(performance.now()-tStart)/1000-.7);
  const on=(k,f)=>{if(!fired[k]&&t>=CUE[k]){fired[k]=1;f()}};
  on('logo',()=>gsap.fromTo(cLogo,{opacity:0,y:-12},{opacity:1,y:0,duration:1.2,ease:'power2.out'}));
  on('kick',()=>{gsap.fromTo(cKick,{opacity:0,letterSpacing:'1.2em'},{opacity:1,letterSpacing:'.5em',duration:1.6,ease:'power3.out'});
    gsap.fromTo(condL,{opacity:0,x:-80},{opacity:1,x:0,duration:2,ease:'power3.out'});gsap.fromTo(condR,{opacity:0,x:80},{opacity:1,x:0,duration:2,ease:'power3.out'});
    gsap.to(condL,{y:-14,duration:4,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2});gsap.to(condR,{y:-10,duration:4.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:2.3})});
  on('title',()=>{gsap.fromTo(cH1,{opacity:0,scale:1.25},{opacity:1,scale:1,duration:.55,ease:'expo.out'});gsap.fromTo(cfl,{opacity:.95},{opacity:0,duration:1.1,ease:'power2.out'});
    gsap.fromTo(cbg,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});gsap.fromTo(cP,{opacity:0,y:16},{opacity:1,y:0,duration:.9,delay:.5})});
  on('go',()=>{gsap.fromTo(cGo,{opacity:0,y:16},{opacity:1,y:0,duration:.8});introState='ready';body.classList.remove('cine-intro')});
  on('fadeFrom',()=>gsap.to(wag,{volume:0,duration:CUE.fadeTo-CUE.fadeFrom,ease:'sine.in',onComplete:()=>wag.pause()}));
  if(t>CUE.fadeTo+1)cancelAnimationFrame(raf)}
function showAll(quiet){if(cv.paused)cv.play().catch(()=>{});Object.keys(CUE).forEach(k=>fired[k]=1);gsap.set(arm,{display:'none'});gsap.set(cbg,{opacity:1});
  gsap.to([cLogo,cKick,cH1,cP,cGo],{opacity:1,y:0,scale:1,duration:quiet?.6:.4,stagger:.06});gsap.to([condL,condR],{opacity:1,x:0,duration:.8});
  introState='ready';body.classList.remove('cine-intro')}
let pageTl=null;const rush=()=>{if(!busy)return false;busy=false;if(pageTl){const t=pageTl;pageTl=null;t.progress(1)}return true};window.rush=rush;
function enterHall(){if(busy)return;busy=true;sfx('push');gsap.to(wag,{volume:0,duration:1.4,onComplete:()=>wag.pause()});cancelAnimationFrame(raf);
  if(!soundOn)sb.click();
  pageTl=gsap.timeline({onComplete:()=>{busy=false;quietNext=true;go(1)}});pageTl
    .to(ci.querySelector('.ci-txt'),{opacity:0,y:-30,duration:.6,ease:'power2.in'},0)
    .to([condL],{x:'-40vw',opacity:0,duration:1.2,ease:'power3.in'},0).to([condR],{x:'40vw',opacity:0,duration:1.2,ease:'power3.in'},0)
    .to(cbg,{scale:2.6,duration:1.35,ease:'power3.in'},0).to(cbg,{opacity:0,duration:.35},1.05)}
cGo.onclick=e=>{e.stopPropagation();introState==='ready'?enterHall():showAll()};
/* a click anywhere on page 1: raise the curtain, then everything at once, then in */
ci.addEventListener('click',e=>{if(e.target.closest('button,a,input'))return;if(busy){rush();return}if(introState==='idle')startIntro();else if(introState==='playing')showAll();else enterHall()});
arm.addEventListener('click',e=>{if(!ci.contains(arm)){if(busy){rush();return}if(introState==='idle')startIntro();else if(introState==='playing')showAll();else enterHall()}});
/* a double click on any other page: next page */
addEventListener('dblclick',e=>{if(cur<1||(e.target.closest&&e.target.closest('button,a,input,canvas,.brief,.code,.pcode,#toc,#nav')))return;const g=getSelection();if(g)g.removeAllRanges();go(cur+1)});
body.classList.add('cine-intro','ci-on');gsap.set(cbg,{opacity:0});
/* back to the intro later: everything is already shown */
const _ciRestore=()=>{gsap.set(ci.querySelector('.ci-txt'),{opacity:1,y:0});gsap.set(cbg,{opacity:1,scale:1.15})};

/* ---------- finale: Gemini's idea, the shot built layer by layer on the full screen ---------- */
let fin=null;
function finaleEnter(s){killLoops(s);const vids=$$('.scr video',s),steps=JSON.parse(s.dataset.steps),stage=$('.stage',s),scr=$('.scr',s);
  let bs=$('.bigstep',s);if(!bs){bs=document.createElement('div');bs.className='bigstep';bs.innerHTML='<small></small><b></b>';s.appendChild(bs)}
  vids.forEach(v=>{v.pause();gsap.killTweensOf(v);gsap.set(v,{opacity:0})});gsap.killTweensOf($('.step',s));gsap.set($('.step',s),{opacity:1});gsap.set(stage,{x:0,y:0,scale:1});s.classList.remove('fs');
  fin={s,vids,steps,stage,scr,bs,k:-1};$('.step',s).textContent='';}
function finaleFS(on){const {s,stage,scr}=fin;
  if(on){gsap.set(stage,{x:0,y:0,scale:1});const R=stage.getBoundingClientRect(),r=scr.getBoundingClientRect();
    const S=Math.max(innerWidth/r.width,innerHeight/r.height)*1.01,ox=r.left-R.left,oy=r.top-R.top;
    s.classList.add('fs');letterbox(true);
    gsap.to(stage,{scale:S,x:-ox*S+(innerWidth-r.width*S)/2-R.left,y:-oy*S+(innerHeight-r.height*S)/2-R.top,duration:1.3,ease:'expo.inOut'})}
  else{s.classList.remove('fs');letterbox(false);gsap.to(stage,{scale:1,x:0,y:0,duration:1.4,ease:'expo.inOut'})}}
function finaleStep(){const f=fin;f.k++;const k=f.k,last=f.vids.length-1;
  if(k===0)finaleFS(true);
  if(k===last)finaleFS(false);
  sfx(k===last-1?'act':whoosh());
  f.vids.forEach((v,i)=>{gsap.to(v,{opacity:i===k?1:0,duration:.5});if(i===k){v.currentTime=0;v.muted=true;v.play().catch(()=>{})}else v.pause()});
  if(k<last){f.bs.querySelector('small').textContent=`Layer ${k+1} of ${last}`;f.bs.querySelector('b').textContent=f.steps[k];
    gsap.fromTo(f.bs,{opacity:0,x:-30},{opacity:1,x:0,duration:.6,ease:'power3.out',delay:.25})}
  else{gsap.to(f.bs,{opacity:0,duration:.4});const st=$('.step',f.s);st.textContent=f.steps[k];gsap.fromTo(st,{opacity:0},{opacity:1,duration:.6,delay:1})}
  if(k===last-1){if(soundOn){music.currentTime=15.307;music.volume=.9;music.play().catch(()=>{})}}}
function finaleReset(s){gsap.set($('.stage',s),{scale:1,x:0,y:0});s.classList.remove('fs');fin=null}
const finaleMore=()=>fin&&scenes[cur]===fin.s&&fin.k<fin.vids.length-1;

/* ---------- keys ---------- */
const NEXT=['ArrowRight','ArrowDown',' ','PageDown','Enter'],PREV=['ArrowLeft','ArrowUp','PageUp'];
addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT'||($('#toc')&&$('#toc').classList.contains('on')))return;
  const s=scenes[cur],k=e.key;
  if(k==='g'||k==='G'){body.classList.toggle('nograin');say(body.classList.contains('nograin')?'Grain off':'Grain on');return}
  if(k==='s'||k==='S'){sfxOn=!sfxOn;say(sfxOn?'Sound effects on':'Sound effects off');return}
  if(k==='d'||k==='D'){if(s&&s.querySelector('.cine-det')){s.classList.contains('det-open')?(s.classList.remove('det-open'),hint(s)):openDet(s)}return}
  const stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
  if(k==='Home'){stop();if(cur!==0)go(0);else lowerCurtain();return}
  if(PREV.includes(k)&&cur===0){stop();lowerCurtain();return}
  if(!NEXT.includes(k))return;
  if(e.repeat&&busy){stop();return}
  if(busy&&s&&s.classList.contains('ci')){stop();rush();return}
  if(busy)rush();
  if(s&&s.classList.contains('ci')){stop();if(introState==='idle')startIntro();else if(introState==='playing')showAll();else enterHall();return}
  if(hasDet(s)){stop();openDet(s);return}
  if(finaleMore()){stop();finaleStep();return}
},{capture:true});

/* how far a brief page can scroll: down to its last line of text, not into the empty bottom of the PDF page */
window.briefHid=im=>{if(im._cb==null){try{const w=80,h=Math.max(1,Math.round(w*im.naturalHeight/im.naturalWidth)),c=document.createElement('canvas');c.width=w;c.height=h;
    const x=c.getContext('2d');x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let last=0;
    for(let y=0;y<h;y++)for(let i=0;i<w;i++){if(d[(y*w+i)*4]<140){last=y;break}}im._cb=(last+2)/h}catch(e){im._cb=1}}
  return Math.max(0,im.offsetHeight*im._cb-.105*im.offsetWidth-im.parentNode.offsetHeight+110)};
/* the brief, once opened by a click, scrolls with the wheel / trackpad instead of turning the page */
addEventListener('wheel',e=>{const br=e.target.closest&&e.target.closest('.brief');if(!br)return;
  e.stopImmediatePropagation();e.preventDefault();
  if(!br._st){if(br.onclick&&Math.abs(e.deltaY)>4&&!br._opening){br._opening=1;br.onclick();setTimeout(()=>br._opening=0,900)}return}
  const pg=br._st===2?br.querySelector('.p2'):br.querySelector('.p1'),im=pg&&pg.querySelector('img');if(!im)return;
  gsap.killTweensOf(im);const hid=briefHid(im);
  const y=gsap.getProperty(im,'y')||0;gsap.to(im,{y:Math.min(0,Math.max(-hid,y-e.deltaY*1.1)),duration:.35,ease:'power2.out',overwrite:true})},{capture:true,passive:false});

/* safety: if a page change ever gets stuck half-way (an error mid-transition), unlock after 2.5 s */
let busySince=0;setInterval(()=>{if(busy){if(!busySince)busySince=Date.now();else if(Date.now()-busySince>2500){busy=false;busySince=0}}else busySince=0},500);
/* idle: the controls fade away when nobody touches the mouse */
let idleT=0;const wake=()=>{body.classList.remove('ui-idle');clearTimeout(idleT);idleT=setTimeout(()=>body.classList.add('ui-idle'),2500)};
addEventListener('mousemove',wake,{passive:true});addEventListener('pointerdown',wake,{passive:true});wake();
/* a busy or slow computer: if the page can't hold 45 pictures a second for 3 seconds, the decoration goes, the content stays */
(()=>{let last=0,n=0,t0=0,slow=0;const f=t=>{if(body.classList.contains('lite'))return;requestAnimationFrame(f);const d=t-last;last=t;
  if(document.hidden||d>400){n=0;t0=t;slow=0;return}/* hidden or covered window: not a slow one */
  n++;if(t-t0>=1000){const fps=n*1000/(t-t0);slow=fps<45?slow+1:0;n=0;t0=t;if(slow>=3)body.classList.add('lite')}};requestAnimationFrame(f)})();
/* first paint */
paintActs(cur<0?0:cur);letterbox(isCine(scenes[cur]));introEnter();
})();
