(()=>{const s=document.getElementById('integrations');if(!s)return;
/* logo columns: repeat the tiles so the downward flow never runs out or jumps */
s.querySelectorAll('.ii-col').forEach(c=>{const t=[...c.children],n=t.length*Math.ceil(8/t.length)*2;for(let i=t.length;i<n;i++){const k=t[i%t.length].cloneNode(true);k.setAttribute('aria-hidden','true');k.querySelectorAll('img').forEach(m=>m.alt='');if(t[i%t.length].querySelector('[alt="CoverMyMeds"]'))k.querySelector('img').style.width='144px';c.append(k)}c.style.setProperty('--d',n/2*4+'s');c.classList.add('go')});
s.querySelectorAll('.ii').forEach(card=>{const tabs=[...card.querySelectorAll('[role="tab"]')];
const sel=t=>tabs.forEach(b=>{const on=b===t,p=document.getElementById(b.getAttribute('aria-controls'));b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;p.classList.toggle('on',on);p.inert=!on});
tabs.forEach((b,i)=>{b.addEventListener('click',()=>sel(b));b.addEventListener('keydown',e=>{const j={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i-1+tabs.length)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(j!==undefined){e.preventDefault();sel(tabs[j]);tabs[j].focus()}})})})})();
