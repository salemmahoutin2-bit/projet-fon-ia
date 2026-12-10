// Enregistre l'abonnement push d'un utilisateur connecté.
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://glaujdvebkhixswxldbp.supabase.co';
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const entetes = () => {
    const h = { apikey: KEY, 'Content-Type': 'application/json' };
    if (KEY.startsWith('eyJ')) h.Authorization = 'Bearer ' + KEY;
    return h;
};

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée' });
    if (!KEY) return res.status(500).json({ error: 'SUPABASE_SERVICE_ROLE_KEY non configurée dans Vercel.' });

    try {
        const jeton = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
        const s = req.body && req.body.subscription;
        if (!jeton) return res.status(401).json({ error: 'Connexion requise.' });
        if (!s || !s.endpoint || !s.keys || !s.keys.p256dh || !s.keys.auth || !/^https:\/\//.test(s.endpoint)) {
            return res.status(400).json({ error: 'Abonnement invalide.' });
        }

        // Vérifie que le jeton correspond bien à un utilisateur connecté
        const u = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: KEY, Authorization: 'Bearer ' + jeton } });
        if (!u.ok) return res.status(401).json({ error: 'Session invalide ou expirée.' });
        const user = await u.json();

        const r = await fetch(`${SUPABASE_URL}/rest/v1/push_subscriptions?on_conflict=endpoint`, {
            method: 'POST',
            headers: { ...entetes(), Prefer: 'resolution=merge-duplicates,return=minimal' },
            body: JSON.stringify({ user_id: user.id, endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth })
        });
        if (!r.ok) {
            console.error('Erreur Supabase:', await r.text());
            return res.status(500).json({ error: "Impossible d'enregistrer l'abonnement." });
        }
        return res.status(200).json({ ok: true });
    } catch (e) {
        console.error('Erreur abonner:', e);
        return res.status(500).json({ error: 'Erreur interne du serveur' });
    }
}