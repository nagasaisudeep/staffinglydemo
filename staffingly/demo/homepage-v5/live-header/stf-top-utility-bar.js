/* Staffingly Top Utility Bar 1.0.7 (package 140 r8) */
(function(){
  var d=document.documentElement,bar=document.getElementById('stf-ub');
  if(bar&&bar.getAttribute('data-move')==='1'){document.body.insertBefore(bar,document.body.firstChild);bar.removeAttribute('data-move');}
  /* Keep the header glued under the bars while they scroll away (same math as the ticker script, also works with the ticker closed). */
  var q=0;
  function u(){q=0;var h=parseFloat(getComputedStyle(d).getPropertyValue('--stf-rs-h'))||0;if(!document.getElementById('wpadminbar'))d.style.setProperty('--stf-rs-y',Math.max(0,h-window.scrollY)+'px');}
  function k(){if(!q){q=1;requestAnimationFrame(u);}}
  addEventListener('scroll',k,{passive:true});addEventListener('resize',k);addEventListener('load',u);
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#stf-redesign-strip button'))setTimeout(u,0);});
  u();
  /* Phones + tablets: same links as the desktop panel, as one more group in the theme menu */
  (function(){
    var src=document.getElementById('stf-mm'),nav=document.querySelector('.site-header .navigation');
    if(!src||!nav||nav.querySelector('.stf-mmob'))return;
    var g=src.querySelector('.stf-mm-g');if(!g)return;
    var w=document.createElement('div');w.className='stf-mmob';
    w.innerHTML='<button type="button" class="stf-mmob-t" aria-expanded="false" aria-controls="stf-mmob-b"><span>Resources and tools<em>New</em></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="stf-mmob-b" id="stf-mmob-b" hidden></div>';
    w.lastChild.appendChild(g.cloneNode(true));
    var ref=nav.querySelector('.nav-mobile-contact,.nav-mobile-phone,.nav-mobile-book');
    if(ref){while(ref.parentNode&&ref.parentNode!==nav)ref=ref.parentNode;}
    nav.insertBefore(w,ref&&ref.parentNode===nav?ref:null);
    var t=w.firstChild,b=w.lastChild;
    t.addEventListener('click',function(){var o=t.getAttribute('aria-expanded')==='true';t.setAttribute('aria-expanded',o?'false':'true');b.hidden=o;});
  })();
  /* Desktop more panel */
  var btn=document.querySelector('.stf-mm-btn'),mm=document.getElementById('stf-mm');
  if(!btn||!mm)return;
  function place(){var hd=document.querySelector('.site-header');mm.style.top=(hd?Math.max(0,hd.getBoundingClientRect().bottom)+8:110)+'px';}
  function open(){place();mm.hidden=false;btn.setAttribute('aria-expanded','true');}
  function close(f){mm.hidden=true;btn.setAttribute('aria-expanded','false');if(f)btn.focus();}
  btn.addEventListener('click',function(e){e.stopPropagation();mm.hidden?open():close();});
  document.addEventListener('click',function(e){if(!mm.hidden&&!mm.contains(e.target)&&e.target!==btn)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mm.hidden)close(true);});
  addEventListener('scroll',function(){if(!mm.hidden)place();},{passive:true});
  addEventListener('resize',function(){if(!mm.hidden)place();});
})();
