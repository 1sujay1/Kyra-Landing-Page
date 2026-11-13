// Two-slide hero: arrows, dots, swipe and autoplay. Autoplay pauses on hover and
// focus, stops for good once the visitor starts the hero form, and is off for
// reduced motion. Inactive slides are inert so their links and fields can't be tabbed to.

import { $, $$, reducedMotion } from './lib';

const AUTOPLAY_MS = 7000;

export function initHeroSlider() {
  const root = $('[data-hero-slider]');
  if (!root) return;
  const slides = $$('[data-hero-slide]', root);
  const dots = $$<HTMLButtonElement>('[data-hero-dot]', root);
  let current = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));

  const show = (i: number) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, j) => {
      const on = j === current;
      s.classList.toggle('is-active', on);
      s.toggleAttribute('inert', !on);
      s.setAttribute('aria-hidden', String(!on));
      // Replay the slide's entrance animations (headline rise, form card)
      if (on && !reducedMotion()) s.getAnimations({ subtree: true }).forEach((a) => { a.cancel(); a.play(); });
    });
    dots.forEach((d, j) => d.setAttribute('aria-current', String(j === current)));
  };

  let timer = 0;
  let paused = false;
  let stopped = reducedMotion();
  // The hero changes height between slides, so only rotate while it is mostly on screen:
  // content further down the page never jumps while someone is reading it.
  let onScreen = true;
  new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { threshold: 0.5 }).observe(root);
  const restart = () => {
    clearInterval(timer);
    if (stopped) return;
    timer = window.setInterval(() => {
      if (!paused && onScreen && !document.hidden) show(current + 1);
    }, AUTOPLAY_MS);
  };

  dots.forEach((d, j) => d.addEventListener('click', () => { show(j); restart(); }));
  $('[data-hero-prev]', root)?.addEventListener('click', () => { show(current - 1); restart(); });
  $('[data-hero-next]', root)?.addEventListener('click', () => { show(current + 1); restart(); });

  // Swipe on touch screens
  let startX = 0;
  root.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { show(current + (dx < 0 ? 1 : -1)); restart(); }
  }, { passive: true });

  root.addEventListener('pointerenter', () => (paused = true));
  root.addEventListener('pointerleave', () => (paused = false));
  root.addEventListener('focusin', (e) => {
    paused = true;
    // Visitor started the form: never switch slides under them again
    if ((e.target as Element).closest('form')) { stopped = true; clearInterval(timer); }
  });
  root.addEventListener('focusout', () => (paused = false));

  show(current);
  restart();
}
