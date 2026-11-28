/* albLiteGallery: ألبومات الغرف والمرافق في صفحة العروض — بطاقات حسب النوع، الصور من GitHub (jsDelivr) والنصوص من ملف alburaihi */
try{(function(){if(!/^\/offers\/?$/.test(location.pathname))return;
var DATA_URL='/web/content/8613?unique=efa3a33a';
var SPN={dubi:'مصح دوبي',teplice:'مصحات تبليتسه',darkov:'مصح داركوف',klimkovice:'مصح كليمكوفيتسه',kladruby:'مصح كلادروبي',treeoflife:'مصحة شجرة الحياة',jachymov:'مصحات ياخيموف',karlovy:'مصحات كارلوفي فاري',marianske:'مصحات ماريانسكي لازني',piestany:'مصحات بيشتني'};
var D=null,DP=null;function data(){if(D)return Promise.resolve(D);if(!DP)DP=fetch(DATA_URL).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(j){D=j;return j}).catch(function(e){DP=null;throw e});return DP}
function svg(p,s){return '<svg viewBox="0 0 24 24" width="'+(s||22)+'" height="'+(s||22)+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'}
var ARL=svg('<path d="m15 18-6-6 6-6"/>'),ARR=svg('<path d="m9 18 6-6-6-6"/>'),ZM=svg('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',17),CHK=svg('<path d="M20 6 9 17l-5-5"/>',14);
var st=document.createElement('style');st.textContent=
'#of-gallery-modal.alg{position:fixed;inset:0;z-index:99990;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(20,14,10,.6);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}#of-gallery-modal.alg.open{display:flex}'
+'#of-gallery-modal.alg .of-gallery-dialog{position:relative;width:min(820px,100%);height:min(94vh,920px);background:#f7f3ee;border-radius:20px;box-shadow:0 30px 80px rgba(0,0,0,.4);display:flex;flex-direction:column;overflow:hidden;direction:rtl;font-family:Cairo,Tajawal,sans-serif}'
+'#of-gallery-modal.alg .of-gallery-close{position:absolute;top:10px;right:auto;left:10px;z-index:6;width:38px;height:38px;border-radius:50%;border:0;background:#fff;color:#3a2622;font-size:22px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18)}#of-gallery-modal.alg .of-gallery-share{right:auto;left:56px}'
+'.alg-hd{flex:0 0 auto;padding:14px 18px 10px 170px;display:flex;flex-direction:column;gap:8px;border-bottom:1px solid rgba(58,38,34,.08)}.alg-ttl{font-weight:800;font-size:18px;color:#3a2622;line-height:38px}'
+'.alg-tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.alg-tabs::-webkit-scrollbar{display:none}.alg-tab{flex:0 0 auto;border:1px solid #e4ddd6;border-radius:999px;background:#fff;color:#59463e;padding:7px 14px;font:700 13px Cairo,sans-serif;cursor:pointer;white-space:nowrap}.alg-tab.on{background:#3a2622;color:#fff;border-color:#3a2622}'
+'.alg-body{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px;display:flex;flex-direction:column;gap:18px;overscroll-behavior:contain}'
+'.alg-load{padding:60px 10px;text-align:center;color:#6b5a50;font:700 14px Cairo,sans-serif}'
+'.alg-card{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 6px 22px rgba(58,38,34,.08);flex:0 0 auto}'
+'.alg-media{position:relative;aspect-ratio:3/2;background:#1a1512;overflow:hidden;touch-action:pan-y}.alg-media img{width:100%;height:100%;object-fit:cover;display:block;cursor:zoom-in;transition:opacity .25s}.alg-media img.ld{opacity:.35}'
+'.alg-nav{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#3a2622;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:2}.alg-nav.p{right:12px}.alg-nav.n{left:12px}'
+'.alg-cnt{position:absolute;bottom:10px;left:10px;background:rgba(0,0,0,.55);color:#fff;font:700 12px Cairo,sans-serif;padding:4px 10px;border-radius:999px;direction:ltr}.alg-zb{position:absolute;bottom:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}'
+'.alg-th{display:flex;gap:8px;overflow-x:auto;padding:10px 14px 4px;scrollbar-width:thin}.alg-th button{flex:0 0 auto;width:64px;height:46px;border-radius:9px;overflow:hidden;border:2px solid transparent;padding:0;background:#eee;cursor:pointer;opacity:.7}.alg-th button.on{border-color:#C99A63;opacity:1}.alg-th img{width:100%;height:100%;object-fit:cover;display:block}'
+'.alg-txt{padding:12px 18px 18px}.alg-txt h5{font:800 18px/1.5 Cairo,sans-serif;color:#3a2622;margin:0 0 8px}'
+'.alg-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.alg-chips span{border:1px solid #e6d6c2;background:#fbf6f0;color:#7a5a3c;border-radius:999px;padding:3px 12px;font:700 12.5px Cairo,sans-serif}'
+'.alg-txt p{font:500 15px/1.9 Tajawal,sans-serif;color:#4a3f38;margin:0 0 8px}'
+'.alg-sec{font:800 14px Cairo,sans-serif;color:#b0844f;margin:12px 0 6px;padding-top:10px;border-top:1px solid #efe6dc}'
+'.alg-li{list-style:none;margin:0;padding:0;display:grid;gap:6px}.alg-li li{display:flex;gap:8px;align-items:flex-start;font:500 14.5px/1.7 Tajawal,sans-serif;color:#4a3f38}.alg-li li i{flex:0 0 20px;height:20px;border-radius:50%;background:#C99A63;color:#fff;display:flex;align-items:center;justify-content:center;margin-top:3px}'
+'.alg-zoom{position:fixed;inset:0;z-index:99995;background:#000;display:none;align-items:center;justify-content:center;touch-action:pan-y}.alg-zoom.on{display:flex}.alg-zoom img{max-width:100%;max-height:100%;object-fit:contain}.alg-zoom .x{position:absolute;top:14px;left:14px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:22px;cursor:pointer;z-index:3}.alg-zoom .alg-nav{background:rgba(255,255,255,.15);color:#fff}.alg-zoom .alg-cnt{bottom:16px;left:50%;transform:translateX(-50%)}'
+'@media(max-width:640px){#of-gallery-modal.alg{padding:0}#of-gallery-modal.alg .of-gallery-dialog{height:100%;border-radius:0}.alg-hd{padding:12px 12px 8px 160px}.alg-ttl{font-size:16px;line-height:1.5;min-height:38px;display:flex;align-items:center}.alg-body{padding:12px 10px;gap:14px}.alg-nav{width:36px;height:36px}.alg-txt{padding:10px 14px 16px}.alg-txt h5{font-size:17px}}'
+'html.alb-t3-night #of-gallery-modal.alg .of-gallery-dialog,html.alb-full-dark #of-gallery-modal.alg .of-gallery-dialog{background:#171210}html.alb-t3-night .alg-card,html.alb-full-dark .alg-card{background:#221b17;box-shadow:none}html.alb-t3-night .alg-ttl,html.alb-full-dark .alg-ttl,html.alb-t3-night .alg-txt h5,html.alb-full-dark .alg-txt h5{color:#efe4d6}html.alb-t3-night .alg-txt p,html.alb-full-dark .alg-txt p,html.alb-t3-night .alg-li li,html.alb-full-dark .alg-li li{color:#d6c9bb}html.alb-t3-night .alg-chips span,html.alb-full-dark .alg-chips span{background:#2c231d;border-color:#4a3a2c;color:#e0c39c}html.alb-t3-night .alg-sec,html.alb-full-dark .alg-sec{border-color:#3a2e26}html.alb-t3-night .alg-hd,html.alb-full-dark .alg-hd{border-color:#2c231d}html.alb-t3-night .alg-tab:not(.on),html.alb-full-dark .alg-tab:not(.on){background:#221b17;border-color:#3a2e26;color:#e0d3c4}';
document.head.appendChild(st);
var M,Z,ZS=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function tx(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
function url(it){return D.b[it[0]]+it[1]}function turl(it){return D.b[it[0]]+it[2]}
function swipe(t,fn){var sx=0,sy=0;t.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});t.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))fn(dx>0?1:-1)},{passive:true})}
function build(){var old=document.getElementById('of-gallery-modal');if(old&&old.classList.contains('alg'))return old;if(old)old.remove();
M=el('div','of-gallery-modal alg');M.id='of-gallery-modal';M.setAttribute('data-alb','5');
var d=el('div','of-gallery-dialog');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
d.innerHTML='<button type="button" class="of-gallery-close" aria-label="إغلاق">×</button><div class="alg-hd"><div class="alg-ttl"></div><div class="alg-tabs"></div></div><div class="alg-body"></div>';
M.appendChild(d);Z=el('div','alg-zoom','<button type="button" class="x" aria-label="إغلاق الصورة">×</button><img alt=""><button type="button" class="alg-nav p" aria-label="السابق">'+ARR+'</button><button type="button" class="alg-nav n" aria-label="التالي">'+ARL+'</button><span class="alg-cnt"></span>');M.appendChild(Z);document.body.appendChild(M);
M.addEventListener('click',function(e){if(e.target===M||e.target.closest('.of-gallery-close'))close()});
Z.querySelector('.x').onclick=unzoom;Z.querySelector('.p').onclick=function(){zgo(-1)};Z.querySelector('.n').onclick=function(){zgo(1)};swipe(Z,function(s){zgo(s)});
return M}
function card(c){var n=c.i.length,cur=0;var a=el('article','alg-card');
var m=el('div','alg-media','<img alt="" loading="lazy" decoding="async">'+(n>1?'<button type="button" class="alg-nav p" aria-label="السابق">'+ARR+'</button><button type="button" class="alg-nav n" aria-label="التالي">'+ARL+'</button>':'')+'<span class="alg-cnt"></span><button type="button" class="alg-zb" aria-label="تكبير">'+ZM+'</button>');a.appendChild(m);
var im=m.querySelector('img'),cnt=m.querySelector('.alg-cnt'),th=null;
if(n>1){th=el('div','alg-th');c.i.forEach(function(it,j){var b=el('button');b.type='button';b.setAttribute('aria-label','صورة '+(j+1));var t=el('img');t.loading='lazy';t.decoding='async';t.alt='';t.src=turl(it);b.appendChild(t);b.onclick=function(){go(j)};th.appendChild(b)});a.appendChild(th)}
function go(j){cur=(j+n)%n;var it=c.i[cur],u=url(it);if(im.getAttribute('src')){im.classList.add('ld');var p=new Image();p.onload=p.onerror=function(){if(c.i[cur]===it){im.src=u;im.classList.remove('ld')}};p.src=u}else im.src=u;
im.alt=c.t||it[3]||'';cnt.textContent=n>1?(cur+1)+' / '+n:n+' صورة';if(th)[].forEach.call(th.children,function(b,k){b.classList.toggle('on',k===cur);if(k===cur&&th.scrollWidth>th.clientWidth)th.scrollTo({left:b.offsetLeft-th.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})});
if(n>1&&im.getAttribute('src'))[1,-1].forEach(function(o){var q=new Image();q.src=url(c.i[(cur+o+n)%n])})}
if(n>1){m.querySelector('.p').onclick=function(){go(cur-1)};m.querySelector('.n').onclick=function(){go(cur+1)};swipe(m,function(s){go(cur+s)})}
im.onclick=m.querySelector('.alg-zb').onclick=function(){zoom(c,cur,go)};
var h='<h5 class="albCairo">'+tx(c.t||'')+'</h5>';if(c.ch&&c.ch.length)h+='<div class="alg-chips">'+c.ch.map(function(x){return '<span>'+tx(x)+'</span>'}).join('')+'</div>';
(c.p||[]).forEach(function(x){h+='<p>'+tx(x)+'</p>'});if(c.li&&c.li.length){if(c.s)h+='<div class="alg-sec">'+tx(c.s)+'</div>';h+='<ul class="alg-li">'+c.li.map(function(x){return '<li><i>'+CHK+'</i><span>'+tx(x)+'</span></li>'}).join('')+'</ul>'}
a.appendChild(el('div','alg-txt',h));go(0);return a}
function zoom(c,i,sync){ZS={c:c,i:i,sync:sync};zshow();Z.classList.add('on');M.classList.add('alb-lbx-on')}
function zshow(){var n=ZS.c.i.length;Z.querySelector('img').src=url(ZS.c.i[ZS.i]);Z.querySelector('.alg-cnt').textContent=(ZS.i+1)+' / '+n;Z.querySelector('.p').style.display=Z.querySelector('.n').style.display=n>1?'':'none'}
function zgo(s){if(!ZS)return;var n=ZS.c.i.length;if(n<2)return;ZS.i=(ZS.i+s+n)%n;zshow();ZS.sync(ZS.i)}
function unzoom(){if(Z)Z.classList.remove('on');if(M)M.classList.remove('alb-lbx-on');ZS=null}
function group(gi){var g=S.groups[gi];[].forEach.call(M.querySelectorAll('.alg-tab'),function(b,j){b.classList.toggle('on',j===gi)});var body=M.querySelector('.alg-body');body.innerHTML='';body.scrollTop=0;g.c.forEach(function(c){body.appendChild(card(c))})}
var S={};
function esc(e){if(!M||!M.classList.contains('open'))return;if(e.key==='Escape'){if(Z.classList.contains('on'))unzoom();else close()}else if(Z.classList.contains('on')){if(e.key==='ArrowLeft')zgo(1);else if(e.key==='ArrowRight')zgo(-1)}}
function close(){if(!M)return;unzoom();M.classList.remove('open','loading');document.body.classList.remove('of-gallery-lock');document.documentElement.style.overflow=''}
function open(spa,kind){build();M.classList.add('open');document.documentElement.style.overflow='hidden';M.querySelector('.alg-ttl').textContent=(kind==='rooms'?'غرف ':'مرافق ')+(SPN[spa]||'');var tb=M.querySelector('.alg-tabs');tb.innerHTML='';tb.style.display='none';M.querySelector('.alg-body').innerHTML='<div class="alg-load">جارٍ التحميل…</div>';
data().then(function(){var gs=(D.a[spa]||{})[kind]||[];S={groups:gs};tb.style.display=gs.length>1?'':'none';gs.forEach(function(g,j){var b=el('button','alg-tab');b.type='button';b.textContent=g.t;b.onclick=function(){group(j)};tb.appendChild(b)});if(gs.length)group(0);else M.querySelector('.alg-body').innerHTML='<div class="alg-load">لا توجد صور</div>'}).catch(function(){M.querySelector('.alg-body').innerHTML='<div class="alg-load">تعذّر تحميل الألبوم، حاول مرة أخرى</div>'})}
window.__albLiteOpen=open;document.addEventListener('keydown',esc);
window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.of-gallery-open');if(!b)return;var spa=b.getAttribute('data-gallery-spa'),kind=b.getAttribute('data-gallery-kind');if(!spa||!kind)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
try{document.dispatchEvent(new CustomEvent('alb-gal-open',{detail:{spa:spa,kind:kind}}))}catch(x){}open(spa,kind)},true);
})();}catch(e){console.error("[alb] albLiteGallery",e)}
