/* albOffersStickyKeep: شريط «مزامنة جميع البطاقات» ثابت تحت الهيدر عند السكرول + تثبيت مكان البطاقة في الموبايل عند أزرار السرير والوجبات */
try{(function(){if(!/^\/offers\/?$/.test(location.pathname))return;
var R=document.documentElement;var st=document.createElement('style');st.textContent='.of-list>.of-sync{position:sticky!important;top:var(--albSyncTop,0px)!important;z-index:40!important;transition:top .2s ease}';document.head.appendChild(st);
var CAND=[],ct=0;function cands(){var now=Date.now();if(now-ct<1500&&CAND.length)return CAND;ct=now;CAND=[].slice.call(document.querySelectorAll('header,body>*,#wrapwrap>*,#wrapwrap>header *')).filter(function(e){if(e.closest('.of-sync,#of-gallery-modal,#albAlbumEnd'))return false;var c=getComputedStyle(e);return c.position==='fixed'||c.position==='sticky'});return CAND}
function hb(){var C=cands(),m=0,miss=0;var xs=[innerWidth*0.5,innerWidth*0.2,innerWidth*0.8];for(var y=1;y<320;y+=4){var hit=false;for(var k=0;k<xs.length&&!hit;k++){var els=document.elementsFromPoint(xs[k],y);for(var i=0;i<els.length&&!hit;i++){var el=els[i];if(el.closest('.of-sync'))continue;for(var j=0;j<C.length;j++){if(C[j].contains(el)){var r=C[j].getBoundingClientRect();if(r.top<=y&&r.height<360){hit=true}break}}}}if(hit){m=y+3;miss=0}else if(++miss>6&&m)break}return m?Math.round(m)+8:0}
var raf=0,last=-1;function upd(){raf=0;var v=hb();if(v!==last){last=v;R.style.setProperty('--albSyncTop',v+'px')}}
window.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd)},{passive:true});window.addEventListener('resize',upd);setInterval(upd,400);upd();
var TOG='.of-bed-open,.of-meal-toggle';var NOKEEP='.of-gallery-open,.of-inc-details,.of-rcmp,.of-poadd';
document.addEventListener('click',function(e){if(innerWidth>900)return;var c=e.target.closest&&e.target.closest('.of-card');if(!c)return;var b=e.target.closest('button,[role=button],label,input,.of-tap');if(!b||b.closest(NOKEEP))return;
var cards=[].slice.call(document.querySelectorAll('.of-card')),i=cards.indexOf(c);if(i<0)return;var top0=c.getBoundingClientRect().top;
var onT=[].slice.call(c.querySelectorAll(TOG+'.on')).map(function(x){return x.className.split(' ')[0]});var isTog=!!b.closest(TOG),isClose=/close|×/.test((b.className||'')+(b.textContent||'').trim().slice(0,2));
function fix(){var n=document.querySelectorAll('.of-card')[i];if(!n)return;if(!isTog&&!isClose)onT.forEach(function(k){var t=n.querySelector('.'+k);if(t&&!t.classList.contains('on'))t.click()});var d=n.getBoundingClientRect().top-top0;if(Math.abs(d)>2)window.scrollBy(0,d)}
[30,120,300,600].forEach(function(ms){setTimeout(fix,ms)})},true);
})();}catch(e){console.error("[alb] albOffersStickyKeep",e)}
