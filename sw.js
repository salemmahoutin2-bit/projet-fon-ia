/* Service worker : notifications uniquement.
   Volontairement SANS gestion du cache (pas d'événement "fetch"), pour ne jamais servir une ancienne version du site. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};
  try{d=e.data.json();}catch(_){d={corps:e.data?e.data.text():"C'est l'heure de ta leçon !"};}
  e.waitUntil(self.registration.showNotification(d.titre||'Fon IA',{body:d.corps||'',icon:'icon-512.png',badge:'icon-512.png',data:{url:d.url||'accueil.html'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'accueil.html';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c)return c.focus();}
    return self.clients.openWindow(url);
  }));
});