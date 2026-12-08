/* Service worker minimal : sert uniquement aux notifications.
   Volontairement SANS gestion du cache (pas d'événement "fetch"), pour ne jamais servir une ancienne version du site. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c)return c.focus();}
    return self.clients.openWindow('accueil.html');
  }));
});