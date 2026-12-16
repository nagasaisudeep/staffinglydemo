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
  'html body .ma-cta.ma-cta.ma-cta,html body header .ma-cta.ma-cta.ma-cta{background:#752dc8!important;background-image:linear-gradient(135deg,#8235d9,#752dc8 55%,#6927b5)!important;border-color:#752dc8!important;color:#fff!important}','html body .ma-cta.ma-cta.ma-cta:hover,html body header .ma-cta.ma-cta.ma-cta:hover{background-image:linear-gradient(135deg,#752dc8,#6524b0)!important;box-shadow:0 14px 28px -14px rgba(117, 45, 200,.65)!important}',
  'ol.tl,ul.tl{overflow:visible!important}',
  '.ma-hero{animation:ma-arrive .7s cubic-bezier(.16,1,.3,1) both;animation-delay:var(--ma-d,0ms)}',
  '.ma-hero-media{animation:ma-media 1.2s cubic-bezier(.16,1,.3,1) both}',
  '.ma-lift{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s,border-color .35s}',
  '.ma-lift:hover{transform:translateY(-4px);box-shadow:0 22px 44px -22px rgba(85, 28, 150,.35)}',
  'a.ma-btn,button.ma-btn{transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s,filter .25s}',
  'a.ma-btn:hover,button.ma-btn:hover{transform:translateY(-2px);box-shadow:0 14px 28px -14px rgba(85, 28, 150,.5)}',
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

    /* v12: CTAs in the logo blue (#752dc8) */
    (function(){
      function navy(cs){var m=((cs.backgroundColor||'')+' '+(cs.backgroundImage||'')).match(/rgba?\((\d+), (\d+), (\d+)(, ([\d.]+))?/g)||[];
        return m.some(function(t){var v=t.match(/[\d.]+/g).map(Number);if(v.length>3&&v[3]<0.6)return false;return v[2]>v[0]+25&&v[2]>v[1]+10&&v[2]<170&&(v[0]+v[1]+v[2])<300})}
      function tagCta(){document.querySelectorAll('a,button,input[type=submit]').forEach(function(e){
        if(e.classList.contains('ma-cta'))return;if(e.matches('.on,.pp-li,[data-ai],.ai-bar a,[aria-selected="true"],[role="tab"]')||e.offsetWidth<60||e.closest('nav .nav-dd,.nav-dd'))return;
        if(navy(getComputedStyle(e)))e.classList.add('ma-cta')});
    }
    tagCta();window.addEventListener('load',tagCta);setTimeout(tagCta,1500);setTimeout(tagCta,4000);
    })();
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

;(function(){function add(){if(document.getElementById('v13-glass-nav-js'))return;var s=document.createElement('style');s.id='v13-glass-nav-js';s.textContent="header.nav{background:transparent!important;border-bottom:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:10px 16px 0!important}\nheader.nav>.wrap{background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,.28))!important;-webkit-backdrop-filter:blur(22px) saturate(1.8)!important;backdrop-filter:blur(22px) saturate(1.8)!important;border:1px solid rgba(255,255,255,.7)!important;border-radius:999px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(75,29,149,.06),0 14px 40px -24px rgba(37,17,55,.35)!important}";(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="header.nav ul,html body header.nav ul{background:linear-gradient(135deg,rgba(255,255,255,.45),rgba(255,255,255,.15))!important;-webkit-backdrop-filter:blur(14px) saturate(1.6)!important;backdrop-filter:blur(14px) saturate(1.6)!important;border:1px solid rgba(255,255,255,.65)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(75,29,149,.08),0 6px 18px -12px rgba(37,17,55,.3)!important}header.nav ul li>button:hover,header.nav ul li>a:hover{background:rgba(255,255,255,.5)!important}";function add(){if(document.getElementById('v13-glass-menu-js'))return;var s=document.createElement('style');s.id='v13-glass-menu-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html body header.nav>.wrap{background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.06))!important;-webkit-backdrop-filter:blur(12px) saturate(1.8)!important;backdrop-filter:blur(12px) saturate(1.8)!important;border:1px solid rgba(255,255,255,.75)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(75,29,149,.10),0 10px 30px -18px rgba(37,17,55,.35)!important}html body header.nav ul{background:linear-gradient(135deg,rgba(255,255,255,.18),rgba(255,255,255,.02))!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:1px solid rgba(255,255,255,.6)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.8)!important}";function add(){if(document.getElementById('v13-glass-clear-js'))return;var s=document.createElement('style');s.id='v13-glass-clear-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html body section.h3 img.h3-fg{display:none!important}html body section.h3 .h3-ai.h3-ai.h3-ai{background:transparent!important;box-shadow:none!important;border:0!important;padding:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-top:0!important}html body section.h3 .h3-ai.h3-ai .ai-bar.ai-bar{background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,.25))!important;-webkit-backdrop-filter:blur(16px) saturate(1.6)!important;backdrop-filter:blur(16px) saturate(1.6)!important;border:1px solid rgba(255,255,255,.75)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 12px 30px -20px rgba(37,17,55,.35)!important}";function add(){if(document.getElementById('v13-hero-fix-js'))return;var s=document.createElement('style');s.id='v13-hero-fix-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html body section.h3 .h3-card.h3-card{height:auto!important;min-height:max(720px,calc(100vh - 40px))!important}html body section.h3 .h3-card .h3-inner.h3-inner{height:auto!important;flex:0 0 auto!important}html body section.h3 .h3-card .h3-stats{margin-top:24px!important}";function add(){if(document.getElementById('v13-hero-fit-js'))return;var s=document.createElement('style');s.id='v13-hero-fit-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html body header.nav.nav>.wrap{position:relative!important;background:linear-gradient(180deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.38) 55%,rgba(255,255,255,.48) 100%)!important;-webkit-backdrop-filter:blur(28px) saturate(1.9) brightness(1.06)!important;backdrop-filter:blur(28px) saturate(1.9) brightness(1.06)!important;border:1px solid rgba(255,255,255,.8)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -1px 1px rgba(255,255,255,.35),inset 0 0 0 1px rgba(255,255,255,.18),0 18px 40px -22px rgba(37,17,55,.45),0 2px 6px -2px rgba(37,17,55,.12)!important;overflow:hidden!important;isolation:isolate}html body header.nav.nav>.wrap::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;background:linear-gradient(115deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 28%,rgba(255,255,255,0) 72%,rgba(255,255,255,.3) 100%)}html body header.nav.nav ul{background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}";function add(){if(document.getElementById('v13-glass-frost-js'))return;var s=document.createElement('style');s.id='v13-glass-frost-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html body header.nav.nav.nav>.wrap{background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,.28))!important;-webkit-backdrop-filter:blur(22px) saturate(1.8)!important;backdrop-filter:blur(22px) saturate(1.8)!important;border:0!important;outline:0!important;border-radius:999px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(75,29,149,.06),0 14px 40px -24px rgba(37,17,55,.35)!important;overflow:visible!important}html body header.nav.nav.nav>.wrap::before{content:none!important;display:none!important}html body header.nav.nav.nav ul{background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}";function add(){if(document.getElementById('v13-glass-dh-js'))return;var s=document.createElement('style');s.id='v13-glass-dh-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html body:has(#v6frame) header.nav.nav{position:sticky!important;z-index:1000!important;pointer-events:none}html body:has(#v6frame) header.nav.nav>.wrap{pointer-events:auto}html body:has(#v6frame) header.nav.nav .nav-dd{pointer-events:auto}";function add(){if(document.getElementById('v13-nav-overlay-js'))return;var s=document.createElement('style');s.id='v13-nav-overlay-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html body main section.h3 .h3-card.h3-card img.h3-bg.h3-bg{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 18%)!important;mask-image:linear-gradient(90deg,transparent 0,#000 18%)!important}";function add(){if(document.getElementById('v13-hero-edge-js'))return;var s=document.createElement('style');s.id='v13-hero-edge-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html.in-v6 body section.h3 .h3-card.h3-card:has(.h3-vc) .h3-inner.h3-inner{padding-top:96px!important}html body section.h3 .h3-card.h3-card:has(.h3-vc){min-height:0!important;height:auto!important;padding-bottom:56px!important}html body .pi-ai3::before{filter:hue-rotate(52deg) saturate(1.15)!important}";function add(){if(document.getElementById('v13-ent-hero-js'))return;var s=document.createElement('style');s.id='v13-ent-hero-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var F='"Plus Jakarta Sans",system-ui,sans-serif';var css="html:not(#_a):not(#_b) body,html:not(#_a):not(#_b) body button,html:not(#_a):not(#_b) body input,html:not(#_a):not(#_b) body select,html:not(#_a):not(#_b) body textarea{font-family:"+F+"!important}"
+"html:not(#_a):not(#_b) body h1,html:not(#_a):not(#_b) body h2,html:not(#_a):not(#_b) body h1 *,html:not(#_a):not(#_b) body h2 *{font-family:"+F+"!important;font-weight:800!important;letter-spacing:-0.03em!important;line-height:1.2!important;font-style:normal!important}"
+"html:not(#_a):not(#_b) body main section.h3 h1,html:not(#_a):not(#_b) body main section.h3 .h3-h1,html:not(#_a):not(#_b) body main section.h3 h1 *{font-size:clamp(30px,min(calc(18px + 2.1vw),6.6svh),52px)!important}"
+"html:not(#_a):not(#_b) body main h2{font-size:clamp(26px,calc(16px + 1.45vw),36px)!important;color:#1a0533!important}"
+"html:not(#_a):not(#_b) body main h2 span,html:not(#_a):not(#_b) body main h2 em{font-size:inherit!important;color:#7b1fa2!important}"
+"html:not(#_a):not(#_b) body main h1:not(.h3-h1){color:#1a0533}"
+"html:not(#_a):not(#_b) body main p,html:not(#_a):not(#_b) body main li{color:#4a3d5c}"
+"html:not(#_a):not(#_b) body main section.h3 .h3-desc{font-size:clamp(14px,2.2svh,17px)!important}"
+"html:not(#_a):not(#_b) body .eyebrow,html:not(#_a):not(#_b) body .h3-pill{font-size:clamp(11.5px,0.85vw,12.5px)!important;text-transform:uppercase!important}"
+"html:not(#_a):not(#_b) body header.nav ul button,html:not(#_a):not(#_b) body header.nav ul a{font-weight:500!important}"
+"html:not(#_a):not(#_b) body [class*=gold]{font-size:14.5px!important;font-weight:700!important}"
+"html:not(#_a):not(#_b) body main .pi-ai3 h2,html:not(#_a):not(#_b) body main [style*='background:#2'] h2,html:not(#_a):not(#_b) body main .pi-ai3 p,html:not(#_a):not(#_b) body main .pi-ai3 li{color:#fff!important}html:not(#_a):not(#_b) body main .pi-ai3 h2 span{color:#fff!important}";
function add(){if(document.getElementById('v13-type2-js'))return;var s=document.createElement('style');s.id='v13-type2-js';s.textContent=css;(document.head||document.documentElement).appendChild(s);if(!document.querySelector('link[href*="Plus+Jakarta+Sans"][href*="800"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';document.head.appendChild(l)}}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html:not(#_a) body section.h3 .h3-stats.h3-stats{background:linear-gradient(135deg,rgba(255,255,255,.72),rgba(255,255,255,.5))!important;-webkit-backdrop-filter:blur(18px) saturate(1.6)!important;backdrop-filter:blur(18px) saturate(1.6)!important;border-radius:22px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 14px 40px -24px rgba(37,17,55,.35)!important;padding:18px 26px!important}html:not(#_a) body section.h3 .h3-stats *{color:#1a0533!important;text-shadow:none!important}html:not(#_a) body section.h3 .h3-stats li>*:last-child,html:not(#_a) body section.h3 .h3-stats small,html:not(#_a) body section.h3 .h3-stats span:last-child{color:#4a3d5c!important}";function add(){if(document.getElementById('v13-stats-js'))return;var s=document.createElement('style');s.id='v13-stats-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var P="html:not(#_a):not(#_b) body section.h3 ";var css=P+".h3-card img.h3-bg.h3-bg{object-position:50% 28%!important}"+P+".h3-inner.h3-inner{padding-top:92px!important}"+P+".h3-right.h3-right{margin-top:58px!important}"+P+".h3-desc.h3-desc{font-size:17px!important;font-weight:400!important;line-height:1.7!important;max-width:470px!important}"+P+".h3-ctas a,"+P+".h3-btn,"+P+".h3-btn2{font-size:14.5px!important;font-weight:700!important}";function add(){if(document.getElementById('v13-hero-move-js'))return;var s=document.createElement('style');s.id='v13-hero-move-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,800)})();
;(function(){var css="html:not(#_a):not(#_b) body section.h3 .h3-card img.h3-fg.h3-fg{display:block!important;-webkit-mask-image:none!important;mask-image:none!important;z-index:4!important;pointer-events:none!important}html:not(#_a):not(#_b) body section.h3 .h3-stats,html:not(#_a):not(#_b) body section.h3 .h3-ai,html:not(#_a):not(#_b) body section.h3 .h3-left{position:relative;z-index:5!important}";function add(){if(!document.getElementById('v13-fg-cut-js')){var s=document.createElement('style');s.id='v13-fg-cut-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}var f=document.querySelector('section.h3 img.h3-fg');if(f&&f.getAttribute('src')!=='/remote-legal/v17/images/hero-v3/hero-office-people-cutout.png'){f.removeAttribute('srcset');f.src='/remote-legal/v17/images/hero-v3/hero-office-people-cutout.png'}}add();document.addEventListener('DOMContentLoaded',add);setTimeout(add,300);setTimeout(add,1200)})();
;(function(){var P="html:not(#_a):not(#_b):not(#_c) body main .v13-dark ";var css=P+"h1,"+P+"h2,"+P+"h3,"+P+"h4{color:#fff!important}"+P+"h1 span,"+P+"h2 span,"+P+"h2 em{color:#c9a0ff!important}"+P+"p,"+P+"li{color:rgba(255,255,255,.78)!important}";
function lum(c){var m=c.match(/[\d.]+/g);if(!m||m.length<3)return null;if(m.length>3&&+m[3]<.5)return null;return(.299*m[0]+.587*m[1]+.114*m[2])}
function bgOf(e){while(e&&e!==document.documentElement){var s=getComputedStyle(e);var L=lum(s.backgroundColor);if(L!==null)return L;var bi=s.backgroundImage;if(bi&&bi!=='none'){var gs=bi.match(/rgba?\([^)]+\)/g)||[];for(var k=gs.length-1;k>=0;k--){var L2=lum(gs[k]);if(L2!==null)return L2}}e=e.parentElement}return 255}
function run(){if(!document.getElementById('v13-dark-js')){var s=document.createElement('style');s.id='v13-dark-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}document.querySelectorAll('main h2, main h3, main p').forEach(function(el){if(el.closest('section.h3'))return;var L=bgOf(el.parentElement);if(L<110){var host=el.closest('section,article,div[class]')||el.parentElement;host.classList.add('v13-dark')}})}
document.addEventListener('DOMContentLoaded',function(){run();setTimeout(run,1500)});if(document.readyState!=='loading')run();setTimeout(run,800)})();
;(function(){function add(){if(document.getElementById('v13-pc-center-js'))return;var s=document.createElement('style');s.id='v13-pc-center-js';s.textContent="html body section.pc .pc-notes>a.link{justify-self:center!important;margin-left:auto!important;margin-right:auto!important}";(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){function add(){if(document.getElementById('v13-rr-head-js'))return;var s=document.createElement('style');s.id='v13-rr-head-js';s.textContent="html:not(#_a):not(#_b):not(#_c) body .pi-rr-head small{display:inline-block!important;color:#1a0533!important;font-weight:600!important;background:rgba(255,255,255,.78)!important;-webkit-backdrop-filter:blur(12px)!important;backdrop-filter:blur(12px)!important;padding:5px 12px!important;border-radius:999px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 6px 18px -10px rgba(37,17,55,.35)!important}";(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){function run(){if(!document.getElementById('v13-desc-wide-js')){var s=document.createElement('style');s.id='v13-desc-wide-js';s.textContent="html:not(#_a):not(#_b):not(#_c) body section.h3 .h3-desc.v13-wide{max-width:min(660px,100%)!important}";(document.head||document.documentElement).appendChild(s)}document.querySelectorAll('section.h3 .h3-desc').forEach(function(p){if(p.textContent.trim().length>220)p.classList.add('v13-wide')})}if(document.readyState!=='loading')run();document.addEventListener('DOMContentLoaded',run);setTimeout(run,800)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c) body main ";var css=X+"h3.v13-h3{font-size:19px!important;font-weight:600!important;line-height:1.4!important;letter-spacing:-0.01em!important}"+X+"h4.v13-h4{font-size:16px!important;line-height:1.5!important}"+X+"p.v13-p{font-size:16px!important;line-height:1.7!important}";
function run(){if(!document.getElementById('v13-scale-js')){var s=document.createElement('style');s.id='v13-scale-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
document.querySelectorAll('main h3:not(.v13-h3)').forEach(function(e){var z=parseFloat(getComputedStyle(e).fontSize);if(z>=18&&z<=27)e.classList.add('v13-h3')});
document.querySelectorAll('main h4:not(.v13-h4)').forEach(function(e){var z=parseFloat(getComputedStyle(e).fontSize);if(z>=16.5&&z<=18)e.classList.add('v13-h4')});
document.querySelectorAll('main p:not(.v13-p)').forEach(function(e){if(e.closest('section.h3'))return;var z=parseFloat(getComputedStyle(e).fontSize);if(z>16.4&&z<=18.5)e.classList.add('v13-p')})}
if(document.readyState!=='loading')run();document.addEventListener('DOMContentLoaded',function(){run();setTimeout(run,1200)});setTimeout(run,900)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c) body ";var css=X+"main a[class*=btn],"+X+"main button[class*=btn],"+X+"main a.link{font-size:14.5px!important;font-weight:700!important}"+X+"header.nav>.wrap>ul>li>button,"+X+"header.nav>.wrap>ul>li>a{font-size:15px!important;font-weight:500!important}";function add(){if(document.getElementById('v13-btn-menu-js'))return;var s=document.createElement('style');s.id='v13-btn-menu-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d) body ";var css="@media (max-width:900px){"
+X+"{overflow-x:hidden}"
+X+"section.h3 .h3-inner.h3-inner{grid-template-columns:minmax(0,1fr)!important;padding-top:84px!important}"
+X+"section.h3 .h3-left.h3-left{min-width:0!important;max-width:100%!important;width:auto!important}"
+X+"section.h3 .h3-h1 .ln{white-space:normal!important}"
+X+"section.h3 .h3-pill{white-space:normal!important;max-width:100%!important}"
+X+"section.h3 .h3-desc.h3-desc{max-width:100%!important}"
+X+"section.h3 .h3-ctas{flex-wrap:wrap!important;gap:10px!important}"
+X+"section.h3 .h3-card img.h3-fg.h3-fg{display:none!important}"
+X+"section.h3 .h3-right.h3-right{margin-top:20px!important;max-width:100%!important}"
+X+"section.h3 .h3-stats.h3-stats{padding:14px 16px!important}"
+X+"header.nav .wrap>a.btn,"+X+"header.nav .wrap>.btn,"+X+"header.nav [class*=contact],"+X+"header.nav a[href^='tel:'],"+X+"header.nav a[href='/contact']{display:none!important}"
+X+"header.nav>.wrap{padding-left:14px!important;padding-right:10px!important}"
+X+"header.nav button.menu{display:inline-flex!important;margin-left:auto!important}"
+X+"main img,"+X+"main video{max-width:100%;height:auto}"
+"}";function add(){if(document.getElementById('v13-mobile-js'))return;var s=document.createElement('style');s.id='v13-mobile-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var css="@media (max-width:900px){html,body{overflow-x:clip!important}html body section.h3 .h3-box.h3-box,html body section.h3 .h3-right.h3-right{width:auto!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important}}";function add(){if(document.getElementById('v13-mobile2-js'))return;var s=document.createElement('style');s.id='v13-mobile2-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d) body section.h3 ";var css="@media (max-width:600px){"+X+".h3-stats.h3-stats{grid-template-columns:1fr 1fr!important;gap:14px 12px!important}"+X+".h3-stats>div{border:0!important;padding:0!important;min-width:0!important}"+X+".h3-stats>div:last-child:nth-child(odd){grid-column:1/-1}"+X+".h3-stats b{font-size:24px!important;line-height:1.15!important}"+X+".h3-stats span{font-size:12.5px!important;line-height:1.4!important}}";function add(){if(document.getElementById('v13-mstats-js'))return;var s=document.createElement('style');s.id='v13-mstats-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d) body header.nav.nav.nav ";var css="@media (max-width:900px){"+X+"ul.open{background:rgba(255,255,255,.94)!important;-webkit-backdrop-filter:blur(22px) saturate(1.6)!important;backdrop-filter:blur(22px) saturate(1.6)!important;border-radius:22px!important;margin-top:8px!important;padding:10px 8px!important;box-shadow:0 18px 44px -18px rgba(37,17,55,.4)!important;z-index:20!important;pointer-events:auto!important}"+X+"ul.open>li>button,"+X+"ul.open>li>a{display:flex!important;width:100%!important;padding:12px 14px!important;border-radius:12px!important;color:#1a0533!important;font-size:16px!important}"+X+"ul.open>li>button:hover,"+X+"ul.open>li>a:hover{background:rgba(123,31,162,.08)!important}}";function add(){if(document.getElementById('v13-mmenu-js'))return;var s=document.createElement('style');s.id='v13-mmenu-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d) body ";var css="@media (max-width:600px){"+X+"main a[class*=btn],"+X+"main .h3-btn,"+X+"main .h3-btn2{white-space:normal!important;max-width:100%!important;min-width:0!important;height:auto!important;min-height:46px!important;text-align:left!important;box-sizing:border-box!important}"+X+"main table{display:block;max-width:100%;overflow-x:auto}"+X+"main pre{max-width:100%;overflow-x:auto}"+X+"main h1,"+X+"main h2,"+X+"main h3{overflow-wrap:anywhere}}";function add(){if(document.getElementById('v13-mbtn-js'))return;var s=document.createElement('style');s.id='v13-mbtn-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d) body ";var css="@media (max-width:600px){"+X+"main .ps{grid-template-columns:minmax(0,1fr)!important}"+X+"main .ps>*{min-width:0!important;width:auto!important}"+X+"main .tx-ed{grid-template-columns:minmax(0,1fr)!important}"+X+"main .tx-ed>*{min-width:0!important}"+X+"main .pc-toggle{display:flex!important;flex-wrap:wrap!important;max-width:100%!important;justify-content:center}"+X+"main .pc-toggle button{flex:1 1 auto!important;font-size:13.5px!important;padding-left:10px!important;padding-right:10px!important}"+X+"main a.pi-sub-t{white-space:normal!important;max-width:100%!important;min-width:0!important}}";function add(){if(document.getElementById('v13-mgrid-js'))return;var s=document.createElement('style');s.id='v13-mgrid-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){function go(){var b=document.querySelector('section.h3 img.h3-bg'),f=document.querySelector('section.h3 img.h3-fg');if(!b||!f||f._v13s)return;f._v13s=1;function sync(){var c=getComputedStyle(b),S=function(k,v){f.style.setProperty(k,v,'important')};S('position','absolute');S('left',b.offsetLeft+'px');S('top',b.offsetTop+'px');S('right','auto');S('bottom','auto');S('width',b.offsetWidth+'px');S('height',b.offsetHeight+'px');S('object-fit',c.objectFit);S('object-position',c.objectPosition);S('transform',c.transform);S('transform-origin',c.transformOrigin)}sync();if(window.ResizeObserver){var ro=new ResizeObserver(sync);ro.observe(b);ro.observe(b.parentElement)}addEventListener('resize',sync);addEventListener('load',sync);b.addEventListener('load',sync);f.addEventListener('load',sync);var n=0,t=setInterval(function(){sync();if(++n>20)clearInterval(t)},500)}if(document.readyState!=='loading')go();document.addEventListener('DOMContentLoaded',go);setTimeout(go,1300);setTimeout(go,2500)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c) body main ";var css=X+"section.v14-out{background:#fff;padding:96px 0}"+X+".v14-grid4.wk-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}"+X+".v14-grid4 .wk-cell{cursor:default}"+"@media (max-width:1000px){"+X+".v14-grid4.wk-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media (max-width:600px){"+X+".v14-grid4.wk-grid{grid-template-columns:1fr!important}"+X+"section.v14-out{padding:64px 0}}";function add(){if(document.getElementById('v14-out-js'))return;var s=document.createElement('style');s.id='v14-out-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c) body main ";var css=X+".v14-loc{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin-top:22px;margin-bottom:26px}"+X+".v14-loc-t{font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#7b1fa2;margin-right:6px}"+X+".v14-chip{display:inline-flex;flex-direction:column;gap:2px;padding:10px 16px;border-radius:14px;background:rgba(255,255,255,.75);border:1px solid rgba(123,31,162,.14);box-shadow:inset 0 1px 0 #fff,0 8px 22px -16px rgba(37,17,55,.35);font-size:13px;color:#4a3d5c;line-height:1.3}"+X+".v14-chip b{font-size:15px;font-weight:700;color:#1a0533}"+X+".v14-loc-n{flex-basis:100%;font-size:14px;color:#4a3d5c}"+"@media (max-width:600px){"+X+".v14-chip{flex:1 1 calc(50% - 6px)}}";function add(){if(document.getElementById('v14-loc-js'))return;var s=document.createElement('style');s.id='v14-loc-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d) body main ";var css=
X+".v14-loc{display:block!important;margin-top:26px;margin-bottom:30px}"
+X+".v14-loc-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 22px;margin-bottom:16px}"
+X+".v14-loc-t{font-size:12.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#7b1fa2;margin-right:auto}"
+X+".v14-loc-n{display:inline-flex;align-items:center;gap:7px;font-size:14px;color:#4a3d5c;flex-basis:auto!important}"
+X+".v14-loc-n svg{width:16px;height:16px;fill:none;stroke:#7b1fa2;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;background:rgba(123,31,162,.1);border-radius:50%;padding:2px}"
+X+".v14-loc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;padding:14px;border-radius:24px;background:linear-gradient(135deg,rgba(255,255,255,.7),rgba(255,255,255,.35));-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 #fff,0 18px 44px -30px rgba(37,17,55,.45)}"
+X+".v14-li{position:relative;display:flex;align-items:center;gap:14px;padding:18px 18px;border-radius:16px;background:#fff;border:1px solid rgba(123,31,162,.1);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s;opacity:0;transform:translateY(16px)}"
+X+".v14-loc.in .v14-li{animation:v14up .7s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*110ms)}"
+X+".v14-li:hover{transform:translateY(-4px)!important;box-shadow:0 16px 34px -18px rgba(75,29,149,.45);border-color:rgba(123,31,162,.35)}"
+X+".v14-li b{display:block;font-size:16px;font-weight:700;color:#1a0533;line-height:1.25}"
+X+".v14-lang{display:block;margin-top:3px;font-size:13.5px;color:#4a3d5c}"
+X+".v14-li em{position:absolute;top:10px;right:10px;font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,#7b1fa2,#9b4dca);padding:3px 8px;border-radius:999px}"
+X+".v14-pin{position:relative;flex:0 0 38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#efe6fa,#f8f3fd);display:grid;place-items:center}"
+X+".v14-pin i{width:10px;height:10px;border-radius:50%;background:#7b1fa2;position:relative}"
+X+".v14-pin i::after{content:'';position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(123,31,162,.45);animation:v14ping 2.2s ease-out infinite;animation-delay:calc(var(--i,0)*400ms)}"
+"@keyframes v14up{to{opacity:1;transform:none}}@keyframes v14ping{0%{transform:scale(.4);opacity:1}80%,100%{transform:scale(1.5);opacity:0}}"
+"@media (max-width:1000px){"+X+".v14-loc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}"
+"@media (max-width:600px){"+X+".v14-loc-grid{grid-template-columns:1fr;padding:10px;gap:10px}"+X+".v14-loc-t{flex-basis:100%}}"
+"@media (prefers-reduced-motion:reduce){"+X+".v14-li{opacity:1;transform:none;animation:none!important}"+X+".v14-pin i::after{animation:none}}";
function run(){if(!document.getElementById('v14-loc2-js')){var s=document.createElement('style');s.id='v14-loc2-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
var L=document.querySelector('.v14-loc');if(!L||L._io)return;L._io=1;
if(!('IntersectionObserver' in window)){L.classList.add('in');return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){L.classList.add('in');io.disconnect()}})},{threshold:.25});io.observe(L)}
if(document.readyState!=='loading')run();document.addEventListener('DOMContentLoaded',run);setTimeout(run,800)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e) body main ";var css="@media (max-width:760px){"+X+".v14-loc{margin-left:auto!important;margin-right:auto!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;padding-left:16px!important;padding-right:16px!important;position:relative!important;left:0!important;transform:none!important}"+X+".v14-loc-grid{width:100%!important;box-sizing:border-box!important}"+X+".v14-li{min-width:0}}";function add(){if(document.getElementById('v14-locm-js'))return;var s=document.createElement('style');s.id='v14-locm-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d) body main ";var css=X+".v14-flag{position:relative;flex:0 0 52px;height:40px;display:grid;place-items:center}"+X+".v14-flag img{width:40px;height:27px;object-fit:cover;border-radius:6px;box-shadow:0 0 0 1px rgba(26,5,51,.1),0 6px 14px -6px rgba(37,17,55,.45);transition:transform .35s cubic-bezier(.2,.8,.2,1)}"+X+".v14-flag2 img{position:absolute;width:34px;height:23px}"+X+".v14-flag2 img:first-child{left:0;top:2px;z-index:1}"+X+".v14-flag2 img:last-child{right:0;bottom:2px}"+X+".v14-li:hover .v14-flag img{transform:translateY(-2px) rotate(-4deg)}"+X+".v14-li:hover .v14-flag2 img:last-child{transform:translate(3px,2px) rotate(5deg)}";function add(){if(document.getElementById('v14-flag-js'))return;var s=document.createElement('style');s.id='v14-flag-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e) body main ";var css=X+".v14-loc-grid{background:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important;padding:0!important;border-radius:0!important}";function add(){if(document.getElementById('v14-nobox-js'))return;var s=document.createElement('style');s.id='v14-nobox-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
;(function(){var X="html:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e) body header.nav>.wrap";var css="@media (min-width:1441px){"+X+"{max-width:1300px!important;padding-left:24px!important;padding-right:14px!important;column-gap:12px!important}}"+X+">.btn{flex-shrink:0;white-space:nowrap}";function add(){if(document.getElementById('v14-navfit-js'))return;var s=document.createElement('style');s.id='v14-navfit-js';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();document.addEventListener('DOMContentLoaded',add)})();
