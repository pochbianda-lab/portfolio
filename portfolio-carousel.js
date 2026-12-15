for (const group of document.querySelectorAll('.portfolio-group')) {
  const track = group.querySelector('.portfolio-grid');
  const controls = group.querySelector('.portfolio-controls');
  const previous = controls.querySelector('[data-direction="previous"]');
  const next = controls.querySelector('[data-direction="next"]');
  const firstClip = track.querySelector('.portfolio-clip');

  function updateControls() {
    const limit = track.scrollWidth - track.clientWidth;
    const canScroll = limit > 2;
    controls.hidden = !canScroll;
    track.classList.toggle('with-controls', canScroll);
    if (canScroll) track.tabIndex = 0;
    else track.removeAttribute('tabindex');
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= limit - 2;
  }

  function move(direction) {
    const gap = parseFloat(getComputedStyle(track).columnGap);
    const distance = firstClip.getBoundingClientRect().width + gap;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({left: direction * distance, behavior: reducedMotion ? 'instant' : 'smooth'});
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, {passive: true});
  if ('ResizeObserver' in window) new ResizeObserver(updateControls).observe(track);
  else window.addEventListener('resize', updateControls);
  updateControls();
}

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const portrait = document.querySelector('.hero-showcase .photo');
if (portrait) {
  let zoomStart = 0;
  let zoomDistance = 200;
  let frameRequested = false;

  function measurePortrait() {
    const portraitTop = portrait.getBoundingClientRect().top + window.scrollY;
    zoomStart = Math.max(0, portraitTop - window.innerHeight * .78);
    zoomDistance = Math.min(230, window.innerHeight * .32);
    schedulePortrait();
  }

  function updatePortrait() {
    frameRequested = false;
    if (motionPreference.matches) return;
    const progress = Math.min(1, Math.max(0, (window.scrollY - zoomStart) / zoomDistance));
    const easedProgress = 1 - (1 - progress) ** 2;
    portrait.style.setProperty('--portrait-scale', 1 + .17 * easedProgress);
  }

  function schedulePortrait() {
    if (frameRequested || motionPreference.matches) return;
    frameRequested = true;
    requestAnimationFrame(updatePortrait);
  }

  window.addEventListener('scroll', schedulePortrait, {passive: true});
  window.addEventListener('resize', measurePortrait);
  motionPreference.addEventListener('change', measurePortrait);
  if ('ResizeObserver' in window) new ResizeObserver(measurePortrait).observe(portrait.closest('.hero'));
  measurePortrait();
}
