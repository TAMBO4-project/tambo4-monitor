/* Presentation only: no dataset, routing, fetching or polling ownership. */
(() => {
  if (window.monitorMotion) return;
  const nav = document.querySelector('.primary-nav');
  if (!nav) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const owned = new Set();
  const entrances = new Map();
  const indicator = document.createElement('span');
  indicator.className = 'navigation-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  const track = document.createElement('span');
  track.className = 'navigation-track';
  track.setAttribute('aria-hidden', 'true');
  track.append(indicator);
  nav.append(track);
  let indicatorAnimation, frame = 0, routeReady = false, themeReady = false, themeTimer;
  let lastTheme = document.body.classList.contains('dark-mode');
  const token = name => getComputedStyle(document.body).getPropertyValue(name).trim();
  const duration = name => preference.matches ? 0 : parseFloat(token(name)) || 0;
  function animate(node, keyframes, name, id) {
    const milliseconds = duration(name);
    if (!milliseconds || typeof node.animate !== 'function') return null;
    const animation = node.animate(keyframes, {duration:milliseconds, easing:token('--ease') || 'ease-out'});
    animation.id = id;
    owned.add(animation);
    animation.finished.then(() => owned.delete(animation), () => owned.delete(animation));
    return animation;
  }
  function align(animateMove = false) {
    const link = nav.querySelector('[aria-current="page"]');
    if (!link) return;
    const bounds = nav.getBoundingClientRect(), target = link.getBoundingClientRect();
    const from = getComputedStyle(indicator).transform;
    indicatorAnimation?.cancel();
    const transform = `translateX(${target.left-bounds.left}px) scaleX(${target.width})`;
    indicator.style.transform = transform;
    const wasPositioned = nav.classList.contains('indicator-ready');
    nav.classList.add('indicator-ready');
    if (animateMove && wasPositioned) indicatorAnimation = animate(indicator, [{transform:from}, {transform}], '--motion-navigation', 'monitor-navigation');
  }
  function scheduleAlignment() {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; align(); });
  }
  function route(page, changed) {
    const firstRoute = !routeReady;
    const shouldEnter = !firstRoute && changed;
    routeReady = true;
    if (changed) {
      for (const animation of entrances.values()) animation?.cancel();
      entrances.clear();
    }
    if (changed || firstRoute) align(shouldEnter);
    if (!shouldEnter) return;
    const view = document.querySelector(`[data-primary-view="${page}"]`);
    if (!view) return;
    const animation = animate(view, [{opacity:0, transform:'translateY(5px)'}, {opacity:1, transform:'translateY(0)'}], '--motion-page', 'monitor-page');
    if (animation) {
      entrances.set(view, animation);
      const finish = () => { if (entrances.get(view) === animation) entrances.delete(view); };
      animation.finished.then(finish, finish);
    }
  }
  function theme(dark) {
    const changed = themeReady && dark !== lastTheme;
    themeReady = true; lastTheme = dark;
    clearTimeout(themeTimer);
    document.body.classList.toggle('theme-transition', changed && !preference.matches);
    if (changed && !preference.matches) themeTimer = setTimeout(() => document.body.classList.remove('theme-transition'), duration('--motion-theme'));
  }
  preference.addEventListener('change', () => {
    if (preference.matches) {
      for (const animation of owned) animation.cancel();
      entrances.clear();
      clearTimeout(themeTimer);
      document.body.classList.remove('theme-transition');
    }
    scheduleAlignment();
  });
  if (typeof ResizeObserver === 'function') new ResizeObserver(scheduleAlignment).observe(nav);
  else window.addEventListener('resize', scheduleAlignment, {passive:true});
  document.fonts?.ready.then(scheduleAlignment);
  document.fonts?.addEventListener('loadingdone', scheduleAlignment);
  // Native details remain immediate, including keyboard/rapid open-close behavior.
  document.addEventListener('toggle', event => {
    const details = event.target;
    if (!(details instanceof HTMLDetailsElement)) return;
    if (!details.open && details.contains(document.activeElement)) details.querySelector('summary')?.focus();
  }, true);
  window.monitorMotion = {route, align:scheduleAlignment, theme};
})();
