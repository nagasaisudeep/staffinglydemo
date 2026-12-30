(()=>{const s=document.getElementById('success-stories');if(!s)return;
const rail=s.querySelector('.ss-rail'),prev=s.querySelector('[data-video-prev]'),next=s.querySelector('[data-video-next]'),pause=s.querySelector('.ss-pause');
if(rail){const step=()=>{const c=rail.querySelector('.ss-card');return c?c.getBoundingClientRect().width+16:rail.clientWidth;};
const go=dir=>{const max=rail.scrollWidth-rail.clientWidth-4;if(dir>0&&rail.scrollLeft>=max)rail.scrollTo({left:0,behavior:'smooth'});else if(dir<0&&rail.scrollLeft<=4)rail.scrollTo({left:rail.scrollWidth,behavior:'smooth'});else rail.scrollBy({left:dir*step(),behavior:'smooth'});};
if(prev)prev.addEventListener('click',()=>{stop();go(-1);});if(next)next.addEventListener('click',()=>{stop();go(1);});
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();stop();go(1);}if(e.key==='ArrowLeft'){e.preventDefault();stop();go(-1);}});
const mob=window.matchMedia('(max-width:600px)');let t=null,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const start=()=>{if(paused||t||mob.matches)return;t=setInterval(()=>{if(!document.hidden)go(1);},7000);};
function stop(){if(t){clearInterval(t);t=null;}}
const setP=p=>{paused=p;if(pause){pause.setAttribute('aria-pressed',p?'true':'false');pause.textContent=p?'Play':'Pause';pause.setAttribute('aria-label',p?'Play automatic video story rotation':'Pause automatic video story rotation');}p?stop():start();};
if(pause)pause.addEventListener('click',()=>setP(!paused));
if(paused&&pause)setP(true);
rail.addEventListener('pointerenter',stop);rail.addEventListener('pointerleave',start);rail.addEventListener('focusin',stop);
if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start():stop()),{threshold:.3}).observe(rail);}else start();}
const f=s.querySelector('.ss-form');
if(f)f.addEventListener('submit',e=>{e.preventDefault();let ok=true;f.querySelectorAll('[required]').forEach(i=>{const v=i.checkValidity();i.setAttribute('aria-invalid',v?'false':'true');if(!v&&ok){ok=false;i.focus();}});
if(!ok){f.reportValidity&&f.reportValidity();return;}f.classList.add('sent');});
})();
