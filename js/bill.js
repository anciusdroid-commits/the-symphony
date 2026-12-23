/* v3 · 23 Dec: the bill as three plain columns on one scale (0 to $135k). Ranges set by Alex: filmed 75-135k, AI agency 60-80k.
   Solid = the low end, light = up to the high end. In-house: about $1.2k of subscriptions */
function billRun(s){
  const q=x=>s.querySelector(x),snd=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  const t=gsap.timeline();
  t.from(q('.kick'),{opacity:0,y:-10,duration:.5},.1).from(q('h2'),{opacity:0,y:30,duration:.7,ease:'power3.out'},.2).from(q('.v3sub'),{opacity:0,duration:.6},.6);
  [...s.querySelectorAll('.v3c')].forEach((c,i)=>{const at=1+i*1.9;
    t.add(()=>snd(i===2?'act':'rise'),at).from(c.querySelector('.v3l'),{opacity:0,y:16,duration:.5},at)
     .from(c.querySelector('u'),{scaleY:0,transformOrigin:'50% 100%',duration:1.2,ease:'power3.out'},at+.1)
     .from(c.querySelector('b'),{opacity:0,y:24,duration:.7,ease:'power3.out'},at+.7)});
  t.from(q('.v3p'),{opacity:0,y:10,duration:.5},6);
  return {kill(){t.progress(1,true).kill()}}}
