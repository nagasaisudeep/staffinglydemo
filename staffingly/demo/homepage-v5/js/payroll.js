/* Payroll section: pointing at (or tapping) a card shows its photo in the middle; the last one stays. */
(()=>{const g=document.querySelector('#eor-aor .pb-g');if(!g)return;const im=[...g.querySelectorAll('.pb-ph img')];let t;
const show=n=>im.forEach(m=>m.classList.toggle('is-on',m.classList.contains('pb-i'+n)));
g.querySelectorAll('.pb-c').forEach(c=>{c.addEventListener('mouseenter',()=>{clearTimeout(t);t=setTimeout(()=>show(c.dataset.p),60)});c.addEventListener('mouseleave',()=>clearTimeout(t));c.addEventListener('click',()=>show(c.dataset.p))});
const warm=()=>im.forEach(m=>{m.loading='eager';m.decode().catch(()=>{})});
if('IntersectionObserver' in window){const o=new IntersectionObserver(r=>{if(r.some(x=>x.isIntersecting)){o.disconnect();warm()}},{rootMargin:'1200px'});o.observe(g)}else warm()})();
