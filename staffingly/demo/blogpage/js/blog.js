/* Blog article: search inside the article, and mark the section being read in "On this page". */
(()=>{
 const post=document.getElementById('post');if(!post)return;
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const hd=document.querySelector('.site-header');
 const fit=()=>document.body.style.setProperty('--hd',hd.offsetHeight+'px');fit();addEventListener('resize',fit);
 const go=e=>e.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
 /* search */
 const f=post.querySelector('.bs-q'),q=f.querySelector('input'),r=f.querySelector('.bs-r');
 const items=[...post.querySelectorAll('.bp-a h2,.bp-a h3,.bp-a summary')].map(h=>{const b=h.matches('h2')?h.closest('section'):h.parentElement;return{h,t:h.textContent.trim(),all:b.textContent.toLowerCase()};});
 const find=()=>{const w=q.value.toLowerCase().match(/[\p{L}\d%$]+/gu)||[];r.textContent='';if(!w.length||q.value.trim().length<2){r.hidden=true;return;}
  const s=items.map(i=>{const t=i.t.toLowerCase();return{i,n:w.every(x=>i.all.includes(x))?(w.every(x=>t.includes(x))?3:0)+(i.h.matches('h2')?1:2):0};}).filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,6);
  if(!s.length){const p=document.createElement('p');p.textContent='Nothing found for that word.';r.append(p);}
  s.forEach(({i})=>{const a=document.createElement('a');a.href='#';a.textContent=i.t;a.addEventListener('click',e=>{e.preventDefault();r.hidden=true;const d=i.h.closest('details');if(d)d.open=true;go(i.h);});r.append(a);});r.hidden=false;};
 q.addEventListener('input',find);q.addEventListener('focus',find);
 f.addEventListener('submit',e=>{e.preventDefault();find();r.querySelector('a')?.click();});
 f.addEventListener('keydown',e=>{if(e.key==='Escape')r.hidden=true;});
 document.addEventListener('click',e=>{if(!f.contains(e.target))r.hidden=true;});
 /* current section */
 const box=post.querySelector('.bs-toc'),L=[...box.querySelectorAll('a')],T=L.map(a=>document.getElementById(a.hash.slice(1)));let cur=-1;
 const spy=()=>{let n=-1;T.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<190)n=i;});if(n===cur)return;cur=n;L.forEach((a,i)=>{a.classList.toggle('on',i===n);i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');});
 };
 let tm;const keep=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(cur>=0)box.scrollTop=L[cur].offsetTop-box.clientHeight/2;},180);}; /* only after the page stops, so it never interrupts a jump */
 addEventListener('scroll',keep,{passive:true});
 post.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&a.hash.length>1&&document.getElementById(a.hash.slice(1));if(!t)return;e.preventDefault();if(box.contains(a))tg(false);history.replaceState(null,'',a.hash);go(t);});
 addEventListener('scroll',spy,{passive:true});spy();
 /* phones: contents list opens on tap and closes after a choice */
 const tb=box.querySelector('.toc-b'),tg=o=>{box.classList.toggle('open',o);tb.setAttribute('aria-expanded',o);};tb.addEventListener('click',()=>tg(!box.classList.contains('open')));
 /* drawings move only while they are on screen */
 const io=new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('play',x.isIntersecting)));post.querySelectorAll('.an,.sf').forEach(x=>io.observe(x));
})();
/* video testimonials: cards glide along the inside of a curved wall; next one every 4 s, arrows, swipe or keys */
(()=>{const st=document.querySelector('.vt-stage'),f=document.querySelector('.vt-form');if(!st)return;
 const C=[...st.children],n=C.length,wr=st.parentElement,R=540,GAP=26,CUT=10,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let W=290,step=.58,cur=0,pos=0,vel=0,acc=0,seen=false,hold=false,raf=0,last=0,x0=null,p0=0,dx=0,moved=false;
 const at=a=>'translateZ('+R+'px) rotateY('+(-a*180/Math.PI).toFixed(3)+'deg) translateZ('+(-R)+'px)';
 /* cut a picture into upright strips so the card itself bends */
 const cut=c=>{const a=c.querySelector('.vt-play'),im=a.querySelector(':scope>img');a.querySelectorAll('.vt-s').forEach(x=>x.remove());const sw=W/CUT;for(let k=0;k<CUT;k++){const s=document.createElement('span'),g=new Image();s.className='vt-s';s.style.cssText='width:'+(sw+4)+'px;margin-left:'+(-sw/2-2)+'px;transform:'+at((k-(CUT-1)/2)*sw/R);g.alt='';g.draggable=false;g.src=im.src;g.style.cssText='width:'+(W+4)+'px;left:'+(-k*sw)+'px';s.append(g);a.append(s);}a.classList.add('cut');c.dataset.w=W;};
 const draw=()=>C.forEach((c,i)=>{let d=((i-pos+n/2)%n+n)%n-n/2;const near=Math.abs(d)<1.9;c.classList.toggle('off',!near);if(Math.abs(d)<2.9&&+c.dataset.w!==W)cut(c);if(near)c.style.transform=at(d*step);});
 const mark=()=>{const k=((cur%n)+n)%n;C.forEach((c,i)=>{c.classList.toggle('on',i===k);c.inert=i!==k;});};
 const go=k=>{cur+=k;acc=0;mark();if(still){pos=cur;draw();}else run();};
 const tick=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
  if(x0===null){if(!hold&&seen){acc+=dt;if(acc>=4){acc=0;cur++;mark();}}
   const goal=cur+(acc/4-.5)*.07;vel+=((goal-pos)*24-vel*9.8)*dt;pos+=vel*dt;}
  draw();raf=seen||Math.abs(vel)>.001?requestAnimationFrame(tick):0;};
 const run=()=>{if(raf||still)return;last=performance.now();raf=requestAnimationFrame(tick);};
 const size=()=>{W=C[0].offsetWidth||290;step=(W+GAP)/R;draw();};size();mark();addEventListener('resize',size);
 const chk=()=>{hold=wr.matches(':hover')||!!wr.querySelector(':focus-visible');};
 wr.querySelector('.pv').addEventListener('click',()=>go(-1));wr.querySelector('.nx2').addEventListener('click',()=>go(1));
 wr.addEventListener('pointerenter',chk);wr.addEventListener('pointerleave',chk);wr.addEventListener('focusin',chk);wr.addEventListener('focusout',()=>setTimeout(chk,0));
 new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting;if(seen)run();},{threshold:.2}).observe(st);
 st.addEventListener('keydown',e=>{const k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();st.focus({preventScroll:true});go(k);}});
 st.addEventListener('pointerdown',e=>{if(e.button===0){x0=e.clientX;p0=pos;dx=0;moved=false;}});
 addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;if(Math.abs(dx)>6){moved=true;st.classList.add('drag');pos=p0-dx/(W+GAP);vel=0;if(still)draw();}});
 const up=()=>{if(x0===null)return;x0=null;st.classList.remove('drag');if(moved){const m=Math.round(-dx/(W+GAP));go(m||(Math.abs(dx)>50?(dx<0?1:-1):0));}setTimeout(()=>{moved=false;},0);};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 st.addEventListener('dragstart',e=>e.preventDefault());
 st.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();return;}if(e.target.closest('.vt-c.on'))return;const r=st.getBoundingClientRect();if(e.clientX||e.clientY)go(e.clientX<r.left+r.width/2?-1:1);},true);
 f.addEventListener('submit',e=>{e.preventDefault();let ok=true;f.querySelectorAll('[required]').forEach(i=>{const v=i.checkValidity();i.setAttribute('aria-invalid',!v);if(!v&&ok){ok=false;i.focus();}});if(!ok)f.reportValidity();});
})();
/* written reviews: repeat the set so the row loops without a gap; paused off screen, plain scroll for reduced motion */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const io=new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('play',x.isIntersecting)));
 document.querySelectorAll('#client-reviews .rc-row').forEach(r=>{const t=r.querySelector('.rc-track'),s=t.firstElementChild,n=2;
  for(let i=1;i<n;i++){const c=s.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(a=>a.tabIndex=-1);t.append(c);}
  t.style.setProperty('--n',n);r.classList.add('on');io.observe(r);});
})();
/* authors: everyone keeps their place; the active card grows, next one every 4 s */
(()=>{const w=document.querySelector('.wa');if(!w)return;
 const C=[...w.querySelectorAll('.wa-c')],T=[...w.querySelectorAll('.wa-tx')],live=w.querySelector('.wa-txs');let cur=0,t=0,seen=false;
 const show=n=>{cur=n;C.forEach((c,i)=>{c.classList.toggle('is-on',i===n);c.setAttribute('aria-pressed',i===n);});T.forEach((x,i)=>x.classList.toggle('is-on',i===n));};
 C.forEach((c,i)=>c.addEventListener('click',()=>show(i)));
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){live.setAttribute('aria-live','polite');return;}
 /* waits while hovered, focused by keyboard, off screen or in a hidden tab */
 const stop=()=>{clearInterval(t);t=0;live.setAttribute('aria-live','polite');};
 const start=()=>{if(t||!seen||w.matches(':hover')||w.querySelector(':focus-visible'))return;live.setAttribute('aria-live','off');t=setInterval(()=>{if(!document.hidden)show((cur+1)%C.length);},4000);};
 w.addEventListener('pointerenter',stop);w.addEventListener('pointerleave',start);w.addEventListener('focusin',()=>{if(w.querySelector(':focus-visible'))stop();});w.addEventListener('focusout',()=>setTimeout(start,0));
 new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting;seen?start():stop();},{threshold:.35}).observe(w);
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
/* booking list: each point opens in turn every 6 s; the bar is the timer, so pausing one pauses both */
(()=>{const b=document.querySelector('#practice-booking .inquiry-learn');if(!b)return;const D=[...b.querySelectorAll('.inquiry-guide-item')];if(D.length<2)return;
 const size=()=>{const o=D.find(d=>d.open);if(!o)return;const p=o.querySelector('.fx-learn-desc'),t=p.textContent;b.style.removeProperty('--gd');let m=0;D.forEach(d=>{const x=d.querySelector('.fx-learn-desc');p.textContent=x===p?t:x.textContent;m=Math.max(m,p.offsetHeight);});p.textContent=t;if(m)b.style.setProperty('--gd',m+'px');};
 D.forEach((d,i)=>d.open=i===0);size();addEventListener('resize',size);if(document.fonts)document.fonts.ready.then(size);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 b.classList.add('auto','hold');let seen=false;const hold=()=>b.classList.toggle('hold',!seen||b.matches(':hover')||!!b.querySelector(':focus-visible'));
 b.addEventListener('animationend',e=>{if(e.animationName!=='gd-bar')return;const i=D.findIndex(d=>d.open);if(i<0)return;D[i].open=false;D[(i+1)%D.length].open=true;});
 b.addEventListener('pointerenter',hold);b.addEventListener('pointerleave',hold);b.addEventListener('focusin',hold);b.addEventListener('focusout',()=>setTimeout(hold,0));
 new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting;hold();},{threshold:.4}).observe(b);
})();
