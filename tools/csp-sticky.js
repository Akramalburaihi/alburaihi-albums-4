/* albCspSticky: تثبيت شريط فلتر المصحات تحت الهيدر عند السكرول مثل akram.cz (كمبيوتر/تابلت/موبايل) + لسان إظهار/إخفاء */
try{(function(){
var st=document.createElement('style');st.textContent=
'html body .csp-embed .csp-filter{position:sticky!important;top:var(--csp-top,88px);z-index:40;padding:10px 12px;margin:0 auto;max-width:1040px;border-radius:22px;transition:background .25s,box-shadow .25s,opacity .25s,transform .25s}'
+'.csp-embed .csp-filter.is-stuck{background:rgba(24,20,18,.72);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2);box-shadow:0 14px 34px -22px rgba(0,0,0,.6)}'
+'html.alb-light .csp-embed .csp-filter.is-stuck{background:rgba(250,250,249,.62);box-shadow:0 14px 34px -22px rgba(58,38,34,.35)}html.alb-light body .csp-embed .csp-filter.is-stuck button:not(.on){background:rgba(255,255,255,.82)!important}'
+'html body.csp-hid .csp-embed .csp-filter{opacity:0;pointer-events:none;transform:translateY(-16px)}'
+'html[dir="rtl"] body .csp-embed .csp-filter.csp-tabbed{border-bottom-right-radius:0!important}html[dir="ltr"] body .csp-embed .csp-filter.csp-tabbed{border-bottom-left-radius:0!important}'
+'@media(max-width:1024px){html body .csp-embed .csp-filter{top:var(--csp-top,72px)!important;padding:8px 10px;width:auto!important;max-width:none!important;margin-left:0!important;margin-right:0!important;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px}html body .csp-embed .csp-filter button{aspect-ratio:auto;height:100px;max-width:128px;margin:0 auto;width:100%;padding:8px 4px;gap:6px;font-size:.7rem;line-height:1.3;border-radius:14px;overflow-wrap:anywhere}html body .csp-embed .csp-filter button svg{width:22px;height:22px}}'
+'@media(max-width:760px){html body .csp-embed .csp-filter{padding:8px;border-radius:0;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:stretch;grid-auto-rows:1fr}html body .csp-embed .csp-filter button{aspect-ratio:auto!important;height:100%!important;min-height:92px;max-width:none;margin:0;font-size:.74rem;line-height:1.35;padding:8px 4px;border-radius:14px;gap:5px;overflow-wrap:anywhere;justify-content:center;box-sizing:border-box;min-width:0}html body .csp-embed .csp-filter button svg{width:20px;height:20px}.csp-embed .csp-filter.is-stuck{border-radius:0;background:rgba(24,20,18,.82)}html.alb-light .csp-embed .csp-filter.is-stuck{background:rgba(250,250,249,.78)}}'
+'@media(max-width:600px),(max-height:500px) and (orientation:landscape){html body .csp-embed .csp-filter{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-height:500px) and (orientation:landscape){html body .csp-embed .csp-filter{grid-template-columns:repeat(8,minmax(0,1fr))}}'
+'.csp-fab{display:none;position:fixed;left:0;z-index:70;width:56px;height:30px;border-radius:0 0 14px 14px;border:1px solid rgba(255,255,255,.14);border-top:0!important;background:rgba(24,20,18,.72);-webkit-backdrop-filter:blur(12px) saturate(1.4);backdrop-filter:blur(12px) saturate(1.4);color:#C99A63;box-shadow:0 12px 18px -12px rgba(0,0,0,.5);align-items:center;justify-content:center;cursor:pointer;padding:0;margin-top:-1px}'
+'html.alb-light .csp-fab{border-color:rgba(226,226,222,.6);box-shadow:0 12px 18px -12px rgba(58,38,34,.35)}.csp-fab svg{transition:transform .25s;display:block}.csp-fab:not(.open) svg{transform:rotate(180deg)}html body.csp-stuck .csp-fab{display:flex}';
document.head.appendChild(st);
var sm=window.matchMedia('(max-width:600px),(max-height:500px) and (orientation:landscape)');
function navH(){var hs=document.querySelectorAll('header'),m=0;for(var i=0;i<hs.length;i++){var h=hs[i],cs=getComputedStyle(h);if(cs.position!=='fixed'&&cs.position!=='sticky')continue;if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.1)continue;var r=h.getBoundingClientRect();if(r.top>1||r.bottom<=0)continue;var xs=[innerWidth*0.5,innerWidth*0.15],y,k,mm=r.bottom;for(y=Math.round(r.bottom);y<Math.min(r.bottom+80,320);y+=4){var hit=false;for(k=0;k<xs.length&&!hit;k++){var el=document.elementFromPoint(xs[k],y);if(el&&h.contains(el))hit=true}if(hit)mm=y+4;else break}if(mm>m)m=mm}return Math.round(m)}
function init(){var f=document.querySelector('.csp-embed .csp-filter');if(!f||f.__albcsp)return;f.__albcsp=1;
 var s=document.createElement('div');s.style.cssText='height:1px;margin-top:-1px;pointer-events:none';f.parentNode.insertBefore(s,f);
 var fab=document.createElement('button');fab.type='button';fab.className='csp-fab';fab.setAttribute('aria-label','إظهار / إخفاء التصنيفات');
 fab.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';document.body.appendChild(fab);
 var hid=false,manual=false,auto=false,wasStuck=false,autoDone=false;try{autoDone=sessionStorage.getItem('alb-csp-auto')==='1'}catch(e){}
 var nhC=0,nhT=0;function nh(){var t=Date.now();if(t-nhT>60){nhC=navH();nhT=t}return nhC}
 function update(){var n=nh();f.style.setProperty('--csp-top',n+'px');
  var cs=getComputedStyle(f),top=parseFloat(cs.top)||0;f.classList.toggle('is-stuck',s.getBoundingClientRect().top<top-2);
  var g=document.querySelector('.csp-embed .csp-grid');var gr=g?g.getBoundingClientRect():null;var atHome=gr?(wasStuck?gr.top>n+44:gr.top>=n+4):true;var stuck=gr?(!atHome&&gr.bottom>n+f.offsetHeight+60):false;
  if(atHome&&!hid){manual=false;auto=false}
  else if(!atHome&&sm.matches&&!manual&&!auto&&!autoDone){var c1=g?g.querySelector('.csp-card'):null;var ac=c1?(c1.querySelector('.csp-actions')||c1.querySelector('.popupButtons')):null;if(ac&&ac.getBoundingClientRect().top<n+f.offsetHeight){hid=true;auto=true;autoDone=true;try{sessionStorage.setItem('alb-csp-auto','1')}catch(e){}}}
  wasStuck=stuck;document.body.classList.toggle('csp-stuck',stuck);document.body.classList.toggle('csp-hid',hid&&stuck);fab.classList.toggle('open',!hid);
  var fr=f.getBoundingClientRect();fab.style.top=(hid?n:fr.bottom)+'px';var rtl=document.documentElement.dir!=='ltr';fab.style.left=(rtl?(fr.right-fab.offsetWidth):fr.left)+'px';f.classList.toggle('csp-tabbed',stuck&&!hid);
  var fcs=getComputedStyle(f);if(stuck){fab.style.background=fcs.backgroundColor}}
 fab.addEventListener('click',function(){hid=!hid;manual=true;try{sessionStorage.setItem('alb-csp-hid',hid?'1':'0')}catch(e){}update();setTimeout(update,280);setTimeout(update,400)});
 try{var sv=sessionStorage.getItem('alb-csp-hid');if(sv==='1'){hid=true;manual=true}else if(sv==='0'){manual=true}}catch(e){}
 window.addEventListener('scroll',function(){update();requestAnimationFrame(update)},{passive:true});window.addEventListener('resize',function(){nhT=0;update()});if(sm.addEventListener)sm.addEventListener('change',update);
 setInterval(function(){nhT=0;update()},500);setTimeout(update,300);window.addEventListener('load',update)}
var tries=0;(function go(){if(document.querySelector('.csp-embed .csp-filter'))init();else if(++tries<40)setTimeout(go,250)})();
})();}catch(e){console.error("[alb] albCspSticky",e)}
