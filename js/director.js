/* v3 · 22 Dec · the director. Loaded after v3.js, before cine.js (cine wraps enter()).
   → on the switch page flips the director ON first, and only then turns the page. A click or T flips it any time. */
(()=>{
const N=typeof GEVO!=='undefined'?GEVO.reduce((t,g)=>t+g[1].length,0):30;
document.querySelectorAll('[data-refused]').forEach(e=>e.textContent=N);
/* ---- Alex's call: one real decision per step, matched by page title ---- */
const CALL={
 'The storyboard':'Four boards were not good enough. The fifth one, v9, went to the client.',
 'Every credit, approved':'Nothing is generated until he says “generate”. If After Effects can do it, AI doesn’t touch it.',
 'Two minds, one answer':'Claude and Gemini propose. He decides.',
 'Made for this spot':'AI never draws the logo. It is always the official file.',
 'The whole story, in Blender':'The whole scene in 3D, camera included. A flat sketch was not enough.',
 'How we prompt now':'Every prompt names the camera, the lens and the settings, like on a real shoot.',
 'The generations':N+' takes refused, each one for a reason he can name.',
 'From v1 to v82':'82 was too many, and that one was on him. Now every shot is approved on paper before AI makes it.',
 'Casting the music':'Two tracks refused. The third one stayed.',
 'A guide voice, then a real one':'AI voices only as a guide. What Nigeria hears is a real actor.',
 'Every hit, its own sound':'If it moves, it must be heard, on its exact frame.',
 'Where it all comes together':'The legal lines stay on screen from the first frame to the last.',
};
document.querySelectorAll('.scene.prac').forEach(s=>{const t=(s.querySelector('h3')||{}).textContent,c=CALL[t];if(!c)return;
  const d=document.createElement('div');d.className='acall';d.innerHTML=`<em>Alex’s call</em><span>${c}</span>`;s.querySelector('.ph').after(d)});

/* ---- Director OFF / ON ---- */
const S=[[0,'The ticket','Flat gold, lost in the confetti.','Real metal, one clean flip, in the campaign’s own colours.'],
 [3.29,'Over Lagos','Shapeless parachutes. No brand on them.','The brand is on the parachute, and you can read it in the air.'],
 [4.42,'The dive','A green blob falls in the street.','One hero gift to follow, all the way to the door.'],
 [6.58,'The shop','A quiet room watching football. Nothing happens.','The room jumps on the goal and the ticket bursts on the TV.'],
 [9.54,'The offers','We push into a football pitch. Where is the offer?','Bonus Drops, Odds Boosts, Money Back. Each one gets its moment.'],
 [12.5,'The prizes','Too many hands. Nobody can read the prizes.','Three phones, three prizes. You read them in a second.'],
 [14.29,'Into the Smart TV','The phone melts into light too early.','We go through the Smart TV and come out in another world.'],
 [15.92,'Sports','Stuck in the room, looking at a TV on a wall.','We are inside the game, above the city.'],
 [17.58,'Casino and Virtuals','Two worlds, both tiny, in the corner of a wall.','Each world fills the screen and the golden ticket leads the way.'],
 [20.42,'The ticket returns','The ticket is back, and we don’t know from where.','It flies out of the last world and turns to face us.'],
 [22.04,'The flip','The sign just sits on the ticket. No payoff.','The ticket breaks into gold dust and becomes the sign.'],
 [24.25,'The finale','Palm trees. Wrong stage.','The sign, the prizes, the fire. One frame to remember.'],
 [27.29,'The end','No end card. No legal line.','Official logo, legal line, 18+. Ready for TV.']];
const D=document.querySelector('.scene.dsw');if(!D)return;
const q=x=>D.querySelector(x),von=q('.von'),vof=q('.voff'),sw=q('.sw'),tk=q('.ticks');tk.innerHTML=S.map(()=>'<i></i>').join('');
const ti=[...tk.children];let on=false,flipped=false,k=-1,raf=0,fade=null;
const paint=f=>{const t=von.currentTime||0;let n=0;S.forEach((x,i)=>{if(t>=x[0]-.02)n=i});if(n===k&&!f)return;k=n;
  q('.shot small').textContent=`Shot ${n+1} of ${S.length} · ${S[n][1]}`;const p=q('.shot p');p.textContent=S[n][on?3:2];
  ti.forEach((x,i)=>x.classList.toggle('p',i<=n));D.classList.toggle('end',n===S.length-1);
  gsap.fromTo(p,{y:10},{y:0,duration:.3,ease:'power3.out'})};
const vol=()=>{if(fade)fade.kill();if(on){von.muted=!soundOn;fade=gsap.to(von,{volume:1,duration:.12})}else fade=gsap.to(von,{volume:0,duration:.12,onComplete:()=>von.muted=true})};
const set=v=>{on=v;D.classList.toggle('on1',on);sw.setAttribute('aria-checked',on);q('.sw span').innerHTML=`Director <b>${on?'ON':'OFF'}</b>`;
  q('.state').textContent=on?'The spot that aired: v82.':'The first take of every shot, cut to the same timing.';vol();paint(true)};
const flip=()=>{flipped=true;if(!soundOn)document.getElementById('sound').click();set(!on);if(window.cineSfx)cineSfx(on?'act':'w2')};
sw.onclick=e=>{e.stopPropagation();sw.blur();flip()};q('.scrn').onclick=flip;
const start=()=>{von.currentTime=0;vof.currentTime=0;von.play().catch(()=>{von.muted=true;von.play().catch(()=>{})});vof.play().catch(()=>{})};
von.onended=start;
const loop=()=>{raf=requestAnimationFrame(loop);paint();if(!von.seeking&&!vof.seeking&&!vof.ended&&!von.ended&&Math.abs(von.currentTime-vof.currentTime)>.12)vof.currentTime=von.currentTime};
document.getElementById('sound').addEventListener('click',()=>setTimeout(vol,0));
/* ---- every musician plays the same four notes once, on his own instrument; then silence while Alex speaks ---- */
const SIG={};document.querySelectorAll('.scene.char').forEach(s=>{const a=new Audio('audio/site/sig_'+s.dataset.id+'_v01.mp3?v=1');a.preload='none';SIG[s.dataset.id]=a});
/* a new act opens on the track itself: from the drop for a few bars, then it fades and leaves the room to Alex */
const act=new Audio('audio/site/opening_B_v01.mp3?v=1');act.preload='auto';
const burst=(s,len)=>{const c=gsap.delayedCall(.35,()=>{if(!soundOn)return;gsap.killTweensOf(act);act.currentTime=15.307;act.volume=.8;act.play().catch(()=>{});gsap.to(act,{volume:0,duration:1.9,delay:len,ease:'sine.in',onComplete:()=>act.pause()})});
  loops.get(s).push({kill(){c.kill();gsap.killTweensOf(act);gsap.to(act,{volume:0,duration:.35,onComplete:()=>act.pause()})}})};
document.getElementById('sound').addEventListener('click',()=>{if(!soundOn)act.pause()});
const sig=s=>{if(s.dataset.id==='stage')return burst(s,5.7);if(s.dataset.id==='cello')return burst(s,1.9);
  const a=SIG[s.dataset.id];if(!a)return;a.preload='auto';
  const c=gsap.delayedCall(1.15,()=>{if(!soundOn)return;a.currentTime=0;a.volume=.85;a.play().catch(()=>{})});
  loops.get(s).push({kill(){c.kill();gsap.to(a,{volume:0,duration:.25,onComplete:()=>a.pause()})}})};
document.getElementById('sound').addEventListener('click',()=>{if(!soundOn)Object.values(SIG).forEach(a=>a.pause())});
const e0=enter;
enter=function(s){
  if(s!==D&&!s.classList.contains('director')){e0(s);if(s.classList.contains('char'))sig(s);else if(s.dataset.title==='The orchestra')setTimeout(()=>{if(scenes[cur]===s)burst(s,1.9)},0);else if(s.dataset.kind==='credits')setTimeout(()=>{if(scenes[cur]===s)burst(s,14)},0);return}
  const i=scenes.indexOf(s);wakeVids(s);wakeVids(scenes[i+1]);wakeVids(scenes[i+2],'metadata');killLoops(s);const L=loops.get(s),tl=gsap.timeline();
  if(s===D){flipped=false;k=-1;von.volume=0;set(false);start();cancelAnimationFrame(raf);loop();
    tl.from(q('.scrn'),{opacity:0,scale:.95,duration:.8,ease:'power3.out'},.1).from(D.querySelectorAll('.side>*'),{opacity:0,y:24,duration:.6,stagger:.12,ease:'power3.out'},.35);
    L.push({kill(){cancelAnimationFrame(raf);von.pause();vof.pause()}})}
  else{tl.from(s.querySelector('.por'),{opacity:0,scale:.8,duration:1,ease:'expo.out'},.15).from(s.querySelectorAll('.t1>*:not(.duty)'),{opacity:0,y:30,duration:.7,stagger:.16,ease:'power3.out'},.4).from(s.querySelectorAll('.duty div'),{opacity:0,y:30,duration:.6,stagger:.3,ease:'power3.out'},1.3)}
  L.push(tl)};
addEventListener('keydown',e=>{if(scenes[cur]!==D||e.target.tagName==='INPUT'||busy)return;const t=document.getElementById('toc');if(t&&t.classList.contains('on'))return;
  if(e.key==='t'||e.key==='T'){flip();return}
  if(['ArrowRight','ArrowDown',' ','PageDown','Enter'].includes(e.key)&&!flipped){e.preventDefault();e.stopImmediatePropagation();flip()}},{capture:true});
})();
