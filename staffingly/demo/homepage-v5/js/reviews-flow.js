/* Reviews: See more opens a card; two rows flow in opposite directions in an endless loop (phones: one row with every review, which can also be swiped) and wait while you point at it, touch it or read an open card. */
(()=>{const r=document.querySelector('#client-review-rail');if(!r)return;
/* the text is cut so "… See more" ends the third line; the full review stays in data and comes back on click */
const show=(c,o)=>{const p=c.querySelector('.rv-txt'),b=c.querySelector('.rc-more');if(!p._t)return;c.classList.toggle('open',o);p._t.data=(o?p._f:p._s)+' ';b.textContent=o?'See less':'See more';b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',b.textContent+': '+c.querySelector('h3').textContent)};
r.addEventListener('click',e=>{const b=e.target.closest('.rc-more');if(!b)return;const c=b.closest('.rc'),o=!c.classList.contains('open');r.querySelectorAll('.rc.open').forEach(x=>show(x,false));if(o)show(c,true)});
const tracks=[...r.querySelectorAll('.rc-track')];
const fit=()=>tracks.forEach(g=>{const all=[...g.querySelectorAll('.rc')],n=g.querySelector('.rc-set').children.length;
all.forEach((c,k)=>{const p=c.querySelector('.rv-txt'),b=c.querySelector('.rc-more');if(!p._t){p._f=k>=n?all[k%n].querySelector('.rv-txt')._f:p.textContent.trim();p._t=document.createTextNode('');p.replaceChildren(p._t,b);c.classList.add('fit')}
if(k>=n){const q=all[k%n].querySelector('.rv-txt');p._s=q._s;b.hidden=q.lastChild.hidden}
else{const max=parseFloat(getComputedStyle(p).lineHeight)*3+2;b.hidden=true;p._t.data=p._f;p._s=p._f;
if(p.offsetHeight>max){b.hidden=false;b.textContent='See more';const w=p._f.split(/\s+/);let a=1,z=w.length;while(a<z){const m=(a+z+1)>>1;p._t.data=w.slice(0,m).join(' ')+'\u2026 ';p.offsetHeight<=max?a=m:z=m-1}p._s=w.slice(0,a).join(' ').replace(/[\s.,;:!?]+$/,'')+'\u2026'}}
show(c,c.classList.contains('open'))})});
let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;fit()}});
const phone=matchMedia('(max-width:700px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,sets=tracks.map(t=>t.firstElementChild),home=sets.map(s=>[...s.children]);
/* puts every card back in its row, or all of them in the first row on phones, then repeats each row for the loop */
const build=()=>{tracks.forEach(t=>{while(t.children.length>1)t.lastElementChild.remove()});
home.forEach((h,i)=>sets[phone.matches?0:i].append(...h));r.classList.toggle('one',phone.matches);r.scrollLeft=0;
if(!calm)tracks.forEach((t,i)=>{const s=sets[i];if(!s.children.length)return;s.querySelectorAll('img').forEach(m=>{m.loading='eager'});
for(let j=0;j<2;j++){const c=s.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a,button').forEach(e=>{e.tabIndex=-1});t.append(c)}});fit()};
if(!calm)r.classList.add('on');build();document.fonts.ready.then(fit);phone.addEventListener('change',build);
if(calm)return;let h,down=false,last=0,pos=0;
r.addEventListener('touchstart',()=>{down=true;r.classList.add('hold');clearTimeout(h)},{passive:true});
['touchend','touchcancel'].forEach(t=>r.addEventListener(t,()=>{down=false;clearTimeout(h);h=setTimeout(()=>r.classList.remove('hold'),2500)}));
/* phones: the row itself scrolls, so a finger can take over at any time; it never reaches an end */
const step=n=>{if(!phone.matches||!r.classList.contains('play')){last=0;return}requestAnimationFrame(step);const dt=last?Math.min(50,n-last):0,l=sets[0].offsetWidth;last=n;if(!l||down)return;
/* an open review is never swapped for its copy while it is being read */
if(r.querySelector('.open')){pos=r.scrollLeft;return}
if(r.scrollLeft>=l*2-1)r.scrollLeft-=l;else if(r.scrollLeft<=0)r.scrollLeft+=l;
if(r.classList.contains('hold')||r.querySelector(':focus-visible')){pos=r.scrollLeft;return}
if(Math.abs(pos-r.scrollLeft)>2)pos=r.scrollLeft;pos-=dt*.033;if(pos<=0)pos+=l;r.scrollLeft=pos};
const go=()=>{if(!last)requestAnimationFrame(step)};
new IntersectionObserver(e=>{const p=e[e.length-1].isIntersecting;r.classList.toggle('play',p);if(p)go()}).observe(r);phone.addEventListener('change',go)})();
