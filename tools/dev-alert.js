/* dev-alert hook v2: tells dev-alert.php (akram.cz) when the site guard detects developer tools.
   v2: no alerts from phones/tablets (they have no developer tools), the warning must stay on for 5 seconds
   while the page is visible (no false alarms from a slow moment), and owner devices are skipped
   (open any page once with ?alb-owner=6bqkrhcuc to mark this device as the owner's; ?alb-owner=off to undo). */
(function(){
  if(window.__albDevAlert)return;window.__albDevAlert=1;
  var EP='https://www.akram.cz/assets/dev-alert.php',r=document.documentElement,KEY='6bqkrhcuc';
  var UA=navigator.userAgent||'',MOB=/iPhone|iPad|iPod|Android/i.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  try{var q=new URLSearchParams(location.search),o=q.get('alb-owner');if(o!==null){if(o===KEY){localStorage.setItem('alb_owner','1');r.classList.add('alb-owner')}else if(o==='off'){localStorage.removeItem('alb_owner');r.classList.remove('alb-owner')}q.delete('alb-owner');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q.toString():'')+location.hash)}}catch(e){}
  function owner(){try{if(localStorage.getItem('alb_owner')==='1'||sessionStorage.getItem('alb-owner')==='1')return true;}catch(e){}return r.classList.contains('alb-owner')||r.classList.contains('o_connected_user')||!!document.querySelector('.o_frontend_to_backend_nav');}
  function send(kind){
    if(owner())return;
    try{if(sessionStorage.getItem('albDA_'+kind))return;sessionStorage.setItem('albDA_'+kind,'1');}catch(e){}
    var d=JSON.stringify({kind:kind,page:location.host+location.pathname});
    try{if(navigator.sendBeacon&&navigator.sendBeacon(EP,new Blob([d],{type:'text/plain'})))return;}catch(e){}
    try{fetch(EP,{method:'POST',mode:'no-cors',body:d,keepalive:true});}catch(e){}
  }
  var PROT=/هذا المحتوى محمي|This content is protected/;
  function shieldOn(){if(r.classList.contains('alb-dt'))return true;var b=document.body;if(!b)return false;for(var i=0;i<b.children.length;i++){var n=b.children[i];if(n.offsetWidth&&PROT.test((n.textContent||'').slice(0,300)))return true}return false}
  var sec=0,last=Date.now();
  setInterval(function(){var now=Date.now(),gap=now-last;last=now;
    if(r.classList.contains('alb-trapped'))send('trap');
    if(MOB||document.hidden||gap>3000){sec=0;return}
    sec=shieldOn()?sec+1:0;
    if(sec>=5)send('dt');
  },1000);
})();
