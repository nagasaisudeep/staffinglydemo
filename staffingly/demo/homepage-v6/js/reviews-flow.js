/* Reviews: See more opens a card; two rows flow in opposite directions in an endless loop and wait while you point at it, touch it or read an open card. */
(()=>{const r=document.querySelector('#client-review-rail');if(!r)return;
/* the text is cut so "… See more" ends the third line; the full review stays in data and comes back on click */
const show=(c,o)=>{const p=c.querySelector('.rv-txt'),b=c.querySelector('.rc-more');if(!p._t)return;c.classList.toggle('open',o);p._t.data=(o?p._f:p._s)+' ';b.textContent=o?'See less':'See more';b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',b.textContent+': '+c.querySelector('h3').textContent)};
r.addEventListener('click',e=>{const b=e.target.closest('.rc-more');if(!b)return;const c=b.closest('.rc'),o=!c.classList.contains('open');r.querySelectorAll('.rc.open').forEach(x=>show(x,false));if(o)show(c,true)});
const tracks=[...r.querySelectorAll('.rc-track')];
const fit=()=>tracks.forEach(g=>{const all=[...g.querySelectorAll('.rc')],n=g.querySelector('.rc-set').children.length;
all.forEach((c,k)=>{const p=c.querySelector('.rv-txt'),b=c.querySelector('.rc-more');if(!p._t){p._f=p.textContent.trim();p._t=document.createTextNode('');p.replaceChildren(p._t,b);c.classList.add('fit')}
if(k>=n){const q=all[k%n].querySelector('.rv-txt');p._s=q._s;b.hidden=q.lastChild.hidden}
else{const max=parseFloat(getComputedStyle(p).lineHeight)*3+2;b.hidden=true;p._t.data=p._f;p._s=p._f;
if(p.offsetHeight>max){b.hidden=false;b.textContent='See more';const w=p._f.split(/\s+/);let a=1,z=w.length;while(a<z){const m=(a+z+1)>>1;p._t.data=w.slice(0,m).join(' ')+'\u2026 ';p.offsetHeight<=max?a=m:z=m-1}p._s=w.slice(0,a).join(' ').replace(/[\s.,;:!?]+$/,'')+'\u2026'}}
show(c,c.classList.contains('open'))})});
let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;fit()}});document.fonts.ready.then(fit);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
tracks.forEach(t=>{const s=t.firstElementChild;s.querySelectorAll('img').forEach(i=>{i.loading='eager'});
for(let i=0;i<2;i++){const c=s.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a,button').forEach(e=>{e.tabIndex=-1});t.append(c)}});
r.classList.add('on');r.scrollLeft=0;fit();let h;
r.addEventListener('touchstart',()=>{r.classList.add('hold');clearTimeout(h)},{passive:true});r.addEventListener('touchend',()=>{h=setTimeout(()=>r.classList.remove('hold'),2500)});
new IntersectionObserver(e=>r.classList.toggle('play',e[e.length-1].isIntersecting)).observe(r)})();
