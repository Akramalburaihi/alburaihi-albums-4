/*CSP-GLASS-TAB v1 – زر السهم يصبح جزءًا من خلفية الشريط عند التثبيت*/
(function(){
function go(){var f=document.querySelector('.csp-embed .csp-filter'),fab=document.querySelector('.csp-fab');if(!f||!fab){setTimeout(go,400);return}
 function path(W,H,r,ltr){var b=H-30,t=W-56;var X=function(x){return ltr?(W-x):x};var s=ltr?0:1;
  return 'M'+X(r)+' 0 L'+X(W-r)+' 0 A'+r+' '+r+' 0 0 '+s+' '+X(W)+' '+r+' L'+X(W)+' '+(H-14)+' A14 14 0 0 '+s+' '+X(W-14)+' '+H+' L'+X(t+14)+' '+H+' A14 14 0 0 '+s+' '+X(t)+' '+(H-14)+' L'+X(t)+' '+b+' L'+X(r)+' '+b+' A'+r+' '+r+' 0 0 '+s+' '+X(0)+' '+(b-r)+' L'+X(0)+' '+r+' A'+r+' '+r+' 0 0 '+s+' '+X(r)+' 0 Z'}
 function upd(){var B=document.body.classList;var on=B.contains('csp-stuck')&&!B.contains('csp-hid')&&f.classList.contains('csp-tabbed');
  if(on){if(fab.parentNode!==f)f.appendChild(fab);f.classList.add('alb-tab');var r=parseFloat(getComputedStyle(f).borderTopLeftRadius)||0;f.style.clipPath='path("'+path(f.offsetWidth,f.offsetHeight,r,document.documentElement.dir==='ltr')+'")'}
  else{if(fab.parentNode!==document.body)document.body.appendChild(fab);f.classList.remove('alb-tab');f.style.clipPath=''}}
 window.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});window.addEventListener('resize',upd);
 new MutationObserver(upd).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(upd).observe(f,{attributes:true,attributeFilter:['class']});
 fab.addEventListener('click',function(){setTimeout(upd,30);setTimeout(upd,300)});setInterval(upd,500);upd()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
