/* OM-style layout helpers: two-tone headings, scrolling service cards, FAQ open by default. */
(()=>{
 const main=document.getElementById('hp-main');if(!main)return;
 main.querySelectorAll('h2,.sv-ph,.pc-h').forEach(h=>{
  if(h.id==='sf-press-title'||h.querySelector('.acc,mark,strong')||h.closest('.hero-dark,.hb,.hc,.hd,.he,.hg,#patient-communication'))return;
  const n=[...h.childNodes].filter(x=>x.nodeType===3&&x.data.trim()).pop();if(!n)return;
  const w=n.data.trim().split(/\s+/);if(w.length<2)return;
  const k=Math.min(4,Math.max(1,Math.round(h.textContent.trim().split(/\s+/).length*.35)),w.length-1);
  const s=document.createElement('span');s.className='acc';s.textContent=w.slice(-k).join(' ');
  n.data=(/^\s/.test(n.data)?' ':'')+w.slice(0,-k).join(' ')+' ';n.after(s);
 });
 const rail=main.querySelector('#services .sv-grid');
 if(rail){
  rail.tabIndex=0;rail.setAttribute('role','group');rail.setAttribute('aria-label','Services, scroll sideways');
  const bar=document.createElement('div');bar.className='om-rail arrows';
  bar.innerHTML='<button type="button" aria-label="Previous services">\u2190</button><button type="button" aria-label="More services">\u2192</button>';
  rail.after(bar);const [p,n]=bar.children;
  const go=d=>rail.scrollBy({left:d*(rail.querySelector('.sv-card').offsetWidth+18),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  p.onclick=()=>go(-1);n.onclick=()=>go(1);
  const sync=()=>{p.disabled=rail.scrollLeft<=4;n.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-4;[p,n].forEach(b=>b.style.opacity=b.disabled?.35:1);};
  rail.addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);sync();
 }
 const f=main.querySelector('#faq .fq-acc');if(f&&innerWidth>900)f.open=true;
})();
