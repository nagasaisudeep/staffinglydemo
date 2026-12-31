(()=>{
 const root=document.getElementById('client-reviews'); if(!root) return;
 const rail=root.querySelector('.rv-rail'); if(!rail) return;
 const step=()=>{const c=rail.querySelector('.rv-card');return c?c.getBoundingClientRect().width+18:rail.clientWidth;};
 const prev=root.querySelector('.rv-prev'), next=root.querySelector('.rv-next');
 const sync=()=>{const max=rail.scrollWidth-rail.clientWidth-2;if(prev)prev.disabled=rail.scrollLeft<=2;if(next)next.disabled=rail.scrollLeft>=max;};
 if(prev) prev.addEventListener('click',()=>rail.scrollBy({left:-step(),behavior:'smooth'}));
 if(next) next.addEventListener('click',()=>rail.scrollBy({left:step(),behavior:'smooth'}));
 rail.addEventListener('scroll',sync,{passive:true}); window.addEventListener('resize',sync); sync();
 root.querySelectorAll('.rv-more').forEach(b=>b.addEventListener('click',()=>{
  const card=b.closest('.rv-card'); const open=card.classList.toggle('open'); b.setAttribute('aria-expanded',open?'true':'false');
 }));
})();
