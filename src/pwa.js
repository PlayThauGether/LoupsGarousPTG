// Enregistrement du Service Worker
if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/LoupsGarousPTG/sw.js', { scope: '/LoupsGarousPTG/' })
      .then(reg => {
        console.log('[PWA] SW OK:', reg.scope);
        reg.update();
        checkOffline(0);
      })
      .catch(err => console.warn('[PWA] SW erreur:', err.message));
  });
}

// Bouton "Installer l'application" (Android / Chrome)
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  deferredPrompt=e;
  const btn=document.getElementById('pwa-install-btn');
  if(btn) btn.style.display='flex';
});
function installPWA(){
  if(!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then(()=>{
    deferredPrompt=null;
    const btn=document.getElementById('pwa-install-btn');
    if(btn) btn.style.display='none';
  });
}
document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.getElementById('pwa-install-btn');
  if(btn) btn.addEventListener('click',installPWA);
});
window.addEventListener('appinstalled',()=>{
  const btn=document.getElementById('pwa-install-btn');
  if(btn) btn.style.display='none';
  deferredPrompt=null;
});

// Bannière iPhone / iPad (Safari ne propose pas l'installation automatique)
(function(){
  const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone=window.navigator.standalone===true||window.matchMedia('(display-mode: standalone)').matches;
  if(!isIOS||isStandalone) return;
  setTimeout(()=>{
    const banner=document.createElement('div');
    banner.id='ios-install-banner';
    // Construit sans HTML injecté (compatible avec la politique de sécurité du site)
    const box=document.createElement('div');
    box.style.cssText='display:flex;align-items:center;gap:12px;padding:14px 18px;background:var(--bg0);border-top:1px solid rgba(255,255,255,.14);position:fixed;bottom:0;left:0;right:0;z-index:9999;padding-bottom:max(14px,env(safe-area-inset-bottom));font-family:Outfit,system-ui,sans-serif;';
    const txt=document.createElement('div'); txt.style.flex='1';
    const t1=document.createElement('div'); t1.style.cssText='font-size:14px;font-weight:600;color:var(--ink);'; t1.textContent="Installer l'application";
    const t2=document.createElement('div'); t2.style.cssText='font-size:13px;color:var(--muted);margin-top:2px;'; t2.textContent="Appuyez sur Partager puis « Sur l'écran d'accueil »";
    txt.append(t1,t2);
    const x=document.createElement('button'); x.type='button'; x.setAttribute('aria-label','Fermer'); x.textContent='✕';
    x.style.cssText='width:36px;height:36px;border-radius:12px;background:rgba(255,255,255,.1);border:none;color:var(--ink);font-size:16px;cursor:pointer;';
    x.addEventListener('click',()=>banner.remove());
    box.append(txt,x); banner.appendChild(box);
    document.body.appendChild(banner);
  },3000);
})();

// Prêt hors ligne ? (le service worker pose un repère quand tous les fichiers sont gardés sur l'appareil)
function checkOffline(n){
  if(!('caches' in window)) return;
  caches.match('/LoupsGarousPTG/__offline_ready__').then(r=>{
    const st=r?'ready':'pending';
    window.__ptgOffline=st;
    window.dispatchEvent(new CustomEvent('ptg-offline',{detail:st}));
    if(r||n>40) return;
    if(navigator.onLine&&navigator.serviceWorker.controller&&n%4===3) navigator.serviceWorker.controller.postMessage('fill');
    setTimeout(()=>checkOffline(n+1),2500);
  }).catch(()=>{});
}
