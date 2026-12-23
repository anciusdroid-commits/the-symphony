/* v3 · 23 Dec: the bill, three ways to make the same campaign. Filmed: $75–130k · AI agency: $30–80k · in-house: $1.2k.
   The bars share one scale, 0 to $130,000: solid = the low end, light = up to the high end */
function billRun(s){
  const q=x=>s.querySelector(x),qa=x=>[...s.querySelectorAll(x)],snd=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}},f=n=>'$'+Math.round(n).toLocaleString('en-US');
  const t=gsap.timeline(),cols=qa('.b3 .c'),rows=qa('.b3g .r');
  t.from(q('.kick'),{opacity:0,y:-10,duration:.5},.1).from(q('h2'),{opacity:0,y:30,duration:.7,ease:'power3.out'},.2);
  cols.forEach((c,i)=>{const at=.8+i*1.7,b=c.querySelector('.n b'),o={n:0},r=rows[i];
    b.textContent='$0';
    t.add(()=>snd(i===2?'act':'w'+(i+1)),at).from(c,{opacity:0,y:40,duration:.7,ease:'power3.out'},at)
     .to(o,{n:+b.dataset.n,duration:1.2,ease:'power2.out',onUpdate:()=>b.textContent=f(o.n)},at+.1)
     .from(c.querySelectorAll('li'),{opacity:0,x:-16,duration:.4,stagger:.1},at+.35)
     .from(r.querySelector('em'),{opacity:0,duration:.4},at+.2)
     .from(r.querySelectorAll('i'),{scaleX:0,transformOrigin:'0 50%',duration:.9,stagger:.35,ease:'power3.out'},at+.3)
     .from(r.querySelector('span'),{opacity:0,x:-10,duration:.4},at+1.1)});
  t.from(qa('.b3s>div'),{opacity:0,y:26,duration:.7,stagger:.45,ease:'power3.out'},6.1).add(()=>snd('detail'),6.1).from(q('.srcs'),{opacity:0,duration:.6},7.2);
  return {kill(){t.progress(1,true).kill()}}}
