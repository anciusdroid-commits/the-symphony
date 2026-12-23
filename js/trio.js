/* v3 · 23 Dec: quality, quantity, speed, at a very small cost. The thumbnails are the real delivered files (formats.js) */
function trioRun(s){
  const q=x=>s.querySelector(x),qa=x=>[...s.querySelectorAll(x)],snd=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  const w=q('.tr-w');if(!w.children.length)w.innerHTML=(window.DD_FORMATS||[]).slice(0,108).map((f,i)=>[f,(i*37)%108]).sort((a,b)=>a[1]-b[1]).map(([f])=>`<i style="--r:${Math.min(4.2,Math.max(.5,f.w/f.h)).toFixed(3)};background-image:url('${f.img}')"></i>`).join('');
  /* the biggest height at which all 108 fit in the box */
  const W=w.clientWidth-14,H=w.clientHeight-14,R=[...w.children].map(i=>parseFloat(i.style.getPropertyValue('--r')));let h=60;
  for(;h>8;h-=.5){let x=0,n=1;R.forEach(r=>{const k=r*h+3;if(x+k>W+3){n++;x=0}x+=k});if(n*(h+3)<=H)break}
  w.style.setProperty('--h',h+'px');
  const v=q('video'),P=qa('.tr-p'),cnt=q('.tr-n'),day=qa('.tr-d i'),dn=q('.tr-dn'),o={n:0},d={n:0};
  v.muted=true;v.currentTime=0;v.play().catch(()=>{});cnt.textContent='0';dn.textContent='0';
  const t=gsap.timeline();
  P.forEach((p,i)=>{const at=.3+i*2.1;t.add(()=>snd(i===2?'rise':'act'),at).from(p,{opacity:0,y:50,duration:.8,ease:'power3.out'},at).from(p.querySelector('h3'),{opacity:0,scale:1.25,duration:.6,ease:'power3.out'},at+.25).from(p.querySelector('p'),{opacity:0,duration:.5},at+.7)});
  t.from(w.children,{opacity:0,scale:.3,duration:.35,stagger:.013,ease:'back.out(2)'},2.7).to(o,{n:108,duration:1.7,ease:'power1.out',onUpdate:()=>cnt.textContent=Math.round(o.n)},2.7);
  day.forEach((x,i)=>t.fromTo(x,{backgroundColor:'rgba(255,255,255,.12)'},{backgroundColor:'#00DA74',duration:.16},4.9+i*.2).add(()=>snd('tick'),4.9+i*.2));
  t.to(d,{n:7,duration:1.4,ease:'none',onUpdate:()=>dn.textContent=Math.round(d.n)},4.9);
  t.add(()=>snd('detail'),6.9).from(q('.tr-end'),{opacity:0,y:24,duration:.8,ease:'power3.out'},6.9);
  return {kill(){t.progress(1,true).kill();v.pause()}}}
