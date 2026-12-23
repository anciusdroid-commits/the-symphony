/* v3 · 23 Dec: "One picture became the ending" (Nano Banana + Photoshop) and the rolling credits.
   The four stages are the real files: Detty December/Images/Generic image.jpg (Design) → arena_v3_banner_nopeople → K9_finale_centered_OFFICIAL → v82 from 23.4 s */
const OP=[
 ['The still','One picture, from the Design team.','media/dd/one/1_design.jpg'],
 ['Cleared','The crowd and the tickets go out. Now a camera can move in here.','media/dd/one/2_clean.jpg'],
 ['Turned to face us','Same stage, same sign, same prizes. New angle, with fire.','media/dd/one/3_front.jpg'],
 ['It moves','The last seconds of the spot, as they aired.','media/dd/one/4_aired.mp4']];
function onePicHTML(){
  return `<div class="tile onepic"><div class="op-s">${OP.map((o,i)=>i<3?`<div class="op-l" data-k="${i}"><img src="${o[2]}" alt="${o[0]}"></div>`:`<div class="op-l" data-k="3"><video src="${o[2]}" muted playsinline preload="auto"></video></div>`).join('')}<i class="op-bar"></i></div>
   <ol class="op-r">${OP.map((o,i)=>`<li data-k="${i}"><b>${i+1}</b><div><strong>${o[0]}</strong><span>${o[1]}</span></div></li>`).join('')}</ol></div>`}
function onePicRun(s){
  const T=s.querySelector('.tile.onepic');if(!T)return {kill(){}};
  const Ls=[...T.querySelectorAll('.op-l')],R=[...T.querySelectorAll('.op-r li')],bar=T.querySelector('.op-bar'),v=T.querySelector('video'),snd=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  let k=-1,wait=null,wipe=null;
  const show=(n,auto)=>{
    if(wait)wait.kill();if(wipe)wipe.progress(1).kill();
    Ls.forEach((l,i)=>gsap.set(l,{zIndex:i===n?3:i===k?2:1,autoAlpha:i===n||i===k?1:0}));
    R.forEach((r,i)=>{r.classList.toggle('on',i===n);r.classList.toggle('done',i<n)});
    const l=Ls[n],m=l.firstElementChild;v.pause();
    if(n===3){v.currentTime=0;v.muted=!soundOn;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}else gsap.fromTo(m,{scale:1},{scale:1.07,duration:6,ease:'none',overwrite:true});
    if(k>=0&&n!==k){snd(n===3?'rise':'w'+(1+n%3));
      wipe=gsap.timeline().fromTo(l,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.1,ease:'power2.inOut'},0).fromTo(bar,{left:'0%',opacity:1},{left:'100%',duration:1.1,ease:'power2.inOut'},0).set(bar,{opacity:0})}
    else gsap.set(l,{clipPath:'inset(0 0% 0 0)'});
    k=n;if(auto&&n<3)wait=gsap.delayedCall(n===0?3.4:3.1,()=>show(n+1,true))};
  R.forEach((r,i)=>r.onclick=e=>{e.stopPropagation();show(i,false)});
  const vol=()=>{v.muted=!soundOn};document.getElementById('sound').addEventListener('click',vol);
  gsap.set(bar,{opacity:0});show(0,true);
  return {kill(){if(wait)wait.kill();if(wipe)wipe.progress(1).kill();gsap.killTweensOf(Ls.map(l=>l.firstElementChild));v.pause();document.getElementById('sound').removeEventListener('click',vol)}}}

/* the credits roll once and stop on the last line */
function creditsRun(s){
  const r=s.querySelector('.cr-roll'),end=s.querySelector('.cr-end'),H=innerHeight;gsap.killTweensOf(r);gsap.set(r,{y:0});
  const stop=-(end.offsetTop+end.offsetHeight/2-H/2),go=H*.72,d=innerWidth<820?15:17;
  const t=gsap.fromTo(r,{y:go},{y:stop,duration:d,ease:'sine.inOut'});return t}
