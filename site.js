const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), { textContent: text ?? '' }, props);
const list = document.getElementById('list');

const row = (r, newest) => {
  const box = el('article', '', { className: 'version' }), info = el('div'), more = el('details');
  const day = new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  info.append(el('h3', `Freefall ${r.version}${r.beta ? ' (beta)' : ''}`),
    el('p', `${newest ? 'Newest version. ' : ''}${day}, ${Math.round(r.size / 1e6)} MB`));
  const get = el('a', 'Download', { href: r.url, className: `button small${newest ? ' first' : ''}` });
  get.setAttribute('aria-label', `Download Freefall ${r.version}`);
  more.append(el('summary', 'Details'));
  if (r.notes) more.append(el('p', r.notes));
  if (r.sha256) more.append(el('p', 'SHA-256, to check the file:'), el('code', r.sha256));
  box.append(info, get);
  if (more.childElementCount > 1) box.append(more);
  return box;
};

// Until there is a version to download, the buttons say so instead of leading nowhere.
const each = (q, f) => document.querySelectorAll(q).forEach(f);
const noDownload = words => { document.documentElement.classList.add('soon'); each('.get', a => { a.removeAttribute('href'); a.textContent = words; }); };
fetch('/api/releases').then(r => r.ok ? r.json() : Promise.reject()).then(all => {
  const newest = all.find(r => !r.beta);
  if (!newest) noDownload('Coming soon');
  if (!all.length) return list.replaceChildren(el('p', 'The first version isn’t out yet. It will appear here as soon as it is.'));
  list.replaceChildren(...all.map(r => row(r, r === newest)));
  if (newest) each('.latest', p => { p.textContent = `Free. Version ${newest.version}, ${Math.round(newest.size / 1e6)} MB. For Macs with Apple silicon, macOS 14 or later.`; });
}).catch(() => list.replaceChildren(el('p', 'The versions can’t be shown right now. Please try again in a few minutes.')));

// Only one film makes sound at a time.
const films = [...document.querySelectorAll('video[controls]')];
films.forEach(f => f.addEventListener('play', () => films.forEach(o => o !== f && o.pause())));
// A shade behind the header once the film is over.
new IntersectionObserver(e => document.documentElement.classList.toggle('past', !e.at(-1).isIntersecting)).observe(document.getElementById('story'));
// Dark letters in the header while it stands on the light part.
const light = document.querySelector('.daylight');
new IntersectionObserver(e => document.documentElement.classList.toggle('lit', e.at(-1).isIntersecting), { rootMargin: '-36px 0px -95% 0px' }).observe(light);
