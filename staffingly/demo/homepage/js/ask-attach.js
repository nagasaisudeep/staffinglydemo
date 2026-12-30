/* Desktop: once the Ask AI bar scrolls up to the menu it attaches under it; scrolling back up returns it to its place */
(()=>{
 const bar=document.getElementById('ask-ai'),box=document.getElementById('hu-links'),head=document.querySelector('header.site-header');
 if(!bar||!box||!head)return;
 const slot=document.createElement('div');slot.className='ask-slot';bar.before(slot);slot.append(bar);
 const wide=matchMedia('(min-width:1001px)');let on=false,due=false;
 /* the wide dark areas of the page; anywhere else the attached bar is light. Add a selector here if a new dark section is added */
 const dark=[...document.querySelectorAll('#book-a-call,#enterprise .eh-bar,#savings-block,#patient-communication,#security,#leadership-note figure')];
 const tone=()=>{
  if(!on)return;
  const y=head.offsetHeight+bar.offsetHeight/2,b=box.getBoundingClientRect();
  const overDark=y<b.top+255||dark.some(e=>{const q=e.getBoundingClientRect();return q.top<=y&&q.bottom>=y;});
  box.classList.toggle('ask-light',!overDark);
 };
 const check=()=>{due=false;attach();tone();};
 const attach=()=>{
  const h=head.offsetHeight,want=wide.matches&&slot.getBoundingClientRect().top<=h;
  if(want===on)return;
  if(want)slot.style.height=slot.offsetHeight+'px';
  on=want;box.classList.toggle('ask-on',on);
  document.documentElement.classList.toggle('ask-attached',on);
  document.documentElement.style.setProperty('--headh',h+'px');
  if(!on){slot.style.height='';box.classList.remove('ask-light');}
 };
 const ask=()=>{if(!due){due=true;requestAnimationFrame(check);}};
 addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);check();
})();
