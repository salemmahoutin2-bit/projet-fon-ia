/* Abonne le navigateur aux notifications push et enregistre l'abonnement côté serveur. */
function cleVersBytes(b64){
  const p='='.repeat((4-b64.length%4)%4),s=(b64+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(s);
  return Uint8Array.from([...r].map(c=>c.charCodeAt(0)));
}
async function abonnerPush(){
  try{
    if(!('serviceWorker' in navigator)||!('PushManager' in window)||Notification.permission!=='granted')return 'indisponible';
    const k=Object.keys(localStorage).find(x=>/^sb-.*-auth-token$/.test(x));
    const jeton=JSON.parse(localStorage.getItem(k)).access_token;
    const {cle}=await (await fetch('/api/cle-publique')).json();
    if(!cle)return 'erreur';
    const reg=await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;
    const sub=(await reg.pushManager.getSubscription())||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:cleVersBytes(cle)});
    const r=await fetch('/api/abonner',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+jeton},body:JSON.stringify({subscription:sub.toJSON()})});
    return r.ok?'ok':'erreur';
  }catch(e){console.warn('Abonnement push :',e);return 'erreur';}
}