(()=>{
 const root=document.getElementById('faq'); if(!root) return;
 const tabs=[...root.querySelectorAll('.fq-tabs [role="tab"]')];
 const show=(t,focus)=>{
  tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;
   const p=root.querySelector('#'+b.getAttribute('aria-controls')); if(p) p.hidden=!on;});
  if(focus) t.focus();
  if(t.scrollIntoView&&window.matchMedia('(max-width:820px)').matches) t.scrollIntoView({block:'nearest',inline:'center'});
 };
 /* one answer open at a time inside a topic */
 root.querySelectorAll('.fq-panel').forEach(p=>{const D=[...p.querySelectorAll('.fq-grid details')];D.forEach(d=>d.querySelector('summary').addEventListener('click',()=>{if(!d.open)D.forEach(x=>{if(x!==d)x.open=false;});}));});
 tabs.forEach((b,i)=>{
  b.addEventListener('click',()=>show(b,false));
  b.addEventListener('keydown',e=>{
   let j=null;
   if(e.key==='ArrowRight'||e.key==='ArrowDown') j=(i+1)%tabs.length; else if(e.key==='ArrowLeft'||e.key==='ArrowUp') j=(i-1+tabs.length)%tabs.length;
   else if(e.key==='Home') j=0; else if(e.key==='End') j=tabs.length-1;
   if(j!==null){e.preventDefault();show(tabs[j],true);}
  });
 });
})();

/* r16: open the collapsed FAQ when a link points inside it */
(function(){var acc=document.querySelector('#faq .fq-acc');if(!acc)return;function chk(){var id=location.hash.slice(1);if(!id)return;var t=document.getElementById(id);if(t&&acc.contains(t)){acc.open=true;var pn=t.closest('.fq-panel');if(pn&&pn.hidden){var tb=document.getElementById(pn.getAttribute('aria-labelledby'));if(tb)tb.click();}if(t.tagName==='DETAILS'){if(pn)pn.querySelectorAll('.fq-grid details[open]').forEach(function(x){x.open=false});t.open=true;}setTimeout(function(){t.scrollIntoView({block:'start'})},30);}}window.addEventListener('hashchange',chk);chk();})();
