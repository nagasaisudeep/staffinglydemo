/* Phones: the links row and the AI assistants flow slowly from left to right in an endless loop.
   A touch stops them, a swipe moves them by hand. People who ask for less motion get a row to swipe. */
(()=>{
 const phone=matchMedia('(max-width:700px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
 const rows=[['#hu-links .d3-cards',.026],['#ask-ai .ai-providers',.02]].map(([q,v])=>({row:document.querySelector(q),v})).filter(r=>r.row);
 rows.forEach(r=>{const row=r.row,own=[...row.children];let made=[],raf=0,last=0,pos=0,rest=0,down=false,seen=false;
  const lap=()=>made.length?made[0].offsetLeft-own[0].offsetLeft:0;
  const hold=ms=>{rest=performance.now()+ms};
  const step=n=>{raf=0;if(!seen||!made.length)return;raf=requestAnimationFrame(step);const dt=Math.min(50,n-last),l=lap();last=n;if(!l)return;
   if(down||n<rest||row.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')){pos=row.scrollLeft;return}
   if(Math.abs(pos-row.scrollLeft)>2)pos=row.scrollLeft;
   pos-=dt*r.v;if(pos<=0)pos+=l;row.scrollLeft=pos};
  const go=()=>{if(!raf&&seen&&made.length){last=performance.now();raf=requestAnimationFrame(step)}};
  const set=()=>{const want=phone.matches&&!calm.matches;if(want===!!made.length)return;
   if(want){for(let i=0;i<2;i++)own.forEach(e=>{const k=e.cloneNode(true);k.setAttribute('aria-hidden','true');k.removeAttribute('id');k.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
      [k,...k.querySelectorAll('a,button')].forEach(x=>{if(x.matches('a,button'))x.tabIndex=-1});
      /* a copy only passes the tap on to the real link or button */
      k.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();(e.matches('a,button')?e:e.querySelector('a,button')).click()});
      row.append(k);made.push(k)});
    row.classList.add('is-flow');pos=lap();row.scrollLeft=pos;go()}
   else{made.forEach(k=>k.remove());made=[];row.classList.remove('is-flow');row.scrollLeft=0}};
  row.addEventListener('touchstart',()=>{down=true},{passive:true});['touchend','touchcancel'].forEach(t=>row.addEventListener(t,()=>{down=false;hold(2500)},{passive:true}));
  /* swiping by hand never runs into an end */
  row.addEventListener('scroll',()=>{const l=lap();if(!l||down)return;if(row.scrollLeft>=l*2-1)row.scrollLeft-=l;else if(row.scrollLeft<=0)row.scrollLeft+=l},{passive:true});
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;go()}).observe(row);
  phone.addEventListener('change',set);calm.addEventListener('change',set);set()});
})();
/* Phones: photo slides you can swipe; they also move on by themselves and rest for a while after a touch. */
(()=>{
 const calm=matchMedia('(prefers-reduced-motion:reduce)');
 const slide=(row,items,size,label)=>{
  const phone=matchMedia(size),dots=document.createElement('div');dots.className='hj-dots';dots.setAttribute('role','group');dots.setAttribute('aria-label',label);
  let at=0,rest=0,down=false,seen=false,q=0;
  const gap=()=>items[1].offsetLeft-items[0].offsetLeft;
  const to=i=>row.scrollTo({left:gap()*i,behavior:calm.matches?'auto':'smooth'});
  const btn=items.map((f,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show '+f.querySelector('b').textContent);b.onclick=()=>{rest=performance.now()+8000;to(i)};dots.append(b);return b});
  const mark=()=>{q=0;const w=gap();at=w?Math.max(0,Math.min(items.length-1,Math.round(row.scrollLeft/w))):0;btn.forEach((b,i)=>b.setAttribute('aria-current',i===at))};
  row.after(dots);mark();row.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(mark)},{passive:true});
  row.addEventListener('touchstart',()=>{down=true},{passive:true});['touchend','touchcancel'].forEach(t=>row.addEventListener(t,()=>{down=false;rest=performance.now()+8000},{passive:true}));
  row.addEventListener('focusin',()=>{rest=performance.now()+8000});
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting},{threshold:.4}).observe(row);
  setInterval(()=>{if(phone.matches&&!calm.matches&&seen&&!down&&!document.hidden&&performance.now()>rest)to((at+1)%items.length)},4200);
  phone.addEventListener('change',()=>{row.scrollLeft=0;mark()});
 };
 /* first screen: the three photos with their name tags */
 const team=document.querySelector('#home-m .hj-p');
 if(team)slide(team,[...team.querySelectorAll('figure')],'(max-width:640px)','Choose a team member');
 /* Who We Serve: names and photos are joined into one linked card per practice type */
 const g=document.querySelector('#practices .po8-g');
 if(g){const pics=[...g.querySelectorAll('figure img')],row=document.createElement('ul');row.className='po-sl';
  const cards=[...g.querySelectorAll('.po8-l a')].map(a=>{const li=document.createElement('li'),k=a.cloneNode(true),i=pics[+a.dataset.k].cloneNode();k.className='';i.className='';i.loading='lazy';const t=document.createElement('span');t.append(...k.childNodes);k.append(i,t);li.append(k);row.append(li);return li});
  g.after(row);slide(row,cards,'(max-width:760px)','Choose a practice type')}
})();
/* Phones: option rows you swipe. The chosen option slides to the middle; the row stays put while someone looks through it. */
(()=>{
 const phone=matchMedia('(max-width:700px)'),calm=matchMedia('(prefers-reduced-motion:reduce)'),how=()=>calm.matches?'auto':'smooth';
 const tabs=(q,after)=>{const row=document.querySelector(q);if(!row)return;let down=false,rest=0;
  const mid=()=>{const b=row.querySelector('[aria-selected=true]');if(!phone.matches||!b||down||performance.now()<rest)return;
   const x=b.getBoundingClientRect(),y=row.getBoundingClientRect();row.scrollTo({left:row.scrollLeft+x.left+x.width/2-y.left-y.width/2,behavior:how()})};
  new MutationObserver(mid).observe(row,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
  row.addEventListener('touchstart',()=>{down=true},{passive:true});
  ['touchend','touchcancel'].forEach(t=>row.addEventListener(t,()=>{down=false},{passive:true}));
  row.addEventListener('touchmove',()=>{rest=performance.now()+6000},{passive:true});
  row.addEventListener('click',e=>{if(!phone.matches||!e.target.closest('[role=tab]'))return;rest=0;setTimeout(()=>{mid();if(after)after(row)},0)});
  phone.addEventListener('change',()=>{if(phone.matches)mid();else row.scrollLeft=0})};
 tabs('#automation-demo .hc-t');
 /* Integrations: the row stays under the menu inside its card; a new choice opens from its beginning */
 tabs('#integrations .in-tabs',row=>{const top=row.parentElement.getBoundingClientRect().top,head=document.querySelector('header.site-header').offsetHeight;if(top<head-4)scrollTo({top:scrollY+top-head,behavior:how()})});
})();
