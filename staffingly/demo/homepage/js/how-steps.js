/* How it works: one step is active at a time (4 s each); its drawing plays. Pointing at a step makes it active. */
(()=>{const u=document.querySelector('#how-it-works .ht');if(!u)return;const L=[...u.children],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=i=>L.forEach((l,n)=>l.classList.toggle('on',n===i));u.classList.add('js');go(0);if(calm)return;
u.classList.add('mv');u.addEventListener('animationend',e=>{if(e.animationName==='ht-bar')go((L.indexOf(e.target.closest('li'))+1)%L.length)});
L.forEach((l,i)=>l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')go(i)}));
new IntersectionObserver(e=>u.classList.toggle('run',e[e.length-1].isIntersecting),{threshold:.2}).observe(u)})();
