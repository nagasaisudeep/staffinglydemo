/* Rating in the Ask AI bar: Google, Trustpilot, Google... every 6 seconds.
   Waits while the mouse or keyboard is on it; stays on Google for people who ask for less motion. */
(()=>{
 const box=document.querySelector('#ask-ai .rr'),own=box&&box.closest('.ask-rate');
 if(!box||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const L=[...box.children];let n=0;
 setInterval(()=>{
  if(document.hidden||own.matches(':hover,:focus-within,.is-open'))return;
  L.forEach(x=>x.classList.remove('off'));
  L[n].classList.replace('on','off');n=(n+1)%L.length;L[n].classList.add('on');
 },6000);
})();
