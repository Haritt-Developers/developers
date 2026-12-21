(function(){
var EMAIL='developers@haritt.com',FS='https://firestore.googleapis.com/v1/projects/harsh-reset/databases/(default)/documents:commit?key=AIzaSyDggasAVdqpvamkn1xeex2NmPUqG9JiZJ4',DOCS='projects/harsh-reset/databases/(default)/documents',HOOK='https://script.google.com/macros/s/AKfycbzNOdiZ2c_OQegBBFolYWLVTwptGo-S-iHbNACDEQipmVLT688L123AsyusEZm7kLWqYw/exec';
function track(n,p){try{window.hva&&hva('event',n,p)}catch(e){}try{window.gtag&&gtag('event',n,p||{})}catch(e){}}
/* mobile menu */
var mb=document.getElementById('mbtn'),mm=document.getElementById('mm');
function menu(o){document.body.classList.toggle('mo',o);if(mb){mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'}}
if(mb){mb.onclick=function(){menu(!document.body.classList.contains('mo'))}}
if(mm){mm.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)})}
addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
window.__closeMenu=function(){menu(false)};
/* CTA clicks */
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
 if(h.indexOf('/first-look/')===0)track('cta_click',{to:'first_look',from:location.pathname});
 else if(h.indexOf('mailto:')===0)track('email_click',{from:location.pathname})});
function onLinks(){var p=location.pathname;document.querySelectorAll('#nav .nl a').forEach(function(a){var h=a.getAttribute('href');a.classList.toggle('on',h!=='/'&&p.indexOf(h)===0)})}
/* home page */
function home(){

const bt=[...document.querySelectorAll('#zgc button')],bs=[...document.querySelectorAll('#zgs .zg-sc')],br=document.getElementById('zgs');let bi=0,bTimer;
function brief(i){if(!br.isConnected){clearInterval(window.__bT);return}bt[bi].classList.remove('on');bs[bi].classList.remove('on');bt[bi].setAttribute('aria-pressed','false');bi=i;bt[i].classList.add('on');bs[i].classList.add('on');bt[i].setAttribute('aria-pressed','true')}
bt.forEach((b,i)=>b.onclick=()=>{clearInterval(bTimer);brief(i)});if(!matchMedia('(prefers-reduced-motion: reduce)').matches)clearInterval(window.__bT);bTimer=window.__bT=setInterval(()=>brief((bi+1)%bt.length),3600);
document.querySelectorAll('.it').forEach(e=>e.onclick=()=>e.classList.toggle('on'));
const C=[["Websites","A site that explains what you do, shows up on Google and turns visitors into calls, bookings or orders.","Responsive build, fast on 4G, SEO-ready structure, CMS where needed, analytics and accessibility checked."],
["Web apps & dashboards","Software in your browser for running the business: enquiries, orders, staff, customers and reports.","Role-based access, secure login, database design, audit trails, exports and integrations through APIs."],
["Mobile apps","An app your customers or staff use daily on their phone, for booking, ordering, learning or tracking.","Android and iPhone apps, push notifications, offline support where needed, store listing and release."],
["E-commerce","An online store your customers can browse and pay on, with stock and delivery handled for you.","Product catalogue, UPI, card and COD payments, order management, shipping and inventory sync."],
["AI & automation","Repetitive work done automatically, and AI added only where it actually saves time or money.","Workflow automation, WhatsApp and email triggers, AI classification and assistants, CRM and API integrations."],
["Custom software","Software made for the way your business runs, when ready-made tools do not fit.","Custom workflows, job and stock tracking, role-based access, reports, and integrations with the tools you already use."],
["Digital growth & marketing","Being found on Google and Maps, and knowing which channel actually brings customers.","Technical and local SEO, Google Business profile, analytics and conversion tracking, landing pages and campaign setup."],
["Brand & digital identity","A logo, colours and type that look consistent everywhere your business appears online and offline.","Logo construction, colour and type system, social and print templates, usage guide and source files."]];
const caps=[...document.querySelectorAll('.cap')],scn=[...document.querySelectorAll('.scn')];
function cap(i){caps.forEach((c,j)=>c.classList.toggle('on',j==i));scn.forEach((s,j)=>s.classList.toggle('on',j==i));document.getElementById('capname').textContent=C[i][0];document.getElementById('pw').textContent=C[i][1];document.getElementById('uh').textContent=C[i][2]}
caps.forEach((c,i)=>c.onclick=()=>cap(i));cap(0);
const jy=document.getElementById("jy");if(jy){const jp=document.getElementById("jyp"),jg=document.getElementById("jyg"),jk=document.getElementById("jyk"),js=[...jy.querySelectorAll(".jy-s")],jn=[...jy.querySelectorAll(".jy-n")],L=jp.getTotalLength(),kL=jk.getTotalLength(),nl=[200,280,360,450].map(x=>{let lo=0,hi=L;for(let k=0;k<20;k++){const m=(lo+hi)/2;jp.getPointAtLength(m).x<x?lo=m:hi=m}return lo});[jp,jg].forEach(e=>{e.style.strokeDasharray=L;e.style.strokeDashoffset=L});jk.style.strokeDasharray=kL;
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
window.__jy=function(){if(!jy.isConnected)return;const h=innerHeight,mob=innerWidth<=900,a=js[0].getBoundingClientRect(),z=js[js.length-1].getBoundingClientRect(),c0=a.top+a.height/2,c1=z.top+z.height/2,t=h*(mob?.8:.55);let p=rm?1:Math.min(1,Math.max(0,(t-c0)/(c1-c0||1)));const kp=Math.min(1,Math.max(0,(h-a.top)/(h*.6)));jk.style.strokeDashoffset=rm?0:kL*(1-kp);const off=L*(1-p);jp.style.strokeDashoffset=off;jg.style.strokeDashoffset=off;const dl=L*p;jn.forEach((n,i)=>n.classList.toggle("on",dl>=nl[i]-2));let ai=0;js.forEach((e,i)=>{const r=e.getBoundingClientRect();if(r.top+r.height/2<h*(mob?.86:.62))ai=i});js.forEach((e,i)=>e.classList.toggle("on",i===ai||rm));jy.dataset.s=ai;jy.style.setProperty("--k",(1-p*.75).toFixed(2))};
if(!window.__jyb){window.__jyb=1;addEventListener("scroll",()=>window.__jy&&window.__jy(),{passive:true});addEventListener("resize",()=>window.__jy&&window.__jy())}window.__jy()}


}
/* enquiry form */
function form(){var f=document.getElementById('flForm');if(!f||f.__on)return;f.__on=1;
 var need=f.querySelectorAll('#need button'),seg=f.querySelectorAll('.seg button'),ok=f.querySelector('#flOk'),st=f.querySelector('#subT');
 need.forEach(function(x){x.onclick=function(){x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true')}});
 seg.forEach(function(x){x.onclick=function(){seg.forEach(function(y){y.setAttribute('aria-pressed',y===x)})}});
 var q=new URLSearchParams(location.search).get('need');
 if(q){need.forEach(function(x){var slug=x.dataset.v.toLowerCase().replace(/&/g,'').replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');if(slug.indexOf(q.split('-')[0])===0)x.setAttribute('aria-pressed','true')})}
 function err(el,msg){var box=el.closest('.fld'),n=box.querySelector('.err');if(!msg){el.classList.remove('bad');el.removeAttribute('aria-invalid');if(n)n.remove();return true}
  el.classList.add('bad');el.setAttribute('aria-invalid','true');if(!n){n=document.createElement('div');n.className='err';n.id=el.id+'Err';box.appendChild(n);el.setAttribute('aria-describedby',n.id)}n.textContent=msg;return false}
 var ab=f.querySelector('#flAbout'),ml=f.querySelector('#flMail'),lk=f.querySelector('#flLink'),hp=f.querySelector('#flCo'),t0=Date.now();
 ab.addEventListener('input',function(){if(ab.classList.contains('bad')&&ab.value.trim().length>=10)err(ab,'')});
 ml.addEventListener('input',function(){if(ml.classList.contains('bad')&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ml.value.trim()))err(ml,'')});
 f.onsubmit=function(e){e.preventDefault();
  var a=err(ab,ab.value.trim().length<10?'Please write at least a line about your business or project.':''),b=err(ml,/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ml.value.trim())?'':'Please enter an email address we can reply to.');
  if(!a){ab.focus();return}if(!b){ml.focus();return}
  if((hp&&hp.value)||Date.now()-t0<3000){ok.className='ok';ok.textContent='Thank you.';ok.hidden=false;return}
  var call=f.querySelector('.seg button[data-m="c"]').getAttribute('aria-pressed')==='true';
  var picked=[].filter.call(need,function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.dataset.v});
  var em=ml.value.trim(),nm=em.split('@')[0].replace(/[._\-+0-9]+/g,' ').trim();nm=nm?(nm.charAt(0).toUpperCase()+nm.slice(1)).slice(0,100):'';if(nm.length<2)nm='Website enquiry';
  var link=lk.value.trim().slice(0,200);
  var d={name:nm,email:em,company:link,site:link,services:(call?'Short call':'Written reply')+(picked.length?', '+picked.join(', '):''),budget:'Not discussed',timeline:'Not discussed',desc:ab.value.trim().slice(0,5000),src:('developers.haritt.com'+location.pathname).slice(0,80),status:'new'};
  var btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.setAttribute('aria-busy','true');st.textContent='Sending…';ok.hidden=true;
  var id='';for(var i=0;i<20;i++)id+='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random()*62)];
  var fl={};Object.keys(d).forEach(function(k){if(d[k])fl[k]={stringValue:d[k]}});
  fetch(HOOK,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({action:'enquiry_form',id:id,ft:Date.now()-t0},d))})
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){if(!j||!j.ok)throw new Error('not sent');
   track('enquiry_sent',{reply:call?'call':'written'});
   [].forEach.call(f.children,function(c){if(c!==ok)c.style.display='none'});
   ok.className='ok';ok.innerHTML='<b>Thank you. Your message has reached us.</b><br>We will reply to <b></b>. If you want to add anything, write to <a href="mailto:'+EMAIL+'">'+EMAIL+'</a>.';ok.querySelectorAll('b')[1].textContent=em;ok.hidden=false;ok.focus&&ok.setAttribute('tabindex','-1');ok.focus()})
  .catch(function(){btn.disabled=false;btn.removeAttribute('aria-busy');st.textContent='Send';
   var mt='mailto:'+EMAIL+'?subject='+encodeURIComponent('Project enquiry')+'&body='+encodeURIComponent('Link: '+(link||'-')+'\nNeed: '+d.services+'\nEmail: '+em+'\n\n'+d.desc);
   ok.className='ok err2';ok.innerHTML='We could not send this from the website just now. Your details are still in the form. You can try again, or <a href="'+mt+'">send it by email instead</a>.';ok.hidden=false;track('enquiry_failed')})}}
/* case studies: chapter nav, demo tabs, lightbox, drawn diagrams */
function cases(){
 var nav=document.querySelector('.chnav');
 if(nav&&!nav.__on&&'IntersectionObserver' in window){nav.__on=1;var links={};nav.querySelectorAll('a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var a=links[e.target.id];if(!a)return;nav.querySelectorAll('a.on').forEach(function(x){x.classList.remove('on');x.removeAttribute('aria-current')});a.classList.add('on');a.setAttribute('aria-current','true');var ol=a.closest('ol');if(ol.scrollWidth>ol.clientWidth)ol.scrollTo({left:a.offsetLeft-16,behavior:'smooth'})}})},{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('[data-ch]').forEach(function(s){io.observe(s)})}
 document.querySelectorAll('[data-demo]').forEach(function(d){if(d.__on)return;d.__on=1;var tabs=[].slice.call(d.querySelectorAll('[role=tab]'));
  function pick(i,f){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});if(f)tabs[i].focus();track('case_demo_step',{step:i+1})}
  tabs.forEach(function(t,i){t.onclick=function(){pick(i)};t.onkeydown=function(e){var k=e.key,n=null;if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%tabs.length;else if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;if(n!==null){e.preventDefault();pick(n,true)}}})});
 var zs=document.querySelectorAll('img[data-zoom]');
 if(zs.length&&window.HTMLDialogElement){var dl=document.getElementById('lbx');if(!dl){dl=document.createElement('dialog');dl.id='lbx';dl.className='lbx';dl.setAttribute('aria-label','Image preview');dl.innerHTML='<button type="button">Close</button><img alt="">';document.body.appendChild(dl);dl.querySelector('button').onclick=function(){dl.close()};dl.addEventListener('click',function(e){if(e.target===dl)dl.close()})}
  zs.forEach(function(im){if(im.__z)return;im.__z=1;im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-label','Open larger: '+im.alt);
   function op(){var b=dl.querySelector('img');b.src=im.currentSrc||im.src;b.alt=im.alt;dl.showModal();dl.querySelector('button').focus();track('case_image_open',{img:im.getAttribute('src')})}
   im.onclick=op;im.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();op()}}})}
 var dr=document.querySelectorAll('[data-draw]');
 if(dr.length){if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){dr.forEach(function(x){x.classList.add('go')})}else{var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io2.unobserve(e.target)}})},{threshold:.35});dr.forEach(function(x){io2.observe(x)})}}
}
function rv(){if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var main=document.querySelector('main')||document.body;var secs=[].slice.call(main.querySelectorAll('section,.phero,.band,.cta,header:not(.hv)')).filter(function(s){return !s.closest('.hv')&&!s.parentElement.closest('section,.phero,.band')});var els=[];function grp(el){var k=[].slice.call(el.children).filter(function(c){return c.offsetHeight>0});var d=getComputedStyle(el).display;return k.length>=3&&/grid|flex/.test(d)?k:null}secs.forEach(function(s){var w=s.querySelector('.w')||s;[].slice.call(w.children).forEach(function(c){if(c.offsetHeight<1||c.classList.contains('jy'))return;var g=grp(c);if(g){g.forEach(function(x,i){x.style.setProperty('--dl',Math.min(i,6)*80+'ms');els.push(x)})}else{els.push(c)}})});var lastP=null,n=0;els.forEach(function(e){if(e.classList.contains('rv'))return;if(!e.style.getPropertyValue('--dl')){n=e.parentNode===lastP?n+1:0;lastP=e.parentNode;e.style.setProperty('--dl',Math.min(n,4)*90+'ms')}e.classList.add('rv')});var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.06});els.forEach(function(e){io.observe(e)})}
if(!window.__sc){window.__sc=1;var _sc=function(){document.body.classList.toggle('scrolled',scrollY>8)};addEventListener('scroll',_sc,{passive:true});_sc()}
/* Business Insights: plans toggle + checkout (Dec 2026). Prices come from data-cfg, built from design/v4/insights.py PLANS.
   Flow: POST {api}/checkout -> Razorpay subscription id -> Razorpay Checkout -> POST {api}/confirm (server checks the signature) -> done screen.
   The server, not this page, decides prices and turns Insights on. */
function ins(){
 var R=function(n){n=Math.round(+n||0);var s=String(n),l=s.slice(-3),r=s.slice(0,-3);return '₹'+(r?r.replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+l:l)};
 // Are paid plans on sale? The billing worker says so once its Razorpay keys are in. Until then: Free only, paid = "Talk to us".
 function status(api){return window.__insS||(window.__insS=fetch(api+'/status',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.json()}).catch(function(){return {ok:false}}))}
 // plans page: monthly / yearly switch
 var pg=document.querySelector('.ins-plans'),gr=pg&&pg.querySelector('.pcs[data-api]');
 if(gr&&!gr.__on){gr.__on=1;status(gr.dataset.api).then(function(s){if(s&&s.pay)return;
  gr.querySelectorAll('a[data-buy]').forEach(function(a){if(a.dataset.buy==='free')return;a.removeAttribute('data-buy');a.href='/first-look/?need=business-insights';a.textContent='Talk to us';a.classList.add('ghost')})})}
 if(pg&&!pg.__on){pg.__on=1;var tb=pg.querySelectorAll('.cyc button');
  tb.forEach(function(b){b.onclick=function(){var y=b.dataset.cyc==='y';tb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
   pg.querySelectorAll('[data-m]').forEach(function(e){e.textContent=e.dataset[y?'y':'m']});
   pg.querySelectorAll('[data-buy]').forEach(function(a){a.href='/business-insights/buy/?plan='+a.dataset.buy+(y?'&cycle=y':'')});
   track('insights_cycle',{cycle:y?'yearly':'monthly'})}})}
 var co=document.getElementById('co');if(!co||co.__on)return;co.__on=1;
 var C=JSON.parse(co.dataset.cfg),q=new URLSearchParams(location.search),$=function(i){return document.getElementById(i)};
 var P={};C.plans.forEach(function(p){P[p.id]=p});
 var st={plan:P[q.get('plan')]&&P[q.get('plan')].buy?q.get('plan'):'growth',cyc:q.get('cycle')==='y'?'y':'m',code:'',credit:0};
 var f=$('coForm'),pb=f.querySelectorAll('.co-plans button'),cb=f.querySelectorAll('.cyc button'),msg=$('coMsg'),busy=false,pay=true;
 function off(b){return b.getAttribute('aria-disabled')==='true'}
 function nextDate(y){var d=new Date();d.setMonth(d.getMonth()+(y?12:1));return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
 function paint(){var p=P[st.plan],y=st.cyc==='y',amt=y?p.y:p.m,fr=p.free,cr=fr?0:Math.min(st.credit,C.setup+amt),due=fr?0:C.setup+amt-cr;
  pb.forEach(function(b){b.setAttribute('aria-checked',b.dataset.plan===st.plan);b.tabIndex=b.dataset.plan===st.plan?0:-1});
  cb.forEach(function(b){b.setAttribute('aria-pressed',(b.dataset.cyc==='y')===y)});
  $('sName').textContent=p.name+' plan';$('sLim').textContent=p.lim.join(' · ');
  f.querySelector('.cyc').hidden=fr;$('sSetupR').hidden=fr;$('coCode').hidden=fr;
  $('sPlanL').textContent=fr?'Free plan':p.name+(y?', first year':', first month');$('sPlan').textContent=R(amt);
  $('sSetup').textContent=R(C.setup);$('sTot').textContent=R(due);
  $('sCredR').hidden=!cr;$('sCredL').textContent='Haritt credit '+st.code;$('sCred').textContent='−'+R(cr);
  $('sNext').textContent=fr?'No payment now or later. Move to a paid plan any time, and your data stays.':(cr>C.setup?'Your first '+(y?'year':'month')+' is covered by your credit. Then '+R(amt)+(y?' a year':' a month')+' from '+nextDate(y)+'.':'Then '+R(amt)+(y?' a year':' a month')+', renewing on '+nextDate(y)+'.')+(fr?'':' Cancel any time.');
  $('coPayT').textContent=fr?'Start free':due?'Pay '+R(due):'Confirm with Razorpay';
  var u=new URL(location.href);u.searchParams.set('plan',st.plan);if(y)u.searchParams.set('cycle','y');else u.searchParams.delete('cycle');history.replaceState(null,'',u)}
 pb.forEach(function(b,i){b.onclick=function(){if(off(b))return;st.plan=b.dataset.plan;paint();outCheck();recheck()};
  b.onkeydown=function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var d=e.key==='ArrowRight'?1:pb.length-1,j=i,n;do{j=(j+d)%pb.length;n=pb[j]}while(off(n)&&j!==i);n.click();n.focus();e.preventDefault()}}});
 cb.forEach(function(b){b.onclick=function(){st.cyc=b.dataset.cyc;paint();recheck()}});
 var ct=$('coCodeT'),cbx=$('coCodeBox'),cin=$('coCodeIn'),cm=$('coCodeMsg');
 function cmsg(t,ok){cm.textContent=t;cm.hidden=!t;cm.classList.toggle('ok',!!ok)}
 ct.onclick=function(){var o=cbx.hidden;cbx.hidden=!o;ct.setAttribute('aria-expanded',o);if(o)cin.focus()};
 function applyCode(c,quiet){c=String(c||'').trim().toUpperCase();if(!c){cmsg('Enter the code from your gift card or offer.');return}
  $('coApply').disabled=true;$('coApply').textContent='Checking';
  api('/voucher',{code:c,plan:st.plan,cycle:st.cyc,email:$('coMail').value.trim()}).then(function(r){
   if(r&&r.ok){st.code=r.code;st.credit=r.amt;cmsg((r.label||'Haritt credit')+' '+r.code+' applied. '+R(r.amt)+' off your first payment.',true);track('insights_code',{ok:1})}
   else{st.code='';st.credit=0;cmsg((r&&r.error)||'This code is not valid.');if(!quiet)cin.focus()}paint()})
  .catch(function(){st.code='';st.credit=0;cmsg('We could not check the code. Check your internet and try again.');paint()})
  .then(function(){$('coApply').disabled=false;$('coApply').textContent='Apply'})}
 function recheck(){if(st.code&&!P[st.plan].free)applyCode(st.code,true)}
 $('coApply').onclick=function(){applyCode(cin.value)};
 cin.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();applyCode(cin.value)}};
 function say(t){msg.textContent=t;msg.hidden=!t;if(t)msg.scrollIntoView({block:'nearest',behavior:'smooth'})}
 function err(el,m){var box=el.closest('.fld'),n=box&&box.querySelector('.err');if(!m){el.classList.remove('bad');el.removeAttribute('aria-invalid');if(n)n.remove();return true}
  el.classList.add('bad');el.setAttribute('aria-invalid','true');if(!n){n=document.createElement('div');n.className='err';n.id=el.id+'E';el.setAttribute('aria-describedby',n.id);box.appendChild(n)}n.textContent=m;return false}
 function phone(){var d=$('coPhone').value.replace(/\D/g,'');if(d.length===12&&d.indexOf('91')===0)d=d.slice(2);if(d.length===11&&d[0]==='0')d=d.slice(1);return d}
 function outCheck(){var o=+$('coOut').value,fr=P[st.plan].free,lim=st.plan==='starter'||fr?1:2;
  if(o>2)return err($('coOut'),'For 3 or more outlets, the Pro plan fits. Book a free assessment and we will set it up with you.');
  if(o>lim)return err($('coOut'),fr?(pay?'The free plan covers 1 outlet. Choose Growth for 2 outlets.':'The free plan covers 1 outlet. For 2 outlets, book a free assessment and we will set up a paid plan with you.'):'Starter covers 1 outlet. Choose Growth for 2 outlets.');return err($('coOut'))}
 $('coOut').onchange=outCheck;
 function check(){var ok=true,first=null;function t(el,m){if(!err(el,m)){ok=false;first=first||el}}
  t($('coBiz'),$('coBiz').value.trim().length<2?'Enter your business name.':'');
  t($('coCity'),$('coCity').value.trim().length<2?'Enter your city.':'');
  t($('coName'),$('coName').value.trim().length<2?'Enter your name.':'');
  t($('coPhone'),/^[6-9]\d{9}$/.test(phone())?'':'Enter a 10-digit Indian mobile number.');
  t($('coMail'),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('coMail').value.trim())?'':'Enter an email address like name@example.com.');
  if(!outCheck()){ok=false;first=first||$('coOut')}
  if(!ok){first.focus();say('');return false}
  if(!$('coAgree').checked){say('Please tick the box to agree to the plan terms.');$('coAgree').focus();return false}
  return true}
 ['coBiz','coCity','coName','coPhone','coMail'].forEach(function(i){$(i).addEventListener('input',function(){if($(i).classList.contains('bad'))err($(i))})});
 function api(path,body){return fetch(C.api+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().catch(function(){return {ok:false,error:'The payment server sent an unreadable reply. Nothing was charged. Please try again.'}})})}
 function rzp(){return window.Razorpay?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=ok;s.onerror=function(){no(new Error('load'))};document.head.appendChild(s)})}
 function hold(on,t){busy=on;var b=$('coPay');b.disabled=on;b.classList.toggle('wait',on);if(on)$('coPayT').textContent=t;else paint()}
 function done(r,me){co.hidden=true;$('coTest').hidden=true;var d=$('coDone');d.hidden=false;
  var p=P[st.plan],y=st.cyc==='y',fr=p.free;$('dHead').textContent=fr?'Your free plan is ready. Welcome to Business Insights.':'Payment received. Welcome to Business Insights.';
  $('dLead').textContent=fr?'Business Insights for '+me.business+' is on, with one outlet and one report source.':'Your '+p.name+' plan for '+me.business+' is active. We have sent a receipt to your email.';$('dMail').textContent=me.email;
  var rows=fr?[['Plan','Free'],['Price','₹0, no card']]:[['Paid',R(r.amount!=null?r.amount:(y?p.y:p.m)+C.setup)],['Haritt credit',r.credit?'−'+R(r.credit)+' ('+st.code+')':''],['Plan',p.name+(y?', yearly':', monthly')],['Next renewal',r.next||nextDate(y)],['Payment ID',r.payment||'']];
  $('dRcpt').innerHTML='';rows.forEach(function(x){if(!x[1])return;var w=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=x[0];b.textContent=x[1];w.appendChild(a);w.appendChild(b);$('dRcpt').appendChild(w)});
  var steps=d.querySelectorAll('.co-after.big li');steps[2].innerHTML=fr?'<b>See your numbers.</b> Your dashboard and busy hours appear as soon as your report is read.':'<b>Get your first insights.</b> Your analyst checks the numbers and your first list follows.';
  d.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});track('insights_paid',{plan:st.plan,cycle:y?'yearly':'monthly'})}
 f.onsubmit=function(e){e.preventDefault();if(busy)return;say('');if(f.company.value)return;if(!check())return;
  var me={plan:st.plan,cycle:st.cyc,business:$('coBiz').value.trim(),type:$('coType').value,outlets:+$('coOut').value,city:$('coCity').value.trim(),name:$('coName').value.trim(),phone:phone(),email:$('coMail').value.trim().toLowerCase(),code:P[st.plan].free?'':st.code};
  var fr=P[st.plan].free;hold(true,fr?'Setting up your free plan':'Starting secure payment');track('insights_checkout',{plan:st.plan});
  api('/checkout',me).then(function(r){if(!r||!r.ok)throw new Error(r&&r.error||(fr?'Could not start your free plan. Please try again.':'Could not start the payment. Nothing was charged. Please try again.'));
   if(r.free){done(r,me);return null}
   return rzp().then(function(){return r},function(){throw new Error('The payment window did not load. Check your internet and try again. Nothing was charged.')})})
  .then(function(r){if(!r)return;var rz=new window.Razorpay({key:r.key,subscription_id:r.subscription,name:'Haritt Developers',description:'Business Insights, '+P[st.plan].name,
    prefill:{name:me.name,email:me.email,contact:'+91'+me.phone},notes:{checkout:r.checkout},theme:{color:'#15130F'},
    handler:function(x){hold(true,'Confirming payment');api('/confirm',{checkout:r.checkout,payment:x.razorpay_payment_id,subscription:x.razorpay_subscription_id,signature:x.razorpay_signature})
     .then(function(c){if(c&&c.ok){done(c,me)}else{hold(false);say(c&&c.error||'We could not confirm the payment yet. If money left your account, it will show in your Project Space within a few minutes, or write to developers@haritt.com.')}})
     .catch(function(){hold(false);say('We could not reach our server to confirm. If money left your account, write to developers@haritt.com with the payment ID '+x.razorpay_payment_id+'.')})},
    modal:{ondismiss:function(){if(busy&&$('coPayT').textContent!=='Confirming payment'){hold(false);say('Payment window closed. Nothing was charged. You can try again.')}}}});
   rz.on('payment.failed',function(x){var d=x&&x.error&&x.error.description;hold(false);say('The payment did not go through'+(d?': '+d.charAt(0).toLowerCase()+d.slice(1).replace(/\.$/,''):'')+'. No money was taken. Please try again or use another UPI app or card.')});
   hold(true,'Waiting for payment');rz.open()})
  .catch(function(x){hold(false);say(x.message)})};
  paint();
 status(C.api).then(function(s){$('coTest').hidden=!(s&&s.pay&&s.test);if(s&&s.pay)return;pay=false;$('coSoon').hidden=false;
  pb.forEach(function(b){if(P[b.dataset.plan].free)return;b.setAttribute('aria-disabled','true');b.querySelector('span').textContent='Opens soon'});
  if(!P[st.plan].free){st.plan='free';st.code='';st.credit=0;paint();outCheck()}})}

/* Business Insights: How it works page. Runs on every page change (Next.js, no reloads); does nothing elsewhere. */
function hiw(){
var root=document.querySelector('.walk[data-walk]');if(!root||root.dataset.on)return;root.dataset.on='1';
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function inr(n){var s=String(Math.round(n)),l=s.slice(-3),r=s.slice(0,-3),p=[];while(r.length>2){p.unshift(r.slice(-2));r=r.slice(0,-2)}if(r)p.unshift(r);return p.concat([l]).join(',')}
function count(scope){scope.querySelectorAll('[data-count]').forEach(function(el){var to=+el.dataset.count,pre=el.dataset.pre||'';if(still){el.textContent=pre+inr(to);return}var t0=null,d=900;el.textContent=pre+'0';function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/d);k=1-Math.pow(1-k,3);el.textContent=pre+inr(to*k);if(k<1&&el.isConnected)requestAnimationFrame(st)}setTimeout(function(){requestAnimationFrame(st)},350)})}

/* story: start drawings when seen, dots follow the swipe on phones */
var st=document.querySelector('[data-story]');
if(st){if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){st.classList.add('on');so.disconnect()}})},{threshold:.25});so.observe(st)}else st.classList.add('on');
 var dots=document.querySelectorAll('.st-dots i');function dot(){var w=st.firstElementChild.offsetWidth+12,i=Math.min(dots.length-1,Math.round(st.scrollLeft/w));dots.forEach(function(d,j){d.classList.toggle('on',j===i)})}st.addEventListener('scroll',dot,{passive:true});dot()}

/* 01 problems */
var pbs=document.querySelector('.pbs');
if(pbs){var ans=JSON.parse(pbs.dataset.ans),picked=[];
 pbs.querySelectorAll('.pbt').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);var k=b.dataset.p;picked=picked.filter(function(x){return x!==k});if(on)picked.push(k);show(on?k:picked[picked.length-1])})});
 function show(k){var e=pbs.querySelector('.pb-empty'),a=pbs.querySelector('.pb-ans');if(!k){e.hidden=false;a.hidden=true;return}e.hidden=true;a.hidden=false;
  document.getElementById('pbA').textContent=ans[k][0];document.getElementById('pbB').textContent=ans[k][1];
  var n=picked.length;document.getElementById('pbCount').textContent='What Insights would tell you';
  document.getElementById('pbMore').textContent=n>1?'You ticked '+n+'. Insights answers all of them from the same reports, every week.':'Tick more to see what else your reports can tell you.';
  var c=pbs.querySelector('.pb-card');c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}}

/* 02 walkthrough */
var tabs=[].slice.call(root.querySelectorAll('[role=tab]')),panes=[].slice.call(root.querySelectorAll('.wp')),cur=0,timer=null,playBtn=root.querySelector('[data-play]'),DUR=[6500,7000,6000,7000,5500];
function replay(p){p.classList.add('play');if(p.getAnimations)p.getAnimations({subtree:true}).forEach(function(a){try{a.cancel();a.play()}catch(e){}});count(p)}
function go(i,focus){i=(i+panes.length)%panes.length;cur=i;tabs.forEach(function(t,j){var on=j===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
 panes.forEach(function(p,j){var on=j===i;p.hidden=!on;p.classList.toggle('on',on);if(!on)p.classList.remove('play')});
 replay(panes[i]);if(focus)tabs[i].focus();if(timer){clearTimeout(timer);timer=null;sched()}}
function sched(){root.style.setProperty('--dur',DUR[cur]+'ms');timer=setTimeout(function(){if(!root.isConnected){stop();return}if(cur===panes.length-1){stop();return}go(cur+1)},DUR[cur])}
function stop(){clearTimeout(timer);timer=null;root.classList.remove('playing');playBtn.setAttribute('aria-pressed','false')}
function play(){if(cur===panes.length-1)go(0);root.classList.add('playing');playBtn.setAttribute('aria-pressed','true');var t=tabs[cur].querySelector('.wt-bar i');if(t){t.style.animation='none';void t.offsetWidth;t.style.animation=''}sched()}
tabs.forEach(function(t,i){t.addEventListener('click',function(){stop();go(i)});t.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='ArrowLeft'||k==='Home'||k==='End'){e.preventDefault();stop();go(k==='Home'?0:k==='End'?tabs.length-1:cur+(k==='ArrowRight'?1:-1),true)}})});
root.querySelectorAll('button[data-go]').forEach(function(b){b.addEventListener('click',function(){stop();go(+b.dataset.go);var top=root.getBoundingClientRect().top;if(top<0||top>innerHeight*.4)root.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})})});
playBtn.addEventListener('click',function(){root.classList.contains('playing')?stop():play()});
root.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){var hi=b.dataset.lang==='hi',sc=b.closest('.sc');sc.querySelectorAll('.lang button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});sc.querySelectorAll('.f-en').forEach(function(x){x.hidden=hi});sc.querySelectorAll('.f-hi').forEach(function(x){x.hidden=!hi})})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){io.disconnect();replay(panes[cur])}})},{threshold:.3});io.observe(root)}else replay(panes[0]);

/* 03 heat map */
var heat=document.querySelector('.heat');
if(heat){var AVG=422,cells=heat.querySelectorAll('.hc');cells.forEach(function(c){c.addEventListener('click',function(){cells.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var v=+c.dataset.v,d=c.dataset.d,h=c.dataset.h;
 document.getElementById('hWhen').textContent=d+', '+h;document.getElementById('hBills').textContent=v;document.getElementById('hAmt').textContent='₹'+inr(v*AVG);
 var all=[].map.call(cells,function(x){return +x.dataset.v}),mx=Math.max.apply(null,all),mn=Math.min.apply(null,all),note;
 if(d==='Tuesday'&&/^(3|4) PM/.test(h))note='Tuesday afternoons are much quieter than other days. Insights puts that in your weekly list, with the money it is worth and one thing to try.';
 else if(v>=mx*.8)note='One of your busiest hours. Make sure you have enough staff and stock of your best sellers ready before it starts.';
 else if(v<=mn+2)note='A quiet hour on most days, so it is normal here. Insights only flags an hour when it is much quieter than the same hour on other days.';
 else note='A steady hour. Insights compares each hour with the same hour on other days and tells you only when something stands out.';
 document.getElementById('hNote').textContent=note})})}

/* 04 plan finder */
var pf=document.querySelector('.pfd');
if(pf){var P=JSON.parse(pf.dataset.plans),a={};
 pf.querySelectorAll('[role=radiogroup]').forEach(function(g){var bs=g.querySelectorAll('button');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-checked',x===b)});a[g.dataset.q]=b.dataset.v;res()})})});
 function res(){if(!a.out||!a.want)return;var o=+a.out,w=a.want,id,why,alt='';
  if(o>=3||w==='team'){id='pro';why=o>=3?'Pro covers up to five outlets, with branch comparison and a review call every quarter.':'Branch comparison and a review call every quarter come with Pro.';if(o===1)alt='With one outlet, Pro is probably more than you need. Starter gives you weekly checked insights for '+P.starter.m+' a month.'}
  else if(o===2){id='growth';why='Growth covers two outlets, adds a note from your analyst every week and compares Zomato and Swiggy with dine-in.';if(w==='see')alt='Only want to see your numbers? You can start free with your main outlet and move to Growth when you add the second.'}
  else if(w==='see'){id='free';why='For one outlet, Free gives you your sales dashboard and busy hours. If that is all you need, Free is more than enough. You do not need to pay.'}
  else{id='starter';why='Starter gives one outlet a checked list every week of what changed and what to try, plus a monthly PDF report.';alt='Sell a lot on Zomato and Swiggy? Growth compares them with dine-in, for '+P.growth.m+' a month.'}
  var p=P[id],btn=document.getElementById('pfGo');pf.querySelector('.pf-wait').hidden=true;var r=pf.querySelector('.pf-res');r.hidden=false;
  document.getElementById('pfName').textContent=p.name;document.getElementById('pfPrice').textContent=id==='free'?'₹0, no card needed':p.m+' a month';
  document.getElementById('pfWhy').textContent=why;var al=document.getElementById('pfAlt');al.textContent=alt;al.hidden=!alt;
  if(id==='free'){btn.textContent='Start free';btn.href='/business-insights/buy/?plan=free'}else if(!p.buy){btn.textContent='Talk to us about Pro';btn.href='/first-look/?need=business-insights'}else{btn.textContent='See the '+p.name+' plan';btn.href='/business-insights/#plans'}
  r.classList.remove('pop');void r.offsetWidth;r.classList.add('pop')}}

/* compare: which paid plan sits next to Free on a phone */
var cmp=document.querySelector('.cmp');
if(cmp){var sw=cmp.querySelectorAll('[data-col]');sw.forEach(function(b){b.addEventListener('click',function(){sw.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cmp.dataset.show=b.dataset.col})})}
}

/* free mini audit: load its reader only on that page */
function aud(){if(!document.querySelector('.fma[data-aud]'))return;if(window.audInit){window.audInit();return}if(document.getElementById('audJs'))return;var s=document.createElement('script');s.id='audJs';s.src='/js/insights-audit.js?v=f12f341a4e';document.head.appendChild(s)}

window.dvInit=function(){ins();hiw();aud();onLinks();menu(false);if(document.getElementById('zgc'))home();form();cases();rv()};
window.dvInit();
})();
