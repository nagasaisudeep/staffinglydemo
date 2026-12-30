(()=>{const s=document.getElementById('ask-ai');if(!s)return;
const q=s.querySelector('#ask-question'),cp=s.querySelector('#copy-question');
const page=/^https?:/.test(location.href)?location.href.split('#')[0]:'https://staffingly.com/';
const prompt=()=>((q&&q.value.trim())||(q&&q.dataset.default)||(q&&q.defaultValue)||'')+'\n\n'+page;
const urls={chatgpt:'https://chatgpt.com/?q=',perplexity:'https://www.perplexity.ai/search?q=',claude:'https://claude.ai/new?q=',gemini:'https://gemini.google.com/app?q=',grok:'https://grok.com/?q='};
const copy=t=>{try{return navigator.clipboard?navigator.clipboard.writeText(t).catch(()=>{}):Promise.resolve();}catch(e){return Promise.resolve();}};
if(cp)cp.addEventListener('click',()=>{copy(prompt()).then(()=>{cp.classList.add('done');setTimeout(()=>cp.classList.remove('done'),1600);});});
s.querySelectorAll('[data-ai]').forEach(b=>b.addEventListener('click',()=>{const u=urls[b.dataset.ai];if(!u)return;copy(prompt());window.open(u+encodeURIComponent(prompt()),'_blank','noopener');}));
if(q)q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const f=s.querySelector('[data-ai="chatgpt"]');if(f)f.click();}});
const d=s.querySelector('.ask-dismiss');if(d)d.addEventListener('click',()=>{s.hidden=true;});
/* sticky only once the visitor starts scrolling (like live, where the bar appears after the hero) */
const on=()=>{s.classList.add('stk');['wheel','touchmove','keydown'].forEach(t=>window.removeEventListener(t,on));};
['wheel','touchmove','keydown'].forEach(t=>window.addEventListener(t,on,{passive:true}));
})();

/* merged bar rating list (0000162): tap to open on phones; shorter placeholder on small screens */
(function(){var q=document.getElementById('ask-question');if(q&&window.matchMedia&&matchMedia('(max-width:480px)').matches)q.placeholder='Type a question, then tap an AI';})();
document.addEventListener('click',function(e){var b=e.target.closest('.ask-rate-b');document.querySelectorAll('.ask-rate.is-open').forEach(function(w){if(!b||w!==b.parentNode){w.classList.remove('is-open');w.querySelector('.ask-rate-b').setAttribute('aria-expanded','false')}});if(b){var w=b.parentNode,o=w.classList.toggle('is-open');b.setAttribute('aria-expanded',o?'true':'false')}});
