/* v3 · "Two masters, every format" — 2 × 4K masters → 50 resolutions × 4 frame rates → 108 files.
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
  let tl=null,raf=0;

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
    if(tl)tl.kill();cancelAnimationFrame(raf);
    T.innerHTML=`<svg class="fo-lines"></svg><div class="fo-items"></div>
     <div class="fo-m m16"><video src="media/dd/vid/v82_final.mp4" muted loop playsinline></video><div class="fo-ml"><b>Master 16:9</b>3840×2160 · 4K</div></div>
     <div class="fo-m m9"><video src="media/dd/fmt/move_vertical.mp4" muted loop playsinline></video><div class="fo-ml"><b>Master 9:16</b>2160×3840 · 4K</div></div>
     ${GR.map(g=>`<div class="fo-lane" data-k="${g.k}" style="--c:${g.c}"><b>${g.lab}</b><span class="n"></span><strong class="say">${g.say}</strong><em class="tc">00:00:00:00</em><small>${g.who}</small></div>`).join('')}
     <div class="fo-cap"><small></small><b></b></div>
     <div class="fo-count"><b>0</b><small>files</small></div>
     <div class="fo-title"><small>Media Encoder · step 11</small><b>Two masters, every format</b></div>`;
    const $=q=>T.querySelector(q),m16=$('.m16'),m9=$('.m9'),svg=$('.fo-lines'),box=$('.fo-items'),capS=$('.fo-cap small'),capB=$('.fo-cap b'),cnt=$('.fo-count b');
    T.querySelectorAll('video').forEach(v=>{v.currentTime=0;v.play().catch(()=>{})});
    const W=T.clientWidth,H=T.clientHeight,portrait=H>W*1.15,P=portrait?12:22,BAND=portrait?118:128;
    T.classList.toggle('fo-portrait',portrait);
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    let hero16,hero9,side16,side9,X0,RW,Y0,RH,HEAD;
    if(!portrait){
    /* masters: hero in the middle, then a column on the left */
    const aH=Math.min(W*.6/1.6,(H-BAND)*.74),gp=34,hw=aH+aH*.5625+gp,hx=(W-hw)/2,hy=(H-BAND-aH)/2;
    hero16={left:hx,top:hy+(aH-aH*.5625)/2,width:aH,height:aH*.5625};hero9={left:hx+aH+gp,top:hy,width:aH*.5625,height:aH};
    const a1=Math.min(W*.19,(H-BAND-P-70)/1.5625);
    side16={left:P,top:P,width:a1,height:a1*.5625};side9={left:P+(a1-a1*.5625)/2,top:P+a1*.5625+44,width:a1*.5625,height:a1};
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
    gsap.set(m16,{...hero16,opacity:0,scale:.9});gsap.set(m9,{...hero9,opacity:0,scale:.9});
    gsap.set(T.querySelectorAll('.fo-lane'),{opacity:0,y:-12});gsap.set([capS,capB],{opacity:0});gsap.set($('.fo-count'),{opacity:0});
    const cap=(at,a,b)=>{tl.to([capS,capB],{opacity:0,y:-10,duration:.25},at).add(()=>{capS.textContent=a;capB.innerHTML=b},at+.26).fromTo([capS,capB],{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.08,ease:'power3.out',immediateRender:false},at+.28)};
    const NR=new Set(F.map(d=>d.w+'×'+d.h)).size;
    const n={v:0};
    tl=gsap.timeline({delay:.8});
    /* 1 · the source */
    tl.add(()=>sfx('push'),0).to([m16,m9],{opacity:1,scale:1,duration:1.2,ease:'power3.out',stagger:.18},0);
    cap(.3,'The source','Two 4K masters');
    /* 2 · masters step aside, every resolution is cut from them */
    tl.add(()=>sfx('w1'),2.7).to(m16,{...side16,duration:1,ease:'expo.inOut'},2.7).to(m9,{...side9,duration:1,ease:'expo.inOut'},2.75);
    tl.add(()=>sfx('act'),3.6);
    items.forEach((it,i)=>{const t=3.6+i*.014;
      tl.to(it.path,{strokeDashoffset:0,duration:.6,ease:'power2.out'},t-.05)
        .to(it.el,{left:it.a.x,top:it.a.y,width:it.a.w,height:it.a.h,opacity:1,duration:.85,ease:'power3.out'},t)});
    tl.to($('.fo-count'),{opacity:1,duration:.4},3.6).to(n,{v:F.length,duration:2,ease:'power1.out',onUpdate:()=>cnt.textContent=Math.round(n.v)},3.6);
    cap(3.7,'Media Encoder · one queue',`${NR} resolutions`);
    tl.to(svg.querySelectorAll('path'),{opacity:0,duration:.8},6.6);
    /* 3 · regroup by frame rate, every lane with its own clock */
    tl.add(()=>sfx('w2'),7.3);
    items.forEach((it,i)=>{const k=GR.indexOf(it.g);tl.to(it.el,{left:it.b.x,top:it.b.y,width:it.b.w,height:it.b.h,borderColor:it.g.c,duration:1.1,ease:'expo.inOut'},7.3+k*.1+(i%24)*.008)});
    tl.add(()=>{sfx('w3');startTC()},8.1).to(T.querySelectorAll('.fo-lane'),{opacity:1,y:0,duration:.6,stagger:.12,ease:'power3.out'},8.1);
    cap(7.7,'Every channel, its own cadence','4 frame rates');
    /* 4 · the sum */
    tl.add(()=>sfx('detail'),11.4);tl.to($('.fo-count'),{opacity:0,duration:.5},11.3).to(items.map(it=>it.el),{opacity:.35,duration:1,ease:'power2.out'},11.3);
    cap(11.3,`2 masters · ${NR} resolutions · 4 frame rates`,`<span class="g">${F.length}</span> files`);
  }
  function tc(t,fps,i){const s=Math.floor(t),f=Math.floor((t-s)*fps),p=x=>String(x).padStart(2,'0');
    return `00:00:${p(s%60)}:${p(f)}`+(i?`<i>.${Math.floor(t*fps*2)%2+1}</i>`:'')}
  function startTC(){cancelAnimationFrame(raf);const t0=performance.now();const els=GR.map(g=>T.querySelector(`.fo-lane[data-k="${g.k}"] .tc`));
    const loop=()=>{raf=requestAnimationFrame(loop);const t=(performance.now()-t0)/1000;GR.forEach((g,k)=>{if(els[k])els[k].innerHTML=tc(t,g.fps,g.i)})};loop()}
  T.onclick=()=>run();
  run();
  return {kill(){if(tl)tl.kill();cancelAnimationFrame(raf);T.querySelectorAll('video').forEach(v=>v.pause())}};
}
