(()=>{
 /* Preview only: tabs, day/time selection and form feedback. No network calls. Booking runs on the live site. */
 const sec=document.getElementById('practice-booking'); if(!sec) return;
 const tabs=[...sec.querySelectorAll('.inquiry-tab')];
 const showTab=i=>{tabs.forEach((t,j)=>{const on=i===j;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;const p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on;});};
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>showTab(i));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;showTab(n);tabs[n].focus();}});});
 const pick=(group,btn)=>{group.querySelectorAll('button').forEach(b=>{const on=b===btn;b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on);});};
 const days=sec.querySelector('#bk-days'), times=sec.querySelector('#bk-times'), go=sec.querySelector('#bk-go');
 const note=sec.querySelector('.bk-pane .pv-note')||sec.querySelector('.inquiry-booking .pv-note');
 if(days) days.addEventListener('click',e=>{const b=e.target.closest('.bk-day'); if(b) pick(days,b);});
 if(times) times.addEventListener('click',e=>{const b=e.target.closest('.bk-time'); if(!b) return; pick(times,b); if(go) go.disabled=false;});
 const showNote=n=>{if(n) n.hidden=false;};
 if(go) go.addEventListener('click',e=>{e.preventDefault(); showNote(note);});
 const nx=sec.querySelector('#bk-next'); if(nx) nx.addEventListener('click',e=>{e.preventDefault(); showNote(note);});
 const form=sec.querySelector('.inquiry-form');
 if(form) form.addEventListener('submit',e=>{e.preventDefault(); showNote(form.querySelector('.pv-note'));});
 /* "See Pricing Calculations" opens the plans and the calculations, like live */
 const pr=sec.querySelector('#homepage-pricing'), calc=sec.querySelector('.stf-calc');
 const openCalc=e=>{e.preventDefault(); e.stopPropagation(); if(!pr) return; pr.open=true; const d=pr.querySelector('.transparent-pricing > details'); if(d){d.open=true; d.scrollIntoView({behavior:'smooth',block:'center'});}};
 if(calc){calc.addEventListener('click',openCalc); calc.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ') openCalc(e);});}
 /* links to the request form open the Request Information tab */
 const toForm=()=>{showTab(1); const f=document.getElementById('practice-inquiry-success-stories'); if(f) f.scrollIntoView({behavior:'smooth',block:'start'});};
 document.addEventListener('click',e=>{const a=e.target.closest('a[href="#practice-inquiry-success-stories"]'); if(a){e.preventDefault(); toForm();}});
 if(location.hash==='#practice-inquiry-success-stories') toForm();
})();
