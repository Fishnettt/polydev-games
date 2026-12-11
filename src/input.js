export const input = {
  move: { x: 0, y: 0 },
  _stickId: null,
  _anchor: { x: 0, y: 0 },
};

const MAX_OFFSET = 44;
let _stickEl = null;

export function initInput() {
  const container = document.createElement('div');
  container.id = 'joystick';
  container.className = 'joystick';
  const base = document.createElement('div');
  base.className = 'joystick-base';
  const stick = document.createElement('div');
  stick.className = 'joystick-stick';
  _stickEl = stick;
  base.appendChild(stick);
  container.appendChild(base);
  document.body.appendChild(container);
  const rect = () => container.getBoundingClientRect();
  container.addEventListener('touchstart', (e) => {
    for (const t of e.changedTouches) {
      if (input._stickId !== null) break;
      input._stickId = t.identifier;
      const r = rect();
      input._anchor.x = t.clientX - r.left;
      input._anchor.y = t.clientY - r.top;
      _updateStickVisual(0, 0);
    }
    e.preventDefault();
  }, { passive: false });
  container.addEventListener('touchmove', (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier !== input._stickId) continue;
      const r = rect();
      const dx = t.clientX - r.left - input._anchor.x;
      const dy = t.clientY - r.top - input._anchor.y;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const clamped = Math.min(dist, MAX_OFFSET);
      const tNorm = clamped / MAX_OFFSET;
      input.move.x = Math.cos(angle) * tNorm;
      input.move.y = -Math.sin(angle) * tNorm;
      const sx = Math.cos(angle) * clamped;
      const sy = Math.sin(angle) * clamped;
      _updateStickVisual(sx, sy);
    }
    e.preventDefault();
  }, { passive: false });
  const clear = (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === input._stickId) {
        input._stickId = null;
        input.move.x = 0;
        input.move.y = 0;
        _updateStickVisual(0, 0);
        break;
      }
    }
  };
  container.addEventListener('touchend', clear, { passive: false });
  container.addEventListener('touchcancel', clear, { passive: false });
}

export function resetInput() {
  input.move.x = 0;
  input.move.y = 0;
  input._stickId = null;
}
function _updateStickVisual(sx, sy) {
  if (!_stickEl) return;
  _stickEl.style.transform = `translate(${sx}px, ${sy}px)`;
}
