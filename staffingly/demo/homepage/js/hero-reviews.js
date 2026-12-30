/* Review card in the video-call heroes: changes every 5 seconds, pauses on hover and focus, dots pick a review */
(()=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.hk').forEach(card=>{
  const figs=[...card.querySelectorAll('.hk-s figure')],dots=[...card.querySelectorAll('.hk-d button')];
  if(figs.length<2)return;
  let i=0,hold=false,seen=false;
  const show=n=>{i=(n+figs.length)%figs.length;
   figs.forEach((f,k)=>f.classList.toggle('on',k===i));
   dots.forEach((d,k)=>d.setAttribute('aria-pressed',k===i));};
  let timer;const run=()=>{clearInterval(timer);timer=setInterval(()=>{if(seen&&!hold&&!document.hidden&&!still.matches)show(i+1);},5000);};
  dots.forEach((d,k)=>d.onclick=()=>{show(k);run();});
  card.addEventListener('mouseenter',()=>hold=true);
  card.addEventListener('mouseleave',()=>{hold=card.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');});
  card.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))hold=true;});
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget))hold=card.matches(':hover');});
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;}).observe(card);
  run();
 });
})();
