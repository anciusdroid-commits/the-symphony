/* v3 · 24 Dec: the bill as three horizontal bars on one scale (0 to $135k). Rounded estimates, ranges set by Alex.
   Solid = the low end, fading = up to the high end */
function billRun(s){
  const q=x=>s.querySelector(x),snd=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}},t=gsap.timeline();
  t.from(q('.kick'),{opacity:0,y:-10,duration:.5},.1).from(q('h2'),{opacity:0,y:30,duration:.7,ease:'power3.out'},.2).from(q('.v3sub'),{opacity:0,duration:.6},.6);
  [...s.querySelectorAll('.h3r')].forEach((r,i)=>{const at=1+i*1.7;
    t.add(()=>snd(i===2?'act':'rise'),at).from(r.querySelector('.h3l'),{opacity:0,x:-30,duration:.5,ease:'power3.out'},at)
     .from(r.querySelector('u'),{scaleX:0,transformOrigin:'0 50%',duration:i===2?.4:1.3,ease:'power3.out'},at+.15)
     .from(r.querySelector('.h3n'),{opacity:0,x:-40,duration:.6,ease:'power3.out'},at+(i===2?.4:.95))});
  return {kill(){t.progress(1,true).kill()}}}
