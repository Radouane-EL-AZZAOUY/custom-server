const ATOM_NS = 'http://www.w3.org/2005/Atom';
const ITUNES_NS = 'http://itunes.apple.com/rss';

function getEntries(doc) {
  const byNs = doc.getElementsByTagNameNS(ATOM_NS, 'entry');
  if (byNs.length) return byNs;
  return doc.querySelectorAll('entry');
}

function getByTag(entry, localName) {
  const el = entry.getElementsByTagNameNS(ITUNES_NS, localName)[0];
  return el || entry.getElementsByTagName('im:' + localName)[0];
}

function getAuthor(entry) {
  const authorEl = entry.getElementsByTagNameNS(ATOM_NS, 'author')[0];
  if (authorEl) {
    const nameEl = authorEl.getElementsByTagNameNS(ATOM_NS, 'name')[0] || authorEl.querySelector('name');
    if (nameEl) return nameEl.textContent.trim();
  }
  const artistEl = getByTag(entry, 'artist');
  if (artistEl) return artistEl.textContent.trim();
  return '';
}

function parseEntry(entry) {
  const titleEl = entry.querySelector('title') || entry.getElementsByTagNameNS(ATOM_NS, 'title')[0];
  const imgEl = getByTag(entry, 'image');
  const title = (titleEl && titleEl.textContent.trim()) || 'Unknown';
  const image = imgEl ? imgEl.textContent.trim() : '';
  const author = getAuthor(entry);
  return { title, image, author };
}

export async function fetchTop10FromItunes(limit = 10) {
  const base = 'ax.itunes.apple.com/WebObjects/MZStoreServices.woa/ws/RSS/topsongs/limit=' + limit + '/xml';
  const protocol = document.location.protocol === 'https:' ? 'https:' : 'http:';
  const url = protocol + '//' + base;

  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) throw new Error('Fetch failed: ' + res.status);

  const xmlText = await res.text();
  const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
  const entries = getEntries(doc);

  return Array.from(entries).map(parseEntry);
}
