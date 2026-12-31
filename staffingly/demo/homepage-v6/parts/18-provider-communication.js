(()=>{
 document.querySelectorAll('#provider-communication .px').forEach(root=>{
 const tabs=[...root.querySelectorAll('.pcm-tabs [role="tab"]')];
 const show=(t,focus)=>{tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;const p=root.querySelector('#'+b.getAttribute('aria-controls'));if(p)p.hidden=!on;});if(focus)t.focus();};
 tabs.forEach((b,i)=>{b.addEventListener('click',()=>show(b,false));b.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;if(j!==null){e.preventDefault();show(tabs[j],true);}});});
 const frames=[...root.querySelectorAll('.pcm-frames img')], cap=root.querySelector('[data-comm-scene-caption]'), dots=[...root.querySelectorAll('[data-comm-scene]')];
 const scene=n=>{frames.forEach((f,i)=>{f.classList.toggle('is-on',i===n);if(i===n)f.removeAttribute('aria-hidden');else f.setAttribute('aria-hidden','true');});dots.forEach((d,i)=>d.setAttribute('aria-current',i===n?'true':'false'));if(cap&&frames[n])cap.textContent=frames[n].getAttribute('data-comm-frame');};
 dots.forEach((d,i)=>d.addEventListener('click',()=>scene(i)));
 const call=root.querySelector('[data-comm-call]'), cs=root.querySelector('.pcm-call');
 if(call&&cs) call.addEventListener('click',()=>{const on=call.getAttribute('aria-pressed')!=='true';call.setAttribute('aria-pressed',on?'true':'false');cs.setAttribute('data-call-state',on?'ringing':'idle');});
 const steps=[...root.querySelectorAll('[data-comm-step]')], prog=root.querySelector('[data-comm-progress]');
 steps.forEach(s=>s.addEventListener('click',()=>{s.setAttribute('aria-pressed',s.getAttribute('aria-pressed')==='true'?'false':'true');if(prog)prog.textContent=steps.filter(x=>x.getAttribute('aria-pressed')==='true').length+' OF 3';}));
 /* icons: one more set so the flow from left to right never runs out */
 const lg=root.querySelector('.pcm-logos');
 if(lg){const tr=document.createElement('div');tr.className='px-tr';tr.append(...lg.children);[...tr.children].forEach(e=>{const k=e.cloneNode(true);k.setAttribute('aria-hidden','true');k.removeAttribute('role');k.removeAttribute('aria-label');tr.append(k)});lg.append(tr)}
 /* chat: messages arrive one by one for about 14 seconds, older ones move up, then it starts again */
 const th=root.querySelector('.pcm-thread');
 if(th&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const M=[...th.querySelectorAll('.pcm-msg')],pane=th.closest('.pcm-panel');let n=0,t=0,seen=false,over=false,left=0,typing=false;
  const down=()=>th.scrollTo({top:th.scrollHeight,behavior:'smooth'});
  const reset=()=>{n=1;typing=false;left=1600;M.forEach((m,i)=>{m.classList.toggle('in',i<1);m.classList.remove('ty')});th.scrollTop=0;th.classList.remove('bye')};
  const step=()=>{if(n>=M.length){if(!th.classList.contains('bye')&&left<=0){th.classList.add('bye');left=450;return}reset();return}
   const m=M[n];if(!typing){typing=true;m.classList.add('in','ty');left=1150}else{typing=false;m.classList.remove('ty');n++;left=n>=M.length?3200:1450}down()};
  th.classList.add('live');reset();
  t=setInterval(()=>{if(!seen||over||pane.hidden||document.hidden)return;left-=100;if(left<=0)step()},100);
  new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting},{threshold:.3}).observe(th);
  th.addEventListener('pointerenter',()=>over=true);th.addEventListener('pointerleave',()=>over=false);
  root.querySelector('[data-comm-tab="chat"]').addEventListener('click',reset);
 }
 });
})();
