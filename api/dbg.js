module.exports = async (req, res) => {
  const B = 'https://firestore.googleapis.com/v1/projects/new-era-dental-center/databases/(default)/documents/';
  const g = async p => { const r = await fetch(B + p); return { http: r.status, j: await r.json() }; };
  const a = await g('settings/import_old_saff');
  const f = (a.j.fields) || {};
  const pick = {}; for (const k of ['status', 'startedAt', 'finishedAt', 'by', 'done', 'undone', 'undoneAt']) pick[k] = f[k];
  const cnt = await g('counters/qLGw1vdNhrCsr2BESCoa');
  res.setHeader('Cache-Control', 'no-store'); res.json({ http: a.http, pick, err: a.j.error, links: f.links ? Object.keys((f.links.mapValue || {}).fields || {}).length : null, counter: cnt.http });
};
