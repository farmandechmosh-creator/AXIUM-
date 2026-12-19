/* ===== AXIUM v135: SINGLE NAV AUTHORITY ===== */
(function(){
if(window.__ax135)return;window.__ax135=true;
window.__ax131=true;
window.__ax133=true;
window.__ax134=true;
function mk(n,txt,href,id){
var a=document.createElement('a');
a.textContent=txt;
if(href)a.href=href;
if(id)a.id=id;
a.style.cssText='flex:none;padding:6px 10px;border-radius:999px;color:#9fb6d4;font-size:.66rem;font-weight:800;text-decoration:none;white-space:nowrap';
n.appendChild(a);
}
function build(){
if(document.getElementById('ax135nav'))return;
var o1=document.getElementById('ax131nav');
var o2=document.getElementById('ax132nav');
var o3=document.getElementById('ax134nav');
if(o1)o1.remove();
if(o2)o2.remove();
if(o3)o3.remove();
var n=document.createElement('nav');
n.id='ax135nav';
n.setAttribute('aria-label','Main');
var s=n.style;
s.position='fixed';
s.top='10px';
s.left='50%';
s.display='flex';
s.alignItems='center';
s.flexWrap='nowrap';
s.gap='4px';
s.height='46px';
s.padding='6px 10px';
s.borderRadius='999px';
s.background='rgba(10,14,26,.82)';
s.border='1px solid rgba(255,255,255,.14)';
s.backdropFilter='blur(12px)';
s.webkitBackdropFilter='blur(12px)';
s.boxShadow='0 8px 24px rgba(0,0,0,.45)';
s.maxWidth='calc(100vw - 16px)';
s.overflowX='auto';
s.zIndex='99995';
s.opacity='0';
s.pointerEvents='none';
s.transform='translate(-50%,-80px)';
s.transition='transform .45s cubic-bezier(.22,1,.36,1), opacity .3s';
var logo=document.createElement('span');
logo.textContent='AXIUM';
logo.style.cssText='flex:none;color:#7bb5ff;font-weight:900;letter-spacing:2px;font-size:.7rem;padding:6px 8px;white-space:nowrap';
n.appendChild(logo);
mk(n,'Features',null,'ax135feat');
mk(n,'Pricing','pricing.html');
mk(n,'FAQ','faq.html');
mk(n,'About','about.html');
mk(n,'Contact','mailto:farmande.chmosh@gmail.com');
document.body.appendChild(n);
var f=document.getElementById('ax135feat');
if(f)f.addEventListener('click',function(e){
e.preventDefault();
var t=document.querySelector('.feature');
if(t)t.scrollIntoView({behavior:'smooth',block:'center'});
});
}
function vis(el){
return el&&(el.offsetParent!==null||el.getClientRects().length>0);
}
function tick(){
var land=vis(document.getElementById('enter-dashboard'));
var n=document.getElementById('ax135nav');
var pill=document.getElementById('heroAbout');
if(!land){
if(n){n.style.opacity='0';n.style.pointerEvents='none';}
return;
}
build();
n=document.getElementById('ax135nav');
if(!n)return;
var y=window.scrollY||0;
if(y>260){
n.style.opacity='1';
n.style.pointerEvents='auto';
n.style.transform='translate(-50%,0)';
if(pill)pill.style.top='66px';
}else{
n.style.opacity='0';
n.style.pointerEvents='none';
n.style.transform='translate(-50%,-80px)';
if(pill)pill.style.top='';
}
}
tick();
setInterval(tick,500);
window.addEventListener('scroll',function(){tick();},{passive:true});
})();
/* ===== AXIUM v132: INLINE-STYLE TOP NAV (robust) ===== */
(function(){
if(window.__ax132)return;window.__ax132=true;
window.__ax131=true;
function build(){
 if(document.getElementById('ax132nav'))return;
 var old=document.getElementById('ax131nav');if(old)old.remove();
 var n=document.createElement('nav');
 n.id='ax132nav';
 n.setAttribute('aria-label','Main');
 n.style.cssText='position:fixed;top:10px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:6px 8px;border-radius:999px;background:rgba(10,14,26,.78);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 8px 24px rgba(0,0,0,.45);max-width:calc(100vw - 16px);overflow-x:auto;z-index:99990;scrollbar-width:none';
 var logo=document.createElement('span');
 logo.textContent='AXIUM';
 logo.style.cssText='flex:none;color:#7bb5ff;font-weight:900;letter-spacing:2px;font-size:.7rem;padding:6px 8px';
 n.appendChild(logo);
 function link(txt,href,id){var a=document.createElement('a');a.textContent=txt;if(href)a.href=href;if(id)a.id=id;a.style.cssText='flex:none;padding:6px 10px;border-radius:999px;color:#9fb6d4;font-size:.66rem;font-weight:800;text-decoration:none;white-space:nowrap';n.appendChild(a);return a;}
 var f=link('Features',null,'ax132feat');
 link('Pricing','pricing.html');
 link('FAQ','faq.html');
 link('About','about.html');
 link('Contact','mailto:farmande.chmosh@gmail.com');
 document.body.appendChild(n);
 f.addEventListener('click',function(e){e.preventDefault();var t=document.querySelector('.feature')||document.getElementById('enter-dashboard');if(t)t.scrollIntoView({behavior:'smooth',block:'center'});});
}
function vis(el){return el&&(el.offsetParent!==null||el.getClientRects().length>0);}
function tick(){
 var n=document.getElementById('ax132nav');
 var land=vis(document.getElementById('enter-dashboard'));
 if(land&&!n)build();
 if(n)n.style.display=land?'flex':'none';
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',tick);}else{tick();}
setInterval(tick,700);
})();
/* ===== AXIUM v129: DISABLE TRANSLATION-PROOF ===== */
window.__ax128=true;
/* ===== AXIUM v128: TRANSLATION-PROOF (ALL LANGUAGES) ===== */
(function(){
if(window.__ax128)return;window.__ax128=true;
var PAT=[/^[MTWFS]$/,/^[A-Z]$/,/^AXIUM$/,/^Farmande$/,/^\d+m$/,/^\d+:\d+$/,/^UV \d+$/,/^\d+°$/];
function protect(){
 var els=document.querySelectorAll('body *');
 for(var i=0;i<els.length;i++){var el=els[i];
  if(el.children.length)continue;
  if(el.getAttribute('translate')==='no')continue;
  var tx=(el.textContent||'').trim();
  if(!tx||tx.length>12)continue;
  for(var p=0;p<PAT.length;p++){if(PAT[p].test(tx)){el.setAttribute('translate','no');break;}}
 }
}
function headline(){
 var hs=document.querySelectorAll('h1,h2,h3,div,span');
 for(var i=0;i<hs.length;i++){var el=hs[i];
  if(el.dataset&&el.dataset.ax128)continue;
  var tx=(el.textContent||'').trim();
  if(tx==='Grow with AXIUM'&&el.children.length>0){
   el.textContent='Grow with AXIUM';
   el.style.background='linear-gradient(90deg,#7bb5ff,#eaf6ff,#7bb5ff)';
   el.style.webkitBackgroundClip='text';el.style.backgroundClip='text';
   el.style.webkitTextFillColor='transparent';
   if(el.dataset)el.dataset.ax128='1';
  }
 }
}
function idle(){var t=[];try{t=JSON.parse(localStorage.getItem('axium_tasks')||'[]')}catch(e){}var m=+(localStorage.getItem('axium_minutes')||0);return(!t.length&&!m);}
function honest(){
 var marked=document.querySelectorAll('[data-ax127]');
 if(!idle()){for(var j=0;j<marked.length;j++){marked[j].style.visibility='';marked[j].style.opacity='';delete marked[j].dataset.ax127;}return;}
 var els=document.querySelectorAll('#dashboard *');
 for(var i=0;i<els.length;i++){var el=els[i];var tx=(el.textContent||'').trim();if(!tx||tx.length>60)continue;
  if(/(Avg|میانگین)\s*\d+%/.test(tx)){el.style.visibility='hidden';el.dataset.ax127='1';continue;}
  if(/streak 1d|1 روز/.test(tx)){el.style.opacity='0';el.dataset.ax127='1';continue;}
  if(/streak 0d|0 روز/.test(tx)){el.style.opacity='';}
 }
}
protect();headline();honest();
setInterval(function(){protect();headline();honest();},1200);
})();
/* ===== AXIUM v126: SAFE MASTER (no icon swap) ===== */
(function(){
if(window.__ax126)return;window.__ax126=true;
window.__ax115=true;window.__ax116=true;window.__ax117=true;window.__ax125=true;
var origSI=window.setInterval;
window.setInterval=function(fn,ms){
 if(typeof fn==='function'){var s=fn.toString();
  if(ms===1500&&(s.indexOf('hero-desc')>-1||s.indexOf('eyebrow-badge')>-1))return 0;}
 return origSI.apply(window,arguments);
};
var st=document.createElement('style');
st.textContent='html,body{overflow-x:hidden!important;max-width:100%!important}';
document.head.appendChild(st);
function gap(){var d=document.getElementById('dashboard'),h=document.getElementById('hero');if(!d||!h)return;var on=d.classList.contains('active');if(on){h.style.display='none';}else{if(h.style.display==='none')h.style.display='';}}
gap();origSI(gap,700);
function honest(){
 var t=[];try{t=JSON.parse(localStorage.getItem('axium_tasks')||'[]')}catch(e){}
 var m=+(localStorage.getItem('axium_minutes')||0);
 if(t.length||m)return;
 var els=document.querySelectorAll('#dashboard *');
 for(var i=0;i<els.length;i++){var el=els[i];if(el.children.length)continue;
  var tx=(el.textContent||'').trim();
  if(tx!=='0%'&&/^\d+%$/.test(tx))el.textContent='0%';
  else if(tx==='streak 1d')el.textContent='streak 0d';
 }
}
honest();origSI(honest,500);
})();
/* ===== AXIUM v125: MASTER FIX ===== */
(function(){
if(window.__ax125)return;window.__ax125=true;
var origSI=window.setInterval;
window.setInterval=function(fn,ms){
 if(typeof fn==='function'){var s=fn.toString();
  if(ms===1500&&(s.indexOf('hero-desc')>-1||s.indexOf('eyebrow-badge')>-1))return 0;}
 return origSI.apply(window,arguments);
};
var st=document.createElement('style');
st.textContent='html,body{overflow-x:hidden!important;max-width:100%!important}';
document.head.appendChild(st);
function gap(){var d=document.getElementById('dashboard'),h=document.getElementById('hero');if(!d||!h)return;var on=d.classList.contains('active');if(on){h.style.display='none';}else{if(h.style.display==='none')h.style.display='';}}
gap();origSI(gap,700);
var IC={D:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',T:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="17" rx="3"/><path d="M8 10h8M8 14h5"/><path d="M8.5 17.5l1.5 1.5 3-3.5"/></svg>',C:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',N:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 15.5h4"/></svg>',A:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01"/><path d="M9 14.5c.8.8 1.9 1.2 3 1.2s2.2-.4 3-1.2"/></svg>',S:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>'};
var MAP={'Dashboard':IC.D,'Tasks':IC.T,'Calendar':IC.C,'Notes':IC.N,'AI Assistant':IC.A,'Settings':IC.S,'داشبورد':IC.D,'وظایف':IC.T,'تقویم':IC.C,'یادداشت‌ها':IC.N,'دستیار هوش مصنوعی':IC.A,'تنظیمات':IC.S};
function swap(){
 var els=document.querySelectorAll('button,a,li,span,div');
 for(var i=0;i<els.length;i++){
  var el=els[i];if(el.dataset&&el.dataset.v125)continue;
  var ic=MAP[(el.textContent||'').trim()];if(!ic)continue;
  var row=el.closest?el.closest('button,a,li'):null;if(!row)row=el;
  if(row.querySelectorAll&&row.querySelectorAll('svg').length===1){row.querySelector('svg').outerHTML=ic;if(row.dataset)row.dataset.v125='1';}
 }
}
swap();origSI(swap,2000);
function honest(){
 var t=[];try{t=JSON.parse(localStorage.getItem('axium_tasks')||'[]')}catch(e){}
 var m=+(localStorage.getItem('axium_minutes')||0);
 if(t.length||m)return;
 var els=document.querySelectorAll('#dashboard *');
 for(var i=0;i<els.length;i++){var el=els[i];if(el.children.length)continue;
  var tx=(el.textContent||'').trim();
  if(tx!=='0%'&&/^\d+%$/.test(tx))el.textContent='0%';
  else if(tx==='streak 1d')el.textContent='streak 0d';
 }
}
honest();origSI(honest,500);
})();
/* AXIUM Smart Coach v4 */
(function(){if(window.__axMini4)return;window.__axMini4=true;function boot(){if(!document.body){setTimeout(boot,200);return;}if(document.getElementById('axFab'))return;var KEY='axNotifyV6',st;try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!st)st={list:[],unread:0,rems:[],coachOn:true,sumOn:true,lastSum:'',lastCoach:0,coachIdx:0};function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}if(!document.querySelector('link[rel="manifest"]')){var ml=document.createElement('link');ml.rel='manifest';ml.href='manifest.webmanifest';document.head.appendChild(ml);}
var css='#axFab{position:fixed;right:16px;bottom:20px;z-index:99999;display:flex;align-items:center;gap:10px;padding:14px 20px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:linear-gradient(135deg,#2b7dff,#00c2d6);color:#fff;font-weight:800;font-size:.82rem;cursor:pointer;box-shadow:0 12px 32px rgba(43,125,255,.45)}#axFab .ic{font-size:1.25rem}#axFab.on{background:rgba(13,20,34,.9)}#axBadge{position:absolute;top:-6px;right:-4px;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#ff2e5f;color:#fff;font-size:.68rem;display:none;align-items:center;justify-content:center}#axPanel{position:fixed;right:14px;bottom:84px;z-index:99998;width:min(344px,calc(100vw - 28px));max-height:64vh;overflow-y:auto;background:rgba(13,20,34,.92);border:1px solid rgba(43,125,255,.35);border-radius:22px;padding:16px;display:none}#axPanel.open{display:block}.axn-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.axn-h b{font-size:.9rem;font-weight:900;color:#fff}.axn-x{width:32px;height:32px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#9aa4b2;cursor:pointer}#axnText{width:100%;padding:12px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.3);color:#eef2f7}.axn-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}.axn-chip{flex:1;padding:10px;border-radius:999px;border:1px solid rgba(43,125,255,.35);background:rgba(43,125,255,.1);color:#7bb5ff;font-size:.66rem;font-weight:700;cursor:pointer}.axn-chip.coach{border-color:rgba(63,214,122,.5);color:#3fd67a}.axn-tg{margin:12px 0;display:flex;flex-direction:column;gap:9px}.axn-t{display:flex;gap:9px;align-items:center;color:#8a94a3;font-size:.72rem;cursor:pointer}.axn-t input{display:none}.axn-sw{width:38px;height:22px;border-radius:999px;background:rgba(255,255,255,.1);position:relative;flex:none}.axn-t input:checked+.axn-sw{background:#2b7dff}.axn-i{border:1px solid rgba(255,255,255,.08);background:rgba(43,125,255,.1);border-radius:14px;padding:10px;margin-top:9px}.axn-i .t{color:#eef2f7;font-weight:800}.axn-i .b{color:#9aa4b2;font-size:.7rem;margin-top:3px}.axn-i .d{color:#5b6472;font-size:.6rem;margin-top:5px}.axn-empty{color:#5b6472;text-align:center;padding:14px}';
var sEl=document.createElement('style');sEl.textContent=css;document.head.appendChild(sEl);
var wrap=document.createElement('div');
wrap.innerHTML='<button id="axFab"><span class="ic">🔔</span><span id="axFabTxt">Enable smart alerts ✨</span><span id="axBadge"></span></button><div id="axPanel"><div class="axn-h"><b>🧠 AXIUM SMART COACH</b><button class="axn-x" id="axX" aria-label="Close">✕</button></div><input id="axnText" placeholder="Remind me to..."><div class="axn-chips"><button class="axn-chip" data-min="1">Test · 1 min</button><button class="axn-chip" data-min="5">5 min</button><button class="axn-chip" data-min="25">Focus · 25</button><button class="axn-chip" data-min="60">1 hour</button><button class="axn-chip coach" data-coach="1">⚡ Coach now</button></div><div class="axn-tg"><label class="axn-t"><input type="checkbox" id="axnTCoach"><span class="axn-sw"></span> Smart check-in every 20 minutes</label><label class="axn-t"><input type="checkbox" id="axnTSum"><span class="axn-sw"></span> Daily summary</label></div><div id="axList"></div></div>';
document.body.appendChild(wrap);
var fab=document.getElementById('axFab'),panel=document.getElementById('axPanel'),badge=document.getElementById('axBadge'),listEl=document.getElementById('axList'),tCoach=document.getElementById('axnTCoach'),tSum=document.getElementById('axnTSum');
tCoach.checked=!!st.coachOn;tSum.checked=!!st.sumOn;
tCoach.onchange=function(){st.coachOn=tCoach.checked;save()};
tSum.onchange=function(){st.sumOn=tSum.checked;save()};
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
function granted(){return ('Notification' in window)&&Notification.permission==='granted';}
function heroOn(){var h=document.getElementById('hero');if(!h)return false;var d=document.getElementById('dashboard');if(d&&d.classList.contains('active'))return false;return h.getBoundingClientRect().height>0;}
setInterval(function(){fab.style.display=(!granted()||heroOn())?'flex':'none';},600);
function axIconURL(){if(axIconURL._c)return axIconURL._c;var c=document.createElement('canvas');c.width=c.height=192;var g=c.getContext('2d');g.fillStyle='#12203a';g.fillRect(0,0,192,192);g.fillStyle='#3b8bff';g.font='900 120px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('A',96,104);axIconURL._c=c.toDataURL('image/png');return axIconURL._c;}
function label(){fab.classList.toggle('on',granted());document.getElementById('axFabTxt').textContent=granted()?'Smart Coach · on':'Enable smart alerts ✨';}
function sys(title,body){if(!granted())return;try{if(navigator.serviceWorker){navigator.serviceWorker.ready.then(function(reg){reg.showNotification('AXIUM',{body:title+' · '+body,icon:axIconURL(),tag:'axn'});}).catch(function(){});}else{new Notification('AXIUM',{body:title+' · '+body,icon:axIconURL()});}}catch(e){}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function fmt(ts){return new Date(ts).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});}
function render(){badge.style.display=st.unread>0?'flex':'none';badge.textContent=st.unread>9?'9+':st.unread;if(!st.list.length){listEl.innerHTML='<div class="axn-empty">No notifications yet 🤫</div>';return;}listEl.innerHTML=st.list.slice(0,30).map(function(n){return '<div class="axn-i"><div class="t">'+n.icon+' '+esc(n.title)+'</div><div class="b">'+esc(n.body)+'</div><div class="d">'+fmt(n.t)+'</div></div>';}).join('');}
function push(icon,title,body){st.list.unshift({icon:icon,title:title,body:body,t:Date.now()});if(st.list.length>50)st.list.length=50;st.unread++;save();render();sys(title,body);}
fab.onclick=function(){if(!granted()){try{Notification.requestPermission(function(){label();});}catch(e){}return;}panel.classList.toggle('open');if(panel.classList.contains('open')){st.unread=0;save();render();}};
document.getElementById('axX').onclick=function(){panel.classList.remove('open');};
document.querySelectorAll('.axn-chip[data-min]').forEach(function(ch){ch.onclick=function(){var min=+ch.dataset.min,txt=document.getElementById('axnText').value.trim();st.rems.push({at:Date.now()+min*60000,title:txt||'Reminder'});save();push('⏰','Reminder set','in '+min+' min');document.getElementById('axnText').value='';};});
setInterval(function(){var now=Date.now(),due=st.rems.filter(function(r){return r.at<=now;});if(due.length){st.rems=st.rems.filter(function(r){return r.at>now;});due.forEach(function(r){push('⏰',r.title,'Reminder due!');});save();}},10000);
var POOLS={morning:['💧 Hydration check!','☀️ Fresh 20 minutes!','🎯 Pick your hardest task.'],day:['👀 20-20-20 rule','🧘 Quick stretch!','🪑 Posture check','📈 Progress check'],evening:['🌇 Wrap up 1 loop','✨ Progress > perfection','📚 20 min reading'],night:['💤 Time for sleep','🌙 Write tomorrow top 3']};
var TITLES=['AXIUM 👋','Check-in 💙','Hey again 🔔','Coach 🤖'];
function poolFor(h){if(h>=23||h<5)return POOLS.night;if(h<12)return POOLS.morning;if(h<18)return POOLS.day;return POOLS.evening;}
function coachPush(){var p=poolFor(new Date().getHours());var i=st.coachIdx%p.length;st.coachIdx=i+1;push('🧠',TITLES[st.coachIdx%TITLES.length],p[i]);st.lastCoach=Date.now();save();}
document.querySelectorAll('.axn-chip[data-coach]').forEach(function(ch){ch.onclick=coachPush;});
if(!st.lastCoach)st.lastCoach=Date.now();
setInterval(function(){if(st.coachOn&&Date.now()-st.lastCoach>=20*60000)coachPush();},15000);
var today=new Date().toDateString();
if(st.sumOn&&st.lastSum!==today){st.lastSum=today;save();var h=new Date().getHours();var g=h<12?'Good morning ☀️':(h<17?'Good afternoon 🌤':'Good evening 🌙');push('🌅',g,'Welcome back!');}
label();render();}boot();})();

/* AXIUM Accounts v26 (clean) */
(function(){if(window.__ax26)return;window.__ax26=true;
var ACC={blue:'#2b7dff',violet:'#7c5cff',cyan:'#00c2d6',orange:'#ff9f1a',green:'#16c784'};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function prefs(){try{return JSON.parse(localStorage.getItem('axium_prefs'))||{}}catch(e){return{}}}
function saveP(p){localStorage.setItem('axium_prefs',JSON.stringify(p));}
function accts(){try{var a=JSON.parse(localStorage.getItem('axium_accounts'));return Array.isArray(a)?a:[]}catch(e){return[]}}
function saveA(a){localStorage.setItem('axium_accounts',JSON.stringify(a));}
function stats(){var t=[];try{t=JSON.parse(localStorage.getItem('axium_tasks'))||[]}catch(e){}var done=t.filter(function(x){return x.done;}).length;var min=parseInt(localStorage.getItem('axium_minutes')||'0',10)||0;var st={count:0};try{st=JSON.parse(localStorage.getItem('axium_streak'))||{count:0}}catch(e){}return{done:done,min:min,streak:st.count||0};}
function sheet(){var old=document.getElementById('axAcctSheet26');if(old)return old;var s=document.createElement('div');s.id='axAcctSheet26';s.style.cssText='position:fixed;inset:0;z-index:100002;background:rgba(5,8,13,.78);backdrop-filter:blur(12px);display:none;align-items:flex-end;justify-content:center';
s.innerHTML='<div style="position:relative;width:min(480px,100vw);max-height:90vh;overflow-y:auto;background:linear-gradient(170deg,#101828,#0a0f1a);border:1px solid rgba(43,125,255,.4);border-radius:28px 28px 0 0;padding:18px 20px 36px;box-shadow:0 -20px 70px rgba(0,0,0,.7)"><div style="display:flex;align-items:center;gap:14px"><div id="axAcAv" style="width:68px;height:68px;border-radius:22px;background:linear-gradient(135deg,#2b7dff,#00c2d6);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.7rem;color:#fff">A</div><div style="flex:1"><div id="axAcName" style="color:#eef2f7;font-weight:900;font-size:1.2rem">You</div><div style="color:#3fd67a;font-size:.62rem;font-weight:800;letter-spacing:1.5px">LOCAL PROFILE · ON DEVICE</div></div><button id="axAcX" aria-label="Close" style="width:36px;height:36px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#9aa4b2">✕</button></div><div style="display:flex;gap:8px;margin-top:16px"><div style="flex:1;background:rgba(43,125,255,.08);border:1px solid rgba(43,125,255,.25);border-radius:14px;padding:10px;text-align:center"><b id="axAcS1" style="display:block;color:#7bb5ff;font-size:1.15rem">0</b><span style="color:#8a94a3;font-size:.58rem">Tasks</span></div><div style="flex:1;background:rgba(124,92,255,.08);border:1px solid rgba(124,92,255,.25);border-radius:14px;padding:10px;text-align:center"><b id="axAcS2" style="display:block;color:#b388ff;font-size:1.15rem">0m</b><span style="color:#8a94a3;font-size:.58rem">Focus</span></div><div style="flex:1;background:rgba(255,159,26,.08);border:1px solid rgba(255,159,26,.25);border-radius:14px;padding:10px;text-align:center"><b id="axAcS3" style="display:block;color:#ffb443;font-size:1.15rem">0</b><span style="color:#8a94a3;font-size:.58rem">Streak</span></div></div><div style="margin-top:16px"><div style="color:#7bb5ff;font-size:.66rem;font-weight:900;letter-spacing:1.5px;margin-bottom:8px">🔄 PROFILES</div><div id="axAcList" style="display:flex;flex-direction:column;gap:8px"></div></div><div style="margin-top:16px;display:flex;flex-direction:column;gap:8px"><input id="axAcInN" style="padding:12px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#eef2f7" placeholder="Name"><input id="axAcInC" style="padding:12px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#eef2f7" placeholder="City"><div id="axAcSw" style="display:flex;gap:8px"></div><button id="axAcSave" style="padding:14px;border:none;border-radius:16px;background:linear-gradient(135deg,#2b7dff,#1a6ae0);color:#fff;font-weight:900;cursor:pointer">💾 Save profile</button><button id="axAcReset" style="padding:13px;border-radius:16px;border:1px solid rgba(255,107,107,.4);background:rgba(255,107,107,.08);color:#ff6b6b;font-weight:800">🧨 Reset all data</button></div></div>';
document.body.appendChild(s);
var sw=s.querySelector('#axAcSw');
function applyAccent(k){document.documentElement.style.setProperty('--blue',ACC[k]);}
Object.keys(ACC).forEach(function(k){var b=document.createElement('button');b.type='button';b.dataset.a=k;b.style.cssText='width:38px;height:38px;border-radius:12px;border:2px solid transparent;background:'+ACC[k]+';cursor:pointer';b.onclick=function(){sw.querySelectorAll('button').forEach(function(x){x.style.borderColor='transparent';});b.style.borderColor='#fff';saveP(Object.assign(prefs(),{accent:k}));applyAccent(k);};sw.appendChild(b);});
function renderAccts(){var L=s.querySelector('#axAcList');L.innerHTML='';var p=prefs(),list=accts();if(!list.length&&!p.name){L.innerHTML='<div style="color:#5b6472;text-align:center;padding:10px">No saved profiles yet</div>';return;}var cur={id:p.acctId||'current',name:p.name||'You',city:p.city||''};var all=list.slice();if(!all.some(function(a){return a.id===cur.id;}))all.unshift(cur);all.forEach(function(a){var row=document.createElement('div');var act=a.id===cur.id;row.style.cssText='display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;border:1px solid '+(act?'rgba(63,214,122,.5)':'rgba(255,255,255,.1)')+';background:'+(act?'rgba(63,214,122,.08)':'rgba(255,255,255,.04)')+';cursor:pointer';var nm=esc(a.name||'You'),city=esc(a.city||'—'),ini=esc((a.name||'A').charAt(0).toUpperCase());row.innerHTML='<div style="width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,'+(ACC[a.accent]||'#2b7dff')+',#00c2d6);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900">'+ini+'</div><div style="flex:1"><div style="color:#eef2f7;font-weight:800">'+nm+(act?' ✓':'')+'</div><div style="color:#8a94a3;font-size:.6rem">'+city+'</div></div>'+(act?'':'<button aria-label="Remove" style="border:none;background:none;color:#5b6472;cursor:pointer">✕</button>');row.onclick=function(){switchTo(a);};var del=row.querySelector('button');if(del)del.onclick=function(e){e.stopPropagation();saveA(accts().filter(function(x){return x.id!==a.id;}));renderAccts();};L.appendChild(row);});}
function switchTo(a){var p=prefs();p.name=a.name||p.name;p.city=a.city||p.city;p.accent=a.accent||p.accent;p.acctId=a.id;if(!p.since)p.since=new Date().toISOString().slice(0,10);saveP(p);applyAccent(p.accent||'blue');refresh();renderAccts();}
s.querySelector('#axAcSave').onclick=function(){var p=prefs();var n=s.querySelector('#axAcInN').value.trim();if(n)p.name=n;var c=s.querySelector('#axAcInC').value.trim();if(c)p.city=c;if(!p.since)p.since=new Date().toISOString().slice(0,10);saveP(p);refresh();renderAccts();};
s.querySelector('#axAcReset').onclick=function(){if(confirm('Reset ALL AXIUM data?')){['axium_tasks','axium_notes','axium_prefs','axium_minutes','axium_streak','axium_daily','axium_accounts','axNotifyV6'].forEach(function(k){localStorage.removeItem(k);});location.reload();}};
function refresh(){var p=prefs(),st=stats();s.querySelector('#axAcName').textContent=p.name||'You';s.querySelector('#axAcAv').textContent=(p.name||'A').charAt(0).toUpperCase();s.querySelector('#axAcInN').value=p.name||'';s.querySelector('#axAcInC').value=p.city||'';s.querySelector('#axAcS1').textContent=st.done;s.querySelector('#axAcS2').textContent=st.min>=60?Math.floor(st.min/60)+'h':st.min+'m';s.querySelector('#axAcS3').textContent=st.streak;var act=(p.accent||'blue');sw.querySelectorAll('button').forEach(function(x){x.style.borderColor=x.dataset.a===act?'#fff':'transparent';});}
s._open=function(){refresh();renderAccts();};return s;}
function hook(){var b=document.getElementById('axAcct');if(!b){setTimeout(hook,800);return;}if(b.dataset.h26)return;b.dataset.h26='1';b.addEventListener('click',function(){var s=sheet();s.style.display='flex';s._open();});}hook();setInterval(hook,1500);})();

/* AXIUM Auth Overhaul v57 */
(function(){if(window.__ax57)return;window.__ax57=true;
function replaceAuth(){var sh=document.getElementById('axAuth4');if(!sh||sh.dataset.v57)return;sh.dataset.v57='1';sh.style.display='none';var hero=document.getElementById('hero');if(hero){hero.classList.remove('hidden');hero.style.display='';}
var modal=document.createElement('div');modal.id='ax57auth';
modal.style.cssText='position:fixed;inset:0;z-index:20000;background:rgba(5,8,13,.72);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:20px';
modal.innerHTML='<div role="dialog" style="width:min(420px,100%);max-height:88vh;overflow-y:auto;background:#0d1420;border:1px solid rgba(43,125,255,.4);border-radius:22px;padding:26px;position:relative"><button id="ax57close" aria-label="Close" style="position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:#9aa4b3">✕</button><div style="text-align:center;margin-bottom:18px"><div style="font-size:1.8rem;font-weight:900;letter-spacing:4px;color:#eef2f7">AXIUM</div><div style="color:#7bb5ff;font-size:.72rem;font-weight:700;letter-spacing:2px">Your second brain</div></div><form id="ax57form" style="display:flex;flex-direction:column;gap:10px"><input id="ax57email" type="email" placeholder="Email" style="padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#eef2f7"><input id="ax57pass" type="password" placeholder="Password (min 6)" style="padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#eef2f7"><div id="ax57err" style="color:#ff6b6b;font-size:.72rem;min-height:14px"></div><button type="submit" style="padding:13px;border:none;border-radius:12px;background:linear-gradient(135deg,#2b7dff,#1a6ae0);color:#fff;font-weight:800;cursor:pointer">Continue</button></form><div style="text-align:center;margin:16px 0;color:#6b7684;font-size:.68rem">— or —</div><button id="ax57guest" style="width:100%;padding:13px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.03);color:#eef2f7;font-weight:700;cursor:pointer">Continue without account</button><div style="text-align:center;margin-top:12px;color:#6b7684;font-size:.62rem">Local only · No server · Your data stays on this device</div></div>';
document.body.appendChild(modal);
function closeModal(){modal.style.display='none';}
modal.querySelector('#ax57close').onclick=closeModal;
modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});
modal.querySelector('#ax57guest').onclick=function(){closeModal();var hero=document.getElementById('hero');if(hero)hero.style.display='';};
modal.querySelector('#ax57form').addEventListener('submit',function(e){e.preventDefault();var email=(document.getElementById('ax57email').value||'').trim();var pass=document.getElementById('ax57pass').value||'';var err=document.getElementById('ax57err');err.textContent='';if(pass.length<6){err.textContent='Password must be at least 6 characters.';return;}closeModal();});
if(localStorage.getItem('ax57seen')!=='1'){modal.style.display='flex';localStorage.setItem('ax57seen','1');}}
setTimeout(replaceAuth,400);})();

/* AXIUM Honesty Pass v58 */
(function(){if(window.__ax58)return;window.__ax58=true;
function remind(){if(localStorage.getItem('ax58rem')==='1')return;var d=document.getElementById('dashboard');if(!d||!d.classList.contains('active'))return;if(document.getElementById('ax58rem'))return;var n=document.createElement('div');n.id='ax58rem';n.style.cssText='margin:0 14px 12px;padding:10px 14px;border-radius:12px;background:rgba(255,180,67,.08);border:1px solid rgba(255,180,67,.3);color:#ffb443;font-size:.7rem;font-weight:700';n.innerHTML='<span>Local data can be cleared by your browser. Keep a backup in Settings.</span><button style="border:none;background:none;color:#ffb443;cursor:pointer;float:right" aria-label="Dismiss">✕</button>';d.insertBefore(n,d.children[2]||null);n.querySelector('button').onclick=function(){localStorage.setItem('ax58rem','1');n.remove();};}
remind();setInterval(remind,2500);})();

/* AXIUM Live Honesty Swaps v59 */
(function(){if(window.__ax59)return;window.__ax59=true;
function fix(){var eb=document.querySelector('.eyebrow-badge');if(eb&&eb.textContent.indexOf('AI-POWERED')>-1)eb.innerHTML='ON-DEVICE SMART PRODUCTIVITY';document.querySelectorAll('.feature h3').forEach(function(h){if(h.textContent.trim()==='Smart AI Assistant')h.textContent='On-device Smart Coach';});document.querySelectorAll('.hero-desc').forEach(function(p){if(p.textContent.indexOf('learns your patterns')>-1)p.textContent='AXIUM adapts to your rhythm using only on-device rules.';});var st=document.querySelector('.drawer-profile-info strong');if(st&&st.textContent==='Alireza')st.textContent='You';var sp=document.querySelector('.drawer-profile-info span');if(sp&&sp.textContent==='Pro Plan')sp.textContent='Local-only';document.querySelectorAll('.sec-title h3').forEach(function(h){if(h.textContent.trim()==='AI Insights')h.textContent='Coach Insights';});}
fix();setInterval(fix,1500);})();

/* AXIUM Honest Install v60 (no fake data) */
(function(){if(window.__ax60)return;window.__ax60=true;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__axPrompt=e;});
function honestInstall(){var old=document.getElementById('ax60inst');if(old)old.remove();var m=document.createElement('div');m.id='ax60inst';m.style.cssText='position:fixed;inset:0;z-index:30000;background:rgba(5,8,13,.7);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
m.innerHTML='<div role="dialog" style="width:min(380px,100%);background:#0d1420;border:1px solid rgba(43,125,255,.4);border-radius:20px;padding:24px;text-align:center"><div style="font-size:1.4rem;font-weight:900;color:#eef2f7;margin-bottom:6px">Install AXIUM</div><div style="color:#8a94a3;font-size:.75rem;margin-bottom:16px">Adds AXIUM to your home screen. Everything stays on this device.</div><div style="display:flex;flex-direction:column;gap:8px;text-align:left;color:#c5cfdb;font-size:.78rem;margin-bottom:18px"><div>· Tasks, focus timer, calendar, notes</div><div>· On-device smart coach</div><div>· No cloud account, no tracking</div></div><button id="ax60yes" style="width:100%;padding:13px;border:none;border-radius:12px;background:linear-gradient(135deg,#2b7dff,#1a6ae0);color:#fff;font-weight:800;cursor:pointer;margin-bottom:8px">Install</button><button id="ax60no" style="width:100%;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:none;color:#9aa4b3;font-weight:700;cursor:pointer">Later</button></div>';
document.body.appendChild(m);
m.querySelector('#ax60no').onclick=function(){m.remove();};
m.addEventListener('click',function(e){if(e.target===m)m.remove();});
m.querySelector('#ax60yes').onclick=function(){if(window.__axPrompt){window.__axPrompt.prompt();}m.remove();};}
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var btn=t.closest('button,a');if(btn&&/install/i.test(btn.textContent||'')){e.stopImmediatePropagation();e.preventDefault();honestInstall();}},true);
var origSet=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){try{if(/axium_(accounts|users|prefs|profile)/i.test(k)){var clean=function(x){if(typeof x==='string')return x.replace(/[<>]/g,'');if(Array.isArray(x))return x.map(clean);if(x&&typeof x==='object'){for(var key in x)x[key]=clean(x[key]);}return x;};v=JSON.stringify(clean(JSON.parse(v)));}}catch(e){}return origSet.call(this,k,v);};
})();

/* AXIUM Migration + A11Y v61 */
(function(){if(window.__ax61)return;window.__ax61=true;
try{if(localStorage.getItem('ax61mig')!=='1'){['axium_accounts','axium_users','axium_prefs','axium_profile'].forEach(function(k){var raw=localStorage.getItem(k);if(!raw)return;try{var clean=function(x){if(typeof x==='string')return x.replace(/[<>]/g,'');if(Array.isArray(x))return x.map(clean);if(x&&typeof x==='object'){for(var key in x)x[key]=clean(x[key]);}return x;};localStorage.setItem(k,JSON.stringify(clean(JSON.parse(raw))));}catch(e){}});localStorage.setItem('ax61mig','1');}}catch(e){}
function a11y(){document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'').trim();if((t==='✕'||t==='X'||t==='×')&&!b.getAttribute('aria-label'))b.setAttribute('aria-label','Close');});}
a11y();setInterval(a11y,2000);})();
/* ===== AXIUM v65: INSTALL STORY + CUSTOM ICONS ===== */
(function(){
if(window.__ax65)return;window.__ax65=true;
var IC={
tasks:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="3" fill="none" stroke="#7bb5ff" stroke-width="1.8"/><path d="M9 9h6M9 12.5h4" stroke="#00c2d6" stroke-width="1.8" stroke-linecap="round"/><path d="M9.5 16.5l1.6 1.6 3.4-3.8" stroke="#3fd67a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
timer:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="7" fill="none" stroke="#7bb5ff" stroke-width="1.8"/><path d="M12 13.5V10" stroke="#00c2d6" stroke-width="1.8" stroke-linecap="round"/><path d="M9.5 3h5M12 3v3.5" stroke="#7bb5ff" stroke-width="1.8" stroke-linecap="round"/></svg>',
bell:'<svg viewBox="0 0 24 24"><path d="M12 4a5 5 0 0 1 5 5v3.2l1.6 2.8H5.4L7 12.2V9a5 5 0 0 1 5-5z" fill="none" stroke="#7bb5ff" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 18.5a2 2 0 0 0 4 0" stroke="#00c2d6" stroke-width="1.8" stroke-linecap="round"/></svg>',
chart:'<svg viewBox="0 0 24 24"><path d="M4.5 5v14h15" fill="none" stroke="#7bb5ff" stroke-width="1.8" stroke-linecap="round"/><path d="M7.5 15l3.5-4 3 2.5 5-5.5" fill="none" stroke="#00c2d6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="8" r="1.7" fill="#3fd67a"/></svg>',
note:'<svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z" fill="none" stroke="#7bb5ff" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v4h4" fill="none" stroke="#7bb5ff" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 12h5M10 15.5h4" stroke="#00c2d6" stroke-width="1.8" stroke-linecap="round"/></svg>',
box:'<svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill="none" stroke="#7bb5ff" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9" fill="none" stroke="#00c2d6" stroke-width="1.8" stroke-linejoin="round"/></svg>'};
function wait(){
 if(!document.body){setTimeout(wait,300);return;}
 var old=document.getElementById('axInstall');if(old)old.remove();
 var oldS=document.getElementById('axSheet64');if(oldS)oldS.remove();
 var st=document.createElement('style');
 st.textContent='#axInstall{position:fixed;left:16px;bottom:20px;z-index:99999;display:none;align-items:center;gap:9px;padding:14px 20px;border-radius:999px;border:1px solid rgba(63,214,122,.55);background:linear-gradient(135deg,#123524,#0d2b1c);color:#7ae8b0;font-weight:800;font-size:.82rem;cursor:pointer;box-shadow:0 10px 26px rgba(63,214,122,.28);backdrop-filter:blur(8px);overflow:hidden;animation:ax64pop .7s cubic-bezier(.34,1.56,.64,1) both,ax64pulse 2.6s 1s ease-out infinite}#axInstall::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(122,232,176,.35),transparent);transform:skewX(-20deg);animation:ax64sweep 2.8s 1.2s ease-in-out infinite}#axInstall .ar{display:inline-block;animation:ax64bounce 1.6s ease-in-out infinite}#axSheet65{position:fixed;inset:0;z-index:100000;background:rgba(5,8,13,.74);backdrop-filter:blur(12px);display:none;align-items:center;justify-content:center;padding:14px}#axSheet65.open{display:flex}#axSheet65 .card{position:relative;width:min(500px,96vw);max-height:90vh;overflow-y:auto;overflow-x:hidden;background:linear-gradient(170deg,#0e1626,#0a0f1a);border:1px solid rgba(63,214,122,.35);border-radius:28px;padding:20px 20px 26px;text-align:center;box-shadow:0 30px 90px rgba(0,0,0,.75);scrollbar-width:thin}#axSheet65.open .card{animation:ax64card .6s cubic-bezier(.34,1.56,.64,1) both}#axSheet65 .orbs i{position:absolute;border-radius:50%;opacity:.4;filter:blur(2px);pointer-events:none;animation:ax64orb 7s ease-in-out infinite}#axSheet65 .orbs i:nth-child(1){width:110px;height:110px;left:-36px;top:50px;background:radial-gradient(circle,#2b7dff,transparent 70%)}#axSheet65 .orbs i:nth-child(2){width:80px;height:80px;right:-24px;top:170px;background:radial-gradient(circle,#00c2d6,transparent 70%);animation-delay:1.2s}#axSheet65 .orbs i:nth-child(3){width:70px;height:70px;left:24px;bottom:70px;background:radial-gradient(circle,#16c784,transparent 70%);animation-delay:2.4s}#axSheet65 .axClose{position:sticky;top:0;margin-left:auto;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(13,20,34,.85);color:#9aa4b2;font-size:1rem;cursor:pointer;backdrop-filter:blur(8px);transition:.25s;z-index:5}#axSheet65 .axClose:active{transform:scale(.85) rotate(90deg);color:#ff5470}#axSheet65 .iconWrap{position:relative;width:116px;height:116px;margin:0 auto}#axSheet65 .iconWrap img{width:90px;height:90px;border-radius:22px;position:relative;z-index:2;box-shadow:0 14px 34px rgba(43,125,255,.5);margin:13px}#axSheet65 .ring{position:absolute;inset:0;border-radius:50%;border:2px solid transparent;border-top-color:#00c2d6;border-right-color:rgba(43,125,255,.6);animation:ax64ring 3s linear infinite}#axSheet65 .ring.r2{inset:9px;border-top-color:transparent;border-right-color:transparent;border-bottom-color:#7bb5ff;border-left-color:rgba(0,194,214,.5);animation:ax64ring 4s linear infinite reverse}#axSheet65 .spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#7bb5ff;box-shadow:0 0 12px #7bb5ff;animation:ax64tw 2.2s ease-in-out infinite;z-index:3}#axSheet65 .spark.s1{top:6px;left:14px}#axSheet65 .spark.s2{top:20px;right:6px;animation-delay:.7s;background:#00c2d6}#axSheet65 .nm{color:#eef2f7;font-weight:900;font-size:1.6rem;letter-spacing:5px;margin-top:10px;background:linear-gradient(90deg,#fff,#7bb5ff,#00c2d6,#fff);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:ax64shine 4s linear infinite}#axSheet65 .tg{color:#3fd67a;font-size:.68rem;font-weight:900;letter-spacing:3px;margin-top:4px}#axSheet65 .hero{margin:14px 4px 0;text-align:left}#axSheet65 .hero h{color:#eef2f7;font-size:1.02rem;font-weight:900;line-height:1.5}#axSheet65 .hero h em{font-style:normal;color:#7bb5ff}#axSheet65 .hero p{color:#9aa4b3;font-size:.74rem;line-height:1.8;margin-top:8px}#axSheet65 .pills{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:14px}#axSheet65 .pills span{padding:5px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:#9fb6d4;font-size:.62rem;font-weight:800;letter-spacing:.5px;animation:ax64feat .45s cubic-bezier(.34,1.56,.64,1) both}#axSheet65 .pills span:nth-child(2){animation-delay:.08s}#axSheet65 .pills span:nth-child(3){animation-delay:.16s}#axSheet65 .sec{margin:18px 0 8px;color:#7bb5ff;font-size:.68rem;font-weight:900;letter-spacing:1.5px;text-align:left}#axSheet65 .grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}#axSheet65 .tile{background:rgba(43,125,255,.06);border:1px solid rgba(43,125,255,.2);border-radius:16px;padding:12px 10px;text-align:center;color:#c5cfdb;font-size:.66rem;font-weight:800;animation:ax64feat .55s cubic-bezier(.34,1.56,.64,1) both}#axSheet65 .tile svg{width:30px;height:30px;display:block;margin:0 auto 7px;filter:drop-shadow(0 0 8px rgba(123,181,255,.45))}#axSheet65 .tile span{display:block;color:#8a94a3;font-size:.6rem;font-weight:600;margin-top:4px;line-height:1.5}#axSheet65 .grid .tile:nth-child(2){animation-delay:.08s}#axSheet65 .grid .tile:nth-child(3){animation-delay:.16s}#axSheet65 .grid .tile:nth-child(4){animation-delay:.24s}#axSheet65 .grid .tile:nth-child(5){animation-delay:.32s}#axSheet65 .grid .tile:nth-child(6){animation-delay:.4s}#axSheet65 .steps{border-left:2px solid rgba(63,214,122,.4);margin-left:10px;padding-left:18px;text-align:left}#axSheet65 .stp{position:relative;padding:8px 0;color:#c5cfdb;font-size:.74rem;font-weight:700;line-height:1.6}#axSheet65 .stp b{position:absolute;left:-29px;top:9px;width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#16c784,#0fa06a);color:#fff;font-size:.62rem;display:flex;align-items:center;justify-content:center;box-shadow:0 0 12px rgba(22,199,132,.6)}#axSheet65 .stp span{display:block;color:#8a94a3;font-size:.64rem;font-weight:600}#axSheet65 .priv{margin-top:16px;background:rgba(63,214,122,.07);border:1px solid rgba(63,214,122,.3);border-radius:16px;padding:12px;color:#7ae8b0;font-size:.72rem;font-weight:800;line-height:1.7}#axSheet65 .priv span{display:block;color:#8a94a3;font-size:.62rem;font-weight:600;margin-top:2px}#axSheet65 .ins{position:relative;overflow:hidden;width:100%;margin-top:14px;padding:16px;border:none;border-radius:16px;background:linear-gradient(135deg,#16c784,#0fa06a);color:#fff;font-weight:900;font-size:.98rem;cursor:pointer;box-shadow:0 12px 30px rgba(22,199,132,.35);animation:ax64btn .55s .5s cubic-bezier(.34,1.56,.64,1) both,ax64pulse 2.2s 1.2s ease-out infinite}#axSheet65 .ins::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);animation:ax64sweep 2.4s 1.4s ease-in-out infinite}#axSheet65 .gd{display:none;color:#8a94a3;font-size:.72rem;line-height:1.9;margin-top:12px;background:rgba(43,125,255,.06);border:1px solid rgba(43,125,255,.25);border-radius:14px;padding:12px;text-align:left}#axSheet65 .no{width:100%;margin-top:10px;padding:12px;border:none;border-radius:14px;background:rgba(255,255,255,.06);color:#8a94a3;font-weight:700;cursor:pointer;animation:ax64feat .4s .7s both}@keyframes ax64pop{from{opacity:0;transform:scale(.4) translateY(14px)}60%{transform:scale(1.08)}to{opacity:1;transform:none}}@keyframes ax64pulse{0%,100%{box-shadow:0 10px 26px rgba(63,214,122,.28),0 0 0 0 rgba(63,214,122,.4)}50%{box-shadow:0 10px 26px rgba(63,214,122,.28),0 0 0 14px rgba(63,214,122,0)}}@keyframes ax64sweep{0%{left:-60%}55%,100%{left:120%}}@keyframes ax64bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}@keyframes ax64card{from{opacity:0;transform:translateY(40px) scale(.85)}to{opacity:1;transform:none}}@keyframes ax64orb{0%,100%{transform:translate(0,0)}50%{transform:translate(14px,-18px)}}@keyframes ax64ring{to{transform:rotate(360deg)}}@keyframes ax64tw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.1)}}@keyframes ax64shine{0%{background-position:0% 50%}100%{background-position:200% 50%}}@keyframes ax64feat{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}@keyframes ax64btn{from{opacity:0;transform:translateY(20px) scale(.9)}to{opacity:1;transform:none}}';
 document.head.appendChild(st);
 var b=document.createElement('button');b.id='axInstall';b.type='button';b.innerHTML='<span class="ar">⬇</span> <b>Get the app</b>';
 document.body.appendChild(b);
 var s=document.createElement('div');s.id='axSheet65';
 s.innerHTML='<div class="card"><div class="orbs"><i></i><i></i><i></i></div><button class="axClose" type="button" aria-label="Close">✕</button><div class="iconWrap"><span class="ring"></span><span class="ring r2"></span><span class="spark s1"></span><span class="spark s2"></span><img src="icon.svg" alt="AXIUM"></div><div class="nm">AXIUM</div><div class="tg">ON-DEVICE PRODUCTIVITY</div><div class="hero"><h>Stop juggling five apps. <em>Start finishing your day.</em></h><p>Tasks, focus sessions, energy, notes and a calm coach — in one place. Every number you see here is earned by YOUR real work. Nothing is faked, nothing is sent anywhere.</p></div><div class="pills"><span>FREE FOREVER</span><span>NO ACCOUNT</span><span>WORKS OFFLINE</span></div><div class="sec">WHAT YOU GET</div><div class="grid"><div class="tile">'+IC.tasks+'Tasks & Calendar<span>One list for everything. Never drop a ball.</span></div><div class="tile">'+IC.timer+'Focus Timer<span>25 / 50 modes that protect deep work.</span></div><div class="tile">'+IC.bell+'Smart Coach<span>Gentle check-ins that respect attention.</span></div><div class="tile">'+IC.chart+'Energy Analytics<span>Watch YOUR real energy curve grow.</span></div><div class="tile">'+IC.note+'Notes<span>Capture ideas before they escape.</span></div><div class="tile">'+IC.box+'Offline App<span>Works on a plane. No cloud needed.</span></div></div><div class="sec">A DAY WITH AXIUM</div><div class="steps"><div class="stp"><b>1</b> Morning — plan 3 tasks in 60 seconds<span>Your day, on one screen</span></div><div class="stp"><b>2</b> Midday — focus sessions guard your deep work<span>Coach checks in, never nags</span></div><div class="stp"><b>3</b> Evening — see energy & streak you actually earned<span>Real progress, not fake streaks</span></div></div><div class="priv">🔒 Everything is computed on this device.<span>No cloud · No tracking · No account · Your data stays here</span></div><button class="ins" id="ax65yes" type="button">⬇ Get AXIUM now</button><div class="gd" id="ax65gd">1️⃣ Browser menu (⋮)<br>2️⃣ <b>Add to Home screen / Install app</b><br>3️⃣ Confirm → done! 🎉</div><button class="no" id="ax65no" type="button">Not now</button></div>';
 document.body.appendChild(s);
 b.addEventListener('click',function(){s.classList.add('open');if(window.axSfx)window.axSfx('open');});
 s.addEventListener('click',function(e){if(e.target===s)s.classList.remove('open');});
 s.querySelector('.axClose').addEventListener('click',function(){s.classList.remove('open');});
 s.querySelector('#ax65no').addEventListener('click',function(){s.classList.remove('open');});
 s.querySelector('#ax65yes').addEventListener('click',function(){
  if(window.__axPrompt){window.__axPrompt.prompt();window.__axPrompt=null;s.classList.remove('open');}
  else{s.querySelector('#ax65gd').style.display='block';}
 });
 window.addEventListener('appinstalled',function(){window.__axInstalled=true;b.style.display='none';s.classList.remove('open');});
 function fix(){
  if(window.__axInstalled)return;
  var standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(!standalone&&b.style.display!=='flex')b.style.display='flex';
 }
 setTimeout(fix,2500);setInterval(fix,1000);
}
wait();
})();
/* ===== AXIUM v66: FIX HERO BOX ===== */
(function(){
if(window.__ax66)return;window.__ax66=true;
function fix(){
 var s=document.getElementById('axSheet65');
 if(!s){setTimeout(fix,800);return;}
 var hero=s.querySelector('.hero');
 if(hero&&!hero.dataset.f66){
  hero.dataset.f66='1';
  hero.setAttribute('style','margin:14px 2px 0;text-align:left;background:transparent;height:auto;min-height:0;max-height:none');
  var hh=hero.querySelector('h');
  if(hh){var d=document.createElement('div');d.innerHTML=hh.innerHTML;d.setAttribute('style','color:#eef2f7;font-size:1.02rem;font-weight:900;line-height:1.5');hero.replaceChild(d,hh);}
  var hp=hero.querySelector('p');
  if(hp){hp.setAttribute('style','color:#9aa4b3;font-size:.74rem;line-height:1.8;margin:8px 0 0');}
 }
 var card=s.querySelector('.card');
 if(card){
  Array.prototype.forEach.call(card.children,function(el){
   if(el===card.firstChild)return;
   if(el.offsetHeight>520&&el.className!=='card'){
    el.style.height='auto';el.style.minHeight='0';el.style.background='transparent';
   }
  });
 }
}
fix();setInterval(fix,1500);
})();
/* ===== AXIUM v68: GLOWING BORDER RUNNER ===== */
(function(){
if(window.__ax68)return;window.__ax68=true;
var st=document.createElement('style');
st.textContent='#hero{position:relative}#ax68ring{position:absolute;inset:6px;border-radius:22px;border:1px solid rgba(123,181,255,.18);box-shadow:inset 0 0 26px rgba(43,125,255,.14),0 0 26px rgba(43,125,255,.12);pointer-events:none;z-index:3}#ax68frame{position:absolute;inset:6px;border-radius:22px;pointer-events:none;z-index:4;padding:2px;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}#ax68frame i{position:absolute;inset:-45%;background:conic-gradient(from 0deg,transparent 0 290deg,rgba(123,181,255,.15) 310deg,#7bb5ff 340deg,#00c2d6 352deg,transparent 360deg);animation:ax68spin 5s linear infinite;filter:drop-shadow(0 0 7px #7bb5ff)}#ax68frame i.b{background:conic-gradient(from 180deg,transparent 0 300deg,rgba(0,194,214,.15) 320deg,#00c2d6 345deg,#7bb5ff 355deg,transparent 360deg);animation:ax68spin 7s linear infinite reverse;filter:drop-shadow(0 0 7px #00c2d6)}@keyframes ax68spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion: reduce){#ax68frame i{animation:none}}';
document.head.appendChild(st);
function fix(){
 var hero=document.getElementById('hero');
 if(!hero){setTimeout(fix,800);return;}
 if(document.getElementById('ax68frame'))return;
 var ring=document.createElement('div');ring.id='ax68ring';
 var fr=document.createElement('div');fr.id='ax68frame';fr.innerHTML='<i></i><i class="b"></i>';
 hero.appendChild(ring);hero.appendChild(fr);
}
fix();
})();
/* ===== AXIUM v69: REMOVE OLD HERO FRAME ===== */
(function(){
if(window.__ax69)return;window.__ax69=true;
var st=document.createElement('style');
st.textContent='#hero{border:none!important;outline:none!important}#hero::before,#hero::after{border:none!important;box-shadow:none!important}#hero .hero-frame,#hero .frame,#hero .corners,#hero .edge,#hero .border,#heroFrame{display:none!important}';
document.head.appendChild(st);
function kill(){
 var hero=document.getElementById('hero');
 if(!hero){setTimeout(kill,800);return;}
 var H=hero.offsetHeight,W=hero.offsetWidth;
 Array.prototype.forEach.call(hero.children,function(el){
  if(el.id==='ax68ring'||el.id==='ax68frame'||el.id==='ax67pulse'||el.id==='ax67cta')return;
  var empty=!el.textContent.trim()&&el.childElementCount===0;
  var big=el.offsetHeight>H*0.6&&el.offsetWidth>W*0.85;
  var cs=window.getComputedStyle(el);
  var hasBorder=parseFloat(cs.borderTopWidth)>0||parseFloat(cs.borderLeftWidth)>0;
  if(empty&&big&&hasBorder&&cs.position==='absolute'){el.style.display='none';}
 });
}
kill();setInterval(kill,2000);
})();
/* ===== AXIUM v70: KILL OLD FRAME FOR GOOD ===== */
(function(){
if(window.__ax70)return;window.__ax70=true;
var st=document.createElement('style');
st.textContent='.ax70dead,.ax70dead::before,.ax70dead::after{display:none!important;border:none!important;background:none!important;box-shadow:none!important}#hero::before,#hero::after{border:none!important;background:none!important;box-shadow:none!important}';
document.head.appendChild(st);
function kill(){
 var hero=document.getElementById('hero');
 if(!hero){setTimeout(kill,800);return;}
 var H=hero.offsetHeight,W=hero.offsetWidth;
 Array.prototype.forEach.call(hero.children,function(el){
  if(el.id==='ax68ring'||el.id==='ax68frame'||el.id==='ax67pulse'||el.id==='ax67cta')return;
  if(el.classList.contains('ax70dead'))return;
  var empty=!el.textContent.trim()&&el.childElementCount===0;
  var big=el.offsetHeight>H*0.6&&el.offsetWidth>W*0.85;
  var cs=window.getComputedStyle(el);
  if(empty&&big&&cs.position==='absolute'){el.classList.add('ax70dead');}
 });
}
kill();setInterval(kill,2000);
})();
/* ===== AXIUM v75: NEUTER FLASH BORDER ===== */
(function(){
if(window.__ax75)return;window.__ax75=true;
var st=document.createElement('style');
st.textContent='#flash{border:none!important;box-shadow:none!important}';
document.head.appendChild(st);
})();
/* ===== AXIUM v79: KILL AXE-BLUE LINE ===== */
(function(){
if(window.__ax79)return;window.__ax79=true;
var st=document.createElement('style');
st.textContent='.axe-blue::before{background:none!important}';
document.head.appendChild(st);
})();
/* ===== AXIUM v87: ALIVE PLASMA CORE ===== */
(function(){
if(window.__ax87)return;window.__ax87=true;
var st=document.createElement('style');
st.textContent='.axcore{width:100px;height:100px;margin:0 auto;position:relative;perspective:600px;cursor:pointer;-webkit-tap-highlight-color:transparent}.axcore .cube{position:absolute;inset:20px;transform-style:preserve-3d;animation:ax86spin 9s linear infinite}.axcore .f{position:absolute;inset:0;border:1.5px solid rgba(77,163,255,.85);background:rgba(43,125,255,.07);box-shadow:inset 0 0 14px rgba(77,163,255,.35),0 0 10px rgba(77,163,255,.25)}.axcore .f1{transform:translateZ(30px)}.axcore .f2{transform:rotateY(180deg) translateZ(30px)}.axcore .f3{transform:rotateY(90deg) translateZ(30px)}.axcore .f4{transform:rotateY(-90deg) translateZ(30px)}.axcore .f5{transform:rotateX(90deg) translateZ(30px)}.axcore .f6{transform:rotateX(-90deg) translateZ(30px)}.axcore .core{position:absolute;left:50%;top:50%;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(191,224,255,.95),rgba(77,163,255,.6) 45%,rgba(18,60,122,.95) 80%);box-shadow:0 0 24px rgba(77,163,255,.85);animation:ax86beat 2.4s ease-in-out infinite;z-index:3}.axcore .swirl{position:absolute;inset:2px;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 40%,rgba(191,224,255,.55) 50%,transparent 60% 100%);animation:ax87swirl 3s linear infinite;filter:blur(1px)}.axcore .sonar{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(123,181,255,.7);animation:ax87sonar 2.4s ease-out infinite}.axcore .sonar.s2{animation-delay:1.2s}.axcore .holo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:2px;z-index:4;perspective:200px}.axcore .holo b{color:#eaf6ff;font-size:.82rem;font-weight:900;text-shadow:0 0 10px #7bb5ff,0 0 22px rgba(77,163,255,.8);animation:ax87float 2.8s ease-in-out infinite}.axcore .holo b:nth-child(2){animation-delay:.35s}.axcore .holo::after{content:"";position:absolute;left:-5px;right:-5px;height:2px;background:linear-gradient(90deg,transparent,#bfe0ff,transparent);animation:ax87scan 2.2s linear infinite;opacity:.85}.axcore .ring{position:absolute;inset:8px;border-radius:50%;border:1px solid rgba(0,194,214,.55);box-shadow:0 0 8px rgba(0,194,214,.3)}.axcore .r1{animation:ax86ring 5s linear infinite}.axcore .r2{inset:2px;border-color:rgba(123,181,255,.4);animation:ax86ring 7s linear infinite reverse}.axcore .orb{position:absolute;inset:0;animation:ax86orb 4s linear infinite}.axcore .o2{animation-duration:6s;animation-direction:reverse}.axcore .orb .p{position:absolute;top:-2px;left:50%;width:5px;height:5px;margin-left:-2px;border-radius:50%;background:#7bb5ff;box-shadow:0 0 9px #7bb5ff}.axcore.burst .cube{animation-duration:1.1s}.axcore.burst .core{box-shadow:0 0 46px rgba(123,181,255,1);transform:scale(1.18)}.axcore.blink .core{background:radial-gradient(circle at 35% 30%,#fff,rgba(123,181,255,.7) 50%,rgba(18,60,122,.95) 85%)}@keyframes ax86spin{from{transform:rotateX(-18deg) rotateY(0)}to{transform:rotateX(-18deg) rotateY(360deg)}}@keyframes ax86beat{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}@keyframes ax86ring{from{transform:rotateX(72deg) rotateZ(0)}to{transform:rotateX(72deg) rotateZ(360deg)}}@keyframes ax86orb{from{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes ax87swirl{to{transform:rotate(360deg)}}@keyframes ax87sonar{from{transform:scale(.5);opacity:.9}to{transform:scale(1.9);opacity:0}}@keyframes ax87float{0%,100%{transform:translateY(0) rotateX(0)}50%{transform:translateY(-3px) rotateX(18deg)}}@keyframes ax87scan{from{top:-3px}to{top:100%}}';
document.head.appendChild(st);
var HTML='<div class="axcore" id="ax87core"><div class="cube"><i class="f f1"></i><i class="f f2"></i><i class="f f3"></i><i class="f f4"></i><i class="f f5"></i><i class="f f6"></i></div><div class="ring r1"></div><div class="ring r2"></div><div class="orb o1"><i class="p"></i></div><div class="orb o2"><i class="p"></i></div><div class="core"><i class="swirl"></i><i class="sonar"></i><i class="sonar s2"></i></div><div class="holo"><b>A</b><b>I</b></div></div>';
function fix(){
 if(document.getElementById('ax87core'))return;
 var card=null;
 document.querySelectorAll('.feature h3').forEach(function(h){if(h.textContent.trim()==='On-device Smart Coach')card=h.closest('.feature')||h.parentNode;});
 if(!card)return;
 var old=document.getElementById('ax86core')||card.querySelector('svg');
 if(!old)return;
 old.outerHTML=HTML;
 var c=document.getElementById('ax87core');
 c.addEventListener('click',function(){c.classList.add('burst');setTimeout(function(){c.classList.remove('burst');},900);});
 setInterval(function(){c.classList.add('blink');setTimeout(function(){c.classList.remove('blink');},450);},7000);
}
fix();setInterval(fix,1500);
})();
/* ===== AXIUM v88: RING LINE KILL (RESTORE) ===== */
(function(){
if(window.__ax88)return;window.__ax88=true;
var st=document.createElement('style');
st.textContent='#ax68ring{border:none!important}#glow-border,#glow-border::before,#glow-border::after{display:none!important}.axe-blue::before{background:none!important}#flash{border:none!important;box-shadow:none!important}';
document.head.appendChild(st);
})();
/* ===== AXIUM v101: DIVIDER FLARE CORE ===== */
(function(){
if(window.__ax101)return;window.__ax101=true;
var st=document.createElement('style');
st.textContent='.deco-divider{position:relative;height:2px!important;background:linear-gradient(90deg,transparent,rgba(123,181,255,.7) 20%,rgba(234,246,255,.95) 50%,rgba(123,181,255,.7) 80%,transparent)!important;box-shadow:0 0 12px rgba(123,181,255,.6),0 0 30px rgba(43,125,255,.35)!important;animation:ax100pulse 2.6s ease-in-out infinite}.deco-divider *{display:none!important}.deco-divider::before{content:"";position:absolute;left:50%;top:50%;width:120px;height:14px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse closest-side,rgba(255,255,255,.95),rgba(123,181,255,.55) 45%,transparent 75%);filter:blur(1px);box-shadow:0 0 24px rgba(123,181,255,.8);animation:ax101flare 2.6s ease-in-out infinite}.deco-divider::after{content:"";position:absolute;left:50%;top:50%;width:26px;height:4px;transform:translate(-50%,-50%);border-radius:999px;background:#fff;box-shadow:0 0 10px #fff,0 0 26px rgba(123,181,255,.9)}@keyframes ax100pulse{0%,100%{opacity:.85}50%{opacity:1}}@keyframes ax101flare{0%,100%{opacity:.75;transform:translate(-50%,-50%) scaleX(1)}50%{opacity:1;transform:translate(-50%,-50%) scaleX(1.25)}}';
document.head.appendChild(st);
})();
/* ===== AXIUM v102: AI TRANSPARENCY CARD ===== */
(function(){
if(window.__ax102)return;window.__ax102=true;
var st=document.createElement('style');
st.textContent='.ax102card{display:flex;gap:14px;align-items:flex-start;max-width:520px;margin:18px auto 6px;padding:16px 18px;border-radius:18px;border:1px solid rgba(0,194,214,.35);background:rgba(13,20,34,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06);animation:ax102in .7s cubic-bezier(.22,1,.36,1) both,ax102glow 3.2s 1s ease-in-out infinite}.ax102card .sh{flex:none;width:44px;height:44px;display:flex;align-items:center;justify-content:center}.ax102card .sh svg{width:34px;height:34px;filter:drop-shadow(0 0 10px rgba(0,194,214,.55))}.ax102card .tx{display:flex;flex-direction:column;gap:4px}.ax102card .tx b{color:#eaf6ff;font-size:.92rem;font-weight:800;line-height:1.5}.ax102card .tx span{color:#9fb6d4;font-size:.8rem;font-weight:600;line-height:1.5}@keyframes ax102in{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}@keyframes ax102glow{0%,100%{box-shadow:0 10px 30px rgba(0,0,0,.35),0 0 0 0 rgba(0,194,214,0)}50%{box-shadow:0 10px 30px rgba(0,0,0,.35),0 0 22px 2px rgba(0,194,214,.25)}}';
document.head.appendChild(st);
var SHIELD='<svg viewBox="0 0 24 24" fill="none" stroke="#7ee6f2" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5 L19.5 6 V12 C19.5 16.8 16.3 20.2 12 21.8 C7.7 20.2 4.5 16.8 4.5 12 V6 Z"/><rect x="9.4" y="11.6" width="5.2" height="4.4" rx="1.2"/><path d="M10.6 11.6v-1.2a1.4 1.4 0 0 1 2.8 0v1.2"/></svg>';
function fix(){
 var btn=document.getElementById('enter-dashboard');
 if(!btn){setTimeout(fix,800);return;}
 if(document.getElementById('ax102card'))return;
 var card=document.createElement('div');
 card.id='ax102card';card.className='ax102card';
 card.innerHTML='<span class="sh">'+SHIELD+'</span><div class="tx"><b>AXIUM AI runs 100% on your device.</b><span>No cloud. No accounts.</span><span>No data leaves your browser.</span></div>';
 btn.parentNode.insertBefore(card,btn);
}
fix();
})();
/* ===== AXIUM v106: PREMIUM SUPPORT BUTTON ===== */
(function(){
if(window.__ax106)return;window.__ax106=true;
var st=document.createElement('style');
st.textContent='.ax104 .ml,.ax105 .ml{position:relative;display:inline-flex;align-items:center;gap:7px;padding:9px 16px;border-radius:12px;border:none;background:linear-gradient(135deg,#00c2d6,#2b7dff);color:#fff;font-size:.7rem;font-weight:800;letter-spacing:.5px;text-decoration:none;box-shadow:0 6px 18px rgba(0,194,214,.35),inset 0 1px 0 rgba(255,255,255,.25);overflow:hidden;transition:transform .2s,box-shadow .2s}.ax104 .ml::after,.ax105 .ml::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:ax106shine 3.2s ease-in-out infinite}.ax104 .ml:active,.ax105 .ml:active{transform:scale(.95);box-shadow:0 3px 10px rgba(0,194,214,.3)}@keyframes ax106shine{0%{left:-60%}55%{left:120%}100%{left:120%}}';
document.head.appendChild(st);
var MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/></svg>';
function fix(){
 var ml=document.querySelector('.ax104 .ml')||document.querySelector('.ax105 .ml');
 if(!ml){setTimeout(fix,900);return;}
 if(ml.dataset.v106)return;
 ml.dataset.v106='1';
 ml.innerHTML=MAIL+'Support';
}
fix();
})();
/* ===== AXIUM v107: BRAND VOICE RUNTIME ===== */
(function(){
if(window.__ax107)return;window.__ax107=true;
function setMeta(sel,txt){var m=document.querySelector(sel);if(m)m.setAttribute('content',txt);}
document.title='AXIUM — Grow with AXIUM. Private productivity, 100% on-device';
setMeta('meta[name="description"]','Grow with AXIUM — the private productivity app that runs 100% on your device. Tasks, focus, smart coach. Build your future, no cloud, no trackers.');
setMeta('meta[property="og:title"]','Grow with AXIUM — Private productivity, 100% on-device');
setMeta('meta[property="og:description"]','Grow with AXIUM. Build your future with private productivity that never leaves your device.');
function fix(){
 var ws=document.querySelector('.welcome-subtitle');
 if(ws)ws.textContent='Grow with AXIUM';
 var eb=document.querySelector('.eyebrow-badge');
 if(eb)eb.innerHTML='<span class="badge-dot"></span>GROW WITH AXIUM · BUILD YOUR FUTURE';
 var ds=document.querySelectorAll('#hero .hero-desc');
 if(ds.length>=4){
  ds[3].remove();
  ds=document.querySelectorAll('#hero .hero-desc');
  ds[0].textContent='Grow with AXIUM — the private productivity platform that helps you build your future, one focused day at a time.';
  ds[1].textContent='Tasks, focus timer, smart coach and real energy analytics — all running 100% on your device. No account, no cloud, no trackers.';
  ds[2].textContent='Built independently by Farmande. No investors, no ads — just honest software that grows with you.';
 }
 var fp=document.querySelectorAll('.feature p');
 if(fp[0])fp[0].textContent='Smart insights that grow with you — computed on your device, never uploaded anywhere.';
}
fix();setInterval(fix,1500);
})();
/* ===== AXIUM v108: MAKER BAR RESTORE ===== */
(function(){
if(window.__ax108)return;window.__ax108=true;
var NAME='Farmande';
var EMAIL='farmande.chmosh@gmail.com';
var st=document.createElement('style');
st.textContent='.ax108{max-width:520px;margin:14px auto 4px;padding:10px 12px;border-radius:16px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);display:flex;align-items:center;gap:10px;animation:ax102in .6s cubic-bezier(.22,1,.36,1) both}.ax108 .av{width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,#2b7dff,#00c2d6);color:#fff;font-weight:900;font-size:.8rem;display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 4px 12px rgba(43,125,255,.35)}.ax108 .t1{flex:1;min-width:0;color:#8a94a3;font-size:.68rem;line-height:1.5}.ax108 .t1 b{color:#cfe0ff;font-weight:800}.ax108 .ml{position:relative;display:inline-flex;align-items:center;gap:7px;padding:9px 16px;border-radius:12px;border:none;background:linear-gradient(135deg,#00c2d6,#2b7dff);color:#fff;font-size:.7rem;font-weight:800;letter-spacing:.5px;text-decoration:none;box-shadow:0 6px 18px rgba(0,194,214,.35),inset 0 1px 0 rgba(255,255,255,.25);overflow:hidden;transition:transform .2s,box-shadow .2s}.ax108 .ml svg{width:13px;height:13px}.ax108 .ml::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:ax108shine 3.2s ease-in-out infinite}.ax108 .ml:active{transform:scale(.95)}@keyframes ax108shine{0%{left:-60%}55%{left:120%}100%{left:120%}}';
document.head.appendChild(st);
var MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/></svg>';
function fix(){
 var btn=document.getElementById('enter-dashboard');
 if(!btn){setTimeout(fix,800);return;}
 var old1=document.getElementById('ax104bar'),old2=document.getElementById('ax105bar');
 if(old1)old1.remove();if(old2)old2.remove();
 if(document.getElementById('ax108bar'))return;
 var bar=document.createElement('div');
 bar.id='ax108bar';bar.className='ax108';
 bar.innerHTML='<span class="av">F</span>'
  +'<span class="t1"><b>'+NAME+'</b> — creator & developer of AXIUM. Independent, privacy-first, no trackers.</span>'
  +'<a class="ml" href="mailto:'+EMAIL+'">'+MAIL+'Support</a>';
 btn.parentNode.insertBefore(bar,btn.nextSibling);
}
fix();
})();
/* ===== AXIUM v109: SCHEMA.ORG IDENTITY ===== */
(function(){
if(window.__ax109)return;window.__ax109=true;
if(document.querySelector('script[type="application/ld+json"][data-axschema]'))return;
var s=document.createElement('script');
s.type='application/ld+json';
s.setAttribute('data-axschema','1');
s.textContent=JSON.stringify({
 "@context":"https://schema.org",
 "@type":"SoftwareApplication",
 "name":"AXIUM",
 "applicationCategory":"ProductivityApplication",
 "operatingSystem":"Web",
 "description":"The private productivity app that runs 100% on your device. Tasks, focus timer, smart coach and real energy analytics — no account, no cloud, no trackers.",
 "url":"https://farmandechmosh-creator.github.io/AXIUM-/",
 "author":{
  "@type":"Person",
  "name":"Farmande",
  "email":"farmande.chmosh@gmail.com"
 },
 "offers":{
  "@type":"Offer",
  "price":"0",
  "priceCurrency":"USD"
 },
 "featureList":[
  "100% on-device privacy",
  "Task manager with priorities",
  "Focus timer with streak tracking",
  "Calendar and notes",
  "Rule-based smart coach"
 ],
 "screenshot":"https://farmandechmosh-creator.github.io/AXIUM-/og.png",
 "inLanguage":["en"]
});
document.head.appendChild(s);
})();
/* ===== AXIUM v110: TRUST FOOTER LINKS ===== */
(function(){
if(window.__ax110)return;window.__ax110=true;
var st=document.createElement('style');
st.textContent='.ax110-footer{max-width:700px;margin:60px auto 30px;padding:24px;border-radius:16px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.02);text-align:center;animation:ax102in .6s cubic-bezier(.22,1,.36,1) both}.ax110-footer .links{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-bottom:12px}.ax110-footer a{color:#7ee6f2;text-decoration:none;font-size:.85rem;font-weight:600;padding:6px 12px;border-radius:8px;background:rgba(0,194,214,.08);border:1px solid rgba(0,194,214,.2);transition:background .2s,border-color .2s}.ax110-footer a:hover{background:rgba(0,194,214,.15);border-color:rgba(0,194,214,.4)}.ax110-footer .copy{color:#5a6577;font-size:.72rem;margin-top:8px}';
document.head.appendChild(st);
function fix(){
 if(document.getElementById('ax110footer'))return;
 var footer=document.createElement('div');
 footer.id='ax110footer';
 footer.className='ax110-footer';
 footer.innerHTML='<div class="links">'
  +'<a href="faq.html">FAQ</a>'
  +'<a href="privacy.html">Privacy</a>'
  +'<a href="terms.html">Terms</a>'
  +'</div>'
  +'<div class="copy">© 2026 Farmande · Built independently · No investors, no ads</div>';
 document.body.appendChild(footer);
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fix);}else{fix();}
})();
/* ===== AXIUM v111: FOOTER BREATHING ROOM ===== */
(function(){
if(window.__ax111)return;window.__ax111=true;
var st=document.createElement('style');
st.textContent='.ax110-footer{margin-bottom:120px}';
document.head.appendChild(st);
})();
/* ===== AXIUM v112: EXPORT / IMPORT BACKUP ===== */
(function(){
if(window.__ax112)return;window.__ax112=true;
var st=document.createElement('style');
st.textContent='.ax112-row{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:14px;flex-wrap:wrap}.ax112-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;border:1px solid rgba(126,230,242,.25);background:rgba(0,194,214,.06);color:#7ee6f2;font-size:.75rem;font-weight:700;cursor:pointer;transition:background .2s}.ax112-btn:active{transform:scale(.96)}.ax112-note{color:#5a6577;font-size:.68rem;margin-top:8px;text-align:center}';
document.head.appendChild(st);
function doExport(){
 var out={app:'AXIUM',exportedAt:new Date().toISOString(),data:{}};
 for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);out.data[k]=localStorage.getItem(k);}
 var blob=new Blob([JSON.stringify(out,null,2)],{type:'application/json'});
 var a=document.createElement('a');
 a.href=URL.createObjectURL(blob);
 a.download='axium-backup-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
}
function doImport(file){
 var r=new FileReader();
 r.onload=function(){
  try{
   var obj=JSON.parse(r.result);
   if(!obj||typeof obj!=='object'||!obj.data){alert('This file is not a valid AXIUM backup.');return;}
   var n=Object.keys(obj.data).length;
   if(!confirm('Import '+n+' items? This will REPLACE current AXIUM data on this device.'))return;
   for(var k in obj.data){localStorage.setItem(k,obj.data[k]);}
   alert('Backup restored. AXIUM will reload now.');
   location.reload();
  }catch(e){alert('Could not read this file: '+e.message);}
 };
 r.readAsText(file);
}
function fix(){
 var f=document.getElementById('ax110footer');
 if(!f){setTimeout(fix,800);return;}
 if(document.getElementById('ax112row'))return;
 var row=document.createElement('div');
 row.id='ax112row';row.className='ax112-row';
 row.innerHTML='<button class="ax112-btn" id="ax112exp">⬇ Export backup</button><button class="ax112-btn" id="ax112imp">⬆ Import backup</button><input type="file" id="ax112file" accept=".json,application/json" style="display:none">';
 var note=document.createElement('div');
 note.className='ax112-note';
 note.textContent='Your backup file stays on your device — we never see it.';
 f.appendChild(row);f.appendChild(note);
 document.getElementById('ax112exp').onclick=doExport;
 var fi=document.getElementById('ax112file');
 document.getElementById('ax112imp').onclick=function(){fi.click();};
 fi.onchange=function(){if(fi.files&&fi.files[0])doImport(fi.files[0]);fi.value='';};
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fix);}else{fix();}
})();
/* ===== AXIUM v113: LANDING-ONLY CHROME ===== */
(function(){
if(window.__ax113)return;window.__ax113=true;
function vis(el){return el && (el.offsetParent!==null || el.getClientRects().length>0);}
function tick(){
 var land=vis(document.getElementById('enter-dashboard'));
 var f=document.getElementById('ax110footer');
 if(f)f.style.display=land?'':'none';
 var pill=document.getElementById('heroAbout');
 if(pill)pill.style.display=land?'':'none';
}
tick();setInterval(tick,700);
})();
/* ===== AXIUM v115: ERROR SPY ===== */
(function(){
if(window.__ax115)return;window.__ax115=true;
function show(msg){
 var t=document.createElement('div');
 t.textContent=msg;
 t.style.cssText='position:fixed;left:8px;right:8px;bottom:100px;z-index:999999;background:#3a1017;color:#ffb4c0;border:1px solid #ff5d73;border-radius:10px;padding:10px 12px;font-size:11px;font-family:monospace;white-space:pre-wrap;pointer-events:none';
 document.body.appendChild(t);
 setTimeout(function(){t.remove();},7000);
}
window.addEventListener('error',function(e){
 show('JS ERROR: '+e.message+'\nfile: '+(e.filename||'').split('/').pop()+' line: '+e.lineno);
},true);
window.addEventListener('unhandledrejection',function(e){
 show('PROMISE ERROR: '+(e.reason&&e.reason.message?e.reason.message:e.reason));
},true);
show('ERROR SPY ACTIVE ✅');
})();
/* ===== AXIUM v120: COLLAPSE LANDING GAP IN DASHBOARD ===== */
(function(){
if(window.__ax120)return;window.__ax120=true;
function tick(){
 var d=document.getElementById('dashboard');
 var hero=document.getElementById('hero');
 if(!d||!hero)return;
 var on=d.classList.contains('active');
 if(on){hero.style.display='none';}
 else{if(hero.style.display==='none')hero.style.display='';}
}
tick();setInterval(tick,700);
})();
/* ===== AXIUM v130: PRICING LINK IN FOOTER ===== */
(function(){
if(window.__ax130)return;window.__ax130=true;
function fix(){
 var l=document.querySelector('.ax110-footer .links');
 if(!l){setTimeout(fix,800);return;}
 if(l.querySelector('a[href="pricing.html"]'))return;
 var a=document.createElement('a');
 a.href='pricing.html';a.textContent='Pricing';
 l.insertBefore(a,l.firstChild);
}
fix();
})();
/* ===== AXIUM v131: STANDARD TOP NAV ===== */
(function(){
if(window.__ax131)return;window.__ax131=true;
var st=document.createElement('style');
st.textContent='.ax131{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:99990;display:flex;gap:6px;align-items:center;padding:8px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(10,14,26,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 8px 24px rgba(0,0,0,.45);max-width:calc(100vw - 20px);overflow-x:auto;scrollbar-width:none;animation:ax131in .7s cubic-bezier(.22,1,.36,1) both}.ax131::-webkit-scrollbar{display:none}.ax131 a{flex:none;padding:7px 12px;border-radius:999px;color:#9fb6d4;font-size:.68rem;font-weight:800;letter-spacing:.4px;text-decoration:none;border:1px solid transparent;transition:.2s}.ax131 a:active{color:#eaf6ff;background:rgba(43,125,255,.12);border-color:rgba(43,125,255,.35)}.ax131 .logo{color:#7bb5ff;font-weight:900;letter-spacing:2px;font-size:.72rem;padding:7px 10px}@keyframes ax131in{from{opacity:0;transform:translate(-50%,-16px)}to{opacity:1;transform:translate(-50%,0)}}';
document.head.appendChild(st);
function build(){
 if(document.getElementById('ax131nav'))return;
 var n=document.createElement('nav');
 n.id='ax131nav';n.className='ax131';
 n.setAttribute('aria-label','Main');
 n.innerHTML='<span class="logo">AXIUM</span>'
  +'<a href="#" id="ax131feat">Features</a>'
  +'<a href="pricing.html">Pricing</a>'
  +'<a href="faq.html">FAQ</a>'
  +'<a href="about.html">About</a>'
  +'<a href="mailto:farmande.chmosh@gmail.com">Contact</a>';
 document.body.appendChild(n);
 n.querySelector('#ax131feat').addEventListener('click',function(e){
  e.preventDefault();
  var f=document.querySelector('.feature')||document.getElementById('enter-dashboard');
  if(f)f.scrollIntoView({behavior:'smooth',block:'center'});
 });
}
function vis(el){return el&&(el.offsetParent!==null||el.getClientRects().length>0);}
function tick(){
 var n=document.getElementById('ax131nav');
 var land=vis(document.getElementById('enter-dashboard'));
 if(land&&!n)build();
 if(n)n.style.display=land?'flex':'none';
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',tick);}else{tick();}
setInterval(tick,700);
})();
/* ===== AXIUM v134: SCROLL-AWARE NAV ===== */
(function(){
if(window.__ax134)return;window.__ax134=true;
function kill(){
var a=document.getElementById('ax131nav');
var b=document.getElementById('ax132nav');
if(a&&a.dataset.ax134!=='decoy')a.remove();
if(b)b.remove();
}
function decoy(){
if(document.getElementById('ax131nav'))return;
var d=document.createElement('div');
d.id='ax131nav';
d.dataset.ax134='decoy';
d.style.cssText='position:fixed;top:-9999px;width:0;height:0;opacity:0;overflow:hidden;pointer-events:none';
document.body.appendChild(d);
}
function mk(n,txt,href,id){
var a=document.createElement('a');
a.textContent=txt;
if(href)a.href=href;
if(id)a.id=id;
a.style.cssText='flex:none;padding:6px 10px;border-radius:999px;color:#9fb6d4;font-size:.66rem;font-weight:800;text-decoration:none;white-space:nowrap';
n.appendChild(a);
}
function build(){
if(document.getElementById('ax134nav'))return;
var n=document.createElement('nav');
n.id='ax134nav';
n.setAttribute('aria-label','Main');
var s=n.style;
s.position='fixed';
s.top='10px';
s.left='50%';
s.display='flex';
s.alignItems='center';
s.flexWrap='nowrap';
s.gap='4px';
s.height='46px';
s.padding='6px 10px';
s.borderRadius='999px';
s.background='rgba(10,14,26,.82)';
s.border='1px solid rgba(255,255,255,.14)';
s.backdropFilter='blur(12px)';
s.webkitBackdropFilter='blur(12px)';
s.boxShadow='0 8px 24px rgba(0,0,0,.45)';
s.maxWidth='calc(100vw - 16px)';
s.overflowX='auto';
s.zIndex='99995';
s.opacity='0';
s.pointerEvents='none';
s.transform='translate(-50%,-80px)';
s.transition='transform .45s cubic-bezier(.22,1,.36,1), opacity .3s';
var logo=document.createElement('span');
logo.textContent='AXIUM';
logo.style.cssText='flex:none;color:#7bb5ff;font-weight:900;letter-spacing:2px;font-size:.7rem;padding:6px 8px;white-space:nowrap';
n.appendChild(logo);
mk(n,'Features',null,'ax134feat');
mk(n,'Pricing','pricing.html');
mk(n,'FAQ','faq.html');
mk(n,'About','about.html');
mk(n,'Contact','mailto:farmande.chmosh@gmail.com');
document.body.appendChild(n);
var f=document.getElementById('ax134feat');
if(f)f.addEventListener('click',function(e){
e.preventDefault();
var t=document.querySelector('.feature');
if(t)t.scrollIntoView({behavior:'smooth',block:'center'});
});
}
function vis(el){
return el&&(el.offsetParent!==null||el.getClientRects().length>0);
}
function tick(){
var land=vis(document.getElementById('enter-dashboard'));
var n=document.getElementById('ax134nav');
var pill=document.getElementById('heroAbout');
if(!land){
if(n){n.style.opacity='0';n.style.pointerEvents='none';}
return;
}
kill();decoy();build();
n=document.getElementById('ax134nav');
if(!n)return;
var y=window.scrollY||0;
if(y>260){
n.style.opacity='1';
n.style.pointerEvents='auto';
n.style.transform='translate(-50%,0)';
if(pill)pill.style.top='66px';
}else{
n.style.opacity='0';
n.style.pointerEvents='none';
n.style.transform='translate(-50%,-80px)';
if(pill)pill.style.top='';
}
}
tick();
setInterval(tick,500);
window.addEventListener('scroll',function(){tick();},{passive:true});
})();
