/* Savings: play the graphics and count the numbers up when the section comes into view. */
(()=>{document.querySelectorAll('#savings-block :is(.sg,.sx)').forEach(g=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window))return;
g.classList.add('js');const nums=[...g.querySelectorAll('[data-n]')];let raf=0;
const count=()=>{const t0=performance.now();cancelAnimationFrame(raf);const f=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1900)),e=1-Math.pow(1-p,3);nums.forEach(n=>n.textContent=Math.round(n.dataset.n*e)+'%');if(p<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
new IntersectionObserver(es=>es.forEach(e=>{const on=g.classList.contains('go');if(e.intersectionRatio>=.25&&!on){g.classList.add('go');count()}else if(!e.isIntersecting&&on)g.classList.remove('go')}),{threshold:[0,.25]}).observe(g)})})();
