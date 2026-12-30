/* Leadership row: hover or keyboard focus opens a person; on touch screens the one in the middle opens. Arrows and the line follow the scroll. */
(()=>{const row=document.getElementById('tm-row');if(!row)return;
const cards=[...row.children],nav=row.parentElement.querySelector('.tm-nav'),bar=nav.querySelector('b'),prev=nav.querySelector('.tm-prev'),next=nav.querySelector('.tm-next');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none),(max-width:767px)'),how=calm?'auto':'smooth';let t,tidy;
const sync=()=>{const m=row.scrollWidth-row.clientWidth,w=Math.min(1,row.clientWidth/row.scrollWidth),p=m>0?Math.min(1,row.scrollLeft/m):0;bar.style.width=w*100+'%';bar.style.left=(1-w)*p*100+'%';prev.disabled=row.scrollLeft<4;next.disabled=row.scrollLeft>m-4};
const open=c=>{cards.forEach(e=>e.classList.toggle('is-up',e===c));cancelAnimationFrame(tidy);if(!c||touch.matches)return;
  /* while it grows, glide the row along so the whole open card stays on screen */
  const end=performance.now()+(calm?0:900),e=18;cancelAnimationFrame(tidy);
  const step=()=>{const r=c.getBoundingClientRect(),d=r.right>innerWidth-e?r.right-innerWidth+e:r.left<e?r.left-e:0;if(d)row.scrollLeft+=calm?d:d>0?Math.ceil(d*.16):Math.floor(d*.16);if(performance.now()<end)tidy=requestAnimationFrame(step)};tidy=requestAnimationFrame(step)};
const middle=()=>{const x=innerWidth/2;return cards.reduce((a,c)=>{const r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-x);return d<a[0]?[d,c]:a},[1e9])[1]};
cards.forEach(c=>{c.addEventListener('mouseenter',()=>{if(touch.matches)return;clearTimeout(t);t=setTimeout(()=>open(c),70)});c.addEventListener('focusin',()=>{clearTimeout(t);open(c)});
  c.addEventListener('click',e=>{if(touch.matches&&!c.classList.contains('is-up')){e.preventDefault();open(c);c.scrollIntoView({inline:'center',block:'nearest',behavior:how})}})});
row.addEventListener('mouseleave',()=>{if(touch.matches)return;clearTimeout(t);t=setTimeout(()=>{if(!row.contains(document.activeElement)||!document.activeElement.matches(':focus-visible'))open(null)},120)});
row.addEventListener('focusout',e=>{if(!touch.matches&&!row.contains(e.relatedTarget)&&!row.matches(':hover'))open(null)});
let q;row.addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;sync();if(touch.matches)open(middle())})},{passive:true});
const go=d=>{const w=cards[1].offsetLeft-cards[0].offsetLeft;row.scrollBy({left:d*w*(touch.matches?1:2),behavior:how})};
prev.onclick=()=>go(-1);next.onclick=()=>go(1);
const size=()=>{sync();if(touch.matches)open(middle())};addEventListener('resize',size);size();
/* load and unpack every portrait before the section arrives, so the first hover never waits */
const warm=()=>row.querySelectorAll('img').forEach(m=>{m.loading='eager';m.decode&&m.decode().catch(()=>{})});
if('IntersectionObserver' in window){const o=new IntersectionObserver(r=>{if(r.some(x=>x.isIntersecting)){o.disconnect();warm()}},{rootMargin:'1200px'});o.observe(row)}else warm();
})();
