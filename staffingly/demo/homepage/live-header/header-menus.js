/* The hamburger opens on hover like the other menus, and only one menu is ever open. */
(()=>{const H=document.querySelector('.site-header'),btn=H&&H.querySelector('.stf-mm-btn'),mm=document.getElementById('stf-mm');if(!btn||!mm)return;
const desk=matchMedia('(min-width:1200px) and (hover:hover) and (pointer:fine)');let t,at=0;
const shut=()=>{clearTimeout(t);if(!mm.hidden){mm.hidden=true;btn.setAttribute('aria-expanded','false')}};
const others=()=>H.querySelectorAll('.nav-group').forEach(g=>{g.querySelector('.nav-trigger').setAttribute('aria-expanded','false');g.querySelector('.nav-mega').hidden=true});
btn.addEventListener('mouseenter',()=>{if(!desk.matches)return;clearTimeout(t);if(mm.hidden){at=Date.now();btn.click()}});
mm.addEventListener('mouseenter',()=>clearTimeout(t));
[btn,mm].forEach(e=>e.addEventListener('mouseleave',()=>{if(desk.matches){clearTimeout(t);t=setTimeout(shut,220)}}));
/* a click right after the hover must not close what the hover just opened */
btn.addEventListener('click',e=>{if(e.isTrusted&&!mm.hidden&&Date.now()-at<600){e.stopImmediatePropagation();e.preventDefault()}},true);
new MutationObserver(()=>{if(!mm.hidden)others()}).observe(mm,{attributes:true,attributeFilter:['hidden']});
H.querySelectorAll('.nav-trigger,.navigation>.nav-direct').forEach(e=>{['mouseenter','focus','click'].forEach(v=>e.addEventListener(v,shut))});
})();
