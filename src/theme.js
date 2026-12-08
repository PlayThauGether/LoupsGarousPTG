// Applique le thème enregistré avant le premier affichage (évite un flash de couleur)
(function(){
  try{
    var t=JSON.parse(localStorage.getItem('ptg_theme')||'null');
    var root=document.documentElement;
    if(t==='gold'||t==='arcade') root.setAttribute('data-theme',t);
    var col=t==='gold'?'#050403':t==='arcade'?'#0F2A27':'#06071a';
    root.style.backgroundColor=col;
    var m=document.querySelector('meta[name="theme-color"]'); if(m) m.setAttribute('content',col);
    if(t==='arcade'){ var l=document.createElement('link'); l.id='arcfont'; l.rel='stylesheet'; l.href='fonts/arcade.css'; document.head.appendChild(l); }
  }catch(e){}
})();
