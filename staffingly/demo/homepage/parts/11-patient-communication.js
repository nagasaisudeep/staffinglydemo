/* "Listen to Our Staff": one player; the sound wave fills as the recording plays. */
(()=>{const s=document.getElementById('patient-communication');if(!s)return;const w=s.querySelector('[data-audio]'),b=s.querySelector('.pm-a');if(!w||!b)return;
const bars=[...b.querySelectorAll('.pm-w i')],t=b.querySelector('.pm-s');let a=null;
const set=on=>{b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-label',(on?'Pause':'Play')+' audio: Listen to our staff');t.textContent=on?'Pause Audio':'Play Audio'};
const fill=p=>bars.forEach((x,i)=>x.classList.toggle('on',i<p*bars.length));
b.addEventListener('click',()=>{if(!a){a=new Audio(w.getAttribute('data-audio'));a.addEventListener('ended',()=>{set(false);fill(0)});a.addEventListener('error',()=>set(false));a.addEventListener('timeupdate',()=>{if(a.duration)fill(a.currentTime/a.duration)})}
if(a.paused){set(true);const p=a.play();if(p&&p.catch)p.catch(()=>set(false))}else{a.pause();set(false)}})})();
