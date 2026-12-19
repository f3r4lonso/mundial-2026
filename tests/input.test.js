import assert from 'node:assert/strict';
import test from 'node:test';
import { createInput } from '../src/input.js';

function setup(onPause) {
  const win = new EventTarget();
  const button = control => Object.assign(new EventTarget(), {
    dataset: { control },
    setPointerCapture() {}
  });
  const controls = ['left', 'right', 'jump', 'kick'].map(button);
  const doc = Object.assign(new EventTarget(), { querySelectorAll: () => controls });
  const input = createInput({ win, doc, onPause });
  input.setActive(true);
  function send(target, type, data) {
    const event = Object.assign(new Event(type, { cancelable: true }), data);
    target.dispatchEvent(event);
    return event.defaultPrevented;
  }
  const key = (code, type = 'keydown', repeat = false) => send(win, type, { code, repeat });
  const touch = (index, pointerId, type = 'pointerdown') => send(controls[index], type, { pointerId });
  return { input, key, touch, win, doc };
}

const idle = { move: 0, jump: false, kick: false };

test('en solitario las dos zonas del teclado y espacio controlan la izquierda', () => {
  const { input, key } = setup();
  for (const [code, action] of Object.entries({
    KeyA: { move: -1 }, ArrowLeft: { move: -1 }, KeyD: { move: 1 }, ArrowRight: { move: 1 },
    KeyW: { jump: true }, ArrowUp: { jump: true }, KeyS: { kick: true },
    ArrowDown: { kick: true }, Space: { kick: true }
  })) {
    assert.ok(key(code));
    assert.deepEqual(input.readActions(), [{ ...idle, ...action }, idle]);
    key(code, 'keyup');
    assert.deepEqual(input.readActions(), [idle, idle]);
  }
});

test('dos jugadores independientes, direcciones opuestas se cancelan y espacio se ignora', () => {
  const { input, key } = setup();
  input.setMode(2);
  for (const code of ['KeyA', 'KeyD', 'KeyS', 'ArrowRight', 'ArrowUp', 'Space']) key(code);
  assert.deepEqual(input.readActions(), [{ ...idle, kick: true }, { ...idle, move: 1, jump: true }]);
  key('KeyD', 'keyup');
  assert.equal(input.readActions()[0].move, -1);
});

test('varios dedos sobre el mismo botón y cancelación parcial', () => {
  const { input, touch } = setup();
  touch(0, 7);
  touch(0, 8);
  touch(2, 9);
  touch(3, 10);
  touch(0, 7, 'pointerup');
  assert.deepEqual(input.readActions()[0], { move: -1, jump: true, kick: true });
  touch(2, 9, 'pointercancel');
  touch(3, 10, 'lostpointercapture');
  assert.deepEqual(input.readActions()[0], { ...idle, move: -1 });
  input.clear();
  assert.deepEqual(input.held(), []);
});

test('blur, visibilidad, giro y desactivación limpian teclado y punteros', () => {
  const { input, key, touch, win, doc } = setup();
  for (const [target, type] of [[win, 'blur'], [doc, 'visibilitychange'], [win, 'orientationchange']]) {
    key('KeyW');
    touch(1, 3);
    target.dispatchEvent(new Event(type));
    key('KeyW', 'keydown', true);
    assert.deepEqual(input.held(), []);
  }
  key('KeyA');
  input.setActive(false);
  assert.equal(key('Space'), false);
  assert.deepEqual(input.held(), []);
});

test('pausa una vez por pulsación y desmontaje completo', () => {
  let count = 0;
  const { input, key, touch } = setup(() => count++);
  key('KeyP');
  key('KeyP', 'keydown', true);
  key('Escape');
  input.destroy();
  key('KeyP');
  key('KeyW');
  touch(1, 3);
  assert.equal(count, 2);
  assert.deepEqual(input.held(), []);
});
