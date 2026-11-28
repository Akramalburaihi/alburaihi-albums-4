/* albOffersStickyKeep: شريط «مزامنة جميع البطاقات» ثابت تحت الهيدر عند السكرول + تثبيت مكان البطاقة في الموبايل عند أزرار السرير والوجبات */
try{(function(){if(!/^\/offers\/?$/.test(location.pathname))return;
var R=document.documentElement;var st=document.createElement('style');st.textContent='.of-list>.of-sync{position:sticky!important;top:var(--albSyncTop,0px)!important;z-index:40!important;transition:top .2s ease}';document.head.appendChild(st);
function hb(){var hs=document.querySelectorAll('header');var m=0;for(var i=0;i<hs.length;i++){var h=hs[i],cs=getComputedStyle(h);if(cs.position!=='fixed'&&cs.position!=='sticky')continue;if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.1)continue;var r=h.getBoundingClientRect();if(r.top>1||r.bottom<=0)continue;if(r.bottom>m)m=r.bottom;var ds=h.querySelectorAll('*');for(var j=0;j<ds.length;j++){var d=ds[j];if(!d.offsetWidth&&!d.offsetHeight)continue;var q=d.getBoundingClientRect();if(q.bottom>m&&q.bottom<320&&q.top<r.bottom+40&&q.width>innerWidth*0.3){var dc=getComputedStyle(d);if(dc.visibility!=='hidden'&&+dc.opacity>0.1)m=q.bottom}}}return m?Math.round(m)+8:0}
var raf=0,last=-1;function upd(){raf=0;var v=hb();if(v!==last){last=v;R.style.setProperty('--albSyncTop',v+'px')}}
window.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd)},{passive:true});window.addEventListener('resize',upd);setInterval(upd,400);upd();
var TOG='.of-bed-open,.of-meal-toggle';var NOKEEP='.of-gallery-open,.of-inc-details,.of-rcmp,.of-poadd';
document.addEventListener('click',function(e){if(innerWidth>900)return;var c=e.target.closest&&e.target.closest('.of-card');if(!c)return;var b=e.target.closest('button,[role=button],label,input,.of-tap');if(!b||b.closest(NOKEEP))return;
var cards=[].slice.call(document.querySelectorAll('.of-card')),i=cards.indexOf(c);if(i<0)return;var top0=c.getBoundingClientRect().top;
var onT=[].slice.call(c.querySelectorAll(TOG+'.on')).map(function(x){return x.className.split(' ')[0]});var isTog=!!b.closest(TOG),isClose=/close|×/.test((b.className||'')+(b.textContent||'').trim().slice(0,2));
function fix(){var n=document.querySelectorAll('.of-card')[i];if(!n)return;if(!isTog&&!isClose)onT.forEach(function(k){var t=n.querySelector('.'+k);if(t&&!t.classList.contains('on'))t.click()});var d=n.getBoundingClientRect().top-top0;if(Math.abs(d)>2)window.scrollBy(0,d)}
[30,120,300,600].forEach(function(ms){setTimeout(fix,ms)})},true);
})();}catch(e){console.error("[alb] albOffersStickyKeep",e)}
