// Envoie le rappel du jour à tous les abonnés. Appelé automatiquement par Vercel (voir "crons" dans vercel.json).
import webpush from 'web-push';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://glaujdvebkhixswxldbp.supabase.co';
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const MESSAGES = [
    "C'est l'heure de ta leçon de Fon ! 🔥",
    'Garde ta série de jours : une petite leçon t’attend.',
    '5 minutes de Fon aujourd’hui ? Ta mascotte t’attend !',
    'Un nouveau mot à apprendre t’attend sur Fon IA.'
];

export default async function handler(req, res) {
    const secret = process.env.CRON_SECRET;
    if (!secret) return res.status(500).json({ error: 'CRON_SECRET non configuré dans Vercel.' });
    if (req.headers.authorization !== `Bearer ${secret}`) return res.status(401).json({ error: 'Non autorisé' });
    if (!KEY || !process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) {
        return res.status(500).json({ error: 'Clés VAPID ou clé Supabase manquantes dans Vercel.' });
    }

    const h = { apikey: KEY };
    if (KEY.startsWith('eyJ')) h.Authorization = 'Bearer ' + KEY;

    try {
        webpush.setVapidDetails(process.env.VAPID_SUBJECT || 'https://projet-fon-ia-arj6.vercel.app', process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);

        const r = await fetch(`${SUPABASE_URL}/rest/v1/push_subscriptions?select=id,endpoint,p256dh,auth`, { headers: h });
        if (!r.ok) return res.status(500).json({ error: 'Lecture des abonnements impossible.', detail: await r.text() });
        const subs = await r.json();

        const payload = JSON.stringify({ titre: 'Fon IA', corps: MESSAGES[new Date().getUTCDate() % MESSAGES.length], url: 'apprendre.html' });
        let envoyes = 0, supprimes = 0, erreurs = 0;

        await Promise.all(subs.map(async (s) => {
            try {
                await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 3600 });
                envoyes++;
            } catch (e) {
                if (e.statusCode === 404 || e.statusCode === 410) { // abonnement expiré : on le retire
                    supprimes++;
                    await fetch(`${SUPABASE_URL}/rest/v1/push_subscriptions?id=eq.${s.id}`, { method: 'DELETE', headers: h });
                } else { erreurs++; console.error('Envoi échoué:', e.statusCode, e.body); }
            }
        }));
        return res.status(200).json({ total: subs.length, envoyes, supprimes, erreurs });
    } catch (e) {
        console.error('Erreur rappels:', e);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
}