/* v3 · ABCD — the structure behind the storyboard (Google / YouTube ABCD: Attention, Branding, Connection, Direction).
   Times are real: storyboard v9 frame times + the final VO, transcribed word by word from the aired mix. */
const ABCD_FR=[0,1.4,2.6,4.4,6.0,7.8,9.6,12.4,14.8,16.5,18.3,20.0,24.3,24.9,26.2,27.5];
const ABCD=[
 {k:'A',name:'Attention',c:'#00DA74',rule:'Hook them in the first 5 seconds',
  txt:'A golden ticket fills the frame and the voice opens with the prize: <q>One of these tickets is worth N100M.</q> Four shots in five seconds — music, voice and sound effects from frame one.',
  sp:[[0,5,'Starts strong · 4 shots in 5 s']]},
 {k:'B',name:'Branding',c:'#4FC3F7',rule:'Brand early, often, richly',
  txt:'bet9ja × Detty December on the parachutes at 2.6 s, on the shop at 4.4 s, on the arena and on the end card. Said out loud twice: <q>Bet9ja is dropping…</q> and <q>Only at Bet9ja.</q>',
  sp:[[2.6,4.4,'Logo · parachutes'],[4.4,6.0,'Logo · shop'],[6.4,7.2,'“Bet9ja”'],[24.3,26.2,'“Only at Bet9ja”'],[26.2,30,'Logo · end card']]},
 {k:'C',name:'Connection',c:'#FFB84D',rule:'Make them feel something',
  txt:'A packed shop of real faces, hands holding winning phones, every prize named — iPhones, TVs, Galaxies. What you get, not what we sell.',
  sp:[[6.0,7.8,'A packed shop'],[9.6,12.4,'Bonus Drops · Odds Boosts · Money Back'],[12.4,14.8,'Winners on phones']]},
 {k:'D',name:'Direction',c:'#B388FF',rule:'Tell them what to do',
  txt:'The voice says it: play sports, casino or virtuals every day and earn a golden ticket on the road to N100M — only at Bet9ja. On TV the call to action is spoken: no buttons on screen.',
  sp:[[15.8,23.4,'Play every day → golden ticket'],[24.4,26.2,'Only at Bet9ja']]}];
function abcdRun(s){
  const T=s.querySelector('.tile.abcd');if(!T)return {kill(){}};
  const sfx=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  const v=T.querySelector('video'),ph=T.querySelector('.ab-ph'),big=T.querySelector('.ab-big'),tc=T.querySelector('.ab-tc');
  const lanes=[...T.querySelectorAll('.ab-lane')],thumbs=[...T.querySelectorAll('.ab-th')];let raf=0,last='',tl;
  v.currentTime=0;v.muted=!(typeof soundOn!=='undefined'&&soundOn);v.play().catch(()=>{});
  tl=gsap.timeline();tl.from(T.querySelector('.ab-thumbs'),{opacity:0,y:16,duration:.6,ease:'power3.out'},.6)
    .from(lanes,{opacity:0,x:-30,duration:.5,stagger:.14,ease:'power3.out',onStart:()=>sfx('w2')},1.1);
  function show(L){if(last===L)return;last=L;const a=ABCD.find(x=>x.k===L);
    lanes.forEach(el=>el.classList.toggle('on',el.dataset.k===L));
    if(!a){gsap.to(big,{opacity:.25,duration:.4});return}
    sfx('detail');big.style.setProperty('--c',a.c);
    big.innerHTML=`<b>${a.k}</b><div><small>${a.name}</small><h4>${a.rule}</h4><p>${a.txt}</p></div>`;
    gsap.fromTo(big,{opacity:0,y:18},{opacity:1,y:0,duration:.55,ease:'power3.out'})}
  const loop=()=>{raf=requestAnimationFrame(loop);const t=v.currentTime||0,d=v.duration||30;
    ph.style.left=(t/d*100)+'%';tc.textContent=t.toFixed(1)+' s';
    thumbs.forEach((th,i)=>th.classList.toggle('on',t>=ABCD_FR[i]&&t<(ABCD_FR[i+1]??99)));
    /* the letter on screen: the most specific span under the playhead (D > C > B > A when they overlap) */
    let L='';ABCD.forEach(a=>{if(a.sp.some(p=>t>=p[0]&&t<p[1]))L=a.k});
    T.querySelectorAll('.ab-sp').forEach(sp=>sp.classList.toggle('on',t>=+sp.dataset.a&&t<+sp.dataset.b));
    if(L)show(L)};
  loop();
  const seek=e=>{const r=T.querySelector('.ab-track').getBoundingClientRect();const x=(e.clientX-r.left)/r.width;if(x<0||x>1)return;v.currentTime=x*(v.duration||30);v.play().catch(()=>{})};
  T.querySelector('.ab-tl').onclick=seek;
  return {kill(){tl.progress(1,true).kill();cancelAnimationFrame(raf);v.pause()}};
}
function abcdHTML(){
  const X=t=>(t/30*100).toFixed(2)+'%';
  return `<div class="tile abcd"><div class="ab-top">
    <div class="ab-vid"><video src="media/dd/vid/v82_final.mp4" playsinline preload="auto"></video><div class="lab"><b>v82</b> · the spot that aired · <span class="ab-tc">0.0 s</span></div></div>
    <div class="ab-big"></div></div>
   <div class="ab-tl"><div class="ab-track">
    <div class="ab-thumbs">${ABCD_FR.map((t,i)=>`<div class="ab-th" style="left:${X(t)};width:${X((ABCD_FR[i+1]??30)-t)}"><img src="media/dd/sbv/v9/${String(i).padStart(2,'0')}.jpg" alt=""><em>${t.toFixed(1)}</em></div>`).join('')}</div>
    ${ABCD.map(a=>`<div class="ab-lane" data-k="${a.k}" style="--c:${a.c}"><span class="ab-k"><b>${a.k}</b>${a.name}</span><div class="ab-row">${a.sp.map(p=>`<i class="ab-sp" data-a="${p[0]}" data-b="${p[1]}" style="left:${X(p[0])};width:${X(p[1]-p[0])}"><span>${p[2]}</span></i>`).join('')}</div></div>`).join('')}
    <div class="ab-ph"></div></div></div></div>`;
}
