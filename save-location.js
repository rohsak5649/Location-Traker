// api/save-location.js
export const config = { runtime: 'nodejs' };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method Not Allowed' });
    return;
  }
  try {
    const { latitude, longitude, accuracy } = req.body || {};
    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Missing lat/lng' });
    }

    // For example: save to a DB or third-party service.
    // Here we just log and return success.
    console.log('LOCATION:', latitude, longitude, accuracy || '');

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Save location failed', error: String(err) });
  }
}
