const wasd = ['KeyA', 'KeyD', 'KeyW', 'KeyS'];
const arrows = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];

export function createInput({ win = window, doc = document, onPause } = {}) {
  const keys = new Set();
  const fingers = new Map();
  const controls = doc.querySelectorAll('[data-control]');
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let active = false;
  let players = 1;

  function clear() {
    keys.clear();
    fingers.clear();
    for (const button of controls) {
      delete button.dataset.down;
      delete button.dataset.direction;
    }
  }

  win.addEventListener('keydown', event => {
    if (!active || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    const { code, repeat, target } = event;
    if (code === 'Escape' || code === 'KeyP') {
      event.preventDefault();
      if (!repeat) onPause?.();
      return;
    }
    if (target.isContentEditable || target.matches?.('input, textarea, select')) return;
    if (!wasd.includes(code) && !arrows.includes(code) && !(players === 1 && code === 'Space')) return;
    event.preventDefault();
    if (!repeat) keys.add(code);
  }, options);
  win.addEventListener('keyup', event => keys.delete(event.code), options);
  win.addEventListener('blur', clear, options);
  win.addEventListener('orientationchange', clear, options);
  doc.addEventListener('visibilitychange', clear, options);

  for (const button of controls) {
    const stick = button.dataset.control === 'stick';
    function moveStick(event) {
      const { left, top, width, height } = button.getBoundingClientRect();
      // Con el juego girado, su derecha es la parte de abajo de la pantalla.
      const offset = doc.documentElement?.classList.contains('rotated')
        ? (event.clientY - top) / height - 0.5
        : (event.clientX - left) / width - 0.5;
      button.dataset.direction = Math.abs(offset) < 0.12 ? '' : offset < 0 ? 'left' : 'right';
    }

    button.addEventListener('pointerdown', event => {
      if (!active || event.button > 0) return;
      event.preventDefault();
      if (stick && 'down' in button.dataset) return;
      button.setPointerCapture(event.pointerId);
      fingers.set(event.pointerId, button);
      button.dataset.down = '';
      if (stick) moveStick(event);
    }, options);
    function release(event) {
      fingers.delete(event.pointerId);
      for (const held of fingers.values()) if (held === button) return;
      delete button.dataset.down;
      delete button.dataset.direction;
    }
    if (stick) button.addEventListener('pointermove', event => {
      if (fingers.get(event.pointerId) === button) moveStick(event);
    }, options);
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, release, options);
    }
    button.addEventListener('contextmenu', event => event.preventDefault(), options);
  }

  function pressed(index, name, second) {
    if (second) return players === 2 && keys.has(arrows[index]);
    if (keys.has(wasd[index])) return true;
    if (players === 2) return false;
    if (keys.has(arrows[index]) || (name === 'kick' && keys.has('Space'))) return true;
    for (const button of fingers.values()) {
      if (button.dataset.control === name || button.dataset.direction === name) return true;
    }
    return false;
  }

  function action(second) {
    return {
      move: Number(pressed(1, 'right', second)) - Number(pressed(0, 'left', second)),
      jump: pressed(2, 'jump', second),
      kick: pressed(3, 'kick', second)
    };
  }

  return {
    readActions: () => [action(false), action(true)],
    held: () => [...keys, ...Array.from(fingers.values(), button => button.dataset.control)],
    clear,
    setActive(value) {
      active = value;
      if (!active) clear();
    },
    setMode(value) {
      players = value;
      clear();
    },
    destroy() {
      controller.abort();
      clear();
    }
  };
}
