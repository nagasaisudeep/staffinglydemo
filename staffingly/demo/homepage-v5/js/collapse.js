/* Every section after the first screen can be closed to a slim row ("See more") and opened again ("See less").
   Links that point inside a closed section open it first. */
(()=>{
 const main=document.getElementById('hp-main');if(!main)return;
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const dark=['book-a-call','cost-savings','patient-communication','security','provider-communication'];
 const withNext={qualifications:'vetting-highlights'}; /* the small number strip closes with the section above it */
 const names={'practice-booking':'.pricing-summary-title'};
 const skip=new Set(['home-m',...Object.values(withNext)]);
 const name=s=>{const n=names[s.id]&&s.querySelector(names[s.id]),h=s.querySelector('h2')||[...s.querySelectorAll('h3')][0];
  if(s.id==='leadership-note')return s.getAttribute('aria-label');
  const e=(n||h||{}).cloneNode?(n||h).cloneNode(true):null;if(!e)return s.getAttribute('aria-label')||'';
  e.querySelectorAll('br').forEach(b=>b.replaceWith(' '));return e.textContent.replace(/\s+/g,' ').trim()};
 let k=0;
 [...main.children].filter(s=>s.tagName==='SECTION'&&!skip.has(s.id)).forEach(s=>{
  const t=name(s),b=document.createElement('div');b.className='vc-b';
  b.innerHTML='<button type="button" aria-expanded="true"><span class="vc-t"></span><span class="vc-p"><span class="vc-l">See less</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></button>';
  b.querySelector('.vc-t').textContent=t;
  const btn=b.firstChild;btn.setAttribute('aria-label','See less: '+t);
  s.classList.add('vc');if(dark.includes(s.id))s.classList.add('vc-dk');if(k++%2)s.classList.add('vc-alt');
  s.append(b);btn.addEventListener('click',()=>set(s,s.classList.contains('vc-shut'),true));
 });
 function mark(s,open){
  s.classList.toggle('vc-shut',!open);
  const n=withNext[s.id]&&document.getElementById(withNext[s.id]);if(n)n.classList.toggle('vc-hid',!open);
  const btn=s.querySelector(':scope>.vc-b button');btn.setAttribute('aria-expanded',open);
  btn.querySelector('.vc-l').textContent=open?'See less':'See more';
  btn.setAttribute('aria-label',(open?'See less: ':'See more: ')+btn.querySelector('.vc-t').textContent);
 }
 const jump=y=>scrollTo({top:y,behavior:'instant'});
 function set(s,open,smooth){
  if(s.dataset.vcBusy)return;
  const root=document.documentElement,from=s.offsetHeight,y=scrollY;root.style.overflowAnchor='none';
  mark(s,open);const to=s.offsetHeight;
  const end=()=>{s.style.height='';s.classList.remove('vc-go');delete s.dataset.vcBusy;root.style.overflowAnchor='';if(open)dispatchEvent(new Event('resize'))};
  /* closing: the row lands where the button was, so the reader keeps their place */
  if(!smooth||calm){if(!open)jump(y-(from-to));end();return}
  s.dataset.vcBusy=1;
  if(!open)mark(s,true);
  s.classList.add('vc-go');s.style.boxSizing='border-box';s.style.height=from+'px';
  const t0=performance.now(),d=Math.min(650,320+Math.abs(to-from)*.2);
  (function f(now){const p=Math.min(1,Math.max(0,(now-t0)/d)),e=1-Math.pow(1-p,3),h=from+(to-from)*e;
   s.style.height=h+'px';if(!open)jump(y-(from-h));
   if(p<1)return requestAnimationFrame(f);
   if(!open){mark(s,false);jump(y-(from-to))}s.style.boxSizing='';end();
  })(t0);
 }
 /* one button for every section: "Collapse all" while any is open, "Expand all" once all are closed */
 const secs=[...main.querySelectorAll(':scope>.vc')],bar=document.createElement('div');bar.className='vc-all';
 bar.innerHTML='<button type="button"><span>Collapse all</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="vc-in" d="m7 3 5 5 5-5M7 21l5-5 5 5"/><path class="vc-out" d="m7 8 5-5 5 5M7 16l5 5 5-5"/></svg></button>';
 const all=bar.firstChild,anyOpen=()=>secs.some(s=>!s.classList.contains('vc-shut'));
 function label(){const o=anyOpen();all.firstChild.textContent=o?'Collapse all':'Expand all';bar.classList.toggle('is-shut',!o)}
 document.body.append(bar);
 all.addEventListener('click',()=>{if(secs.some(s=>s.dataset.vcBusy))return;
  /* the section being read stays in view: its row lands mid-screen, or its top just below the header */
  const open=!anyOpen(),mid=innerHeight/2,at=secs.find(s=>{const r=s.getBoundingClientRect();return r.height&&r.bottom>mid}),here=secs[0].getBoundingClientRect().top>mid?null:at||secs[secs.length-1];
  secs.forEach(s=>mark(s,open));
  if(here)jump(Math.max(0,here.getBoundingClientRect().top+scrollY-(open?110:mid-44)));
  if(open)dispatchEvent(new Event('resize'))});
 const seen=new MutationObserver(label);secs.forEach(s=>seen.observe(s,{attributes:true,attributeFilter:['class']}));
 function reveal(hash){
  if(!hash||hash.length<2)return;let e;try{e=document.getElementById(decodeURIComponent(hash.slice(1)))}catch(_){return}
  if(!e)return;let s=e.closest('.vc-shut');
  if(!s&&e.closest('.vc-hid'))s=[...main.querySelectorAll('.vc-shut')].find(x=>withNext[x.id]===e.closest('.vc-hid').id);
  if(s){set(s,true,false);return e}
 }
 document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(a)reveal(a.getAttribute('href'))},true);
 addEventListener('hashchange',()=>{const e=reveal(location.hash);if(e)e.scrollIntoView()});
})();
