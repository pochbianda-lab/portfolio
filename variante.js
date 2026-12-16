// un solo video alla volta
document.addEventListener('play', e => {
  if (!(e.target instanceof HTMLVideoElement)) return;
  document.querySelectorAll('main video').forEach(v => { if (v !== e.target) v.pause(); });
}, true);
// video di presentazione: parte con l'audio quando tocchi play
const pv0 = document.querySelector('.phone video'), pb0 = document.querySelector('.phone-play');
if (pv0 && pb0) {
  pb0.addEventListener('click', () => { pv0.controls = true; pv0.muted = false; pv0.play().catch(() => {}); });
  pv0.addEventListener('click', () => { if (pv0.paused && !pv0.controls) { pv0.muted = false; pv0.play().catch(() => {}); } });
  pv0.addEventListener('play', () => { pb0.hidden = true; pv0.controls = true; });
  pv0.addEventListener('ended', () => { pb0.hidden = false; });
}
// "Che lingua ti serve?": il video scelto si riproduce sul posto
document.querySelectorAll('.lang-btns').forEach(g => {
  const v = g.closest('.fmt-lang').querySelector('video');
  g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    v.pause(); v.poster = b.dataset.poster; v.src = b.dataset.video; v.setAttribute('aria-label', ({en: 'UGC example, ', de: 'UGC-Beispiel, ', fr: 'Exemple UGC, '}[document.documentElement.lang] || 'Esempio UGC, ') + b.dataset.label); v.load(); v.play().catch(() => {});
  }));
});
// filtri dentro Prodotti: ogni filtro mostra solo i suoi video
const grp = document.getElementById('prodotti');
function filtra(sub) {
  if (!grp) return;
  grp.querySelectorAll('.subfilter button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sub === sub)));
  let n = 0;
  grp.querySelectorAll('.clip').forEach(c => { const ok = !sub || c.dataset.sub === sub; c.hidden = !ok; if (ok) n++; if (!ok) { const v = c.querySelector('video'); if (v) v.pause(); } });
  const cnt = grp.querySelector('[data-count]'); if (cnt) cnt.textContent = n + ' ' + ({en: 'videos', de: 'Videos', fr: 'vidéos'}[document.documentElement.lang] || 'video');
  const row = grp.querySelector('.row'); if (row) row.scrollLeft = 0;
}
if (grp) grp.querySelectorAll('.subfilter button').forEach(b => b.addEventListener('click', () => filtra(b.dataset.sub)));
function daHash() { const m = location.hash.match(/^#prodotti-(.+)$/); if (m && grp.querySelector(`.subfilter [data-sub="${m[1]}"]`)) { filtra(m[1]); grp.scrollIntoView(); } }
document.querySelectorAll('.finder a[href^="#prodotti-"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); daHash(); }));
addEventListener('hashchange', daHash); if (grp) daHash();
// "Guarda un esempio": porta al selettore, sceglie Beat & Shots e lo fa partire (con audio: parte dal tocco)
document.querySelectorAll('a[data-beat]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const box = document.getElementById('lingua'); if (!box) return;
  const btn = box.querySelector('.lang-btns button[data-video*="beat"]');
  box.scrollIntoView({behavior: 'smooth', block: 'start'});
  if (btn) btn.click();
}));
