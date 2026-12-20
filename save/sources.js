// Haritt Save: link recognition and source parsers. Pure functions, used by the app and by the tests (node).
// Only sources that allow saving are supported. Platforms whose terms forbid downloading, or that need a login,
// are recognised and explained instead (BLOCKED). Nothing here talks to the network.

export const SOURCES = [
  { id: 'archive', name: 'Internet Archive', what: 'Videos, audio, books and images from archive.org' },
  { id: 'commons', name: 'Wikimedia Commons', what: 'Photos, video and audio in full resolution' },
  { id: 'bluesky', name: 'Bluesky', what: 'Photos and videos from public posts' },
  { id: 'mastodon', name: 'Mastodon', what: 'Photos, videos and audio from public posts on any server' },
  { id: 'podcast', name: 'Podcasts', what: 'Episodes from any RSS feed or Apple Podcasts link' },
  { id: 'drive', name: 'Google Drive', what: 'Files shared with "Anyone with the link"' },
  { id: 'dropbox', name: 'Dropbox', what: 'Files from shared links' },
  { id: 'direct', name: 'Direct links', what: 'Any link that ends in a video, audio, image or PDF file' },
  { id: 'page', name: 'Web pages', what: 'The main video, audio or image a page marks for sharing' },
];

const TOS = 'Its terms don\u2019t allow downloads by other apps, so Haritt Save doesn\u2019t support it.';
const DRM = 'It protects its videos and music so they play only in its own app, so Haritt Save doesn\u2019t support it.';
export const BLOCKED = [
  { hosts: ['youtube.com', 'youtu.be', 'youtube-nocookie.com'], name: 'YouTube', why: TOS, alt: 'With YouTube Premium you can save videos to watch offline in the YouTube app.' },
  { hosts: ['instagram.com', 'instagr.am'], name: 'Instagram', why: 'Instagram keeps posts behind a login and its terms don\u2019t allow downloads by other apps.', alt: 'To keep your own posts, use Download your information in Instagram\u2019s Accounts Center.' },
  { hosts: ['facebook.com', 'fb.watch', 'fb.com'], name: 'Facebook', why: 'Facebook keeps posts behind a login and its terms don\u2019t allow downloads by other apps.', alt: 'To keep your own photos and videos, use Download your information in Facebook\u2019s Accounts Center.' },
  { hosts: ['threads.net', 'threads.com'], name: 'Threads', why: TOS, alt: 'Your own posts are in Download your information in Meta\u2019s Accounts Center.' },
  { hosts: ['tiktok.com', 'douyin.com'], name: 'TikTok', why: TOS, alt: 'Tap Share, then Save video in the TikTok app, when the creator allows it.' },
  { hosts: ['x.com', 'twitter.com', 't.co'], name: 'X', why: TOS, alt: 'Your own posts and media are in Settings, Your account, Download an archive of your data.' },
  { hosts: ['reddit.com', 'redd.it'], name: 'Reddit', why: TOS, alt: 'Your own posts are in Reddit\u2019s data request, under Settings, Privacy.' },
  { hosts: ['pinterest.com', 'pin.it', 'pinterest.co.uk', 'in.pinterest.com'], name: 'Pinterest', why: TOS, alt: 'Pinterest lets you download some images from the pin\u2019s menu in its app.' },
  { hosts: ['snapchat.com'], name: 'Snapchat', why: TOS, alt: 'Your own Memories can be exported from Snapchat\u2019s My Data page.' },
  { hosts: ['linkedin.com', 'lnkd.in'], name: 'LinkedIn', why: TOS, alt: 'Your own data is in Settings, Data privacy, Get a copy of your data.' },
  { hosts: ['vimeo.com'], name: 'Vimeo', why: 'Vimeo shows a Download button on the video page when the creator allows it. Haritt Save doesn\u2019t read Vimeo links yet.', alt: 'Look for Download under the video on vimeo.com.' },
  { hosts: ['soundcloud.com', 'on.soundcloud.com'], name: 'SoundCloud', why: 'SoundCloud shows a Download option when the artist allows it. Haritt Save doesn\u2019t read SoundCloud links yet.', alt: 'Open the track\u2019s More menu on soundcloud.com and look for Download file.' },
  { hosts: ['twitch.tv'], name: 'Twitch', why: TOS, alt: 'Streamers can download their own past broadcasts from the Twitch creator dashboard.' },
  { hosts: ['netflix.com'], name: 'Netflix', why: DRM, alt: 'Use the Download button in the Netflix app.' },
  { hosts: ['primevideo.com'], name: 'Prime Video', why: DRM, alt: 'Use Download in the Prime Video app.' },
  { hosts: ['hotstar.com', 'jiohotstar.com', 'jiocinema.com'], name: 'JioHotstar', why: DRM, alt: 'Use Download in the JioHotstar app.' },
  { hosts: ['disneyplus.com'], name: 'Disney+', why: DRM, alt: 'Use Download in the Disney+ app.' },
  { hosts: ['sonyliv.com'], name: 'SonyLIV', why: DRM, alt: 'Use Download in the SonyLIV app.' },
  { hosts: ['zee5.com'], name: 'ZEE5', why: DRM, alt: 'Use Download in the ZEE5 app.' },
  { hosts: ['spotify.com', 'spotify.link'], name: 'Spotify', why: DRM, alt: 'Spotify Premium can download music and podcasts for offline listening in the app.' },
  { hosts: ['music.apple.com', 'tv.apple.com'], name: 'Apple Music and TV', why: DRM, alt: 'Use Download in the Apple Music or Apple TV app.' },
  { hosts: ['music.youtube.com'], name: 'YouTube Music', why: TOS, alt: 'YouTube Music Premium can download songs for offline listening.' },
  { hosts: ['jiosaavn.com', 'gaana.com', 'wynk.in'], name: 'Music streaming', why: DRM, alt: 'Use Download in the app with its premium plan.' },
];

const EXT = {
  video: ['mp4', 'm4v', 'mov', 'webm', 'mkv', 'ogv', 'avi', 'mpeg', 'mpg', 'm2v', 'wmv', 'flv', '3gp'],
  audio: ['mp3', 'm4a', 'aac', 'ogg', 'oga', 'opus', 'wav', 'flac'],
  image: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'heic', 'svg'],
  file: ['pdf', 'epub', 'zip'],
};
export function kindOfExt(ext) {
  ext = String(ext || '').toLowerCase();
  for (const k of Object.keys(EXT)) if (EXT[k].includes(ext)) return k;
  return null;
}
export function kindOfMime(m) {
  m = String(m || '').toLowerCase().split(';')[0].trim();
  if (m.startsWith('video/')) return 'video';
  if (m.startsWith('audio/')) return 'audio';
  if (m.startsWith('image/')) return 'image';
  if (m === 'application/pdf' || m === 'application/epub+zip' || m === 'application/zip') return 'file';
  return null;
}
export const extOf = p => { const m = /\.([a-z0-9]{2,5})$/i.exec(String(p || '').split(/[?#]/)[0]); return m ? m[1].toLowerCase() : ''; };

function hostMatch(host, list) { return list.some(h => host === h || host.endsWith('.' + h)); }

/** Finds the first link in pasted text (people paste "check this https://..." from share sheets). */
export function firstUrl(text) {
  const s = String(text || '').trim();
  const m = /https?:\/\/[^\s<>"'`]+/i.exec(s);
  if (m) return m[0].replace(/[),.;!?\]]+$/, '');
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(s)) return 'https://' + s;  // "archive.org/details/x"
  return '';
}
/** Several links, one per line or separated by spaces (bulk paste). */
export function allUrls(text) {
  const out = [], seen = new Set();
  for (const part of String(text || '').split(/\s+/)) { const u = firstUrl(part); if (u && !seen.has(u)) { seen.add(u); out.push(u); } }
  return out;
}

/** Recognises a link. Returns { kind, label, ... } with everything the app needs to fetch it. */
export function classify(input) {
  const raw = firstUrl(input);
  if (!raw) return { kind: 'invalid' };
  let u; try { u = new URL(raw); } catch { return { kind: 'invalid' }; }
  if (!/^https?:$/.test(u.protocol)) return { kind: 'invalid' };
  const host = u.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
  const path = decodeURIComponent(u.pathname);

  if (host === 'music.youtube.com') { const b = BLOCKED.find(x => x.name === 'YouTube Music'); return { kind: 'blocked', label: b.name, block: b, url: raw }; }
  const b = BLOCKED.find(x => hostMatch(host, x.hosts));
  if (b) return { kind: 'blocked', label: b.name, block: b, url: raw };

  // Internet Archive: /details/<id>[/<file>] or /download/<id>/<file>
  if (host === 'archive.org') {
    const m = /^\/(details|download|embed)\/([^/]+)(?:\/(.+))?/.exec(path);
    if (m) return { kind: 'archive', label: 'Internet Archive', id: m[2], file: m[1] === 'download' || m[1] === 'details' ? (m[3] || '') : '', url: raw };
  }
  // Wikimedia Commons file page, or an upload.wikimedia.org original
  if (host === 'commons.wikimedia.org') {
    const t = /^\/wiki\/(File:.+)$/.exec(path) || (u.searchParams.get('title') || '').match(/^(File:.+)$/);
    if (t) return { kind: 'commons', label: 'Wikimedia Commons', title: t[1].replace(/_/g, ' '), url: raw };
  }
  if (/(^|\.)wikipedia\.org$/.test(host)) {
    const t = /\/wiki\/[^#]*#\/media\/(File:.+)$/.exec(raw) || /^\/wiki\/(File:.+)$/.exec(path);
    if (t) return { kind: 'commons', label: 'Wikimedia Commons', title: decodeURIComponent(t[1]).replace(/_/g, ' '), url: raw };
  }
  // Bluesky post
  if (host === 'bsky.app') {
    const m = /^\/profile\/([^/]+)\/post\/([a-z0-9]+)/i.exec(path);
    if (m) return { kind: 'bluesky', label: 'Bluesky post', actor: m[1], rkey: m[2], url: raw };
  }
  // Apple Podcasts show or episode
  if (host === 'podcasts.apple.com') {
    const m = /\/id(\d+)/.exec(path);
    if (m) return { kind: 'podcast-apple', label: 'Apple Podcasts', id: m[1], episode: u.searchParams.get('i') || '', url: raw };
  }
  // Google Drive file
  if (host === 'drive.google.com' || host === 'docs.google.com' || host === 'drive.usercontent.google.com') {
    const m = /\/file\/d\/([A-Za-z0-9_-]{10,})/.exec(path);
    const id = m ? m[1] : (u.searchParams.get('id') || '');
    if (/\/drive\/folders\//.test(path)) return { kind: 'unsupported', label: 'Google Drive folder', why: 'Folders can\u2019t be saved yet. Open the folder and copy the link of each file, or paste several file links at once.', url: raw };
    if (host === 'docs.google.com' && !m) return { kind: 'unsupported', label: 'Google Docs', why: 'Docs, Sheets and Slides aren\u2019t media files. Use File, Download in Google Docs to save a copy.', url: raw };
    if (id && /^[A-Za-z0-9_-]{10,}$/.test(id)) return { kind: 'drive', label: 'Google Drive file', id, url: raw };
  }
  // Dropbox shared file
  if (host === 'dropbox.com' || host === 'dl.dropboxusercontent.com') {
    if (/^\/(s|scl\/fi|sh)\//.test(path) || host === 'dl.dropboxusercontent.com') {
      if (/^\/(sh|scl\/fo)\//.test(path)) return { kind: 'unsupported', label: 'Dropbox folder', why: 'Folders can\u2019t be saved yet. Copy the link of each file instead.', url: raw };
      const d = new URL(raw); d.searchParams.set('dl', '1');
      return { kind: 'dropbox', label: 'Dropbox file', file: d.toString(), name: path.split('/').pop(), url: raw };
    }
  }
  // Mastodon (and compatible servers): https://server/@user/<id> or /users/<user>/statuses/<id>
  {
    const m = /^\/@[A-Za-z0-9_.-]+(?:@[^/]+)?\/(\d{6,})$/.exec(path) || /^\/users\/[^/]+\/statuses\/(\d{6,})$/.exec(path);
    if (m) return { kind: 'mastodon', label: 'Mastodon post', host: u.host, id: m[1], url: raw };
  }
  const ext = extOf(path);
  // Podcast and RSS feeds
  if (['xml', 'rss'].includes(ext) || /\/(feed|rss|podcast)(\/|\.|$)/i.test(path) || /^(feeds?|rss|anchor\.fm|anchor\.fm\/s)$/.test(host.split('.')[0]) || host === 'anchor.fm' || host.endsWith('.libsyn.com') || host === 'feeds.megaphone.fm' || host === 'feeds.simplecast.com' || host === 'feeds.buzzsprout.com' || host === 'rss.art19.com' || host === 'feeds.acast.com' || host === 'feed.podbean.com') {
    if (!kindOfExt(ext)) return { kind: 'feed', label: 'Podcast feed', url: raw };
  }
  const k = kindOfExt(ext);
  if (k) return { kind: 'direct', label: { video: 'Video file', audio: 'Audio file', image: 'Image file', file: 'File' }[k], media: k, url: raw };
  return { kind: 'page', label: 'Web page', url: raw };
}

// ---------- helpers ----------
export function fmtBytes(n) {
  n = Number(n); if (!isFinite(n) || n <= 0) return '';
  const u = ['B', 'KB', 'MB', 'GB']; let i = 0; while (n >= 1000 && i < 3) { n /= 1000; i++; }
  return (i === 0 ? n : n < 10 ? n.toFixed(1) : Math.round(n)) + ' ' + u[i];
}
export function fmtTime(s) {
  s = Math.round(Number(s)); if (!isFinite(s) || s <= 0) return '';
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`;
}
/** "1:02:03", "62:03", "3723" or "PT1H2M3S" to seconds */
export function parseDuration(v) {
  v = String(v || '').trim(); if (!v) return 0;
  if (/^\d+(\.\d+)?$/.test(v)) return Math.round(+v);
  const iso = /^P(?:T)?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/i.exec(v);
  if (iso && (iso[1] || iso[2] || iso[3])) return (+(iso[1] || 0)) * 3600 + (+(iso[2] || 0)) * 60 + Math.round(+(iso[3] || 0));
  const p = v.split(':').map(Number); if (p.some(isNaN)) return 0;
  return p.reduce((a, b) => a * 60 + b, 0);
}
/** A safe file name: no slashes or control characters, keeps the extension. */
export function safeName(name, ext) {
  let n = String(name || 'file').replace(/[\u0000-\u001f\u007f<>:"/\\|?*]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'file';
  if (ext && !n.toLowerCase().endsWith('.' + ext.toLowerCase())) n += '.' + ext;
  return n;
}
const decodeEntities = s => String(s || '')
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[e]));
const stripTags = s => decodeEntities(String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
/** Shortens post text to a title at a word boundary. */
export function cut(t, n = 70) { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t.length <= n) return t; const c = t.slice(0, n); const i = c.lastIndexOf(' '); return (i > n * 0.6 ? c.slice(0, i) : c).replace(/[,.;:!?\s]+$/, '') + '\u2026'; }

// ---------- Internet Archive ----------
// https://archive.org/metadata/<id> returns { metadata, files: [{ name, format, size, source, length, width, height }] }
const IA_SKIP = /(_meta\.xml|_files\.xml|_reviews\.xml|_meta\.sqlite|\.torrent|_archive\.torrent|__ia_thumb\.jpg|_thumb\.jpg|\.afpk|_spectrogram\.png|_itemimage\.|\.gz$|_djvu\.txt|_djvu\.xml|_chocr|_hocr|_page_numbers\.json|_scandata\.xml|_jp2\.zip|_abbyy|\.ia\.mp4$|\.thumbs\/|\.asr\.)/i;
export function fromArchive(meta, id, onlyFile) {
  if (!meta || !Array.isArray(meta.files) || !meta.files.length) return null;
  const md = meta.metadata || {};
  const title = Array.isArray(md.title) ? md.title[0] : md.title || id;
  const dl = f => `https://archive.org/download/${encodeURIComponent(id)}/${f.split('/').map(encodeURIComponent).join('/')}`;
  const files = meta.files.filter(f => f && f.name && !IA_SKIP.test(f.name) && !/^__/.test(f.name));
  // group: the original and its derivatives (f.original points back at the source file)
  const groups = new Map();
  for (const f of files) {
    const k = kindOfExt(extOf(f.name)); if (!k) continue;
    const ok = f.source === 'derivative' && f.original ? kindOfExt(extOf(f.original)) : null;
    if (k === 'image' && (ok === 'video' || ok === 'audio')) continue;  // previews, spectrograms and animated GIFs made from a video or song
    const key = f.source === 'derivative' && f.original ? f.original : f.name;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(f);
  }
  const items = [];
  for (const [key, fs] of groups) {
    const orig = fs.find(f => f.name === key) || fs[0];
    const rank = { video: 0, audio: 1, image: 2, file: 3 };
    const kind = kindOfExt(extOf(key)) || fs.map(f => kindOfExt(extOf(f.name))).sort((a, b) => rank[a] - rank[b])[0];
    const opts = fs.map(f => {
      const ext = extOf(f.name), k = kindOfExt(ext);
      const h = Number(f.height) || 0;
      const label = (k === 'video' ? 'Video' : k === 'audio' ? (kind === 'video' ? 'Audio only' : 'Audio') : k === 'image' ? 'Image' : 'File') + (h ? `, ${h}p` : '') + `, ${ext.toUpperCase()}` + (f.source === 'original' ? ', original' : '');
      return { label, url: dl(f.name), size: Number(f.size) || 0, ext, kind: k, height: h, original: f.source === 'original' };
    }).filter(o => o.kind === kind || (kind === 'video' && o.kind === 'audio') || (kind === 'file' && o.kind === 'file'));
    // best first: original, then larger
    // best first: highest resolution, then formats every phone plays (MP4, MP3), then the original, then larger
    const common = o => /^(mp4|m4v|mp3|m4a|jpg|jpeg|png|pdf)$/.test(o.ext) ? 1 : 0;
    opts.sort((a, b) => (b.height - a.height) || (common(b) - common(a)) || (b.original - a.original) || (b.size - a.size));
    const name = fs.find(f => f.title)?.title || orig.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ');
    items.push({ id: key, title: String(name).split('/').pop(), kind, duration: parseDuration(orig.length || fs.find(f => f.length)?.length), options: opts,
      thumb: kind === 'image' ? dl((fs.find(f => /thumb|\.jpg$/i.test(f.name) && f.source === 'derivative') || orig).name) : '' });
  }
  if (!items.length) return null;
  // images: thumb of each image is the image itself (small ones load fast enough as previews)
  for (const it of items) if (it.kind === 'image' && !it.thumb) it.thumb = it.options[it.options.length - 1].url;
  const order = { video: 0, audio: 1, image: 2, file: 3 };
  items.sort((a, b) => order[a.kind] - order[b.kind] || a.title.localeCompare(b.title, undefined, { numeric: true }));
  let picked = items;
  if (onlyFile) { const f = items.filter(i => i.id === onlyFile || i.options.some(o => o.url.endsWith('/' + onlyFile.split('/').map(encodeURIComponent).join('/')))); if (f.length) picked = f; }
  return { source: 'Internet Archive', title: String(title), by: Array.isArray(md.creator) ? md.creator[0] : md.creator || '', thumb: `https://archive.org/services/img/${encodeURIComponent(id)}`,
    link: `https://archive.org/details/${encodeURIComponent(id)}`, license: md.licenseurl || '', items: picked };
}

// ---------- Wikimedia Commons ----------
// api.php?action=query&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800&titles=File:...
export function fromCommons(json) {
  const pages = json && json.query && json.query.pages; if (!pages) return null;
  const p = Object.values(pages)[0]; if (!p || p.missing !== undefined || !p.imageinfo || !p.imageinfo[0]) return null;
  const ii = p.imageinfo[0], ext = extOf(ii.url), kind = kindOfMime(ii.mime) || kindOfExt(ext) || 'file';
  const em = ii.extmetadata || {};
  const artist = em.Artist ? stripTags(em.Artist.value) : '';
  const lic = em.LicenseShortName ? em.LicenseShortName.value : '';
  const title = p.title.replace(/^File:/, '').replace(/\.[^.]+$/, '');
  const opts = [{ label: `${kind === 'image' ? 'Image' : kind === 'video' ? 'Video' : kind === 'audio' ? 'Audio' : 'File'}, original ${ext.toUpperCase()}` + (ii.width && kind !== 'audio' ? `, ${ii.width} \u00d7 ${ii.height}` : ''), url: ii.url, size: ii.size || 0, ext, kind, original: true }];
  if (kind === 'image' && ii.thumburl && ii.width > 1600) opts.push({ label: 'Image, 1600 px wide JPG', url: ii.thumburl.replace(/\/\d+px-/, '/1600px-'), size: 0, ext: extOf(ii.thumburl) || 'jpg', kind: 'image' });
  return { source: 'Wikimedia Commons', title, by: artist, license: lic, link: ii.descriptionurl || '', thumb: ii.thumburl || (kind === 'image' ? ii.url : ''),
    items: [{ id: p.title, title, kind, duration: Math.round(ii.duration || 0), options: opts, thumb: ii.thumburl || '' }] };
}

// ---------- Bluesky ----------
// public.api.bsky.app/xrpc/app.bsky.feed.getPostThread?uri=at://<did>/app.bsky.feed.post/<rkey>&depth=0
// Video originals come from the author's server: <pds>/xrpc/com.atproto.sync.getBlob?did=<did>&cid=<cid>
export function fromBluesky(thread, pds) {
  const post = thread && thread.thread && thread.thread.post; if (!post) return null;
  const did = post.author && post.author.did, rec = post.record || {}, ev = post.embed || {};
  const embed = ev.$type === 'app.bsky.embed.recordWithMedia#view' ? ev.media : ev;
  const remb = rec.embed && rec.embed.$type === 'app.bsky.embed.recordWithMedia' ? rec.embed.media : rec.embed;
  const items = [];
  const author = post.author.displayName || post.author.handle;
  const text = String(rec.text || '').trim();
  const base = text ? cut(text) : `Post by ${author}`;
  if (embed && embed.$type === 'app.bsky.embed.images#view' && Array.isArray(embed.images)) {
    embed.images.forEach((im, i) => {
      const r = remb && remb.images && remb.images[i];
      const mime = r && r.image && r.image.mimeType || 'image/jpeg', ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
      const cid = r && r.image && r.image.ref && (r.image.ref.$link || r.image.ref);
      const opts = [];
      if (pds && cid) opts.push({ label: `Image, original ${ext.toUpperCase()}`, url: `${pds}/xrpc/com.atproto.sync.getBlob?did=${encodeURIComponent(did)}&cid=${encodeURIComponent(cid)}`, size: r.image.size || 0, ext, kind: 'image', original: true });
      opts.push({ label: 'Image, full size JPG', url: im.fullsize, size: 0, ext: 'jpg', kind: 'image' });
      const w = im.aspectRatio && im.aspectRatio.width, h = im.aspectRatio && im.aspectRatio.height;
      if (w && opts[0].original) opts[0].label += `, ${w} \u00d7 ${h}`;
      items.push({ id: String(i), title: embed.images.length > 1 ? `Photo ${i + 1}` : 'Photo', kind: 'image', thumb: im.thumb, alt: im.alt || '', options: opts });
    });
  }
  if (embed && embed.$type === 'app.bsky.embed.video#view') {
    const r = remb && remb.video;
    const cid = embed.cid || (r && r.ref && (r.ref.$link || r.ref));
    const opts = [];
    if (pds && cid) opts.push({ label: 'Video, original MP4', url: `${pds}/xrpc/com.atproto.sync.getBlob?did=${encodeURIComponent(did)}&cid=${encodeURIComponent(cid)}`, size: (remb && remb.video && remb.video.size) || 0, ext: 'mp4', kind: 'video', original: true });
    if (opts.length) items.push({ id: 'video', title: 'Video', kind: 'video', thumb: embed.thumbnail || '', alt: embed.alt || '', options: opts,
      ratio: embed.aspectRatio ? embed.aspectRatio.width / embed.aspectRatio.height : 0 });
  }
  if (!items.length) return { source: 'Bluesky', title: base, by: author, items: [], empty: 'This post has no photos or videos.' };
  return { source: 'Bluesky', title: base, by: `${author} (@${post.author.handle})`, link: `https://bsky.app/profile/${post.author.handle}/post/${post.uri.split('/').pop()}`, thumb: items[0].thumb, items };
}
/** PDS address from a did:plc document, or did:web */
export function pdsFromDidDoc(doc) {
  const s = doc && Array.isArray(doc.service) && doc.service.find(x => x.id === '#atproto_pds' || x.type === 'AtprotoPersonalDataServer');
  const e = s && s.serviceEndpoint; return typeof e === 'string' && /^https:\/\//.test(e) ? e.replace(/\/$/, '') : '';
}

// ---------- Mastodon ----------
// https://<server>/api/v1/statuses/<id>
export function fromMastodon(st, host) {
  if (!st || !st.id) return null;
  const s = st.reblog || st;
  const author = s.account ? (s.account.display_name || s.account.username) : '';
  const text = stripTags(s.content || '');
  const items = (s.media_attachments || []).filter(m => m && m.type !== 'unknown').map((m, i) => {
    const kind = m.type === 'image' ? 'image' : m.type === 'audio' ? 'audio' : 'video'; // gifv is an MP4
    const ext = extOf(m.url) || (kind === 'image' ? 'jpg' : kind === 'audio' ? 'mp3' : 'mp4');
    const o = m.meta && m.meta.original || {};
    const label = (kind === 'image' ? 'Image' : kind === 'audio' ? 'Audio' : m.type === 'gifv' ? 'GIF as MP4' : 'Video') + `, original ${ext.toUpperCase()}` + (o.width && kind !== 'audio' ? `, ${o.width} \u00d7 ${o.height}` : '');
    const opts = [{ label, url: m.remote_url && !m.url ? m.remote_url : m.url, size: 0, ext, kind, original: true }];
    return { id: m.id || String(i), title: (s.media_attachments.length > 1 ? `${kind === 'image' ? 'Photo' : kind === 'audio' ? 'Audio' : 'Video'} ${i + 1}` : kind === 'image' ? 'Photo' : kind === 'audio' ? 'Audio' : 'Video'),
      kind, thumb: m.preview_url || '', alt: m.description || '', duration: Math.round(o.duration || 0), options: opts };
  });
  const title = text ? cut(text) : `Post by ${author}`;
  return { source: 'Mastodon', title, by: s.account ? `${author} (@${s.account.acct}${s.account.acct.includes('@') ? '' : '@' + host})` : '', link: s.url || '', thumb: items[0] && items[0].thumb || '', items,
    empty: items.length ? '' : 'This post has no photos, videos or audio.' };
}

// ---------- Podcast feeds (RSS 2.0) ----------
const tag = (xml, name) => { const m = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i').exec(xml); return m ? decodeEntities(m[1]).trim() : ''; };
const attr = (xml, name, a) => { const m = new RegExp(`<${name}\\s[^>]*?${a}\\s*=\\s*["']([^"']+)["']`, 'i').exec(xml); return m ? decodeEntities(m[1]) : ''; };
export function fromFeed(xml, feedUrl) {
  xml = String(xml || '');
  if (!/<(rss|feed|channel)[\s>]/i.test(xml)) return null;
  const head = xml.split(/<item[\s>]/i)[0];
  const title = stripTags(tag(head, 'title')) || 'Podcast';
  const by = stripTags(tag(head, 'itunes:author')) || stripTags(tag(head, 'author'));
  const thumb = attr(head, 'itunes:image', 'href') || tag(tag(head, 'image'), 'url');
  const items = [];
  const re = /<item[\s>]([\s\S]*?)<\/item>/gi; let m, n = 0;
  while ((m = re.exec(xml)) && n < 500) {
    const it = m[1], url = attr(it, 'enclosure', 'url'); if (!url) continue;
    const type = attr(it, 'enclosure', 'type'), len = Number(attr(it, 'enclosure', 'length')) || 0;
    const ext = extOf(url) || (type.includes('mpeg') ? 'mp3' : type.includes('mp4') ? (type.startsWith('video') ? 'mp4' : 'm4a') : 'mp3');
    const kind = kindOfMime(type) || kindOfExt(ext) || 'audio';
    const t = stripTags(tag(it, 'title')) || `Episode ${n + 1}`;
    const date = tag(it, 'pubDate'); const d = date ? new Date(date) : null;
    items.push({ id: tag(it, 'guid') || url, title: t, kind, date: d && !isNaN(d) ? d.toISOString().slice(0, 10) : '', duration: parseDuration(tag(it, 'itunes:duration')),
      thumb: attr(it, 'itunes:image', 'href') || '', options: [{ label: `${kind === 'video' ? 'Video' : 'Audio'}, ${ext.toUpperCase()}`, url: decodeEntities(url), size: len > 1000 ? len : 0, ext, kind, original: true }] });
    n++;
  }
  if (!items.length) return { source: 'Podcast', title, by, thumb, items: [], empty: 'This feed has no episodes with audio or video.' };
  return { source: 'Podcast', title, by, thumb, link: feedUrl || '', items, feed: true };
}

// ---------- Any web page: what it marks for sharing (Open Graph and <video>/<audio>) ----------
export function fromPage(html, pageUrl) {
  html = String(html || '').slice(0, 2_000_000);
  const metas = {};
  for (const m of html.matchAll(/<meta\s+[^>]*>/gi)) {
    const t = m[0];
    const k = (/(?:property|name)\s*=\s*["']([^"']+)["']/i.exec(t) || [])[1];
    const v = (/content\s*=\s*["']([^"']*)["']/i.exec(t) || [])[1];
    if (k && v && !metas[k.toLowerCase()]) metas[k.toLowerCase()] = decodeEntities(v);
  }
  const abs = s => { try { const x = new URL(decodeEntities(s), pageUrl); return /^https?:$/.test(x.protocol) ? x.toString() : ''; } catch { return ''; } };
  const title = metas['og:title'] || stripTags(tag(html, 'title')) || 'Web page';
  const found = [], seen = new Set();
  const add = (u, kind, label) => { u = abs(u); if (!u || seen.has(u) || /\.m3u8|\.mpd|blob:/i.test(u)) return; const ext = extOf(u); if (kind === 'video' && ext && !kindOfExt(ext)) return; seen.add(u); found.push({ u, kind, label, ext }); };
  for (const k of ['og:video:secure_url', 'og:video:url', 'og:video', 'twitter:player:stream']) if (metas[k]) add(metas[k], 'video', 'Video');
  for (const k of ['og:audio:secure_url', 'og:audio']) if (metas[k]) add(metas[k], 'audio', 'Audio');
  for (const m of html.matchAll(/<(video|audio|source)\s[^>]*src\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const t = m[0], typ = (/type\s*=\s*["']([^"']+)["']/i.exec(t) || [])[1] || '';
    const k = kindOfMime(typ) || kindOfExt(extOf(m[2])) || (m[1].toLowerCase() === 'audio' ? 'audio' : 'video');
    if (k === 'video' || k === 'audio') add(m[2], k, k === 'video' ? 'Video' : 'Audio');
  }
  for (const k of ['og:image:secure_url', 'og:image', 'twitter:image']) if (metas[k]) { add(metas[k], 'image', 'Image'); break; }
  const items = found.slice(0, 12).map((f, i) => ({ id: f.u, title: found.length > 1 ? `${f.label} ${i + 1}` : f.label, kind: f.kind, thumb: f.kind === 'image' ? f.u : (metas['og:image'] ? abs(metas['og:image']) : ''),
    options: [{ label: `${f.label}${f.ext ? ', ' + f.ext.toUpperCase() : ''}`, url: f.u, size: 0, ext: f.ext || (f.kind === 'image' ? 'jpg' : f.kind === 'audio' ? 'mp3' : 'mp4'), kind: f.kind }] }));
  let host = ''; try { host = new URL(pageUrl).hostname.replace(/^www\./, ''); } catch { }
  return { source: host || 'Web page', title: stripTags(title), by: metas['og:site_name'] || '', link: pageUrl, thumb: metas['og:image'] ? abs(metas['og:image']) : '', items,
    empty: items.length ? '' : 'This page doesn\u2019t mark any video, audio or image for sharing.' };
}

/** File name for a saved option, from the result and item titles. */
export function fileNameFor(result, item, opt) {
  const multi = result.items.length > 1;
  const base = multi ? (result.feed ? item.title : `${cut(result.title, 50)} - ${item.title}`) : result.title;
  return safeName(base.replace(/\u2026/g, ''), opt.ext);
}
