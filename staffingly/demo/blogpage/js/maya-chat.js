/* Maya chat. Answers are written from the facts on this page and matched by keywords; nothing typed here is sent anywhere.
   To connect a live AI later, replace reply() with a call to your server and keep the same {t, l, s} shape. */
(()=>{
const box=document.getElementById('maya');if(!box)return;
const $=s=>box.querySelector(s),go=$('.mc-go'),win=$('.mc-win'),log=$('.mc-log'),form=$('.mc-ask'),inp=form.querySelector('input');
const FORM='#practice-inquiry-success-stories',TEL='tel:+18004895877';
const CALL=['Call (800) 489-5877',TEL];
/* k: words that point to the answer (longer phrases weigh more), t: text (array items become bullets), l: links, s: next questions */
const A=[
{id:'price',k:['percentage','percent','how much','cost','price','pricing','rate','rates','fee','fees','plan','plans','per week','weekly','charge','expensive','399','349','299'],t:['Dedicated assistants are priced per week, with 45 hours of weekly coverage each:',['1 to 4 assistants: $399 each per week','5 to 9 assistants: $349 each per week','10 or more: $299 each per week'],'Service is month-to-month, and there is no percentage of your collections.'],l:[['See pricing','#homepage-pricing']],s:['Is there a free trial?','How much can I save?','What does the fee include?']},
{id:'trial',k:['trial','free month','free week','free weeks','1 month free','month free','offer','discount','discounts','promo','deal','year end'],t:['Yes. You get 2 weeks free at the start, then 2 more free weeks after completing one year of service. That is 1 month free in total.','It is month-to-month, so the offer does not need a one-year contract.'],s:['How fast can we start?','How much does a VMA cost?']},
{id:'website',k:['website','free website','growth website','citations'],t:['The current offer includes a free practice growth website with AI-ready content and citations, plus free AI automations, valued at $5,000 combined.','Our team can explain what is covered for your practice.'],s:['Is there a free trial?','How do your AI tools work?']},
{id:'pa',k:['prior auth','prior auths','prior authorization','prior authorizations','authorization','authorizations','pa backlog','backlog','peer to peer','appeal','appeals'],t:['Yes. A dedicated specialist can submit, track and follow up on prior authorizations, and coordinate appeals or peer-to-peer scheduling with your clinical team.','Our target is to submit within 4 business hours once complete information is available. The payer makes the final decision.'],s:['How much does a VMA cost?','Which EMRs do you work with?','Can you check eligibility?']},
{id:'elig',k:['eligibility','insurance verification','verify insurance','verification','benefits check','check insurance'],t:['Yes. A dedicated specialist checks eligibility, relevant benefits and authorization requirements before submission, and flags missing information for your review.','Verification does not guarantee claim payment.'],s:['Can you handle prior auths?','Which EMRs do you work with?']},
{id:'start',k:['how fast','how soon','how quickly','go live','start','get started','getting started','onboarding','how long','timeline','begin','setup time'],t:['Most practices go live 1 to 2 weeks after setup and system access are approved. The steps are:',['A 15-minute strategy call','You interview and choose your specialist','We handle IT, security and HR setup, and the BAA is signed','Your specialist starts the agreed work']],s:['Can I interview candidates?','Is there a free trial?']},
{id:'emr',k:['emr','emrs','ehr','ehrs','epic','athena','athenahealth','eclinicalworks','ecw','cerner','nextgen','drchrono','advancedmd','software','integrate','integration'],t:['Our teams work in approved EMR and practice management systems, including Epic, athenahealth, eClinicalWorks, Cerner, NextGen, DrChrono and AdvancedMD.','If yours is not listed, our team can tell you if we support it.'],s:['Is patient data secure?','How fast can we start?']},
{id:'hipaa',k:['hipaa','secure','security','baa','soc 2','soc2','iso','compliance','compliant','privacy','phi','safe','data'],t:['Staffingly is HIPAA compliant and SOC 2 Type II audited, and a Business Associate Agreement is signed before any patient information is touched.','You can ask our team for the SOC 2 Type II report during your review.'],s:['Where is your team based?','Which EMRs do you work with?']},
{id:'bill',k:['billing','rcm','revenue cycle','claims','claim','denial','denials','coding','coder','collections','accounts receivable','biller'],t:['We provide medical billing, coding and revenue cycle support with dedicated staff at the same weekly rates. There is no percentage of your collections.','Qualified coding staff and your clinical team confirm supported codes before a claim goes out.'],s:['How much does a VMA cost?','Which EMRs do you work with?']},
{id:'phone',k:['phone','phones','receptionist','front desk','answer calls','patient calls','call answering','after hours','after-hours','missed calls','scheduling','schedule appointments'],t:['A dedicated receptionist can answer patient calls and handle scheduling through your approved phone system, with the transfer rules you set.','After-hours call answering is $100 per week with 40 calls included. Extra calls are $2.50 each.'],s:['Do you have Spanish speakers?','How much does a VMA cost?']},
{id:'lang',w:2.5,k:['spanish','bilingual','language','languages','speak english'],t:['Yes. Bilingual assistants, such as English and Spanish, are $100 more per week. Spanish-speaking support can be staffed from Colombia or another country you prefer.'],s:['Where is your team based?','How much does a VMA cost?']},
{id:'where',k:['where','country','countries','located','location','based','india','philippines','colombia','overseas','offshore','time zone','timezone','states','which state','alabama','alaska','arizona','arkansas','california','colorado','connecticut','delaware','florida','georgia','hawaii','idaho','illinois','indiana','iowa','kansas','kentucky','louisiana','maine','maryland','massachusetts','michigan','minnesota','mississippi','missouri','montana','nebraska','nevada','new hampshire','new jersey','new mexico','new york','north carolina','north dakota','ohio','oklahoma','oregon','pennsylvania','rhode island','south carolina','south dakota','tennessee','texas','utah','vermont','virginia','washington','west virginia','wisconsin','wyoming','puerto rico'],t:['Our team is employed through our own entities in India, the Philippines, Colombia, Pakistan, Bangladesh and Nigeria.','They work your agreed U.S. hours and support practices in all 50 states, including Hawaii, plus Puerto Rico.'],s:['Who are the assistants?','Is patient data secure?']},
{id:'who',k:['who are','who is','qualified','qualification','qualifications','doctors','nurses','experience','assistants','trained','training','top 1%'],t:['Teams may include overseas-educated Medical Doctors, RNs, Dentists, Optometrists, PharmDs and Veterinarians, and you review each person’s qualifications first.','They provide administrative support. Overseas qualifications do not imply U.S. clinical licensure.'],l:[['Meet the talent','https://staffingly.com/insights/talent/']],s:['Can I interview candidates?','What if it is not a good fit?']},
{id:'interview',k:['interview','choose','select','pick my','candidate','candidates'],t:['Yes. You can interview candidates and choose the person you want, or leave the choice to us.'],s:['What if it is not a good fit?','How fast can we start?']},
{id:'fit',k:['good fit','not a good fit','replace','replacement','don’t like','dont like','do not like','unhappy','not happy','doesn’t work out','does not work out','quit','wrong person'],t:['We provide a free replacement, usually within 1 to 2 weeks, with no surprise bills.'],s:['Is there a contract?','Is there a free trial?']},
{id:'contract',k:['contract','contracts','cancel','cancellation','commitment','month to month','month-to-month','notice','lock in'],t:['There is no long-term contract. Service is month-to-month, and cancelling after the trial needs 30 days’ notice. Every term is in your written agreement.'],s:['Is there a free trial?','How much does a VMA cost?']},
{id:'incl',w:2,k:['fee include','fee includes','fee cover','what’s included','include','included','includes','supervisor','hidden','extra cost','part time','part-time','overtime','hours'],t:['The weekly fee includes 45 hours of coverage, training, team-lead and customer-success support, and agreed continuity coverage. A supervisor is not an extra charge.','Part-time staff and overtime are prorated from the weekly rate.'],s:['How much does a VMA cost?','What if it is not a good fit?']},
{id:'save',w:3,k:['save','saving','savings','cheaper','in-house','in house','compare'],t:['Potential savings are about 68% compared with equivalent in-house staffing. Actual savings vary by practice.'],l:[['Savings Calculator','#savings-block']],s:['How much does a VMA cost?','Is there a free trial?']},
{id:'ai',k:['ai','automation','automations','ai tools','bot','human'],t:['We use a mix of people and AI. Approved automation handles repetitive admin work, and trained staff handle exceptions, patient communication and follow-up.','AI automation setup starts at $99.'],s:['Is patient data secure?','What services do you offer?']},
{id:'services',k:['services','service','what services','which services','services do you offer','what do you offer','what do you do','what can you do','help with','offer services','tasks','vma','virtual medical assistant','virtual assistant','staffingly'],t:['We take admin work off your practice:',['Virtual medical assistants','Prior authorization','Insurance verification','Medical coding, billing and revenue cycle','Scheduling and patient calls','Credentialing']],s:['How much does a VMA cost?','Can you handle prior auths?','How fast can we start?']},
{id:'cred',k:['credentialing','credential','enrollment'],t:['Yes. Credentialing is one of the administrative services we provide, alongside prior authorization, insurance verification, coding and billing support.'],s:['What services do you offer?','How much does a VMA cost?']},
{id:'review',k:['review','reviews','rating','ratings','testimonial','testimonials','references','clients','case study','case studies'],t:['Our average rating is 4.75, and more than 800 providers trust Staffingly. You can read the reviews and watch client videos on this page.'],l:[['Read reviews','#client-reviews'],['Watch client videos','#success-stories']],s:['Is there a free trial?','Who are the assistants?']},
{id:'person',k:['real person','a person','talk to a human','speak to a human','talk to someone','speak to someone','representative','agent','call you','phone number','contact','email'],w:3,t:['Of course. You can call our team, or send a short request and they will get back to you.'],l:[CALL,['Send a request',FORM]],s:[]},
{id:'book',k:['book','book a meeting','book a demo','demo','meeting','appointment with you','strategy call','schedule a call','sign up','request information'],w:2,t:['Happy to help. Pick a day and time on our calendar, or call us now.'],l:[['Open the calendar','#book'],CALL],s:[]},
{id:'job',k:['job','jobs','career','careers','hiring','apply','resume','vacancy'],w:2,t:['Thanks for your interest in working with us. I only have information for practices, so please call our team about jobs.'],l:[CALL],s:[]},
{id:'isai',k:['are you real','are you a real','is this a bot','is this a real','are you human','are you a bot','are you ai','are you a robot','who are you','your name'],w:4,t:['I’m Maya, Staffingly’s AI assistant, not a person. I answer common questions, and our team is one call away when you want a human.'],l:[CALL],s:['What services do you offer?','How much does a VMA cost?']},
{id:'med',k:['symptom','symptoms','diagnosis','diagnose','medicine','medication','dosage','prescription','my pain','treatment for','chest pain'],w:4,t:['I can’t give medical advice. Please contact your doctor, or call 911 if it is an emergency.','I can help with questions about Staffingly’s services for practices.'],l:[],s:['What services do you offer?']}
];
const SMALL=[
 [/^(hi+|hello|hey|good (morning|afternoon|evening)|hola|namaste)\b[\s!.,]*(maya|there)?[\s!.,]*$/i,'Hello! What would you like to know about Staffingly?',['How much does a VMA cost?','Can you handle prior auths?','How fast can we start?']],
 [/^(thanks?|thank you|thx|great|perfect|awesome|cool|ok(ay)?)\b.{0,20}$/i,'You’re welcome! Is there anything else I can help with?',['Is there a free trial?','What services do you offer?']],
 [/^(bye|goodbye|see you|no( thanks)?|that'?s all)\b.{0,15}$/i,'Thanks for stopping by. I’m here if you need me.',[]]
];
const PHI=/\b\d{3}-?\d{2}-?\d{4}\b|\b(mrn|member id|date of birth|dob|ssn)\b[^a-z]{0,6}\d/i;
const START=['How much does a VMA cost?','Can you handle prior auths?','How fast can we start?'];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
for(const a of A)a.r=a.k.map(k=>[new RegExp('(^|[^a-z0-9])'+esc(k)+'(?=$|[^a-z0-9])'),1+(k.split(/[ -]/).length-1)*1.5]);
function reply(q){
 if(PHI.test(q))return{t:['Please don’t share patient or personal ID details here. I’ve left that message out of our chat.','What can I tell you about our services?'],s:START,drop:true};
 for(const[r,t,s]of SMALL)if(r.test(q.trim()))return{t:[t],s};
 const n=q.toLowerCase().replace(/'/g,'’').replace(/\s+/g,' ');let best=null,top=0;
 for(const a of A){let v=0;for(const[r,w]of a.r)if(r.test(n))v+=w;v*=a.w||1;if(v>top){top=v;best=a;}}
 return best||{t:['I don’t have an answer for that one, and I don’t want to guess. Our team can help you directly.'],l:[CALL,['Send a request',FORM]],s:START};
}
let hist=[],busy=0;const KEY='maya-chat';
try{hist=JSON.parse(sessionStorage.getItem(KEY))||[];}catch{hist=[];}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(hist.slice(-40)));}catch{}};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const down=()=>{log.scrollTop=log.scrollHeight;};
function bubble(m){
 const d=el('div','mc-m '+(m.me?'mc-me':'mc-bot'));
 for(const p of m.t){if(Array.isArray(p)){const u=el('ul');p.forEach(x=>u.append(el('li','',x)));d.append(u);}else d.append(el('p','',p));}
 if(m.l&&m.l.length){const k=el('div','mc-lk');for(const[x,h]of m.l){const a=el('a','',x);a.href=h;if(/^http/.test(h)){a.target='_blank';a.rel='noopener';}k.append(a);}d.append(k);}
 log.append(d);return d;
}
const rail=$('.mc-rail'),prev=$('.mc-pv'),next=$('.mc-nx');let asked=new Set(hist.filter(m=>m.me).map(m=>m.t[0]));
const POOL=['Talk to a real person','How much does a VMA cost?','Is there a free trial?','Can you handle prior auths?','How fast can we start?','Is patient data secure?','What services do you offer?','Which EMRs do you work with?','Where is your team based?'];
const edge=()=>{const m=rail.scrollWidth-rail.clientWidth;prev.hidden=rail.scrollLeft<4;next.hidden=rail.scrollLeft>m-4;};
/* one scrolling row: follow-ups to the last answer first, then popular questions that were not asked yet */
function chips(s){const q=[...new Set([...(s||[]),...POOL])].filter(x=>!asked.has(x)).slice(0,6);rail.textContent='';
 (q.length?q:POOL.slice(0,4)).forEach(x=>{const b=el('button','',x);b.type='button';b.addEventListener('click',()=>{if(moved)return;ask(x);if(matchMedia('(hover:hover)').matches)inp.focus({preventScroll:true});});rail.append(b);});rail.scrollLeft=0;edge();}
let moved=false,dx=null,sl=0;
const by=d=>rail.scrollBy({left:d*rail.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
prev.addEventListener('click',()=>by(-1));next.addEventListener('click',()=>by(1));rail.addEventListener('scroll',edge,{passive:true});
rail.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();rail.scrollLeft+=e.deltaY;}},{passive:false});
rail.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){dx=e.clientX;sl=rail.scrollLeft;}moved=false;});
addEventListener('pointermove',e=>{if(dx===null)return;const d=e.clientX-dx;if(Math.abs(d)>5)moved=true;if(moved)rail.scrollLeft=sl-d;});
addEventListener('pointerup',()=>{dx=null;setTimeout(()=>{moved=false;},0);});
const hello=()=>({t:['Thanks for visiting Staffingly. I can answer questions about our assistants, pricing, and getting started. How can I help?'],s:START});
function draw(){log.textContent='';if(!hist.length)hist.push(hello());hist.forEach(bubble);chips(hist[hist.length-1].s);down();}
function ask(q){
 q=q.trim();if(!q||busy)return;
 const a=reply(q),mine={me:1,t:[a.drop?'(Message removed)':q]};if(!a.drop)asked.add(q);hist.push(mine);bubble(mine);save();
 const ty=el('div','mc-m mc-bot mc-ty');ty.setAttribute('aria-label','Maya is typing');for(let i=0;i<3;i++)ty.append(el('i'));log.append(ty);down();
 const id=busy=Date.now();
 setTimeout(()=>{if(busy!==id)return;busy=0;ty.remove();const m={t:a.t,l:a.l,s:a.s};hist.push(m);const b=bubble(m);chips(a.s);save();
  log.scrollTop=Math.min(log.scrollHeight,b.offsetTop-log.offsetTop-70);},650);
}
const open=()=>{win.hidden=false;go.hidden=true;go.setAttribute('aria-expanded','true');if(!log.childElementCount)draw();else down();edge();if(matchMedia('(hover:hover)').matches)inp.focus({preventScroll:true});};
const close=f=>{win.hidden=true;go.hidden=false;go.setAttribute('aria-expanded','false');if(f)go.focus({preventScroll:true});};
go.addEventListener('click',open);$('.mc-x').addEventListener('click',()=>close(true));
$('.mc-new').addEventListener('click',()=>{busy=0;hist=[];asked=new Set();save();draw();inp.focus({preventScroll:true});});
form.addEventListener('submit',e=>{e.preventDefault();if(busy)return;ask(inp.value);inp.value='';});
win.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();close(true);}});
log.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href');if(h[0]!=='#')return;
 e.preventDefault();jump(h);});
function jump(h){close();
 if(h==='#book'||h===FORM){const n=h===FORM?1:0,t=document.getElementById('practice-inquiry-success-stories-tab-'+n);if(t){t.click();h='#'+t.closest('[role=tablist]').id;}}
 if(!document.querySelector(h)){location.href='https://staffingly.com/'+h;return;}
 if(h==='#homepage-pricing')document.querySelector(h)?.setAttribute('open','');
 document.querySelector(h)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}
/* the small lines take turns every 3.5 seconds; they wait while the mouse or keyboard is on them, and stay still for reduced motion */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)box.querySelectorAll('.mc-rot').forEach(g=>{
 const L=[...g.children],own=g.closest('.mc-go,.mc-top');let n=0;
 setInterval(()=>{if(document.hidden||own.matches(':hover,:focus-visible')||!g.offsetWidth)return;
  L.forEach(x=>x.classList.remove('off'));L[n].classList.replace('on','off');n=(n+1)%L.length;L[n].classList.add('on');},3500);});
if(new URLSearchParams(location.search).has('maya'))open();
})();
