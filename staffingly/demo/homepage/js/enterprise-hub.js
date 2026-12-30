/* Enterprise network: lights one card at a time, left and right in turn; the pointer or keyboard picks a card and holds it. */
(()=>{const hub=document.getElementById('en-hub');if(!hub)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,all=[...hub.querySelectorAll('[data-k]')],links=all.filter(e=>e.matches('a')),order=[0,5,1,6,2,7,3,8,4,9,10];
let at=0,hold=false,seen=false,last=0;
hub.querySelectorAll('.eh-now svg *').forEach(e=>e.setAttribute('pathLength','1'));
const light=k=>{at=order.indexOf(k);last=Date.now();all.forEach(e=>e.classList.toggle('is-lit',+e.dataset.k===k))};
links.forEach(a=>{const k=+a.dataset.k,on=()=>{hold=true;if(order[at]!==k)light(k)},off=()=>{hold=false;last=Date.now()};
  a.addEventListener('mouseenter',on);a.addEventListener('focus',on);a.addEventListener('mouseleave',off);a.addEventListener('blur',off)});
light(0);
if(calm)return;
const wide=matchMedia('(min-width:1180px)').matches;
if(wide&&'IntersectionObserver' in window&&hub.getBoundingClientRect().top>innerHeight)hub.classList.add('eh-pre');
new IntersectionObserver(r=>{seen=r[r.length-1].isIntersecting;
  if(seen&&hub.classList.contains('eh-pre')){hub.classList.remove('eh-pre');hub.classList.add('eh-go');setTimeout(()=>light(0),900)}
},{threshold:.12}).observe(hub);
setInterval(()=>{if(seen&&!hold&&!document.hidden&&Date.now()-last>=2700)light(order[(at+1)%order.length])},300);
})();
