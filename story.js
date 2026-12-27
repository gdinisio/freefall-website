'use strict';
// Scrolling plays the film: the page's position sets the film's time, the orb and the sound waves keep living by themselves.
{
const root = document.documentElement, $ = s => document.querySelector(s);
const story = $('#story'), stage = $('#stage'), hero = $('#hero'), finale = $('#finale'), rail = $('#rail');
V = CUES.voice; h = CUES.hits;

// [film time, where on the way down]: moves get room, waiting gets little
const WAY = [[3.15, 0], [3.75, 50], [4.27, 105], [4.72, 155], [5.72, 255], [6.15, 290], [6.75, 360], [7.45, 420], [8.0, 480], [8.95, 580],
  [9.95, 665], [10.35, 700], [11.12, 785], [11.95, 865], [12.5, 905], [13.4, 1005], [13.55, 1025], [14.3, 1090], [15.6, 1205], [16.0, 1245],
  [16.5, 1310], [17.0, 1370], [18.95, 1480], [20.0, 1560], [20.42, 1600], [21.05, 1675], [21.75, 1745], [23.35, 1845], [23.7, 1880],
  [24.25, 1945], [25.0, 1995], [26.3, 2110], [26.86, 2155], [27.6, 2235], [27.95, 2290], [28.5, 2340], [29.7, 2440]];
const END = WAY.at(-1)[1], along = (v, a, b) => {
  let i = 1; while (i < WAY.length - 1 && v > WAY[i][a]) i++;
  const p = WAY[i - 1], q = WAY[i]; return p[b] + (q[b] - p[b]) * Math.min(1, Math.max(0, (v - p[a]) / (q[a] - p[a])));
};

// ---- the orb, filmed from the app itself: each state arrives, then breathes
const STATES = [[0, 18], [3.2, 0], [4.46, 1], [5.12, 2], [5.9, 3], [6.6, 4], [7.98, 5], [9.32, 6], [10.95, 7], [11.62, 8], [12.92, 9], [13.95, 13],
  [14.75, 10], [16.02, 11], [16.3, 12], [16.95, 13], [18.95, 14], [20.44, 12], [21.45, 13], [22.95, 15], [23.95, 13], [25.1, 16], [26.95, 17], [27.6, 13], [28.45, 18]];
const small = Math.min(innerWidth, innerHeight) < 700 || devicePixelRatio < 1.5;
const CW = small ? 366 : 586, CH = small ? 240 : 384, FPS = 20, N = 28, LOOP = 14;
const reels = Array.from({ length: 19 }, () => ({ blob: null, tex: null, bmp: null, used: 0, busy: false }));
const fetchReel = i => reels[i].blob ??= fetch(`/media/orb${small ? '-s' : ''}/${String(i).padStart(2, '0')}.webp`).then(r => { if (!r.ok) throw 0; return r.blob(); }).catch(() => (reels[i].blob = null));
function reel(i) {
  const r = reels[i]; r.used = LT;
  if (!r.tex && !r.busy) {
    r.busy = true;
    Promise.resolve(fetchReel(i)).then(b => b && createImageBitmap(b, { premultiplyAlpha: 'premultiply' })).then(b => { r.bmp = b || null; }).catch(() => {}).finally(() => { r.busy = false; });
  }
  return r;
}
function uploadOne() {
  const r = reels.find(r => r.bmp && !r.tex); if (!r) return;
  const old = reels.filter(x => x.tex).sort((a, b) => a.used - b.used);
  const spare = old.length >= 5 ? old[0] : null;
  r.tex = { t: texFrom(r.bmp, false, spare?.tex.t), w: r.bmp.width, h: r.bmp.height };
  if (spare) spare.tex = null;
  r.bmp.close(); r.bmp = null;
}
let now_ = null, before = null;
const frameOf = c => { let f = (LT - c.at) * FPS; if (f > N - 2) { const L = N - 2 - LOOP, q = (f - (N - 2)) % (2 * L); f = q < L ? N - 2 - q : LOOP + q - L; } return Math.max(0, f); };
function paint(c, o, a) {
  const f = frameOf(c), i = f | 0, at = n => [(n % 7) / 7, (n / 7 | 0) / 4], p = at(i), q = at(Math.min(N - 1, i + 1));
  img(T(o.x, o.y + 18.2 * o.k), c.r.tex, 244 * o.k, 160 * o.k, { uv: [...p, 1 / 7, 1 / 4], nx: [q[0] - p[0], q[1] - p[1]], mx: f - i, a });
}
globalThis.drawOrb = (o, a) => {
  let s = STATES.length - 1; while (s && STATES[s][0] > cur_t) s--;
  const id = STATES[s][1], r = reel(id);
  if (!WARM) for (const n of [s + 1, s - 1, s + 2]) if (STATES[n]) reel(STATES[n][1]);
  if (r.tex && now_?.id !== id && !WARM) { before = now_; now_ = { id, r, at: LT }; }
  const k = now_ ? Math.min(1, (LT - now_.at) / .14) : 0;
  if (before?.r.tex && k < 1) paint(before, o, a * (1 - k)); else before = null;
  if (now_?.r.tex) paint(now_, o, a * (before ? k : 1));
};

// ---- the opening plays by itself, once, on the way in
const film = document.createElement('video'); film.muted = film.playsInline = true; film.preload = 'auto';
let openTex = null, openDone = false, fade = 0;
const endOpening = () => { if (!openDone) { openDone = true; OPEN = 1; fade = LT; root.classList.add('ready'); } };
globalThis.drawOpening = () => {
  if (WARM) return;
  if (!openDone && film.currentTime > 1.75) root.classList.add('ready');
  if (!openDone && (film.ended || film.currentTime > 2.45 || cur_t > 3.22)) { if (reels[18].tex || cur_t > 3.22) endOpening(); }
  const a = openDone ? 1 - (LT - fade) / .3 : 1;
  if (a <= 0) { if (openTex) { gl.deleteTexture(openTex); openTex = null; film.removeAttribute('src'); film.load(); } return; }
  if (film.readyState >= 2) openTex = texFrom(film, false, openTex);
  if (openTex) img(T(0, -X.lift), { t: openTex, w: X.op[0], h: X.op[1] }, X.op[0] * X.oc, X.op[1] * X.oc, { a: openDone ? a : 1 });
};

// ---- the size of everything
let quality = 1, cssW = 0, cssH = 0;
function measure() {
  const w = stage.clientWidth, hh = stage.clientHeight; if (!w || !hh) return;
  const a = w / hh, tall = a < .86;
  const u = tall ? w / Math.max(1100, Math.min(1500, 1950 * a)) : Math.max(Math.min(w / 1920, hh / 1080), w / 2700);
  const changed = w !== cssW || hh !== cssH; cssW = w; cssH = hh;
  Object.assign(X, { w: w / u, h: hh / u, tall, u });
  X.kk = Math.max(1, Math.hypot(X.w, X.h) / 2 / 1101 * 1.06);
  X.lift = X.h * (tall ? .10 : .075); X.op = tall ? [832, 1802] : [1600, 900];
  X.oc = Math.max(X.w / X.op[0], (X.h + 2 * X.lift) / X.op[1]);
  X.oy = -X.lift - .06 * X.op[1] * X.oc; X.ok = X.oc * (tall ? 3.647 : 2.279); X.r = 34 * X.ok;
  const cap = tall || small ? 2.3e6 : 4.2e6, d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(cap / (w * hh))) * quality;
  size(Math.round(w * d), Math.round(hh * d));
  if (changed) {
    TK = Math.min(2, Math.max(1.25, d * u * 1.35));
    for (const k of ['deskf', 'sun']) { const p = Object.getOwnPropertyDescriptor(TX, k); if (p.value) { gl.deleteTexture(p.value.t); Object.defineProperty(TX, k, { configurable: true, get() { const t = LZ[k](); Object.defineProperty(TX, k, { value: t, configurable: true }); return t; } }); } }
    tracks();
    stage.style.setProperty('--u', u + 'px'); root.classList.toggle('tall', tall);
    hero.style.setProperty('--orb', `${(X.oy + X.r * 1.12) * u}px`); finale.style.setProperty('--orb', `${(X.oy + X.r * 1.12) * u}px`);
    story.style.height = `${END * (tall ? .62 : .74) + 100}lvh`;
  }
}

// ---- the clock
const reach = () => Math.max(1, story.offsetHeight - cssH), where = () => along(Math.min(1, Math.max(0, (scrollY - story.offsetTop) / reach())) * END, 1, 0);
const scrollTo_ = t => story.offsetTop + along(t, 0, 1) / END * reach();
const WARMUPS = [4.0, 5.6, 7.3, 8.9, 10, 11.9, 13.3, 14.5, 16.4, 17.4, 20.1, 20.9, 22.6, 24.6, 26.2, 27.6];
let t = where(), last = 0, slow = 0, seenFrames = 0, on = true, warmed = 0, chapter = -1;
const links = [...rail.querySelectorAll('a')], times = links.map(a => +a.dataset.t);
function tick(ms) {
  if (root.classList.contains('still')) return;
  requestAnimationFrame(tick);
  if (!on || document.hidden) { last = 0; return; }
  const dt = last ? Math.min(.1, (ms - last) / 1000) : 1 / 60; last = ms; draw(dt);
}
function draw(dt) {
  LT += dt;
  const goal = where(); t += (goal - t) * (1 - Math.exp(-dt * 9)); if (Math.abs(goal - t) < .0004) t = goal;
  const still = Math.abs(goal - t) < .002;
  // the pictures are drawn once while nothing moves, so scrolling never waits for them
  if (openDone && still && LT - fade > .5 && warmed < WARMUPS.length) { WARM = true; to(SCN); scene(WARMUPS[warmed++]); WARM = false; }
  uploadOne();
  to(SCN); scene(t); hideWords(); post(Math.round(LT * 60), { uV: .10 });
  // text of the page that sits on the film
  const up = 1 - Math.min(1, Math.max(0, (t - 3.17) / .18)), out = Math.min(1, Math.max(0, (t - 29.05) / .35));
  if (hero.dataset.a != up) { hero.dataset.a = up; hero.style.opacity = up; hero.style.transform = `translateY(${(1 - up) * -36}px)`; hero.inert = up < .5; }
  if (finale.dataset.a != out) { finale.dataset.a = out; finale.style.opacity = out; finale.style.transform = `translateY(${(1 - out) * 36}px)`; finale.inert = out < .5; }
  root.classList.toggle('day', t > 16.72 && t < 20.6 && scrollY < story.offsetTop + reach() + cssH * .9);
  let c = -1; times.forEach((x, i) => { if (t >= x - 1.0) c = i; });
  if (t > 28.6) c = -1;
  if (c !== chapter) { links[chapter]?.removeAttribute('aria-current'); links[c]?.setAttribute('aria-current', 'step'); chapter = c; }
  // too slow for this computer: fewer pixels
  if (openDone && warmed >= WARMUPS.length) { seenFrames++; if (dt > .024) slow++; if (seenFrames >= 60) { if (slow > 24 && quality > .45) { quality *= .8; measure(); } seenFrames = slow = 0; } }
}
links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: scrollTo_(times[i]), behavior: 'smooth' }); }));

measure();
new ResizeObserver(measure).observe(stage);
new IntersectionObserver(e => { on = e.at(-1).isIntersecting; if (!on) root.classList.remove('day'); }).observe(stage);
CV.addEventListener('webglcontextlost', () => root.classList.replace('live', 'still'));
const dartImage = new Image(); dartImage.src = '/media/dart.webp';
dartImage.decode().then(() => { TX.dart = { t: texFrom(dartImage), w: 256, h: 256 }; }).catch(() => { TX.dart = canvasTex(8, 8, 1, () => {}); });
TX.dart = canvasTex(8, 8, 1, () => {});
reel(18); reel(0);
if (t > 3.3) endOpening(); else {
  film.src = `/media/open${X.tall ? '-tall' : ''}.mp4`;
  film.play().catch(endOpening); film.addEventListener('error', endOpening); setTimeout(() => { if (film.currentTime < .1) endOpening(); }, 2500); setTimeout(endOpening, 6000);
}
requestAnimationFrame(tick);
// everything else about the orb is fetched quietly, in the order it is needed
addEventListener('load', async () => { for (const [, i] of STATES) await fetchReel(i); });
window.freefallStory = { at: x => { scrollTo({ top: scrollTo_(x), behavior: 'instant' }); t = x; }, run: s => { for (let i = 0; i < s * 60; i++) draw(1 / 60); }, get t() { return t; }, get size() { return [W, H, quality]; } };
}
