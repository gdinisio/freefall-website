'use strict';
// Plays the story live where the computer can; everywhere else the page shows it as pictures and text.
(() => {
  const root = document.documentElement, still = () => { root.classList.remove('live'); root.classList.add('still'); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return still();
  const files = ['/engine.js', '/cues.js', '/film.js', '/story.js'], ours = files.slice();
  root.classList.add('live');
  addEventListener('error', e => { if (ours.some(f => e.filename?.endsWith(f))) still(); });
  const next = () => { const src = files.shift(); if (!src) return; const s = document.createElement('script'); s.src = src; s.onload = next; s.onerror = still; document.body.append(s); };
  addEventListener('DOMContentLoaded', next);
})();
