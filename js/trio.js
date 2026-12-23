/* v3 · 24 Dec: quality, quantity, speed as one shot on the full screen. The spot fills the screen, then the wall film
   (media/dd/vid/wall_v1.mp4: every delivered resolution, playing its own file, with its size and place), the seven days, the three words */
function trioRun(s){
  const q=x=>s.querySelector(x),qa=x=>[...s.querySelectorAll(x)],snd=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  const v=q('.tq-v video'),w=q('.tq-w video'),B=qa('.tq-b'),n1=q('.tq-n'),n2=q('.tq-d'),a={n:1};
  gsap.set(q('.tq-v'),{opacity:1});gsap.set(q('.tq-w'),{opacity:0});gsap.set(B,{autoAlpha:0});gsap.set(q('.tq-e'),{autoAlpha:0});gsap.set(q('.tq-s'),{opacity:.25});
  n1.textContent='1';n2.textContent='0';v.muted=w.muted=true;v.currentTime=24.6;v.play().catch(()=>{});w.pause();w.currentTime=0;
  const t=gsap.timeline(),big=(b,at)=>t.fromTo(b,{autoAlpha:0},{autoAlpha:1,duration:.25},at).fromTo(b.querySelector('h2'),{scale:1.5,filter:'blur(14px)'},{scale:1,filter:'blur(0px)',duration:.7,ease:'expo.out'},at).fromTo(b.querySelector('p'),{opacity:0,y:16},{opacity:1,y:0,duration:.5,ease:'power3.out'},at+.35);
  t.add(()=>snd('act'),.5);big(B[0],.5);
  t.to(B[0],{autoAlpha:0,duration:.25},2.75).to(q('.tq-s'),{opacity:0,duration:.25},2.75).add(()=>{w.currentTime=0;w.play().catch(()=>{});snd('push')},2.9).to(q('.tq-w'),{opacity:1,duration:.15},2.95).add(()=>snd('w1'),3.7).add(()=>snd('rise'),5.0)
   .to(q('.tq-s'),{opacity:.66,duration:.5},9.6).add(()=>snd('act'),9.6);big(B[1],9.6);
  t.to(a,{n:108,duration:1,ease:'power1.out',onUpdate:()=>n1.textContent=Math.round(a.n)},9.7);
  t.to(B[1],{autoAlpha:0,duration:.3},12.6).add(()=>snd('act'),12.9);big(B[2],12.9);
  for(let i=0;i<7;i++)t.add(()=>{n2.textContent=i+1;snd('tick')},13.05+i*.24).fromTo(q('.tq-d'),{scale:1.25},{scale:1,duration:.2},13.05+i*.24);
  t.to(B[2],{autoAlpha:0,duration:.3},16.2).to(q('.tq-s'),{opacity:.76,duration:.5},16.2).add(()=>snd('detail'),16.4).to(q('.tq-e'),{autoAlpha:1,duration:.3},16.4)
   .fromTo(q('.tq-e').children,{opacity:0,y:34},{opacity:1,y:0,duration:.6,stagger:.28,ease:'power3.out'},16.4);
  return {kill(){t.progress(1,true).kill();v.pause();w.pause()}}}
