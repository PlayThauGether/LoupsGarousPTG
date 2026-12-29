// Animation d'ouverture : joue pendant que l'appli se charge, puis laisse la place à l'accueil.
// Toucher l'écran la passe. Rejouée seulement à une vraie ouverture (pas à un simple rechargement).
(function(){
  var el=document.getElementById('splash'); if(!el) return;
  var get=function(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}};
  var seen=false; try{seen=!!sessionStorage.getItem('ptg_splash');sessionStorage.setItem('ptg_splash','1');}catch(e){}
  if(seen){el.remove();return;}
  // Partie en cours : on ne fait pas attendre le meneur
  var last=get('ptg_lastActive'),playing=get('ptg_screen')==='game'&&last&&Date.now()-last<3*3600e3;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var quick=playing||calm; if(quick) el.classList.add('quick');
  var min=playing?350:calm?900:3250, t0=performance.now(), skip=false, done=false;
  var ready=function(){var r=document.getElementById('root');return document.readyState==='complete'&&r&&r.childElementCount>0;};
  function leave(){
    if(done) return; done=true;
    var sc=el.querySelector('.sp-scene'),art=document.querySelector('#root .brand-art');
    if(art&&sc&&sc.offsetWidth&&!quick&&window.scrollY<5){
      var a=sc.getBoundingClientRect(),b=art.getBoundingClientRect();
      sc.style.transform='translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale('+(b.width/a.width)+')';
      document.documentElement.classList.add('sp-fly'); setTimeout(function(){document.documentElement.classList.remove('sp-fly');},550);
    } else el.classList.add('nofly');
    el.classList.add('out');
    setTimeout(function(){el.remove();},720);
  }
  function tick(){
    var t=performance.now()-t0;
    if((ready()&&(skip||t>=min))||t>9000) return leave();
    setTimeout(tick,60);
  }
  el.addEventListener('click',function(){skip=true;});
  tick();
})();
