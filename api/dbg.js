module.exports = async (req, res) => {
  const r = await fetch('https://firestore.googleapis.com/v1/projects/new-era-dental-center/databases/(default)/documents/settings/import_old_saff');
  const j = await r.json();
  const f = j.fields || {};
  const out = {};
  for (const k of ['status', 'startedAt', 'finishedAt', 'by', 'done', 'undone', 'undoneAt']) out[k] = f[k];
  res.setHeader('Cache-Control', 'no-store'); res.json({ http: r.status, out, err: j.error });
};
