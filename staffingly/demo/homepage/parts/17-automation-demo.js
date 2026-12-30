/* Human + AI: pick a task, its conversation plays message by message. */
(()=>{document.querySelectorAll('#automation-demo .hc').forEach(w=>{const T=[...w.querySelectorAll('[role=tab]')],P=[...w.querySelectorAll('[role=tabpanel]')];
const sel=(i,f)=>{T.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});P.forEach((p,k)=>{p.classList.toggle('on',k===i);if(k===i)p.querySelector('ul').scrollTop=0});if(f)T[i].focus()};
T.forEach((b,i)=>{b.addEventListener('click',()=>sel(i));b.addEventListener('keydown',e=>{const n={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1}[e.key];if(n===undefined)return;e.preventDefault();sel((n+T.length)%T.length,true)})});
/* as each message arrives it lands at the bottom and older ones move up under the header */
w.addEventListener('animationstart',e=>{const l=e.target;if(l.tagName!=='LI')return;const u=l.parentNode;u.scrollTo({top:l.offsetTop+l.offsetHeight+16-u.clientHeight,behavior:'smooth'})});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){w.classList.add('wait');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){w.classList.remove('wait');w.classList.add('play');o.disconnect()}},{threshold:.25}).observe(w.querySelector('.hc-c'))}})})();
