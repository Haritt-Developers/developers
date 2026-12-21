// Haritt Save app. Reads a link, shows what it holds, saves it in the chosen quality.
import { SOURCES, classify, allUrls, firstUrl, fromArchive, fromCommons, fromBluesky, pdsFromDidDoc, fromMastodon, fromFeed, fromPage, fromX, fromVx, fromVimeo, fromStreamable,
  fmtBytes, fmtTime, fileNameFor, zipNameFor, safeName, kindOfMime, extOf, cut } from './sources.js';

// The page is served from developers.haritt.com/save (GitHub Pages); the API runs on haritt.com's Cloudflare worker.
const API = location.hostname === 'haritt.com' || location.hostname === 'localhost' || location.hostname === '127.0.0.1' ? new URL('api/', location.href).pathname : 'https://haritt.com/save/api/';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ANDROID = /Android/.test(navigator.userAgent);
const ZIP_MAX = 1_500_000_000, BLOB_MAX = 400_000_000;

const I = {
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
  photos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-9 8"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
  audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>',
};
const KIND = { video: 'video', audio: 'audio file', image: 'photo', file: 'file' };
const fmtDate = d => { const x = new Date(d + 'T00:00:00Z'); return isNaN(x) ? d : x.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// ---------- network ----------
class Fail extends Error { constructor(code, extra) { super(code); this.code = code; Object.assign(this, extra || {}); } }
async function viaApi(op, url, extra = '') {
  let r; try { r = await fetch(`${API}${op}?url=${encodeURIComponent(url)}${extra}`, { cache: 'no-store' }); } catch { throw new Fail('offline'); }
  if (r.status === 451) throw new Fail('not_supported');
  if (op === 'text' && r.status === 415) { const j = await r.json().catch(() => ({})); throw new Fail('is_media', j); }
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Fail(j.status === 404 || j.status === 410 ? 'not_found' : j.status === 401 || j.status === 403 ? 'private' : j.error === 'too_big' ? 'too_big' : 'upstream', j); }
  return r;
}
async function getJSON(url) {
  try {
    const r = await fetch(url, { cache: 'no-store', referrerPolicy: 'no-referrer', credentials: 'omit' });
    if (r.status === 404 || r.status === 410) throw new Fail('not_found');
    if (r.status === 401 || r.status === 403) throw new Fail('private');
    if (r.ok) return await r.json();
  } catch (e) { if (e instanceof Fail) throw e; }
  const r = await viaApi('text', url);  // source doesn't allow browser reads: ask haritt.com
  try { return JSON.parse(await r.text()); } catch { throw new Fail('upstream'); }
}
async function getText(url) { const r = await viaApi('text', url); return { text: await r.text(), type: r.headers.get('X-Upstream-Type') || '', final: decodeURI(r.headers.get('X-Final-Url') || url) }; }
async function head(url) { const r = await viaApi('head', url); return r.json(); }

// ---------- resolving a link ----------
async function resolve(c) {
  switch (c.kind) {
    case 'archive': {
      const meta = await getJSON(`https://archive.org/metadata/${encodeURIComponent(c.id)}`);
      if (meta && meta.is_dark) throw new Fail('taken_down');
      if (!meta || !meta.files) throw new Fail('not_found');
      if (meta.is_dark || (meta.metadata && meta.metadata['access-restricted-item'] === 'true')) throw new Fail('private');
      return fromArchive(meta, c.id, c.file) || empty('Internet Archive', meta.metadata && meta.metadata.title || c.id, 'This item has no video, audio, image or book files to save.');
    }
    case 'commons': {
      const j = await getJSON(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800&titles=${encodeURIComponent(c.title)}`);
      return fromCommons(j) || (() => { throw new Fail('not_found'); })();
    }
    case 'bluesky': {
      const B = 'https://public.api.bsky.app/xrpc/';
      const did = c.actor.startsWith('did:') ? c.actor : (await getJSON(`${B}com.atproto.identity.resolveHandle?handle=${encodeURIComponent(c.actor)}`)).did;
      if (!did) throw new Fail('not_found');
      const [thread, doc] = await Promise.all([
        getJSON(`${B}app.bsky.feed.getPostThread?uri=${encodeURIComponent(`at://${did}/app.bsky.feed.post/${c.rkey}`)}&depth=0&parentHeight=0`),
        (did.startsWith('did:plc:') ? getJSON(`https://plc.directory/${did}`) : did.startsWith('did:web:') ? getJSON(`https://${did.slice(8)}/.well-known/did.json`) : Promise.resolve(null)).catch(() => null),
      ]);
      return fromBluesky(thread, pdsFromDidDoc(doc)) || (() => { throw new Fail('not_found'); })();
    }
    case 'x': {
      let j = null;
      try { j = await getJSON(`https://api.fxtwitter.com/status/${c.id}`); } catch (e) { if (e.code === 'not_found' || e.code === 'private') throw e; }
      if (j && j.code && j.code !== 200) throw new Fail(j.code === 404 ? 'not_found' : j.code === 401 ? 'private' : 'upstream');
      let r = fromX(j);
      if (!r) { const v = await getJSON(`https://api.vxtwitter.com/Twitter/status/${c.id}`).catch(e => { throw e.code === 'not_found' ? e : new Fail('upstream'); }); r = fromVx(v); }
      return r || (() => { throw new Fail('not_found'); })();
    }
    case 'vimeo': {
      const cfg = await getJSON(`https://player.vimeo.com/video/${c.id}/config${c.hash ? `?h=${encodeURIComponent(c.hash)}` : ''}`);
      return fromVimeo(cfg, c.url) || (() => { throw new Fail('not_found'); })();
    }
    case 'streamable': {
      const j = await getJSON(`https://api.streamable.com/videos/${c.id}`);
      return fromStreamable(j, c.url) || (() => { throw new Fail('not_found'); })();
    }
    case 'tiktok': {
      const r = await (await viaApi('tiktok', c.url)).json();
      if (!r || !Array.isArray(r.items)) throw new Fail('upstream');
      return r;
    }
    case 'mastodon': {
      const st = await getJSON(`https://${c.host}/api/v1/statuses/${c.id}`);
      return fromMastodon(st, c.host) || (() => { throw new Fail('not_found'); })();
    }
    case 'podcast-apple': {
      const j = await getJSON(`https://itunes.apple.com/lookup?id=${c.id}&entity=podcast`);
      const p = j && j.results && j.results.find(x => x.feedUrl);
      if (!p) throw new Fail('no_feed');
      let want = '';
      if (c.episode) { try { const e = await getJSON(`https://itunes.apple.com/lookup?id=${c.episode}`); want = e.results && e.results[0] && e.results[0].trackName || ''; } catch { } }
      const r = await resolve({ kind: 'feed', url: p.feedUrl });
      if (want && r.items) { const m = r.items.find(i => i.title.trim().toLowerCase() === want.trim().toLowerCase()); if (m) r.pick = [m.id]; }
      if (!r.thumb && p.artworkUrl600) r.thumb = p.artworkUrl600;
      return r;
    }
    case 'feed': {
      let t; try { t = await getText(c.url); } catch (e) { if (e.code === 'is_media') return resolve({ ...c, kind: 'direct', media: kindOfMime(e.type) || 'file' }); throw e; }
      return fromFeed(t.text, t.final) || fromPage(t.text, t.final);
    }
    case 'drive': {
      const dl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(c.id)}&export=download&confirm=t`;
      const h = await head(dl);
      if (!h.ok || !h.media) throw new Fail(h.status === 404 ? 'not_found' : 'drive_private');
      return single('Google Drive', h, dl, `https://drive.google.com/thumbnail?id=${encodeURIComponent(c.id)}&sz=w800`, c.url);
    }
    case 'dropbox': {
      const h = await head(c.file);
      if (!h.ok || !h.media) throw new Fail(h.status === 404 ? 'not_found' : 'dropbox_private');
      return single('Dropbox', { ...h, name: h.name || c.name }, c.file, '', c.url);
    }
    case 'direct': {
      const h = await head(c.url);
      if (!h.ok) throw new Fail(h.status === 404 || h.status === 410 ? 'not_found' : h.status === 401 || h.status === 403 ? 'private' : 'upstream');
      if (!h.media) return resolve({ ...c, kind: 'page' });
      return single(new URL(c.url).hostname.replace(/^www\./, ''), h, h.final || c.url, '', c.url);
    }
    case 'page': {
      let t; try { t = await getText(c.url); } catch (e) { if (e.code === 'is_media') return resolve({ ...c, kind: 'direct' }); throw e; }
      if (/xml|rss|atom/.test(t.type) || /^\s*<\?xml[\s\S]{0,400}<rss/i.test(t.text)) { const f = fromFeed(t.text, t.final); if (f) return f; }
      const r = fromPage(t.text, t.final);
      if (c.site === 'pinterest') {
        r.source = 'Pinterest'; if (r.by === 'Pinterest') r.by = '';
        const t = r.title.split(' | ')[0].replace(/\[(Video|Photo|Image)\]/gi, '').replace(/(^|\s)#\S+/g, ' ').replace(/\s+/g, ' ').trim();
        r.title = t && !/^pinterest$/i.test(t) ? cut(t) : 'Pinterest pin';
        const vids = r.items.filter(i => i.kind === 'video').length, pics = r.items.filter(i => i.kind === 'image').length;
        for (const i of r.items) i.title = i.kind === 'video' ? (vids > 1 ? i.title : 'Video') : (pics > 1 ? i.title : 'Photo');
      }
      // check what the page points at: drop links that aren't media, fill in sizes
      await Promise.all(r.items.filter(i => i.kind !== 'image').map(async i => { try { const h = await head(i.options[0].url); i.options[0].size = h.size || 0; if (!h.media) i.drop = 1; } catch { i.drop = 1; } }));
      r.items = r.items.filter(i => !i.drop);
      if (!r.items.length) r.empty = 'This page doesn\u2019t mark any video, audio or image for sharing.';
      return r;
    }
  }
  throw new Fail('unknown');
}
function empty(source, title, why) { return { source, title, items: [], empty: why }; }
function single(source, h, url, thumb, link) {
  const name = h.name || decodeURIComponent(new URL(url).pathname.split('/').pop()) || 'file';
  const ext = extOf(name) || extOf(h.final) || ({ 'video/mp4': 'mp4', 'audio/mpeg': 'mp3', 'image/jpeg': 'jpg', 'image/png': 'png', 'application/pdf': 'pdf' }[h.type] || '');
  const kind = kindOfMime(h.type) || ({ mp4: 'video', mov: 'video', webm: 'video', mp3: 'audio', m4a: 'audio', jpg: 'image', jpeg: 'image', png: 'image', pdf: 'file' }[ext]) || 'file';
  const title = name.replace(/\.[a-z0-9]{2,5}$/i, '');
  return { source, title, link, thumb, items: [{ id: url, title, kind, thumb: thumb || (kind === 'image' ? `${API}file?url=${encodeURIComponent(url)}&inline=1` : ''),
    options: [{ label: `${{ video: 'Video', audio: 'Audio', image: 'Image', file: 'File' }[kind]}, original ${(ext || 'file').toUpperCase()}`, url, size: h.size || 0, ext, kind, original: true }] }] };
}

// ---------- messages ----------
const ERR = {
  offline: ['You\u2019re offline', 'Haritt Save couldn\u2019t reach the internet. Check your connection and try again.'],
  not_found: ['Nothing at this link', 'The source says this item doesn\u2019t exist. It may have been removed, or the link is incomplete.'],
  private: ['This item isn\u2019t public', 'The source only shows it to people who are signed in or allowed. Haritt Save can only save public files.'],
  drive_private: ['This Drive file isn\u2019t shared publicly', 'In Google Drive, the owner needs to set General access to \u201cAnyone with the link\u201d. Very large files that Google can\u2019t scan for viruses also can\u2019t be saved from here.'],
  dropbox_private: ['This Dropbox link doesn\u2019t open a file', 'The link may have expired, or the owner turned off downloads for it.'],
  taken_down: ['This item was taken down', 'The Internet Archive has removed it from public view, so it can\u2019t be saved.'],
  no_feed: ['This show has no public feed', 'Some shows on Apple Podcasts are only in Apple\u2019s app, so there are no files to save.'],
  too_big: ['This page is too large to read', 'Paste the link of the file itself instead.'],
  not_supported: ['This site isn\u2019t supported', 'Haritt Save only reads sources that allow saving.'],
  upstream: ['The source didn\u2019t answer properly', 'It may be busy or down. Try again in a minute.'],
  unknown: ['Something went wrong', 'Try again. If it keeps happening, the link may not be supported.'],
};

// ---------- state and rendering ----------
const out = $('#out'), form = $('#form'), link = $('#link'), chip = $('#chip'), look = $('#look');
let S = null;  // { cls, result, pick: Set, opt: Map(itemId -> index), shown }
let busy = null;

function setChip() {
  if (form.classList.contains('multi')) { const n = allUrls(link.value).length; chip.hidden = !n; chip.className = 'chip'; $('span', chip).textContent = n ? plural(n, 'link') : ''; return; }
  const c = classify(link.value);
  if (c.kind === 'invalid') { chip.hidden = true; return; }
  chip.hidden = false;
  chip.className = 'chip' + (c.kind === 'blocked' || c.kind === 'unsupported' ? ' no' : '');
  $('span', chip).textContent = c.kind === 'blocked' ? `${c.label} isn\u2019t supported` : c.label;
}
function grow() { if (form.classList.contains('multi')) return; link.style.height = '54px'; link.style.height = Math.min(220, Math.max(54, link.scrollHeight)) + 'px'; }

function loading(label) {
  out.innerHTML = `<div class="card" aria-busy="true"><div class="sk"><div class="src">${label ? esc(label) + ' \u00b7 ' : ''}Reading the link\u2026</div><i style="width:70%"></i><i style="width:40%"></i><i class="big"></i><i style="width:55%"></i></div></div>`;
}
function message(title, body, alt, actions) {
  out.innerHTML = `<div class="card"><div class="msg"><h2>${esc(title)}</h2><p>${esc(body)}</p>${alt ? `<div class="alt"><b>What you can do</b>${esc(alt)}</div>` : ''}${actions || ''}</div></div>`;
}
function showError(e, c) {
  const k = ERR[e && e.code] ? e.code : 'unknown';
  let [t, b] = ERR[k];
  if (k === 'upstream' && c && c.label) b = `${c.label} didn\u2019t answer properly. It may be busy or down. Try again in a minute.`;
  if (k === 'private' && c && c.kind === 'mastodon') b = 'This server only shows the post to signed-in people, or the post is not public.';
  message(t, b, '', `<div class="acts"><button class="btn" type="button" data-act="retry">Try again</button></div>`);
}

function thumbOf(item, r) { return item.thumb || (item.kind === 'image' ? item.options[item.options.length - 1].url : '') || r.thumb || ''; }
function optSize(o) { return o.size ? fmtBytes(o.size) : ''; }
function metaLine(r, item) {
  const m = [];
  if (item && item.duration) m.push(fmtTime(item.duration));
  if (item && item.date) m.push(fmtDate(item.date));
  if (r.license) m.push(/^https?:/.test(r.license) ? (r.license.includes('publicdomain') ? 'Public domain' : r.license.includes('creativecommons') ? 'Creative Commons licence' : 'Licence on source') : r.license);
  return m;
}

function render() {
  const r = S.result;
  const head = `<div class="rhead"><div class="t"><div class="src"><span>${esc(r.source)}</span>${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener noreferrer">Open original</a>` : ''}</div><h2 class="rt">${esc(r.title)}</h2>${r.by ? `<p class="by">${esc(r.by)}</p>` : ''}${r.note ? `<p class="by">${esc(r.note)}</p>` : ''}</div><button class="close" type="button" data-act="clear" aria-label="Clear result">${I.x}</button></div>`;
  if (!r.items.length) { out.innerHTML = `<div class="card">${head}<div class="msg"><p>${esc(r.empty || 'Nothing to save here.')}</p></div></div>`; return; }
  if (r.items.length === 1) return renderOne(head, r, r.items[0]);
  renderMany(head, r);
}

function preview(item, r) {
  const o = item.options[S.opt.get(item.id) || 0], th = thumbOf(item, r);
  if (item.kind === 'image') return `<div class="pv"><img src="${esc(o.kind === 'image' && !o.original && o.url ? o.url : th || o.url)}" alt="${esc(item.alt || item.title)}" referrerpolicy="no-referrer" decoding="async"></div>`;
  if (item.kind === 'video') return `<div class="pv"><video controls playsinline preload="${o.proxy ? 'none' : 'metadata'}" ${th ? `poster="${esc(th)}"` : ''} src="${esc(playUrl(o))}"></video></div>`;
  if (item.kind === 'audio') return `<div class="pv audio">${th ? `<img src="${esc(th)}" alt="" referrerpolicy="no-referrer">` : ''}<audio controls preload="none" src="${esc(playUrl(o))}"></audio></div>`;
  return `<div class="pv file">${I.file}<span>${esc(o.ext.toUpperCase())} file${o.size ? `, ${fmtBytes(o.size)}` : ''}</span></div>`;
}
function renderOne(head, r, item) {
  const sel = S.opt.get(item.id) || 0;
  const opts = item.options.length > 1 ? `<div class="opts" role="radiogroup" aria-label="Quality">${item.options.map((o, i) => `<label class="opt"><input type="radio" name="q" value="${i}" ${i === sel ? 'checked' : ''}><span class="dot"></span><span class="ol">${esc(o.label)}</span><span class="os">${optSize(o)}</span></label>`).join('')}</div>` : '';
  const o = item.options[sel];
  const meta = [...metaLine(r, item), item.options.length === 1 ? o.label + (o.size ? `, ${fmtBytes(o.size)}` : '') : ''].filter(Boolean);
  const canPhotos = IOS && (item.kind === 'image' || item.kind === 'video') && (!o.size || o.size < 250_000_000) && navigator.canShare;
  const verb = { video: 'Save video', audio: 'Save audio', image: 'Save photo', file: 'Save file' }[item.kind];
  const two = item.kind === 'image' || item.kind === 'video';
  out.innerHTML = `<div class="card">${head}<div class="single${two ? ' two' : ''}">${preview(item, r)}<div class="side">${meta.length ? `<div class="meta">${meta.map(m => `<span>${esc(m)}</span>`).join('')}</div>` : ''}${opts}
    <div id="prog"></div>
    <div class="acts"><button class="btn primary" type="button" data-act="save1"><span class="bar"></span>${I.down}<span class="lbl">${verb}</span></button>${canPhotos ? `<button class="btn" type="button" data-act="photos">${I.photos}<span class="lbl">Save to Photos</span></button>` : ''}<button class="btn" type="button" data-act="copy">${I.link}<span class="lbl">Copy file link</span></button></div></div></div></div>`;
}

function renderMany(head, r) {
  const items = r.items, n = items.length, kinds = new Set(items.map(i => i.kind));
  const noun = r.feed ? 'episode' : kinds.size === 1 ? KIND[items[0].kind] : 'item';
  const visual = items.every(i => i.kind === 'image' || i.kind === 'video') && items.some(i => thumbOf(i, r));
  const q = (S.q || '').toLowerCase();
  const list = items.filter(i => !q || i.title.toLowerCase().includes(q));
  const shown = list.slice(0, S.shown);
  const picked = items.filter(i => S.pick.has(i.id));
  const total = picked.reduce((a, i) => a + (i.options[S.opt.get(i.id) || 0].size || 0), 0);
  const allPicked = picked.length === n;
  let body;
  if (visual) body = `<div class="grid">${shown.map(i => { const th = thumbOf(i, r); return `<label class="tile"><input type="checkbox" data-pick="${esc(i.id)}" ${S.pick.has(i.id) ? 'checked' : ''} aria-label="${esc(i.title)}">${th ? `<img src="${esc(th)}" alt="${esc(i.alt || i.title)}" loading="lazy" referrerpolicy="no-referrer">` : `<span class="ph">${I[i.kind] || I.file}</span>`}<span class="tk">${I.check}</span>${i.kind === 'video' ? `<span class="badge">${i.duration ? fmtTime(i.duration) : 'Video'}</span>` : ''}</label>`; }).join('')}</div>`;
  else body = `<div class="list">${shown.map(i => { const o = i.options[S.opt.get(i.id) || 0], th = i.thumb; const sub = [i.date ? fmtDate(i.date) : '', i.duration ? fmtTime(i.duration) : '', o.label.split(',').slice(1).join(',').trim() || o.ext.toUpperCase(), optSize(o)].filter(Boolean).join(' \u00b7 ');
    return `<label class="row"><input type="checkbox" data-pick="${esc(i.id)}" ${S.pick.has(i.id) ? 'checked' : ''}><span class="bx">${I.check}</span>${th ? `<img src="${esc(th)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}<span class="rl"><b>${esc(i.title)}</b><small>${esc(sub)}</small></span></label>`; }).join('')}</div>`;
  const more = list.length > S.shown ? `<button class="btn more" type="button" data-act="more">Show ${Math.min(30, list.length - S.shown)} more of ${list.length}</button>` : '';
  const search = n > 12 ? `<input class="search" type="search" placeholder="Find an episode or file" value="${esc(S.q || '')}" aria-label="Find" data-act="q">` : '';
  const tooBig = total > ZIP_MAX;
  const what = r.feed ? 'episode' : KIND[picked[0] ? picked[0].kind : 'file'], sz = total ? ` \u00b7 ${fmtBytes(total)}` : '';
  const cta = !picked.length ? `Choose what to save` : picked.length === 1 ? `Save 1 ${what}${sz}` : tooBig ? `Save ${picked.length} files${sz}` : `Save ${picked.length} as ZIP${sz}`;
  const meta = metaLine(r, null);
  out.innerHTML = `<div class="card">${head}${meta.length ? `<div class="meta">${meta.map(m => `<span>${esc(m)}</span>`).join('')}</div>` : ''}
    <div class="tools"><span class="count">${plural(n, noun)}${picked.length && !allPicked ? `, ${picked.length} chosen` : ''}</span><button class="lnk" type="button" data-act="all">${allPicked ? 'Clear choice' : 'Choose all'}</button>${search}</div>
    ${body}${more}
    <div class="sticky"><div id="prog"></div><div class="acts"><button class="btn primary" type="button" data-act="saveN" ${picked.length ? '' : 'disabled'}><span class="bar"></span>${I.down}<span class="lbl">${cta}</span></button></div>
    ${tooBig ? `<p class="note" style="margin-top:0;margin-bottom:0">Together these are over 1.5 GB, so each file saves on its own instead of in one ZIP.</p>` : ''}</div></div>`;
}

// ---------- saving ----------
const fileUrl = (o, name, inline) => `${API}file?url=${encodeURIComponent(o.url)}${name ? `&name=${encodeURIComponent(name)}` : ''}${o.page ? `&page=${encodeURIComponent(o.page)}${o.tt ? `&tt=${o.tt}` : ''}` : ''}${inline ? '&inline=1' : ''}`;
const playUrl = o => o.proxy ? fileUrl(o, '', true) : o.url;
function progress(text, frac, done) {
  const p = $('#prog'); if (!p) return;
  p.innerHTML = text ? `<div class="prog${done ? ' done' : ''}"><span>${esc(text)}</span>${frac != null && !done ? `<span class="pb"><i style="width:${Math.round(frac * 100)}%"></i></span>` : ''}${busy && !done ? `<button class="lnk" type="button" data-act="cancel" style="margin:0">Cancel</button>` : ''}</div>` : '';
}
async function fetchBlob(o, name, onBytes, signal) {
  const r = await fetch(fileUrl(o, name), { signal });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Fail(j.status === 404 ? 'not_found' : j.status === 403 || j.status === 401 ? 'private' : 'upstream'); }
  const total = +r.headers.get('Content-Length') || o.size || 0;
  const rd = r.body.getReader(), parts = []; let got = 0;
  for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onBytes && onBytes(got, total); }
  return new Blob(parts, { type: r.headers.get('Content-Type') || 'application/octet-stream' });
}
function saveBlob(blob, name) {
  const a = document.createElement('a'), u = URL.createObjectURL(blob);
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60_000);
}
function nativeSave(o, name) {
  const a = document.createElement('a'); a.href = fileUrl(o, name); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
function remember(r, n) {
  const h = hist().filter(x => x.l !== S.cls.url); h.unshift({ t: r.title, s: r.source, l: S.cls.url, n, at: Date.now() });
  localStorage.setItem('hs.hist', JSON.stringify(h.slice(0, 60))); histCount();
}
function btnState(act, label, frac) {
  const b = out.querySelector(`[data-act="${act}"]`); if (!b) return;
  if (label) $('.lbl', b).textContent = label;
  $('.bar', b) && ($('.bar', b).style.width = frac == null ? '0' : Math.round(frac * 100) + '%');
}

async function saveOne(photos) {
  const r = S.result, item = r.items[0], o = item.options[S.opt.get(item.id) || 0], name = fileNameFor(r, item, o);
  if (busy) return;
  const big = o.size > BLOB_MAX || (!o.size && item.kind === 'video' && !photos);
  if (big && !photos) {
    nativeSave(o, name); remember(r, 1);
    progress(`Your browser is saving \u2068${name}\u2069. Its downloads list shows the progress.`, null, true); return;
  }
  busy = new AbortController(); const act = photos ? 'photos' : 'save1';
  try {
    progress('Starting\u2026', 0);
    const blob = await fetchBlob(o, name, (g, t) => { progress(t ? `${fmtBytes(g)} of ${fmtBytes(t)}` : fmtBytes(g), t ? g / t : null); btnState(act, null, t ? g / t : null); }, busy.signal);
    if (photos) {
      const f = new File([blob], name, { type: blob.type });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (e) { if (e.name !== 'AbortError') throw e; busy = null; progress(''); btnState(act); return; } }
      else saveBlob(blob, name);
    } else saveBlob(blob, name);
    remember(r, 1); progress(photos ? 'Done. Choose Save Image or Save Video in the share sheet if you haven\u2019t.' : `Saved \u2068${name}\u2069`, 1, true);
  } catch (e) {
    if (e.name === 'AbortError') progress('Cancelled', null, true);
    else { progress(''); toast(ERR[e.code] ? ERR[e.code][0] : 'Couldn\u2019t save this file. Try again.'); }
  } finally { busy = null; btnState(act); }
}

async function saveMany() {
  const r = S.result; if (busy) return;
  const picked = r.items.filter(i => S.pick.has(i.id)); if (!picked.length) return;
  if (picked.length === 1) { const keep = r.items; S.result = { ...r, items: picked }; try { await saveOne(false); } finally { S.result = { ...r, items: keep }; } return; }
  const files = picked.map(i => { const o = i.options[S.opt.get(i.id) || 0]; return { i, o, name: fileNameFor(r, i, o) }; });
  // unique names inside the ZIP
  const used = new Map(); for (const f of files) { const k = f.name.toLowerCase(); if (used.has(k)) { const n = used.get(k) + 1; used.set(k, n); f.name = f.name.replace(/(\.[^.]+)?$/, ` (${n})$1`); } else used.set(k, 1); }
  const total = files.reduce((a, f) => a + (f.o.size || 0), 0);
  if (total > ZIP_MAX) {
    for (const [k, f] of files.entries()) { nativeSave(f.o, f.name); progress(`Sending ${k + 1} of ${files.length} to your browser\u2019s downloads`, (k + 1) / files.length); await new Promise(res => setTimeout(res, 900)); }
    remember(r, files.length); progress(`Your browser is saving ${files.length} files. If it asks, allow several downloads.`, null, true); return;
  }
  busy = new AbortController();
  try {
    const { downloadZip } = await import('./vendor/client-zip.js');
    let done = 0, k = 0; const signal = busy.signal;
    async function* gen() {
      for (const f of files) {
        k++; const r0 = await fetch(fileUrl(f.o, f.name), { signal });
        if (!r0.ok) throw new Fail('upstream');
        const tot = +r0.headers.get('Content-Length') || f.o.size || 0, rd = r0.body.getReader(); let got = 0; const kk = k;
        const stream = new ReadableStream({ async pull(c) { const { done: d, value } = await rd.read(); if (d) { c.close(); return; } got += value.length; done += value.length;
          const frac = total ? done / total : (kk - 1 + (tot ? got / tot : 0)) / files.length; progress(`File ${kk} of ${files.length}${total ? `, ${fmtBytes(done)} of ${fmtBytes(total)}` : ''}`, Math.min(1, frac)); btnState('saveN', null, Math.min(1, frac)); c.enqueue(value); },
          cancel() { rd.cancel(); } });
        yield { name: f.name, input: new Response(stream), lastModified: new Date() };
      }
    }
    progress('Starting\u2026', 0);
    const blob = await downloadZip(gen()).blob();
    const zname = zipNameFor(r);
    saveBlob(blob, zname); remember(r, files.length); progress(`Saved \u2068${zname}\u2069`, 1, true);
  } catch (e) {
    if (e.name === 'AbortError') progress('Cancelled', null, true);
    else { progress(''); toast(ERR[e.code] ? ERR[e.code][0] : 'Couldn\u2019t save these files. Try again.'); }
  } finally { busy = null; btnState('saveN'); }
}

// ---------- bulk (several links) ----------
async function bulk(urls) {
  const rows = urls.map(u => ({ u, c: classify(u), st: 'wait' }));
  const draw = () => {
    const ok = rows.filter(x => x.st === 'ok'), files = ok.reduce((a, x) => a + x.r.items.length, 0);
    out.innerHTML = `<div class="card"><div class="rhead"><div class="t"><div class="src">${plural(rows.length, 'link')}</div><h2 class="rt">${files ? `${plural(files, 'file')} ready` : 'Reading links\u2026'}</h2></div><button class="close" type="button" data-act="clear" aria-label="Clear result">${I.x}</button></div>
      <div class="list queue">${rows.map(x => `<div class="row"><span class="rl"><b>${esc(x.r ? x.r.title : x.u)}</b><small>${esc(x.r ? `${x.r.source} \u00b7 ${plural(x.r.items.length, 'file')}` : x.c.label || 'Link')}</small></span><span class="st ${x.st === 'ok' ? 'ok' : x.st === 'no' ? 'no' : ''}">${x.st === 'ok' ? 'Ready' : x.st === 'no' ? esc(x.why) : 'Reading'}</span></div>`).join('')}</div>
      <div class="sticky"><div id="prog"></div><div class="acts"><button class="btn primary" type="button" data-act="saveN" ${files ? '' : 'disabled'}><span class="bar"></span>${I.down}<span class="lbl">${files > 1 ? `Save ${files} as ZIP` : files ? 'Save 1 file' : 'Save'}</span></button></div></div></div>`;
  };
  draw();
  let i = 0;
  await Promise.all([0, 1, 2].map(async () => { while (i < rows.length) { const x = rows[i++];
    if (x.c.kind === 'blocked' || x.c.kind === 'unsupported' || x.c.kind === 'invalid') { x.st = 'no'; x.why = x.c.kind === 'blocked' ? 'Not supported' : 'Can\u2019t read'; draw(); continue; }
    try { x.r = await resolve(x.c); x.st = x.r.items.length ? 'ok' : 'no'; x.why = 'Nothing to save'; } catch (e) { x.st = 'no'; x.why = ERR[e.code] ? ERR[e.code][0] : 'Couldn\u2019t read'; } draw(); } }));
  // one combined result: the first (best) option of each file, in link order
  const items = []; rows.filter(x => x.st === 'ok').forEach((x, k) => x.r.items.forEach(it => items.push({ ...it, id: `${k}:${it.id}`, title: x.r.items.length > 1 ? `${x.r.title.slice(0, 40)} - ${it.title}` : x.r.title })));
  S = { cls: { url: urls.join(' '), kind: 'bulk' }, result: { source: 'Several links', title: `Haritt Save ${new Date().toISOString().slice(0, 10)}`, items }, pick: new Set(items.map(x => x.id)), opt: new Map(), shown: 999 };
}

// ---------- main flow ----------
async function go(text, opts = {}) {
  text = (text ?? link.value).trim(); if (!text) { link.focus(); return; }
  if (form.classList.contains('multi')) { const urls = allUrls(text); if (urls.length > 1) return bulk(urls); text = urls[0] || text; }
  const c = classify(text);
  if (c.kind === 'invalid') { message('That doesn\u2019t look like a link', 'Paste the full link of a post or file, like https://x.com/\u2026 or https://www.tiktok.com/@\u2026'); return; }
  if (c.kind === 'blocked') { message(`${c.block.name} isn\u2019t supported`, c.block.why, c.block.alt); return; }
  if (c.kind === 'unsupported') { message(`${c.label} can\u2019t be saved`, c.why); return; }
  const ask = Symbol(); go.cur = ask;
  look.disabled = true; loading(c.label);
  try {
    const r = await resolve(c);
    if (go.cur !== ask) return;
    const many = r.items.length > 1;
    S = { cls: c, result: r, opt: new Map(), shown: r.feed ? 20 : 60, q: '', pick: new Set(r.pick || (r.feed ? [] : r.items.map(i => i.id))) };
    if (r.feed && !r.pick && r.items[0]) S.pick.add(r.items[0].id);  // newest episode chosen
    render();
    if (opts.scroll !== false) out.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (!many) history.replaceState(null, '', `?url=${encodeURIComponent(c.url)}`);
  } catch (e) { if (go.cur === ask) showError(e, c); }
  finally { if (go.cur === ask) look.disabled = false; }
}

form.addEventListener('submit', e => { e.preventDefault(); go(); });
link.addEventListener('input', () => { setChip(); grow(); });
link.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !form.classList.contains('multi')) { e.preventDefault(); go(); } });
link.addEventListener('paste', () => setTimeout(() => { setChip(); grow(); if (!form.classList.contains('multi') && firstUrl(link.value)) go(); }, 0));
$('#paste').addEventListener('click', async () => {
  try { const t = await navigator.clipboard.readText(); if (!t.trim()) { toast('Your clipboard is empty'); return; }
    link.value = form.classList.contains('multi') && link.value.trim() ? link.value.trim() + '\n' + t.trim() : t.trim(); setChip(); grow(); if (!form.classList.contains('multi')) go(); }
  catch { link.focus(); toast(IOS ? 'Tap the box, then tap Paste' : 'Press Ctrl+V or long-press the box to paste'); }
});
$('#multi').addEventListener('click', () => {
  const on = form.classList.toggle('multi'); $('#multi').setAttribute('aria-pressed', on); $('#multi').textContent = on ? 'Paste one link' : 'Paste several links';
  link.placeholder = on ? 'Paste links, one per line' : 'Paste a link'; link.setAttribute('enterkeyhint', on ? 'enter' : 'go'); link.style.height = ''; grow(); setChip(); link.focus();
});

out.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'retry') go();
  else if (a === 'clear') { out.innerHTML = ''; S = null; history.replaceState(null, '', location.pathname); link.focus(); }
  else if (a === 'save1') saveOne(false);
  else if (a === 'photos') saveOne(true);
  else if (a === 'saveN') saveMany();
  else if (a === 'cancel') busy && busy.abort();
  else if (a === 'copy') { const it = S.result.items[0], o = it.options[S.opt.get(it.id) || 0]; navigator.clipboard.writeText(o.proxy ? fileUrl(o, fileNameFor(S.result, it, o)) : o.url).then(() => toast('File link copied'), () => toast('Couldn\u2019t copy. Long-press Open original instead.')); }
  else if (a === 'all') { const all = S.result.items.every(i => S.pick.has(i.id)); S.pick = new Set(all ? [] : S.result.items.map(i => i.id)); render(); }
  else if (a === 'more') { S.shown += 30; render(); }
});
out.addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'q') { const it = S.result.items[0]; S.opt.set(it.id, +t.value); const keep = window.scrollY; render(); window.scrollTo(0, keep); }
  else if (t.dataset.pick != null) { t.checked ? S.pick.add(t.dataset.pick) : S.pick.delete(t.dataset.pick);
    const card = t.closest('.card'); const keep = card ? card.getBoundingClientRect().top : 0; render(); const c2 = $('.card', out); if (c2) window.scrollBy(0, c2.getBoundingClientRect().top - keep);
    const again = out.querySelector(`[data-pick="${CSS.escape(t.dataset.pick)}"]`); again && again.focus({ preventScroll: true }); }
});
out.addEventListener('input', e => { if (e.target.dataset.act === 'q') { S.q = e.target.value; S.shown = 20; const pos = e.target.selectionStart; render(); const s = $('.search', out); if (s) { s.focus(); s.setSelectionRange(pos, pos); } } });

// ---------- what works, sheets, saved list ----------
$('#wl').innerHTML = SOURCES.map(s => `<div><b>${esc(s.name)}</b><span>${esc(s.what)}</span></div>`).join('');
function openD(id) { const d = $(id); d.showModal(); }
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
$('#openWorks').addEventListener('click', () => { $('#works').scrollIntoView({ behavior: 'smooth' }); });
$('#whyNot').addEventListener('click', e => { e.preventDefault(); openD('#dWhy'); });
$('#openPriv').addEventListener('click', e => { e.preventDefault(); openD('#dPriv'); });
const hist = () => { try { return JSON.parse(localStorage.getItem('hs.hist') || '[]'); } catch { return []; } };
// light (default) or dark, remembered on this device
function setTheme(t) {
  const d = t === 'dark'; document.documentElement.dataset.theme = d ? 'dark' : 'light';
  try { localStorage.setItem('hs.theme', d ? 'dark' : 'light'); } catch { }
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = d ? '#07080C' : '#F6F5F2';
  const b = $('#theme'); if (b) b.setAttribute('aria-label', d ? 'Light theme' : 'Dark theme');
}
$('#theme').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
if (document.documentElement.dataset.theme === 'dark') $('#theme').setAttribute('aria-label', 'Light theme');

function histCount() { const n = hist().length, el = $('#histN'); el.hidden = !n; el.textContent = n > 99 ? '99+' : n; }
function drawHist() {
  const h = hist();
  $('#histList').innerHTML = h.length ? h.map((x, k) => `<div class="row"><span class="rl"><b>${esc(x.t)}</b><small>${esc(x.s)} \u00b7 ${plural(x.n || 1, 'file')} \u00b7 ${esc(new Date(x.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }))}</small></span><button class="btn" type="button" data-again="${k}" style="height:38px;padding:0 14px;font-size:14px">Open</button></div>`).join('')
    : `<div class="empty">Things you save show up here. The list stays on this device.</div>`;
  $('#clearHist').hidden = !h.length;
}
$('#openHist').addEventListener('click', () => { drawHist(); openD('#dHist'); });
$('#clearHist').addEventListener('click', () => { localStorage.removeItem('hs.hist'); drawHist(); histCount(); });
$('#histList').addEventListener('click', e => { const b = e.target.closest('[data-again]'); if (!b) return; const x = hist()[+b.dataset.again]; $('#dHist').close(); if (form.classList.contains('multi') && !/\s/.test(x.l)) $('#multi').click(); link.value = x.l; setChip(); grow(); go(); });
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
$('#openInstall').addEventListener('click', e => {
  e.preventDefault();
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  $('#installBody').innerHTML = standalone ? `<p>Haritt Save is already on your home screen.</p>`
    : IOS ? `<p>Add Haritt Save to your home screen to open it like an app.</p><h3>On iPhone and iPad</h3><p>1. Open this page in Safari.<br>2. Tap the Share button.<br>3. Tap Add to Home Screen, then Add.</p>`
    : deferred ? `<p>Install Haritt Save to open it like an app.${ANDROID ? ' It also shows up in your phone\u2019s Share menu, so you can send a link straight to it.' : ''}</p><div class="acts" style="padding:8px 0 0"><button class="btn primary wide" type="button" id="doInstall">Install Haritt Save</button></div>`
    : `<p>Add Haritt Save to your home screen to open it like an app.</p><h3>On Android</h3><p>Open the browser menu and choose Add to Home screen or Install app. After that, Haritt Save shows up in the Share menu, so you can send a link straight to it.</p><h3>On a computer</h3><p>In Chrome or Edge, use the install button at the right end of the address bar.</p>`;
  openD('#dInstall');
  const di = $('#doInstall'); if (di) di.addEventListener('click', async () => { deferred.prompt(); await deferred.userChoice.catch(() => { }); deferred = null; $('#dInstall').close(); });
});
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
addEventListener('scroll', () => $('#top').classList.toggle('scrolled', scrollY > 4), { passive: true });
histCount();

// links shared to the app (Android share menu) or opened as haritt.com/save/?url=...
{
  const p = new URLSearchParams(location.search);
  const shared = p.get('url') || firstUrl(p.get('text') || '') || firstUrl(p.get('title') || '');
  if (shared) { link.value = shared; setChip(); grow(); go(shared, { scroll: true }); }
}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });

export const __test = { classify, resolve, render: () => render(), state: () => S };
