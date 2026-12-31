/* video testimonials: one flat row. Scroll, swipe, drag, arrow keys or the arrow buttons; it never moves by itself */
(()=>{const st=document.querySelector('.vt-stage'),f=document.querySelector('.vt-form');if(!st)return;
 const C=[...st.children],wr=st.parentElement,pv=wr.querySelector('.pv'),nx=wr.querySelector('.nx2'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const step=()=>C[1].offsetLeft-C[0].offsetLeft,end=()=>st.scrollWidth-st.clientWidth;
 const go=k=>{const w=step();st.scrollTo({left:Math.max(0,Math.min(end(),(Math.round(st.scrollLeft/w)+k)*w)),behavior:still?'auto':'smooth'});};
 const mark=()=>{pv.disabled=st.scrollLeft<4;nx.disabled=st.scrollLeft>end()-4;};
 pv.addEventListener('click',()=>go(-1));nx.addEventListener('click',()=>go(1));st.addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
 st.addEventListener('keydown',e=>{const k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();go(k);}});
 let x0=null,s0=0,moved=false;
 st.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){x0=e.clientX;s0=st.scrollLeft;moved=false;}});
 addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>6){moved=true;st.classList.add('drag');st.scrollLeft=s0-d;}});
 const up=()=>{if(x0===null)return;x0=null;if(moved){const w=step(),d=st.scrollLeft-s0,to=(Math.round(s0/w)+(Math.abs(d)>40?Math.sign(d)*Math.max(1,Math.round(Math.abs(d)/w)):0))*w;st.scrollTo({left:to,behavior:still?'auto':'smooth'});setTimeout(()=>{st.classList.remove('drag');moved=false;},still?0:450);}};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 st.addEventListener('dragstart',e=>e.preventDefault());st.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();}},true);
 f.addEventListener('submit',e=>{e.preventDefault();let ok=true;f.querySelectorAll('[required]').forEach(i=>{const v=i.checkValidity();i.setAttribute('aria-invalid',!v);if(!v&&ok){ok=false;i.focus();}});if(!ok)f.reportValidity();});
})();
/* service plan: text stops on the third line with "See more" at its end; one item open at a time */
(()=>{const g=document.querySelector('.wp-g');if(!g)return;
 const L=[...g.children].map(l=>{const p=l.querySelector('p'),b=document.createElement('button');b.type='button';b.className='wp-m';return{p,b,full:p.cloneNode(true),n:p.textContent.trim().split(/\s+/).length,h:l.querySelector('h3').textContent,open:false};});
 const cut=(x,k)=>{const c=x.full.cloneNode(true),w=document.createTreeWalker(c,4),T=[];while(w.nextNode())T.push(w.currentNode);
  for(const t of T){const a=t.data.match(/\s*\S+/g)||[];if(k<=0)t.data='';else if(a.length>k){t.data=a.slice(0,k).join('').replace(/[\s,.;:]+$/,'');k=0;}else k-=a.length;}
  c.querySelectorAll('a').forEach(a=>{if(!a.textContent)a.remove();});return[...c.childNodes];};
 const draw=x=>{const f=document.activeElement===x.b;x.b.textContent=x.open?'See less':'See more';x.b.setAttribute('aria-expanded',x.open);x.b.setAttribute('aria-label',x.b.textContent+': '+x.h);
  const max=parseFloat(getComputedStyle(x.p).lineHeight)*3+3,tall=()=>{const r=document.createRange();r.selectNodeContents(x.p);return r.getBoundingClientRect().height>max;};
  x.p.replaceChildren(...cut(x,1e4));
  if(x.open)x.p.append(' ',x.b);
  else if(tall()){let a=1,z=x.n;while(a<z){const m=(a+z+1)>>1;x.p.replaceChildren(...cut(x,m),'\u2026 ',x.b);tall()?z=m-1:a=m;}x.p.replaceChildren(...cut(x,a),'\u2026 ',x.b);}
  if(f)x.b.focus({preventScroll:true});};
 L.forEach(x=>x.b.addEventListener('click',()=>{const o=!x.open;L.forEach(y=>{const was=y.open;y.open=y===x&&o;if(was!==y.open)draw(y);});}));
 const all=()=>L.forEach(draw);let wd=innerWidth;all();addEventListener('resize',()=>{if(innerWidth!==wd){wd=innerWidth;all();}});document.fonts&&document.fonts.ready.then(all);
})();
