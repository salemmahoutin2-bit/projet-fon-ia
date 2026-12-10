// Renvoie la clé publique VAPID (publique par nature) au navigateur.
export default function handler(req, res) {
    const cle = process.env.VAPID_PUBLIC_KEY;
    if (!cle) return res.status(500).json({ error: 'VAPID_PUBLIC_KEY non configurée dans Vercel.' });
    return res.status(200).json({ cle });
}