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
 const f=main.querySelector('#faq .fq-acc');if(f&&innerWidth>900)f.open=true;
})();
