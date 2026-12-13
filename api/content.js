// Saves what Luljeta adds on /admin into data/entries.json in the GitHub repo.
// Every save is a commit, so Vercel republishes the site about a minute later
// and every change stays in the history.
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   ADMIN_PASSWORD  the password she types on /admin
//   GITHUB_TOKEN    fine-grained token with "Contents: read and write" on this repo only
//   GITHUB_REPO     optional, defaults to scalar-code/luljeta-mucaj
//   GITHUB_BRANCH   optional, defaults to main

const crypto = require('crypto');

const REPO = process.env.GITHUB_REPO || 'scalar-code/luljeta-mucaj';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const DATA_PATH = 'data/entries.json';
const UPLOAD_DIR = 'img/uploads';

const TYPES = {
  solo: 'solo exhibition',
  group: 'group exhibition',
  project: 'project',
  press: 'press item',
  painting: 'painting',
  poster: 'poster',
  mask: 'mask or relief',
  honour: 'honour',
  education: 'education',
  teaching: 'teaching job',
};

const gh = async (path, opts = {}) => {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    ...opts,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'site-admin',
      ...(opts.body ? { 'Content-Type': 'application/json' } : {}),
    },
  });
  return res;
};

async function readData() {
  const res = await gh(`${DATA_PATH}?ref=${BRANCH}`, { cache: 'no-store' });
  if (res.status === 404) return { data: { entries: [] }, sha: undefined };
  if (!res.ok) throw new Error(`GitHub read failed (${res.status})`);
  const file = await res.json();
  const data = JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'));
  if (!Array.isArray(data.entries)) data.entries = [];
  return { data, sha: file.sha };
}

async function writeFile(path, base64, message, sha) {
  const res = await gh(path, {
    method: 'PUT',
    body: JSON.stringify({ message, content: base64, branch: BRANCH, ...(sha ? { sha } : {}) }),
  });
  if (res.status === 409 || res.status === 422) return false; // someone else saved first
  if (!res.ok) throw new Error(`GitHub write failed (${res.status})`);
  return true;
}

async function deleteFile(path, message) {
  const res = await gh(`${path}?ref=${BRANCH}`, { cache: 'no-store' });
  if (!res.ok) return;
  const { sha } = await res.json();
  await gh(path, { method: 'DELETE', body: JSON.stringify({ message, sha, branch: BRANCH }) });
}

// Read, change, write; if the file changed in between, start again.
async function update(change, message) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data, sha } = await readData();
    change(data);
    const body = Buffer.from(JSON.stringify(data, null, 2) + '\n').toString('base64');
    if (await writeFile(DATA_PATH, body, message, sha)) return data;
  }
  throw new Error('Could not save, please try again');
}

const hash = (s) => crypto.createHash('sha256').update(String(s)).digest();
const passwordOk = (given) =>
  !!process.env.ADMIN_PASSWORD && crypto.timingSafeEqual(hash(given || ''), hash(process.env.ADMIN_PASSWORD));

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const pair = (v, max) => ({ en: str(v && v.en, max), sq: str(v && v.sq, max) });

function clean(input, old) {
  const type = TYPES[input.type] ? input.type : null;
  if (!type) throw new Error('Unknown category');
  const link = str(input.link, 600);
  const e = {
    id: old ? old.id : crypto.randomBytes(6).toString('hex'),
    type,
    year: str(input.year, 40),
    month: /^(0[1-9]|1[0-2])$/.test(input.month || '') ? input.month : '',
    title: pair(input.title, 300),
    details: pair(input.details, 600),
    text: pair(input.text, 3000),
    link: /^https?:\/\/\S+$/i.test(link) ? link : '',
    home: !!input.home,
    now: !!input.now,
    image: old ? old.image || '' : '',
    imageW: old ? old.imageW || 0 : 0,
    imageH: old ? old.imageH || 0 : 0,
    created: old ? old.created : new Date().toISOString(),
    updated: new Date().toISOString(),
  };
  if (!e.title.en && !e.title.sq && type !== 'mask') throw new Error('A title is needed');
  return e;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const send = (status, body) => res.status(status).json(body);

  try {
    if (!process.env.GITHUB_TOKEN || !process.env.ADMIN_PASSWORD) {
      return send(500, { error: 'The admin page is not set up yet (missing GITHUB_TOKEN or ADMIN_PASSWORD).' });
    }
    if (req.method === 'GET') {
      const { data } = await readData();
      return send(200, data);
    }
    if (req.method !== 'POST') return send(405, { error: 'Method not allowed' });

    if (!passwordOk(req.headers['x-admin-password'])) {
      await new Promise((r) => setTimeout(r, 800)); // slow down guessing
      return send(401, { error: 'Wrong password' });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    if (body.action === 'login') return send(200, { ok: true });

    if (body.action === 'save') {
      const { data: current } = await readData();
      const old = body.entry && body.entry.id ? current.entries.find((x) => x.id === body.entry.id) : null;
      if (body.entry && body.entry.id && !old) return send(404, { error: 'That entry no longer exists' });
      const entry = clean(body.entry || {}, old);
      const name = entry.title.en || entry.title.sq || entry.details.en || 'untitled';

      let oldImage = '';
      if (body.removeImage && entry.image) { oldImage = entry.image; entry.image = ''; entry.imageW = entry.imageH = 0; }
      if (body.image && typeof body.image.data === 'string') {
        const b64 = body.image.data.replace(/^data:image\/\w+;base64,/, '');
        if (b64.length > 4_000_000) return send(413, { error: 'The photo is too large' });
        if (entry.image) oldImage = entry.image;
        const path = `${UPLOAD_DIR}/${entry.id}-${Date.now().toString(36)}.jpg`;
        await writeFile(path, b64, `Admin: photo for “${name}”`);
        entry.image = path;
        entry.imageW = Math.max(0, Math.min(10000, body.image.width | 0));
        entry.imageH = Math.max(0, Math.min(10000, body.image.height | 0));
      }

      const data = await update((d) => {
        const i = d.entries.findIndex((x) => x.id === entry.id);
        if (i >= 0) d.entries[i] = entry; else d.entries.push(entry);
      }, `Admin: ${old ? 'edit' : 'add'} ${TYPES[entry.type]} “${name}”`);

      if (oldImage) await deleteFile(oldImage, `Admin: remove old photo for “${name}”`).catch(() => {});
      return send(200, { entry, entries: data.entries });
    }

    if (body.action === 'delete') {
      let removed = null;
      const data = await update((d) => {
        const i = d.entries.findIndex((x) => x.id === body.id);
        if (i >= 0) removed = d.entries.splice(i, 1)[0];
      }, 'Admin: remove an entry');
      if (removed && removed.image) await deleteFile(removed.image, 'Admin: remove photo').catch(() => {});
      return send(200, { entries: data.entries });
    }

    return send(400, { error: 'Unknown action' });
  } catch (err) {
    return send(err.message === 'Unknown category' || err.message === 'A title is needed' ? 400 : 500, { error: err.message });
  }
};
