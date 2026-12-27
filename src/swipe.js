// Swiping left or right to move between the main sections.
const MIN_DISTANCE = 60; // px
const MAX_TIME = 600; // ms, slower drags are not swipes

// 1 = next section (finger moved left), -1 = previous, 0 = not a swipe.
export function swipeStep(dx, dy, ms) {
  if (ms > MAX_TIME || Math.abs(dx) < MIN_DISTANCE) return 0;
  // Clearly sideways, so scrolling at a slant never changes the section.
  if (Math.abs(dx) < Math.abs(dy) * 2) return 0;
  return dx < 0 ? 1 : -1;
}

export function setupSwipe(onSwipe) {
  let from = null;
  const cancel = () => (from = null);

  document.addEventListener(
    'touchstart',
    (e) => {
      cancel();
      if (e.touches.length > 1 || e.target.closest('input, textarea, .overlay')) return;
      const { clientX: x, clientY: y } = e.touches[0];
      from = { x, y, at: e.timeStamp };
    },
    { passive: true },
  );
  document.addEventListener('touchcancel', cancel, { passive: true });
  document.addEventListener(
    'touchend',
    (e) => {
      if (!from) return;
      const { clientX: x, clientY: y } = e.changedTouches[0];
      const step = swipeStep(x - from.x, y - from.y, e.timeStamp - from.at);
      cancel();
      if (step) onSwipe(step);
    },
    { passive: true },
  );
}
