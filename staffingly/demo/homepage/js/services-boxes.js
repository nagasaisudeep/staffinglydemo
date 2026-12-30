/* Services boxes: they rise into place the first time they are seen. If already on screen or passed, they just show. */
(()=>{
 const g=document.querySelector('#sv-boxes .sv-mix');
 if(!g||!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion: reduce)').matches||g.getBoundingClientRect().top<=innerHeight)return;
 g.classList.add('o-wait');
 const ob=new IntersectionObserver(e=>{const x=e[e.length-1];if(x.isIntersecting||x.boundingClientRect.top<0){g.classList.add('o-on');ob.disconnect()}},{rootMargin:'0px 0px -60px 0px'});
 ob.observe(g);
})();
