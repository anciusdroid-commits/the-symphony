/* v3 · 23 Dec: quality, quantity, speed as one shot on the full screen. The spot fills the screen, shrinks and becomes one of the
   108 delivered files (formats.js, real proportions), the seven days pass over them, the three words stay. The cost is the next page */
function trioRun(s){
  const q=x=>s.querySelector(x),qa=x=>[...s.querySelectorAll(x)],snd=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  const W=s.clientWidth,H=s.clientHeight,G=3,wall=q('.tq-w'),box=q('.tq-v'),v=q('video');
  const F=(window.DD_FORMATS||[]).slice(0,108).map((f,i)=>({f,k:(i*37)%108,r:Math.min(4,Math.max(.56,f.w/f.h))})).sort((a,b)=>a.k-b.k);
  /* rows that fill the screen edge to edge: find the row height, then stretch every row to the full width */
  const rows=h=>{const R=[];let r=[],x=0;F.forEach(o=>{if(r.length&&x+o.r*h/2>W){R.push(r);r=[];x=0}r.push(o);x+=o.r*h+G});R.push(r);return R};
  let R=null,bs=1e9;for(let h=16;h<400;h+=.5){const T=rows(h),l=T[T.length-1].reduce((a,o)=>a+o.r*h+G,0)/W,e=Math.abs(T.length*(h+G)/H-1)+Math.abs(1-l)*.8;if(e<bs){bs=e;R=T}}
  const rh=(H-G*(R.length-1))/R.length;let y=0,best=null,bd=1e9;wall.innerHTML='';
  R.forEach(r=>{const S=(W-G*(r.length-1))/r.reduce((a,o)=>a+o.r,0);let x=0;r.forEach(o=>{const w=o.r*S,e=document.createElement('i');
    e.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${rh}px;background-image:url('${o.f.img}')`;wall.appendChild(e);
    const d=Math.hypot(x+w/2-W/2,y+rh/2-H/2)+Math.abs(w/rh-16/9)*120;if(d<bd){bd=d;best={x,y,w,h:rh,e}}x+=w+G});y+=rh+G});
  const T=[...wall.children],dist=e=>Math.hypot(e.offsetLeft+e.offsetWidth/2-W/2,e.offsetTop+e.offsetHeight/2-H/2),far=T.filter(e=>e!==best.e).sort((a,b)=>dist(a)-dist(b));
  const B=qa('.tq-b'),n1=q('.tq-n'),n2=q('.tq-d'),a={n:1},d={n:0};
  gsap.set(box,{left:0,top:0,width:W,height:H,opacity:1});gsap.set(B,{autoAlpha:0});gsap.set(q('.tq-e'),{autoAlpha:0});gsap.set(q('.tq-s'),{opacity:.25});gsap.set(best.e,{opacity:0});
  n1.textContent='1';n2.textContent='0';v.muted=true;v.currentTime=3.4;v.play().catch(()=>{});
  const t=gsap.timeline(),big=(b,at)=>t.fromTo(b,{autoAlpha:0},{autoAlpha:1,duration:.25},at).fromTo(b.querySelector('h2'),{scale:1.5,filter:'blur(14px)'},{scale:1,filter:'blur(0px)',duration:.7,ease:'expo.out'},at).fromTo(b.querySelector('p'),{opacity:0,y:16},{opacity:1,y:0,duration:.5,ease:'power3.out'},at+.35);
  /* 1 · quality */
  t.add(()=>snd('act'),.5);big(B[0],.5);
  /* 2 · quantity: the picture takes its place among the other 107 */
  t.to(B[0],{autoAlpha:0,duration:.3},3.3).to(q('.tq-s'),{opacity:0,duration:.4},3.3).add(()=>snd('w1'),3.4)
   .to(box,{left:best.x,top:best.y,width:best.w,height:best.h,duration:1.25,ease:'expo.inOut'},3.4)
   .fromTo(far,{opacity:0,scale:.2},{opacity:1,scale:1,duration:.4,stagger:.016,ease:'back.out(1.6)'},4.1).add(()=>snd('rise'),4.1)
   .to(q('.tq-s'),{opacity:.62,duration:.6},5.7).add(()=>snd('act'),5.8);big(B[1],5.8);
  t.to(a,{n:108,duration:1.7,ease:'power1.out',onUpdate:()=>n1.textContent=Math.round(a.n)},4.2);
  /* 3 · speed: seven days */
  t.to(B[1],{autoAlpha:0,duration:.3},8.5).add(()=>snd('act'),8.8);big(B[2],8.8);
  for(let i=0;i<7;i++)t.add(()=>{n2.textContent=i+1;snd('tick')},8.95+i*.24).fromTo(q('.tq-d'),{scale:1.25},{scale:1,duration:.2},8.95+i*.24);
  /* the three stay, and ask for the next page */
  t.to(B[2],{autoAlpha:0,duration:.3},12.2).to(q('.tq-s'),{opacity:.74,duration:.5},12.2).add(()=>snd('detail'),12.4).to(q('.tq-e'),{autoAlpha:1,duration:.3},12.4)
   .fromTo(q('.tq-e').children,{opacity:0,y:34},{opacity:1,y:0,duration:.6,stagger:.28,ease:'power3.out'},12.4);
  return {kill(){t.progress(1,true).kill();v.pause()}}}
