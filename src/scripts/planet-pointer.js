import { createReflections } from './reflections.js';

/** @param {HTMLElement} hero
 *  @param {Element | null} light */
export function trackPlanetPointer(hero, light = hero.querySelector('.planet-light')) {
  if (!light) return;
  const figure = hero.querySelector('.planet-person');
  const eyes = hero.querySelectorAll('.pupila');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let reflections;
  let x = 0;
  let y = 0;

  function hide() {
    cancelAnimationFrame(frame);
    frame = 0;
    reflections?.clear();
    eyes.forEach((eye) => eye.removeAttribute('transform'));
  }

  function paint() {
    frame = 0;
    const box = light.getBoundingClientRect();
    if (x < box.left || x > box.right || y < box.top || y > box.bottom) return hide();
    if (reflections === undefined) reflections = createReflections(light);
    reflections?.move(x - box.left, y - box.top, box);
    // The page shares one light field, but the gaze belongs to the hero.
    if (hero.dataset.visible === 'false' || y > hero.getBoundingClientRect().bottom) return;
    const face = figure.getBoundingClientRect();
    const dx = x - (face.left + face.width * 0.41);
    const dy = y - (face.top + face.height * 0.39);
    const distance = Math.hypot(dx, dy, 75);
    eyes.forEach((eye, i) => {
      const tx = (dx / distance - 0.87) * (i ? 43 : 28);
      eye.setAttribute('transform', 'translate(' + tx + ' ' + (dy / distance) * 30 + ')');
    });
  }

  function move(event) {
    if (event.pointerType === 'touch' || reduced.matches) return;
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(paint);
  }

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  window.addEventListener('pointermove', move, options);
  document.documentElement.addEventListener('pointerleave', hide, options);
  window.addEventListener('blur', hide, options);
  window.addEventListener('scroll', hide, options);
  window.addEventListener('resize', hide, options);
  document.addEventListener('visibilitychange', hide, options);
  reduced.addEventListener('change', hide, options);
  return () => {
    listeners.abort();
    hide();
    reflections?.dispose();
  };
}
