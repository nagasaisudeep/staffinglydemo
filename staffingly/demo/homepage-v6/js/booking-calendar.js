/* Booking calendar (preview: sample times, nothing is sent) and the self-opening "What you'll learn" list. */
(()=>{const sec=document.getElementById('practice-booking');if(!sec)return;const $=q=>sec.querySelector(q);
const grid=$('#bk-days'),slots=$('#bk-times'),mon=$('#bk-month'),prev=$('#bk-prev'),next=$('#bk-next'),tz=$('#bk-tz-sel'),sum=$('#bk-sum'),go=$('#bk-go');
if(grid&&slots&&tz){
const MONTHS=3,now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate()),off=['0-1','6-4','11-25'];
const free=d=>d>today&&d.getDay()%6!==0&&!off.includes(d.getMonth()+'-'+d.getDate());
let day=new Date(today);do day.setDate(day.getDate()+1);while(!free(day));
let view=new Date(day.getFullYear(),day.getMonth(),1),slot=-1;const first=+view;
const same=(a,b)=>a.toDateString()===b.toDateString();
/* sample slots run 3:00 to 6:30 PM Eastern, shown in the chosen time zone */
const etHour=t=>+new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',hourCycle:'h23'}).format(t);
const at=i=>{let t=Date.UTC(day.getFullYear(),day.getMonth(),day.getDate(),20,i*30);const base=Date.UTC(day.getFullYear(),day.getMonth(),day.getDate(),20);return t+(15-etHour(base))*36e5};
const label=i=>new Intl.DateTimeFormat('en-US',{timeZone:tz.value,hour:'numeric',minute:'2-digit'}).format(at(i));
const say=()=>{const d=day.toLocaleDateString('en-US',{weekday:'short',month:'long',day:'numeric',year:'numeric'});sum.textContent='';if(slot<0)sum.textContent='Pick an available time to continue';else{sum.append('Selected: ');const b=document.createElement('b');b.textContent=d+', '+label(slot);sum.append(b)}go.disabled=slot<0};
const drawSlots=()=>{slots.replaceChildren(...Array.from({length:8},(_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label(i);b.setAttribute('aria-pressed',i===slot);b.onclick=()=>{slot=i;[...slots.children].forEach((x,k)=>x.setAttribute('aria-pressed',k===i));say()};return b}))};
const draw=()=>{mon.textContent=view.toLocaleDateString('en-US',{month:'long',year:'numeric'});prev.disabled=+view<=first;next.disabled=(view.getFullYear()*12+view.getMonth())>=(new Date(first).getFullYear()*12+new Date(first).getMonth()+MONTHS-1);
const s=new Date(view);s.setDate(1-(view.getDay()+6)%7);
grid.replaceChildren(...Array.from({length:42},(_,i)=>{const d=new Date(s.getFullYear(),s.getMonth(),s.getDate()+i),b=document.createElement('button');b.type='button';b.textContent=d.getDate();b.disabled=!free(d)||d.getMonth()!==view.getMonth();b.setAttribute('aria-pressed',same(d,day)&&!b.disabled);b.setAttribute('aria-label',d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}));
b.onclick=()=>{day=d;slot=-1;[...grid.children].forEach(x=>x.setAttribute('aria-pressed',x===b));drawSlots();say()};return b}))};
const move=n=>{view=new Date(view.getFullYear(),view.getMonth()+n,1);draw()};
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));tz.addEventListener('change',()=>{drawSlots();say()});draw();drawSlots();say()}
const g=sec.querySelector('.inquiry-learn');if(g&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){
const it=[...g.querySelectorAll('.inquiry-guide-item')];g.classList.add('is-auto');it.forEach((d,i)=>d.open=i===0);
g.addEventListener('animationend',e=>{if(e.animationName!=='bk-bar')return;const i=it.indexOf(e.target);it.forEach((d,k)=>d.open=k===(i+1)%it.length)});
it.forEach(d=>d.addEventListener('toggle',()=>{if(!it.some(x=>x.open))setTimeout(()=>{if(!it.some(x=>x.open))it[(it.indexOf(d)+1)%it.length].open=true},50)}));
new IntersectionObserver(e=>g.classList.toggle('run',e[0].isIntersecting),{threshold:.2}).observe(g)}
})();
