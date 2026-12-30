/* Explore Plans: each small price box travels to its full plan and grows into it. Closing plays it back. */
(()=>{
 const pr=document.getElementById('homepage-pricing');if(!pr)return;
 const $=q=>[...pr.querySelectorAll(q)],sum=pr.querySelector('summary'),btn=pr.querySelector('.stf-explore'),grid=pr.querySelector('.transparent-price-grid');
 const mini=$('.pricing-mini-card'),full=$('.transparent-price-card'),copy=[...pr.querySelector('.pricing-summary-copy').children],rest=[...pr.querySelector('.transparent-pricing').children].filter(e=>e!==grid);
 const E='cubic-bezier(.5,0,.15,1)',T=850,box=e=>e.getBoundingClientRect();let live=[];
 const label=()=>btn.textContent=pr.open?'Hide Plans':'Explore Plans';
 const stop=()=>{live.forEach(a=>a.cancel());live=[];pr.classList.remove('moving');grid.style.cssText=''};
 const play=(e,k,o)=>{const a=e.animate(k,{fill:'backwards',easing:E,duration:T,...o});live.push(a);return a};
 /* from: where each box was. to: the box now in the page */
 const travel=(from,to)=>to.map((e,i)=>{const a=from[i],b=box(e);
  return play(e,[{transform:`translate(${a.x-b.x}px,${a.y-b.y}px)`,width:a.width+'px',height:a.height+'px'},{transform:'none',width:b.width+'px',height:b.height+'px'}],{delay:i*90})});
 const toggle=()=>{
  const was=pr.open,A=(was?full:mini).map(box),C=copy.map(box);stop();pr.open=!was;label();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const to=was?mini:full;
  if(!was)grid.style.cssText=`height:${grid.offsetHeight}px;align-items:start`;
  pr.classList.add('moving');
  const D=copy.map(box);
  copy.forEach((e,i)=>D[i].width&&C[i].width&&play(e,[{transform:`translate(${e.matches('.stf-ctas')?C[i].x-D[i].x:0}px,${C[i].y-D[i].y}px)`,opacity:e.matches('.stf-ctas')?1:.15},{transform:'none',opacity:1}],{duration:650}));
  if(!was){
   full.forEach((c,i)=>[...c.querySelectorAll('.price-plan-action,.pl-list li')].forEach((e,k)=>play(e,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:380,delay:480+i*90+k*45,easing:'ease-out'})));
   rest.forEach((e,k)=>play(e,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:480,delay:700+Math.min(k,3)*70,easing:'ease-out'}));
  }
  const run=travel(A,to);Promise.all(run.map(a=>a.finished)).then(()=>{if(run[0]!==live.find(a=>a===run[0]))return;pr.classList.remove('moving');grid.style.cssText=''}).catch(()=>{});
  /* keep the section in view when its top is hidden behind the bars */
  const bar=innerWidth<1200?84:140,y=box(pr).top;
  if(y<bar&&(was||innerWidth>900))scrollTo({top:scrollY+y-bar,behavior:'smooth'});
  else if(!was&&innerWidth<=900){const g=box(grid).top;if(g<bar+20)scrollTo({top:scrollY+g-bar-30,behavior:'smooth'})}
 };
 sum.addEventListener('click',e=>{if(e.target.closest('.stf-calc'))return;e.preventDefault();toggle()});
 pr.addEventListener('toggle',e=>{if(e.target===pr)label()});
})();
