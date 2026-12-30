(()=>{/* home-story reveal: cards and frames rise in on scroll (reduced-motion safe via CSS) */
 const els=document.querySelectorAll('#hp-main .hs-rv');if(!els.length)return;
 if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('is-in'));return;}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
 els.forEach(e=>io.observe(e));
})();

/* r17: slow CTA rotator (label and link switch together; pauses on hover, focus, touch; off for reduced motion) */
(function(){document.querySelectorAll('[data-stf-rot]').forEach(function(w){var it=w.querySelectorAll('.stf-rot-i');if(it.length<2)return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var i=0,ms=+w.getAttribute('data-stf-rot')||5200,paused=false,t;
function show(n){it.forEach(function(a,k){var on=k===n;a.classList.toggle('is-on',on);if(on){a.removeAttribute('aria-hidden');a.removeAttribute('tabindex');}else{a.setAttribute('aria-hidden','true');a.setAttribute('tabindex','-1');}});}
function tick(){if(!paused&&!document.hidden){i=(i+1)%it.length;show(i);}t=setTimeout(tick,i===0?ms:Math.round(ms*0.75));}
['mouseenter','focusin','touchstart'].forEach(function(e){w.addEventListener(e,function(){paused=true;},{passive:true});});
['mouseleave','focusout'].forEach(function(e){w.addEventListener(e,function(){paused=false;});});
w.addEventListener('touchend',function(){setTimeout(function(){paused=false;},4000);},{passive:true});
t=setTimeout(tick,ms);});})();
