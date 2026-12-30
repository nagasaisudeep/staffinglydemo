/* Pause the four screening scenes while they are off screen. */
(()=>{const s=document.getElementById('qualifications');if(!s||!('IntersectionObserver' in window))return;
new IntersectionObserver(r=>s.classList.toggle('ql-off',!r[r.length-1].isIntersecting),{rootMargin:'80px'}).observe(s)})();
