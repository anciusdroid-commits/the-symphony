/* v3 · "Two masters, every format" — 720p take → Topaz ×3 → 4K → 2 × 4K masters → 50 resolutions × 4 frame rates → 108 files.
   Real data: media/dd/formats.js (sizes) + media/dd/formats_fps.js (cadence probed from the DELIVERY files). */
function fanOut(s){
  const T=s.querySelector('.tile.fanout');if(!T)return {kill(){}};
  const F=(window.DD_FORMATS||[]).slice(),FPS=window.DD_FPS||{};
  const sfx=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  const GR=[{k:'60p',fps:60,lab:'60p',c:'#00DA74',say:'60 pictures a second',who:'Social · DOOH · AMD · LED · Transsion · masters'},
            {k:'50p',fps:50,lab:'50p',c:'#4FC3F7',say:'50 pictures a second',who:'ESPN broadcast · 4K ProRes master'},
            {k:'25p',fps:25,lab:'25p',c:'#FFB84D',say:'25 pictures a second',who:'Squeezeback windows'},
            {k:'25i',fps:25,i:true,lab:'25i · 50i',c:'#B388FF',say:'50 half-pictures a second',who:'DStv · SuperSport · TV'}];
  const grp=d=>{const t=FPS[d.name]||'60p';return t==='50i'?'25i':t};
  const C16='#00DA74',C9='#9FE8FF';
  let tl=null,tl0=null,raf=0,raf2=0;

  function pack(list,x,y,w,h,sc,g){let cx=0,cy=0,row=0;const pos=[],rows=[[]];
    for(const d of list){const iw=Math.max(8,d.w*sc),ih=Math.max(8,d.h*sc);
      if(cx>0&&cx+iw>w){cy+=row+g;cx=0;row=0;rows.push([])}
      const p={d,x:cx,y:cy,w:iw,h:ih};pos.push(p);rows[rows.length-1].push(p);cx+=iw+g;row=Math.max(row,ih)}
    return {pos,rows,used:cy+row}}
  function fit(list,x,y,w,h,g){let lo=0,hi=.5;
    for(let i=0;i<32;i++){const m=(lo+hi)/2,r=pack(list,0,0,w,h,m,g);if(r.used<=h&&r.pos.every(p=>p.w<=w))lo=m;else hi=m}
    const r=pack(list,0,0,w,h,lo,g),dy=(h-r.used)/2;
    r.rows.forEach(row=>{if(!row.length)return;const rw=row[row.length-1].x+row[row.length-1].w,dx=(w-rw)/2;row.forEach(p=>{p.x+=x+dx;p.y+=y+dy})});
    return {pos:r.pos,sc:lo}}
  function fitLanes(lanes,y,h,g,head){let lo=0,hi=.5;const ok=m=>lanes.every(L=>{const r=pack(L.list,0,0,L.w,h-head,m,g);return r.used<=h-head&&r.pos.every(p=>p.w<=L.w)});
    for(let i=0;i<32;i++){const m=(lo+hi)/2;if(ok(m))lo=m;else hi=m}
    const out=new Map();lanes.forEach(L=>{const r=pack(L.list,0,0,L.w,h-head,lo,g);
      r.rows.forEach(row=>{if(!row.length)return;const rw=row[row.length-1].x+row[row.length-1].w,dx=(L.w-rw)/2;row.forEach(p=>{p.x+=L.x+dx;p.y+=y+head;out.set(p.d,p)})})});
    return out}

  function run(){
    if(tl)tl.kill();if(tl0)tl0.kill();cancelAnimationFrame(raf);cancelAnimationFrame(raf2);
    T.innerHTML=`<svg class="fo-lines"></svg><div class="fo-items"></div>
     <div class="fo-u"><video src="media/dd/pb/take_6.mp4" muted loop playsinline></video><i></i><div class="fo-ul"><b>Topaz</b><span></span></div></div>
     <div class="fo-m fo-s"><video src="media/dd/pb/take_6.mp4" muted loop playsinline></video><div class="fo-ml"><b>720p</b>1280×720 · generated</div></div>
     <div class="fo-from"><b>720p</b><span>generated</span><em>Topaz ×3 ↓ 4K</em></div>
     <video class="fo-src" src="media/dd/fmt/rf_sync_v2.mp4" muted loop playsinline preload="auto"></video>
     <div class="fo-m m16"><div class="fo-clip"><canvas width="1280" height="720"></canvas><i class="fo-crop"></i></div><div class="fo-ml"><b>Master 16:9</b>3840×2160</div></div>
     <div class="fo-m m9"><div class="fo-clip"><canvas width="720" height="1280"></canvas></div><b class="fo-bad"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></b><b class="fo-good"><svg viewBox="0 0 24 24"><path d="M5 13l5 5L19 7"/></svg></b><div class="fo-ml"><b>Master 9:16</b>2160×3840</div></div>
     ${GR.map(g=>`<div class="fo-lane" data-k="${g.k}" style="--c:${g.c}"><b>${g.lab}</b><span class="n"></span><strong class="say">${g.say}</strong><em class="tc">00:00:00:00</em><small>${g.who}</small></div>`).join('')}
     <div class="fo-cap"><small></small><b></b></div>
     <div class="fo-count"><b>0</b><small>files</small></div>
     <div class="fo-title"><small>Media Encoder · step 11</small><b>Two masters, every format</b></div>`;
    const $=q=>T.querySelector(q),m16=$('.m16'),m9=$('.m9'),src=$('.fo-s'),up=$('.fo-u'),upT=$('.fo-ul span'),from=$('.fo-from'),svg=$('.fo-lines'),box=$('.fo-items'),capS=$('.fo-cap small'),capB=$('.fo-cap b'),cnt=$('.fo-count b');
    T.querySelectorAll('video').forEach(v=>{v.currentTime=0;v.play().catch(()=>{})});
    const W=T.clientWidth,H=T.clientHeight,portrait=H>W*1.15,P=portrait?12:22,BAND=portrait?118:128;
    T.classList.toggle('fo-portrait',portrait);
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    let chip=null,hero16,hero9,side16,side9,X0,RW,Y0,RH,HEAD;
    if(!portrait){
    /* masters: hero in the middle, then a column on the left */
    const aH=Math.min(W*.6/1.6,(H-BAND)*.74),gp=34,hw=aH+aH*.5625+gp,hx=(W-hw)/2,hy=(H-BAND-aH)/2;
    hero16={left:hx,top:hy+(aH-aH*.5625)/2,width:aH,height:aH*.5625};hero9={left:hx+aH+gp,top:hy,width:aH*.5625,height:aH};
    const a1=Math.min(W*.19,(H-BAND-P-112)/1.75),c1=a1/3,cH=c1*.5625,m0=P+cH+30;
    chip={left:P,top:P,width:c1,height:cH};
    side16={left:P,top:m0,width:a1,height:a1*.5625};side9={left:P+(a1-a1*.5625)/2,top:m0+a1*.5625+44,width:a1*.5625,height:a1};
    X0=P+a1+46;RW=W-P-X0;Y0=P;RH=H-BAND-P;HEAD=70;
    }else{
    /* phone held upright: the masters sit in a row under the title, the files fill the page below */
    const top=64,hw=W-2*P,h16=hw*.5625,h9=Math.min((H-BAND-top)*.42,hw*.9);
    hero16={left:P,top:top+10,width:hw,height:h16};hero9={left:(W-h9*.5625)/2,top:top+10+h16+18,width:h9*.5625,height:h9};
    const sh=Math.min(W*.2,64);
    side16={left:P,top:top,width:sh/.5625,height:sh};side9={left:P+sh/.5625+12,top:top,width:sh*.5625,height:sh};
    X0=P;RW=W-2*P;Y0=top+sh+22;RH=H-BAND-Y0;HEAD=0;
    }
    const capX=X0;$('.fo-cap').style.left=capX+'px';
    /* phase 1: every file at its true proportions, packed */
    const list=F.slice().sort((a,b)=>b.h-a.h||b.w-a.w);
    const p1=fit(list,X0,Y0+HEAD,RW,RH-HEAD,portrait?4:6).pos,P1=new Map(p1.map(p=>[p.d,p]));
    /* phase 2: one lane per frame rate */
    const tot={};list.forEach(d=>{const g=grp(d);tot[g]=(tot[g]||0)+d.w*d.h});
    const wt=GR.map(g=>Math.max(.12,Math.sqrt(tot[g.k]||1))),ws=wt.reduce((a,b)=>a+b,0),LG=portrait?10:18;
    let lanes,P2;
    if(!portrait){
      let lx=X0;
      lanes=GR.map((g,k)=>{const w=(RW-LG*3)*wt[k]/ws;const L={g,x:lx,w,list:list.filter(d=>grp(d)===g.k)};lx+=w+LG;return L});
      const minW=RW*.17;lanes.forEach(L=>{if(L.w<minW){const add=minW-L.w;L.w=minW;const big=lanes.reduce((a,b)=>b.w>a.w?b:a);big.w-=add}});
      lx=X0;lanes.forEach(L=>{L.x=lx;lx+=L.w+LG});
      P2=fitLanes(lanes,Y0+70,RH-70,5,124);
      lanes.forEach(L=>{const el=T.querySelector(`.fo-lane[data-k="${L.g.k}"]`);Object.assign(el.style,{left:L.x+'px',top:(Y0+70)+'px',width:L.w+'px'});el.querySelector('.n').textContent=L.list.length+' files';L.el=el});
    }else{
      /* upright: one row per frame rate — the label on the left, its files packed on the right */
      const LAB=Math.min(118,W*.34),FX=X0+LAB+8,FW=RW-LAB-8;let ly=Y0;
      const hs=GR.map((g,k)=>Math.max(.13,wt[k]/ws));const hsum=hs.reduce((a,b)=>a+b,0);
      lanes=GR.map((g,k)=>{const h=(RH-LG*3)*hs[k]/hsum;return {g,h,list:list.filter(d=>grp(d)===g.k)}});
      const MINH=62;lanes.forEach(L=>{if(L.h<MINH){const add=MINH-L.h;L.h=MINH;const big=lanes.reduce((a,b)=>b.h>a.h?b:a);big.h-=add}});
      lanes.forEach(L=>{L.y=ly;ly+=L.h+LG});
      let lo=0,hi=.5;const ok=m=>lanes.every(L=>{const r=pack(L.list,0,0,FW,L.h,m,3);return r.used<=L.h&&r.pos.every(q=>q.w<=FW)});
      for(let i=0;i<32;i++){const m=(lo+hi)/2;if(ok(m))lo=m;else hi=m}
      P2=new Map();lanes.forEach(L=>{const r=pack(L.list,0,0,FW,L.h,lo,3),dy=(L.h-r.used)/2;
        r.rows.forEach(row=>row.forEach(q=>{q.x+=FX;q.y+=L.y+Math.max(0,dy);P2.set(q.d,q)}))});
      lanes.forEach(L=>{const el=T.querySelector(`.fo-lane[data-k="${L.g.k}"]`);Object.assign(el.style,{left:X0+'px',top:L.y+'px',width:LAB+'px',height:L.h+'px'});el.querySelector('.n').textContent=L.list.length+' files';L.el=el});
    }
    /* items + threads from their master */
    const NS='http://www.w3.org/2000/svg';
    const items=list.map(d=>{const from9=d.h>d.w*1.15;const src=from9?side9:side16;const a=P1.get(d),b=P2.get(d);
      const el=document.createElement('div');el.className='fo-i';el.style.backgroundImage=`url('${d.img}')`;el.style.borderColor=from9?C9:C16;box.appendChild(el);
      const sx=src.left+src.width,sy=src.top+src.height/2,tx=a.x,ty=a.y+a.h/2;
      const path=document.createElementNS(NS,'path');path.setAttribute('d',`M${sx},${sy} C${sx+(tx-sx)*.45},${sy} ${sx+(tx-sx)*.55},${ty} ${tx},${ty}`);path.setAttribute('stroke',from9?C9:C16);svg.appendChild(path);
      const len=path.getTotalLength();path.style.strokeDasharray=len;path.style.strokeDashoffset=len;
      gsap.set(el,{left:src.left+src.width/2,top:src.top+src.height/2,width:4,height:4,opacity:0});
      return {d,el,path,len,a,b,g:GR.find(g=>g.k===grp(d)),sx,sy}});
    /* the reframe, on the real files: one clip holds both masters frame for frame (16:9 on the left, 9:16 on the right), so they never drift.
       In the 9:16 master the 16:9 picture sits at 59% (measured on the two files), the rest is new picture above and below. */
    const midW=portrait?hero16.width:Math.min(W*.56,(H-BAND-122)*16/9),mid16=portrait?hero16:{left:(W-midW)/2,top:Math.max(84,(H-BAND-midW*.5625)/2),width:midW,height:midW*.5625};
    const cw=mid16.height*.5625,crop={left:mid16.left+(mid16.width-cw)/2,top:mid16.top,width:cw,height:mid16.height};
    const rfv=$('.fo-src'),c16=m16.querySelector('canvas').getContext('2d'),c9=m9.querySelector('canvas').getContext('2d'),cropEl=$('.fo-crop'),bad=$('.fo-bad'),good=$('.fo-good'),rf={fit:0,fill:0};
    const mix=(a,b,k)=>a+(b-a)*k;
    let lastK='';const draw=()=>{raf2=requestAnimationFrame(draw);if(rfv.readyState<2)return;
      const key=rfv.currentTime+'|'+rf.fit+'|'+rf.fill;if(key===lastK)return;lastK=key;/* paint only when something changed */
      c16.drawImage(rfv,0,0,1280,720,0,0,1280,720);
      const k=rf.fit,f=rf.fill,x=mix(-777.8,-20.3,k),w=mix(2275.6,756,k),y=mix(0,395.8,k),h=mix(1280,425.2,k);
      if(f>=1){c9.drawImage(rfv,1280,0,720,1280,0,0,720,1280);return}
      c9.fillStyle='#0b1226';c9.fillRect(0,0,720,1280);
      if(k>.02){c9.strokeStyle='rgba(159,232,255,'+(.16*k)+')';c9.lineWidth=2;c9.beginPath();for(let i=80;i<720;i+=80){c9.moveTo(i,0);c9.lineTo(i,1280)}for(let i=80;i<1280;i+=80){c9.moveTo(0,i);c9.lineTo(720,i)}c9.stroke()}
      c9.drawImage(rfv,0,0,1280,720,x,y,w,h);
      if(f>0){const t=395.8*(1-f),b=821+459*f;
        c9.save();c9.beginPath();c9.rect(0,t,720,b-t);c9.clip();c9.globalAlpha=Math.min(1,f*7);c9.drawImage(rfv,1280,0,720,1280,0,0,720,1280);c9.restore();
        const gl=(yy,d)=>{const g=c9.createLinearGradient(0,yy,0,yy+d*90);g.addColorStop(0,'rgba(216,255,233,.95)');g.addColorStop(.12,'rgba(0,218,116,.55)');g.addColorStop(1,'rgba(0,218,116,0)');c9.fillStyle=g;c9.fillRect(0,Math.min(yy,yy+d*90),720,90)};
        c9.globalAlpha=Math.min(1,(1-f)*6);gl(t,1);gl(b,-1);c9.globalAlpha=1}};
    draw();
    gsap.set(m16,{...mid16,opacity:0});gsap.set(m9,{...crop,opacity:0});gsap.set([bad,good],{scale:0});gsap.set(cropEl,{left:'0%',width:'100%',opacity:0});
    gsap.set(T.querySelectorAll('.fo-lane'),{opacity:0,y:-12});gsap.set([capS,capB],{opacity:0});gsap.set($('.fo-count'),{opacity:0});
    const cap=(at,a,b,tw=tl)=>{tw.to([capS,capB],{opacity:0,y:-10,duration:.25},at).add(()=>{capS.textContent=a;capB.innerHTML=b},at+.26).fromTo([capS,capB],{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.08,ease:'power3.out',immediateRender:false},at+.28)};
    const NR=new Set(F.map(d=>d.w+'×'+d.h)).size;
    const n={v:0};
    /* 0 · one 720p take, drawn to scale: a third of the 4K frame. Topaz ×3, and that 4K picture becomes the masters */
    const D0=5.7,bT=portrait?74:72,bw=portrait?hero16.width:Math.min(W*.66,(H-BAND-bT-10)*16/9),big={left:(W-bw)/2,top:portrait?74+(H-BAND-74-bw*.5625)/2:bT,width:bw,height:bw*.5625};
    const sm={left:big.left+big.width/3,top:big.top+big.height/3,width:big.width/3,height:big.height/3},r={v:1280};
    const res=()=>{upT.textContent=`${Math.round(r.v)}×${Math.round(r.v*.5625)}`};res();
    gsap.set(src,{...sm,opacity:0,scale:.9});gsap.set(up,{...sm,opacity:0});gsap.set(from,{opacity:0});
    if(chip)Object.assign(from.style,{left:chip.left+chip.width+12+'px',top:chip.top+'px'});
    tl0=gsap.timeline({delay:.8});
    tl0.add(()=>sfx('push'),0).to(src,{opacity:1,scale:1,duration:.9,ease:'power3.out'},0);
    cap(.1,'Every shot starts small','Generated at 720p',tl0);
    tl0.set(up,{opacity:1},2.5).set(src,{opacity:0},2.52).add(()=>sfx('w2'),2.5)
      .to(up,{...big,duration:1.3,ease:'expo.inOut'},2.55).to(r,{v:3840,duration:1.3,ease:'expo.inOut',onUpdate:res},2.55)
      .fromTo(up.querySelector('i'),{left:'-14%',opacity:1},{left:'104%',duration:1.2,ease:'power1.inOut'},2.9).set(up.querySelector('i'),{opacity:0},4.15);
    cap(2.6,'Topaz · three times wider, nine times the pixels','Upscaled to 4K',tl0);
    tl0.add(()=>sfx('w1'),D0-.75).to(up,{...mid16,duration:.75,ease:'expo.inOut'},D0-.75);
    tl=gsap.timeline({delay:.8+D0});
    /* 1 · the masters come out of it */
    tl.add(()=>{sfx('push');if(rfv.paused)rfv.play().catch(()=>{})},0).to(m16,{opacity:1,duration:.7,ease:'power2.inOut'},0).set(up,{opacity:0},.75);
    cap(.3,'Cut and finished in After Effects','The 16:9 master');
    /* 1b · 16:9 → 9:16. A straight crop first: the title is cut */
    tl.add(()=>sfx('w3'),1.9).to(cropEl,{opacity:1,duration:.25},1.9).to(cropEl,{left:(50-15.82)+'%',width:'31.64%',duration:.9,ease:'expo.inOut'},1.9);
    cap(2.2,'Now for a screen held upright','A crop cuts the title');
    tl.set(m9,{opacity:1},3.9).add(()=>{sfx('w1');m9.classList.add('cut')},3.9).to(cropEl,{opacity:0,duration:.5},3.95)
      .to(m16,{...hero16,duration:1,ease:'expo.inOut'},3.9).to(m9,{...hero9,duration:1,ease:'expo.inOut'},3.9).to(bad,{scale:1,duration:.4,ease:'back.out(3)'},4.7);
    /* the title shrinks until it fits */
    tl.add(()=>{sfx('w2');m9.classList.remove('cut')},5.8).to(bad,{scale:0,duration:.25,ease:'power2.in'},5.75).to(rf,{fit:1,duration:1.1,ease:'expo.inOut'},5.8);
    cap(5.7,'Reframe · the message first','The title shrinks to fit');
    /* the picture grows up and down */
    tl.add(()=>sfx('rise'),7.5).to(rf,{fill:1,duration:1.4,ease:'power2.inOut'},7.5).add(()=>sfx('detail'),8.9).to(good,{scale:1,duration:.5,ease:'back.out(3)'},8.9).to(good,{opacity:0,duration:.4},10.4);
    cap(7.4,'Reframe · then the picture','It grows up and down');
    cap(9.2,'Reframed, not cropped','Two 4K masters');
    const RF=8.2;/* everything below starts after the reframe */
    if(chip)tl.set(src,{...chip},2.7+RF).add(()=>src.classList.add('chip'),2.7+RF).to([src,from],{opacity:1,duration:.6,ease:'power2.out'},3.4+RF);
    /* 2 · masters step aside, every resolution is cut from them */
    tl.add(()=>sfx('w1'),2.7+RF).to(m16,{...side16,duration:1,ease:'expo.inOut'},2.7+RF).to(m9,{...side9,duration:1,ease:'expo.inOut'},2.75+RF).add(()=>m9.classList.add('side'),2.75+RF);
    tl.add(()=>sfx('act'),3.6+RF);
    items.forEach((it,i)=>{const t=3.6+RF+i*.014;
      tl.to(it.path,{strokeDashoffset:0,duration:.6,ease:'power2.out'},t-.05)
        .to(it.el,{left:it.a.x,top:it.a.y,width:it.a.w,height:it.a.h,opacity:1,duration:.85,ease:'power3.out'},t)});
    tl.to($('.fo-count'),{opacity:1,duration:.4},3.6+RF).to(n,{v:F.length,duration:2,ease:'power1.out',onUpdate:()=>cnt.textContent=Math.round(n.v)},3.6+RF);
    cap(3.7+RF,'Media Encoder · one queue',`${NR} resolutions`);
    tl.to(svg.querySelectorAll('path'),{opacity:0,duration:.8},6.6+RF);
    /* 3 · regroup by frame rate, every lane with its own clock */
    tl.add(()=>sfx('w2'),7.3+RF);
    items.forEach((it,i)=>{const k=GR.indexOf(it.g);tl.to(it.el,{left:it.b.x,top:it.b.y,width:it.b.w,height:it.b.h,borderColor:it.g.c,duration:1.1,ease:'expo.inOut'},7.3+RF+k*.1+(i%24)*.008)});
    tl.add(()=>{sfx('w3');startTC()},8.1+RF).to(T.querySelectorAll('.fo-lane'),{opacity:1,y:0,duration:.6,stagger:.12,ease:'power3.out'},8.1+RF);
    cap(7.7+RF,'Every channel, its own cadence','4 frame rates');
    /* 4 · the sum */
    tl.add(()=>sfx('detail'),11.4+RF);tl.to($('.fo-count'),{opacity:0,duration:.5},11.3+RF).to(items.map(it=>it.el),{opacity:.35,duration:1,ease:'power2.out'},11.3+RF);
    cap(11.3+RF,`2 masters · ${NR} resolutions · 4 frame rates`,`<span class="g">${F.length}</span> files`);
  }
  function tc(t,fps,i){const s=Math.floor(t),f=Math.floor((t-s)*fps),p=x=>String(x).padStart(2,'0');
    return `00:00:${p(s%60)}:${p(f)}`+(i?`<i>.${Math.floor(t*fps*2)%2+1}</i>`:'')}
  function startTC(){cancelAnimationFrame(raf);const t0=performance.now();const els=GR.map(g=>T.querySelector(`.fo-lane[data-k="${g.k}"] .tc`));
    const loop=()=>{raf=requestAnimationFrame(loop);const t=(performance.now()-t0)/1000;GR.forEach((g,k)=>{if(els[k])els[k].innerHTML=tc(t,g.fps,g.i)})};loop()}
  T.onclick=()=>run();
  run();
  return {kill(){if(tl)tl.kill();if(tl0)tl0.kill();cancelAnimationFrame(raf);cancelAnimationFrame(raf2);T.querySelectorAll('video').forEach(v=>v.pause())}};
}

/* v3 · "From 720p to 4K" (Video generation) — drawn to scale: nine 720p frames fit in one 4K frame. */
function upScale(s){
  const T=s.querySelector('.tile.upscale');if(!T)return {kill(){}};
  const sfx=n=>{try{window.cineSfx&&window.cineSfx(n)}catch(e){}};
  let tl=null;
  const ST=[['Generate','720p','Every try is cheap, so every shot gets as many as it needs.'],
            ['Choose','one take','Only the take that passes the check moves on.'],
            ['Topaz','×3 · 4K','Three times wider, three times taller: nine times the pixels.'],
            ['After Effects','the masters','The cut, the screens, the logos and the legal, all in 4K.']];
  function run(){
    if(tl)tl.kill();
    T.innerHTML=`<div class="up-4k">${[1,2].map(i=>`<i class="v" style="left:${i*100/3}%"></i><i class="h" style="top:${i*100/3}%"></i>`).join('')}<span>4K · 3840×2160</span></div>
      <div class="up-v"><video src="media/dd/pb/take_6.mp4" muted loop playsinline></video><i></i><u>✓</u></div>
      <div class="up-res"><b></b><small></small></div>
      <ol class="up-st">${ST.map((x,i)=>`<li><em>${i+1}</em><div><b>${x[0]}</b><strong>${x[1]}</strong><p>${x[2]}</p></div></li>`).join('')}</ol>`;
    const $=q=>T.querySelector(q),W=T.clientWidth,H=T.clientHeight,port=H>W*1.05,P=port?14:22,fs=port?14:Math.max(12,Math.min(25,(H-2*P)/21.5)),RH=port?64:fs*3.9;T.style.setProperty('--fs',fs+'px');
    T.classList.toggle('up-port',port);
    const w=port?W-2*P:Math.min(W*.6,(H-2*P-RH)*16/9),h=w*.5625,x=P,y=port?P:Math.max(P,(H-RH-h)/2);
    const F={left:x,top:y,width:w,height:h},C={left:x+w/3,top:y+h/3,width:w/3,height:h/3};
    const fr=$('.up-4k'),v=$('.up-v'),vid=$('.up-v video'),rb=$('.up-res b'),rs=$('.up-res small'),li=[...T.querySelectorAll('.up-st li')],r={v:1280};
    gsap.set(fr,{...F,opacity:0});gsap.set(v,{...C,opacity:0,scale:.9});gsap.set($('.up-res'),{left:x,top:y+h+fs*.7,width:w,opacity:0});
    Object.assign($('.up-st').style,port?{left:P+'px',right:P+'px',top:y+h+RH+16+'px'}:{left:x+w+48+'px',right:P+'px',top:P+'px',height:H-2*P+'px'});
    gsap.set(li,{opacity:.22});gsap.set($('.up-v u'),{scale:0});
    const res=()=>{const a=Math.round(r.v),b=Math.round(r.v*.5625);rb.textContent=`${a} × ${b}`;rs.textContent=(a*b/1e6).toFixed(1)+' million pixels'};res();
    vid.currentTime=0;vid.play().catch(()=>{});
    const on=(i,at)=>{tl.to(li,{opacity:k=>k<i?.62:k===i?1:.22,duration:.4},at).add(()=>li.forEach((l,k)=>l.classList.toggle('on',k===i)),at)};
    tl=gsap.timeline({delay:.7});
    on(0,0);tl.add(()=>sfx('push'),0).to(v,{opacity:1,scale:1,duration:.8,ease:'power3.out'},0).to($('.up-res'),{opacity:1,duration:.5},.3);
    tl.to(fr,{opacity:1,duration:.5},1.7).from(fr.querySelectorAll('.v'),{scaleY:0,duration:.7,stagger:.1,ease:'power3.out'},1.8).from(fr.querySelectorAll('.h'),{scaleX:0,duration:.7,stagger:.1,ease:'power3.out'},1.8).add(()=>sfx('w3'),1.7);
    on(1,3.4);tl.add(()=>sfx('detail'),3.6).to($('.up-v u'),{scale:1,duration:.5,ease:'back.out(3)'},3.6).to($('.up-v u'),{opacity:0,duration:.3},5);
    on(2,5.1);tl.add(()=>sfx('w2'),5.2).to(v,{...F,duration:1.4,ease:'expo.inOut'},5.2).to(r,{v:3840,duration:1.4,ease:'expo.inOut',onUpdate:res},5.2)
      .add(()=>T.classList.add('up-done'),6).fromTo($('.up-v i'),{left:'-14%',opacity:1},{left:'104%',duration:1.3,ease:'power1.inOut'},5.6).set($('.up-v i'),{opacity:0},6.95);
    on(3,8.2);tl.add(()=>sfx('act'),8.2);
  }
  T.onclick=()=>{T.classList.remove('up-done');run()};
  run();
  return {kill(){if(tl)tl.kill();T.classList.remove('up-done');T.querySelectorAll('video').forEach(v=>v.pause())}};
}

