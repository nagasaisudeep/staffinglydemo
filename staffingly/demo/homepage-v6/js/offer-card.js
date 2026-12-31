/* Trial offer card. Opens in the middle: by itself once, 30 seconds in and after the hero is scrolled past, or any time from the
   small gift button. Closing shrinks it into that button at the bottom left. Add ?offer to the address to open it straight away. */
(()=>{
 const card=document.getElementById('offer-card'),chip=document.getElementById('offer-chip'),hero=document.querySelector('#home-m');
 if(!card||!chip||!card.showModal)return;
 const calm=matchMedia('(prefers-reduced-motion:reduce)');let used=false,busy=false;
 const toChip=()=>{const a=card.getBoundingClientRect(),b=chip.getBoundingClientRect();
  return{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${b.width/a.width},${b.height/a.height})`,opacity:0};};
 const open=()=>{if(card.open)return;used=true;card.classList.remove('is-out');card.showModal();card.scrollTop=0;
  if(!calm.matches)card.animate([toChip(),{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.9,.3,1)'});
  chip.classList.add('is-off');};
 const end=()=>{busy=false;card.close();card.classList.remove('is-out');chip.classList.remove('is-off');};
 const close=()=>{if(!card.open||busy)return;if(calm.matches){end();return;}
  busy=true;card.classList.add('is-out');
  card.animate([{transform:'none',opacity:1},{...toChip(),opacity:.15}],{duration:340,easing:'cubic-bezier(.5,0,.75,.4)',fill:'none'}).onfinish=end;};
 card.querySelector('.oc-x').addEventListener('click',close);
 card.addEventListener('cancel',e=>{e.preventDefault();close();});
 card.addEventListener('click',e=>{
  if(e.target.closest('a')){end();return;}
  if(e.target===card){const q=card.getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)close();}
 });
 /* some browsers close on Esc without asking first: always bring the small button back */
 card.addEventListener('close',()=>{busy=false;card.classList.remove('is-out');chip.classList.remove('is-off');});
 chip.addEventListener('click',open);
 if(new URLSearchParams(location.search).has('offer')){open();return;}
 const past=()=>!hero||hero.getBoundingClientRect().bottom<=0;
 setTimeout(()=>{
  const go=()=>{if(used||innerWidth<=1000||!past())return false;open();return true;};
  if(go())return;
  const s=()=>{if(used||go())removeEventListener('scroll',s);};
  addEventListener('scroll',s,{passive:true});
 },30000);
})();
