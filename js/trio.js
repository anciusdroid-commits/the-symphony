/* v4 · 24 Dec: quality, quantity, speed on click. Each word is animated as what it says:
   Quality  · word and picture start as big pixels and sharpen in five steps (from the 4K master)
   Quantity · the spot bursts into every delivered resolution, the word multiplies and snaps back into one
   Speed    · the wall flies past, the word shoots in and brakes, seven days tick faster and faster
   then the three words together, then the question. → / click / wheel / swipe = next one, ← = one back. */
let TQ=null;
function trioRun(s){
  const q=x=>s.querySelector(x),qa=x=>[...s.querySelectorAll(x)];let quiet=false,k=-1,T=null,raf=0,lv=-1,dead=false;
  const snd=n=>{if(!quiet)try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  const V=[q('.tq-v video'),q('.tq-w video'),q('.tq-f video')],L=[q('.tq-v'),q('.tq-w'),q('.tq-f')],LOOP=[0,1.5,1],B=qa('.tq-b'),S=q('.tq-s'),E=q('.tq-e'),EM=q('.tq-e em'),W=qa('.tq-e strong'),c=q('.tq-c'),x=c.getContext('2d'),flash=q('.tq-fl');
  V.forEach((v,i)=>{v.muted=true;v.onended=()=>{if(dead)return;v.currentTime=LOOP[i];v.play().catch(()=>{})}});
  const layer=(i,at)=>{V.forEach((v,j)=>{if(j!==i)v.pause()});L.forEach((l,j)=>gsap.set(l,{opacity:j===i?1:0,scale:1}));if(at!=null)try{V[i].currentTime=at}catch(e){}V[i].play().catch(()=>{})};
  /* the pixel version: picture + word drawn together on a tiny canvas, blown up without smoothing */
  const h=B[0].querySelector('h2'),draw=()=>{raf=requestAnimationFrame(draw);if(lv<0)return;
    const PW=s.offsetWidth,PH=s.offsetHeight,n=[22,40,72,136,270][lv],m=Math.max(2,Math.round(n*PH/PW)),v=V[0];if(c.width!==n||c.height!==m){c.width=n;c.height=m}
    x.fillStyle='#070a14';x.fillRect(0,0,n,m);
    if(v.readyState>1){const a=v.videoWidth/v.videoHeight,b=n/m,fit=PW<PH?a>b:a<b,w=fit?n:m*a,g=fit?n/a:m;x.imageSmoothingEnabled=true;x.drawImage(v,(n-w)/2,(m-g)/2,w,g)}
    x.fillStyle='rgba(7,10,20,.42)';x.fillRect(0,0,n,m);
    x.fillStyle='#fff';x.font=`900 ${parseFloat(getComputedStyle(h).fontSize)*n/PW}px "Nunito Sans",Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('QUALITY',n/2,(h.offsetTop+h.offsetHeight*.53)*m/PH)};
  const pix=i=>{lv=i;gsap.set(c,{opacity:i<0?0:1});if(i>=0&&!raf)draw();if(i<0){cancelAnimationFrame(raf);raf=0}};
  const pop=(t,el,at)=>t.set(el,{autoAlpha:0,y:26},0).to(el,{autoAlpha:1,y:0,duration:.45,ease:'power3.out'},at);
  const STEP=[
    ()=>{const h=B[0].querySelector('h2'),t=gsap.timeline(),d=.45;layer(0,0);gsap.set(S,{opacity:.42});gsap.set(B[0],{autoAlpha:1});t.set(h,{opacity:0},0);pix(0);
      t.add(()=>snd('tq1'),d);for(let i=1;i<5;i++)t.add(()=>pix(i),d+i*.2);
      t.add(()=>pix(-1),d+1).set(h,{opacity:1},d+1).set(flash,{opacity:.55},d+1).to(flash,{opacity:0,duration:.5,ease:'power2.out'},d+1.01)
       .set(h,{scale:1.1},d+1).to(h,{scale:1,duration:.9,ease:'expo.out'},d+1.01).set(L[0],{scale:1.07},d+1).to(L[0],{scale:1,duration:1.6,ease:'expo.out'},d+1.01)
       .set(h,{'--sh':'-30%'},d+1).to(h,{'--sh':'130%',duration:1.1,ease:'power2.inOut'},d+1.05);
      pop(t,B[0].querySelector('p'),d+1.35);return t},
    ()=>{const b=B[1],h=b.querySelector('h2'),n=b.querySelector('.tq-n'),P=[...b.querySelectorAll('p span')],G=[...b.querySelectorAll('.tq-g i')],o={n:0},t=gsap.timeline();layer(1,quiet?1.5:0);n.textContent='0';
      gsap.set(b,{autoAlpha:1});t.set(S,{opacity:0},0).set(h,{opacity:0},0).set(G,{opacity:0,y:0},0).add(()=>snd('tq2'),0);
      /* copies of the word pile up from the middle outwards, then collapse into one */
      G.forEach((g,i)=>{const r=Math.ceil((i+1)/2)*(i%2?1:-1);t.set(g,{y:r*.8+'em'},0).to(g,{opacity:.9-.17*Math.abs(r),duration:.05},.16+i*.085)});
      t.to(G,{y:0,duration:.2,ease:'power3.in'},.95).set(G,{opacity:0},1.15).set(h,{opacity:1,scale:1.32},1.15).to(h,{scale:1,duration:.8,ease:'expo.out'},1.16).to(S,{opacity:.62,duration:.35},1.05).set(flash,{opacity:.35},1.15).to(flash,{opacity:0,duration:.4},1.16);
      P.forEach((p,i)=>{pop(t,p,1.5+i*.38);t.add(()=>snd('tick'),1.5+i*.38)});t.to(o,{n:108,duration:.8,ease:'power2.out',onUpdate:()=>n.textContent=Math.round(o.n)},1.5);return t},
    ()=>{const b=B[2],h=b.querySelector('h2'),G=[...b.querySelectorAll('.tq-g i')],D=[...b.querySelectorAll('.tq-days i')],n=b.querySelector('.tq-d'),t=gsap.timeline(),W=s.offsetWidth;layer(2,quiet?1:0);n.textContent='0';
      gsap.set(b,{autoAlpha:1});t.set(S,{opacity:.12},0).to(S,{opacity:.6,duration:.4},.4).add(()=>snd('tq3'),0).set(D,{'--f':0},0)
       .set(h,{x:-1.25*W,skewX:-28,opacity:1},0).to(h,{x:.035*W,duration:.4,ease:'power1.in'},.04).to(h,{x:0,duration:.6,ease:'elastic.out(1,.55)'},.44).to(h,{skewX:12,duration:.09,ease:'power2.out'},.44).to(h,{skewX:0,duration:.7,ease:'elastic.out(1,.4)'},.53);
      G.forEach((g,i)=>t.set(g,{x:-1.25*W,skewX:-28,opacity:.5-.09*i},0).to(g,{x:.02*W,duration:.4+.05*(i+1),ease:'power1.in'},.04).to(g,{opacity:0,duration:.12},.42+.05*(i+1)));
      pop(t,b.querySelector('.tq-days'),.5);pop(t,b.querySelector('p'),.55);
      let at=.75;for(let i=0;i<7;i++){t.add(()=>n.textContent=i+1,at).set(n,{scale:1.35},at).to(n,{scale:1,duration:.16},at+.01).to(D[i],{'--f':1,duration:.1,ease:'none'},at).set(D[i],{scaleY:1.7},at).to(D[i],{scaleY:1,duration:.25,ease:'power2.out'},at+.01);at+=.24-.022*i}
      return t},
    ()=>{const t=gsap.timeline();layer(2,quiet?1:null);gsap.set(E,{autoAlpha:1});t.set(EM,{autoAlpha:0},0).set(W,{opacity:0,scale:1,x:0,y:0,skewX:0,filter:'none'},0).to(S,{opacity:.78,duration:.3},0).add(()=>snd('tq4'),0)
       .set(W[0],{opacity:1,filter:'blur(18px)'},.05).to(W[0],{filter:'blur(0px)',duration:.3,ease:'steps(4)'},.05)
       .set(W[1],{opacity:1,scale:1.5},.39).to(W[1],{scale:1,duration:.4,ease:'expo.out'},.4)
       .set(W[2],{opacity:1,x:-s.offsetWidth,skewX:-24},.55).to(W[2],{x:0,duration:.2,ease:'power1.in'},.55).to(W[2],{skewX:0,duration:.6,ease:'elastic.out(1,.4)'},.75);return t},
    ()=>{const t=gsap.timeline();layer(2,quiet?1:null);gsap.set(E,{autoAlpha:1});gsap.set(S,{opacity:.78});t.set(W,{opacity:1,scale:1,x:0,skewX:0,filter:'none'},0).add(()=>snd('tq5'),0).to(W,{opacity:.26,duration:.4},.1).to(S,{opacity:.86,duration:.4},.1)
       .set(EM,{autoAlpha:0,scale:2.2},0).to(EM,{autoAlpha:1,scale:1,duration:.3,ease:'power3.in'},.09).to(EM,{scale:1.05,duration:.07},.39).to(EM,{scale:1,duration:.5,ease:'power2.out'},.46);return t}];
  const show=(n,back)=>{if(T){T.progress(1,true);T.kill()}pix(-1);k=n;quiet=!!back;gsap.set(B,{autoAlpha:0});gsap.set(E,{autoAlpha:0});gsap.set(flash,{opacity:0});T=STEP[n]();if(back){T.progress(1);quiet=false}};
  show(0);
  const me=TQ={next(){if(k>=STEP.length-1)return false;show(k+1);return true},prev(){if(k<=0)return false;show(k-1,true);return true},get k(){return k}};
  return {kill(){dead=true;if(T){T.progress(1,true);T.kill()}pix(-1);V.forEach(v=>v.pause());if(TQ===me)TQ=null}}}
/* the steps answer to everything that turns a page, before the page does */
(()=>{
const on=()=>typeof scenes!=='undefined'&&cur>=0&&scenes[cur]&&scenes[cur].dataset.kind==='trio'&&!(document.getElementById('toc')||{classList:{contains(){}}}).classList.contains('on');
const NX=['ArrowRight','ArrowDown',' ','PageDown','Enter'],PV=['ArrowLeft','ArrowUp','PageUp'];
const step=d=>!TQ||(d>0?TQ.next():TQ.prev());           /* page still coming in: the press is not lost to the next page */
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||!on())return;const d=NX.includes(e.key)?1:PV.includes(e.key)?-1:0;if(!d)return;
  if((e.repeat)||step(d)){e.preventDefault();e.stopImmediatePropagation()}},{capture:true});
let wl=0;addEventListener('wheel',e=>{if(!on())return;const t=Date.now();if(t-wl<1100){e.stopImmediatePropagation();return}if(Math.abs(e.deltaY)<4)return;if(step(e.deltaY>0?1:-1)){wl=t;e.stopImmediatePropagation()}},{capture:true,passive:true});
addEventListener('click',e=>{if(!on()||!e.target.closest)return;const b=e.target.closest('#next,#prev');if(b){if(step(b.id==='next'?1:-1)){e.preventDefault();e.stopImmediatePropagation()}return}
  if(e.target.closest('.scene.trio')&&!step(1))go(cur+1)},{capture:true});
})();
