/* Micro animations: entrance + scroll reveal + hover polish (modelled on staffingfordoctors.com motion). */
(function(){
  if(window.__microAnim)return;window.__microAnim=1;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css=[
  '@keyframes ma-arrive{0%{opacity:0;translate:0 14px}100%{opacity:1;translate:0 0}}',
  '@keyframes ma-media{0%{opacity:0;clip-path:inset(8% 8% 8% 8% round 14px);scale:1.06}100%{opacity:1;clip-path:inset(0 0 0 0 round 0);scale:1}}',
  '[data-ma="armed"]{opacity:0;translate:0 40px}',
  '[data-ma="armed"][data-ma-m="media"]{translate:none;clip-path:inset(14% 10% 14% 10% round 28px);scale:1.1}',
  '[data-ma="armed"][data-ma-m="wipe"]{translate:0 14px;clip-path:inset(-200px 100% -200px -200px)}',
  '[data-ma="in"]{opacity:1;translate:0 0;transition:opacity .55s cubic-bezier(.33,1,.68,1) var(--ma-d,0ms),translate 1.1s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms)}',
  '[data-ma="in"][data-ma-m="media"]{clip-path:inset(0 0 0 0 round 0);scale:1;transition:opacity .4s ease var(--ma-d,0ms),clip-path 1s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms),scale 1.2s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms)}',
  '[data-ma="in"][data-ma-m="wipe"]{clip-path:inset(-200px -200px -200px -200px);transition:opacity .35s ease var(--ma-d,0ms),translate .9s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms),clip-path .9s cubic-bezier(.76,0,.24,1) var(--ma-d,0ms)}',
  /* Per-section variants (apply to plain reveals, not media/wipe) */
  '[data-ma-v="left"] [data-ma="armed"]:not([data-ma-m]){translate:-70px 0}',
  '[data-ma-v="right"] [data-ma="armed"]:not([data-ma-m]){translate:70px 0}',
  '[data-ma-v="zoom"] [data-ma="armed"]:not([data-ma-m]){translate:0 20px;scale:.86}',
  '[data-ma-v="blur"] [data-ma="armed"]:not([data-ma-m]){translate:0 18px;filter:blur(14px)}',
  '[data-ma-v="flip"] [data-ma="armed"]:not([data-ma-m]){translate:0 30px;transform:perspective(900px) rotateX(28deg);transform-origin:50% 100%}',
  '[data-ma-v="tilt"] [data-ma="armed"]:not([data-ma-m]){translate:50px 40px;rotate:3deg}',
  '[data-ma-v="curtain"] [data-ma="armed"]:not([data-ma-m]){translate:0 24px;clip-path:inset(55% 0 0 0 round 18px)}',
  '[data-ma-v] [data-ma-s="l"][data-ma="armed"]:not([data-ma-m]){translate:-70px 0}',
  '[data-ma-v] [data-ma-s="r"][data-ma="armed"]:not([data-ma-m]){translate:70px 0}',
  '[data-ma-v] [data-ma="in"]:not([data-ma-m]){scale:1;rotate:0deg;filter:none;transition:opacity .7s cubic-bezier(.33,1,.68,1) var(--ma-d,0ms),translate 1.1s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms),scale 1.1s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms),rotate 1.1s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms),filter .9s ease var(--ma-d,0ms),transform 1.1s cubic-bezier(.16,1,.3,1) var(--ma-d,0ms),clip-path 1s cubic-bezier(.76,0,.24,1) var(--ma-d,0ms)}',
  '[data-ma-v="curtain"] [data-ma="in"]:not([data-ma-m]){clip-path:inset(-400px -400px -400px -400px)}',
  '.ma-scroll{overflow-x:auto!important;overflow-y:hidden;scrollbar-width:none;cursor:grab;-webkit-user-select:none;user-select:none;overscroll-behavior-x:contain}','.ma-scroll::-webkit-scrollbar{display:none}','.ma-scroll.ma-drag{cursor:grabbing}','.ma-scroll img{-webkit-user-drag:none}',
  '@media (min-width:900px){main>section.h3 h1.ma-r,main>section.h3 h1.ma-r span{font-size:clamp(38px,3.6vw,52px)!important;line-height:1.1!important;letter-spacing:-.02em!important}main>section.h3 .h3-desc.ma-r{font-size:clamp(15.5px,1.3vw,17px)!important;line-height:1.6!important}.ma-r-sec{padding-top:clamp(104px,11vw,140px)!important;padding-bottom:clamp(104px,11vw,140px)!important}h2.ma-r{font-size:clamp(34px,3.3vw,46px)!important;line-height:1.12!important;letter-spacing:-.02em!important}h3.ma-r{font-size:clamp(18px,1.6vw,21px)!important;line-height:1.25!important}p.ma-r{font-size:clamp(16px,1.35vw,17px)!important;line-height:1.65!important}p.ma-r-c{font-size:clamp(15px,1.25vw,16px)!important;line-height:1.6!important}}',
  'ol.tl,ul.tl{overflow:visible!important}',
  '.ma-hero{animation:ma-arrive .7s cubic-bezier(.16,1,.3,1) both;animation-delay:var(--ma-d,0ms)}',
  '.ma-hero-media{animation:ma-media 1.2s cubic-bezier(.16,1,.3,1) both}',
  '.ma-lift{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s,border-color .35s}',
  '.ma-lift:hover{transform:translateY(-4px);box-shadow:0 22px 44px -22px rgba(76,29,149,.35)}',
  'a.ma-btn,button.ma-btn{transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s,filter .25s}',
  'a.ma-btn:hover,button.ma-btn:hover{transform:translateY(-2px);box-shadow:0 14px 28px -14px rgba(76,29,149,.5)}',
  'a.ma-btn:active,button.ma-btn:active{transform:translateY(0) scale(.98)}',
  '.lk-chip i,.ma-btn svg{transition:transform .35s cubic-bezier(.2,.7,.2,1)}',
  '.lk-chip:hover i{transform:translate(2px,-2px) rotate(8deg)}',
  '.ma-btn:hover svg{transform:translateX(3px)}',
  '@media (prefers-reduced-motion: reduce){[data-ma]{opacity:1!important;translate:none!important;clip-path:none!important;scale:none!important;filter:none!important;rotate:none!important;transition:none!important}.ma-hero,.ma-hero-media{animation:none!important}.ma-lift:hover,.ma-btn:hover{transform:none}}'
  ].join('\n');
  var st=document.createElement('style');st.id='micro-anim-css';st.textContent=css;(document.head||document.documentElement).appendChild(st);

  function ready(fn){document.readyState!=='loading'?fn():document.addEventListener('DOMContentLoaded',fn)}
  ready(function(){
    var skip='header,nav,.nav,.nav-dd,.ctl-vp,.ctl-tr,[class*="marquee"],[class*="ticker"],.ai-bar,dialog,[role="dialog"],#v6frame';
    function bad(el){return !el||el.closest(skip)}


    /* Roomier type + spacing (desktop), only on normal-sized text and sections */
    if(!document.getElementById('roomy-type')&&window.matchMedia('(min-width:900px)').matches){
      var fs=function(e){return parseFloat(getComputedStyle(e).fontSize)};
      var hh=document.querySelector('main>section.h3');
      if(hh){var h1e=hh.querySelector('h1');if(h1e)h1e.classList.add('ma-r');var de=hh.querySelector('.h3-desc');if(de)de.classList.add('ma-r')}
      document.querySelectorAll('main>section').forEach(function(sec){
        if(sec.classList.contains('h3'))return;
        var pt=parseFloat(getComputedStyle(sec).paddingTop);if(pt>=56&&!sec.classList.contains('vid'))sec.classList.add('ma-r-sec');
        sec.querySelectorAll('h2').forEach(function(h){var z=fs(h);if(z>=28&&z<=40)h.classList.add('ma-r')});
        sec.querySelectorAll('h3').forEach(function(h){var z=fs(h);if(z>=16&&z<=21)h.classList.add('ma-r')});
        sec.querySelectorAll('p').forEach(function(p){if(bad(p))return;var z=fs(p);if(z<14.9||z>17)return;
          p.classList.add(p.closest('[class*="card"],li,[class*="tile"],.fq-item,details,.xs-c,.ps-tile,.dl-row')?'ma-r-c':'ma-r')});
      });
    }
    /* Buttons and cards: hover polish */
    document.querySelectorAll('a[class*="btn"],button[class*="btn"],a[class*="cta"],.pi-cta a,a.lk-chip').forEach(function(b){if(!bad(b))b.classList.add('ma-btn')});
    document.querySelectorAll('.ps-tile,.dl-row,.fq-item,[class*="card"]:not([class*="cards"]),[class*="tile"]:not([class*="tiles"])').forEach(function(c){if(!bad(c)&&!c.closest('a.ma-btn'))c.classList.add('ma-lift')});

    /* Sliders: keep auto-slide, but let people drag / trackpad-scroll them */
    function slider(track){
      var vp=track.parentElement;if(!vp||track.__ma)return;track.__ma=1;
      var cs=getComputedStyle(track),dur=parseFloat(cs.animationDuration)||40,name=cs.animationName||'';
      var dir=/ctlslide/.test(name)?-1:1; /* ctlslide moves cards to the right */
      track.style.animation='none';track.style.transform='none';
      vp.classList.add('ma-scroll');
      var half=track.scrollWidth/2;if(half<vp.clientWidth*0.6){half=0}
      var speed=half?half/dur:0,pos=half?(dir<0?half:0):0,paused=false,drag=null,last=0,idle=0;
      vp.scrollLeft=pos;
      function wrap(){if(!half)return;if(pos<0)pos+=half;if(pos>=half)pos-=half;}
      function tick(t){var dt=last?Math.min(64,t-last)/1000:0;last=t;
        if(!paused&&!drag&&!reduce&&t>idle&&speed){pos+=dir*speed*dt;wrap();vp.scrollLeft=pos}
        requestAnimationFrame(tick)}
      requestAnimationFrame(tick);
      vp.addEventListener('mouseenter',function(){paused=true});
      vp.addEventListener('mouseleave',function(){paused=false;drag=null;vp.classList.remove('ma-drag')});
      vp.addEventListener('scroll',function(){if(Math.abs(vp.scrollLeft-pos)>1.5){pos=vp.scrollLeft;var p=pos;wrap();if(p!==pos)vp.scrollLeft=pos;idle=performance.now()+1500}},{passive:true});
      vp.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;drag={x:e.clientX,s:vp.scrollLeft,moved:false};vp.classList.add('ma-drag')});
      window.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>4)drag.moved=true;pos=drag.s-dx;wrap();vp.scrollLeft=pos});
      window.addEventListener('pointerup',function(){if(!drag)return;var m=drag.moved;drag=null;vp.classList.remove('ma-drag');idle=performance.now()+1500;
        if(m)vp.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation()},{capture:true,once:true})});
      vp.addEventListener('dragstart',function(e){e.preventDefault()});
    }
    document.querySelectorAll('.ctl-tr,.pi-mq-t,.mq').forEach(slider);
    if(reduce)return;

    /* Hero: first heading block arrives on load */
    var h1=document.querySelector('main h1, h1');
    var hero=h1&&(h1.closest('section,header.hero,[class*="hero"]')||h1.parentElement);
    if(hero&&!hero.closest('.nav,nav')){
      var seq=[];
      hero.querySelectorAll('h1,h2,h3,p,ul,ol,a[class*="btn"],a[class*="cta"],[class*="pill"],[class*="badge"],[class*="eyebrow"],[class*="kicker"]').forEach(function(e){
        if(bad(e))return;for(var i=0;i<seq.length;i++)if(seq[i].contains(e))return;seq.push(e)});
      seq.slice(0,8).forEach(function(e,i){e.style.setProperty('--ma-d',(i*90)+'ms');e.classList.add('ma-hero')});
      hero.querySelectorAll('img,video').forEach(function(m){if(!bad(m)&&m.getBoundingClientRect().width>220)m.classList.add('ma-hero-media')});
    }

    /* Scroll reveal */
    var vh=window.innerHeight||800,targets=[];
    function arm(el,m,d){
      if(bad(el)||el.dataset.ma||(hero&&hero.contains(el)))return;
      var r=el.getBoundingClientRect(),vw=window.innerWidth||1200;if(r.top<vh*0.92||r.left>=vw-4||r.right<=4||r.width<12||r.height<12)return;
      for(var p=el.parentElement;p&&p!==document.body;p=p.parentElement){var ox=getComputedStyle(p).overflowX;if((ox==='auto'||ox==='scroll')&&p.scrollWidth>p.clientWidth+4)return} /* already visible: leave it alone */
      el.dataset.ma='armed';if(m)el.dataset.maM=m;el.style.setProperty('--ma-d',(d||0)+'ms');targets.push(el)}
    var MAP=[['#education-vetting','tilt'],['#overview','blur'],['#before-after','split'],['#process','flip'],['#details','left'],['#controls','zoom'],['#questions','right'],['#sources','curtain'],['#related','tilt'],['#what-we-do','split'],['.vid','zoom'],['.team','flip'],['.story','curtain'],['#services','split'],['.tl','right'],['.pc','zoom'],['.proc','left'],['#software','blur'],['.sec','curtain'],['.fq','left'],['.conv','zoom'],['.ct','blur'],['.eng','flip'],['.tint-lilac','tilt'],['.tint-soft','blur'],
      ['#education-vetting','tilt'],['#overview','blur'],['#before-after','split'],['#process','flip'],['#details','left'],['#controls','zoom'],['#questions','right'],['#sources','curtain'],['#related','tilt'],['.author','curtain'],['.plan-cta','zoom']];
    var CYCLE=['split','zoom','blur','left','flip','curtain','right','tilt'],ci=0;
    document.querySelectorAll('section,.pi-sec').forEach(function(sec){
      if(hero&&(sec===hero||sec.contains(hero)||hero.contains(sec)))return;
      if(sec.parentElement&&sec.parentElement.closest('[data-ma-v]'))return;
      var v=null;for(var k=0;k<MAP.length;k++){if(sec.matches(MAP[k][0])){v=MAP[k][1];break}}
      if(!v)v=CYCLE[ci++%CYCLE.length];
      sec.dataset.maV=v==='split'?'left':v;
      var hw=(v==='zoom'||v==='blur'||v==='flip'||v==='curtain'||v==='tilt')?null:'wipe';
      sec.querySelectorAll('h2').forEach(function(h){arm(h,hw,0)});
      sec.querySelectorAll('img,.vid .frame').forEach(function(m){if(m.getBoundingClientRect().width>260)arm(m,'media',80)});
      /* grids / lists of cards: stagger children */
      sec.querySelectorAll('*').forEach(function(g){
        if(g.children.length<2||g.children.length>14||bad(g))return;
        var ds=getComputedStyle(g).display;if(ds!=='grid'&&ds!=='inline-grid'&&!(ds==='flex'&&g.children.length>=3&&getComputedStyle(g).flexWrap==='wrap'))return;
        Array.prototype.forEach.call(g.children,function(c,i){arm(c,null,Math.min(i,6)*110);if(v==='split'&&c.dataset.ma)c.dataset.maS=i%2?'r':'l'})});
      sec.querySelectorAll('h3,p,.dl-row,.fq-item,.tl > *').forEach(function(e){if(!e.closest('[data-ma]'))arm(e,null,60)});
    });
    if(!('IntersectionObserver' in window)){targets.forEach(function(e){e.dataset.ma='in'});return}
    var map=new Map();
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){(map.get(en.target)||[]).forEach(function(t){t.dataset.ma='in';setTimeout(function(){t.style.clipPath='none'},1800+(parseInt(t.style.getPropertyValue('--ma-d'))||0))});io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
    targets.forEach(function(e){/*clear clips after reveal*/var cv=e.closest('[data-ma-v]'),w=(e.dataset.maM==='wipe'||(cv&&cv.dataset.maV==='curtain'&&!e.dataset.maM))?e.parentElement:e;if(!map.has(w))map.set(w,[]);map.get(w).push(e);io.observe(w)});
    /* Safety: never leave content hidden */
    setTimeout(function(){document.querySelectorAll('[data-ma="armed"]').forEach(function(e){var r=e.getBoundingClientRect();if(r.top<vh)e.dataset.ma='in'})},4000);
  });
})();
