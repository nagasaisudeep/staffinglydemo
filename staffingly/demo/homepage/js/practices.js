/* Who We Serve: the photo follows the names; it moves on by itself until you point at them. */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const run=(g,step,ms)=>{let hold=false,seen=false;g.addEventListener('mouseenter',()=>{hold=true});g.addEventListener('mouseleave',()=>{hold=false});g.addEventListener('focusin',()=>{hold=true});g.addEventListener('focusout',()=>{hold=false});
new IntersectionObserver(r=>{seen=r[r.length-1].isIntersecting;if(seen)g.querySelectorAll('img').forEach(i=>{i.loading='eager'})},{threshold:.2}).observe(g);if(!still)setInterval(()=>{if(seen&&!hold)step()},ms)};
const p=document.querySelector('#practices .po8-g');if(p){const l=[...p.querySelectorAll('a')],m=[...p.querySelectorAll('img')];let k=0;const go=v=>{k=v;l.forEach((e,i)=>e.classList.toggle('on',i===v));m.forEach((e,i)=>e.classList.toggle('on',i===v))};
l.forEach((e,i)=>{e.addEventListener('mouseenter',()=>go(i));e.addEventListener('focus',()=>go(i))});run(p,()=>go((k+1)%l.length),2800)}})();
