import test from 'node:test';
import assert from 'node:assert/strict';
import { follow, frame } from '../src/camera.js';
import { view, width } from '../src/field.js';

test('las dos porterías nunca caben en la misma pantalla', () => {
  assert.ok(width - 2 * 110 > view);
});

test('centra la pelota y se frena en los extremos', () => {
  assert.equal(frame(1440), 640);
  assert.equal(frame(22), 0);
  assert.equal(frame(2858), 1280);
});

test('sigue con suavidad y no depende de cómo se repartan los pasos', () => {
  const once = follow(0, 2000, 10);
  assert.ok(once > 0 && once < frame(2000));
  assert.ok(Math.abs(follow(follow(0, 2000, 4), 2000, 6) - once) < 1e-9);
  assert.equal(follow(300, 2000, 0), 300);
});

test('la pelota no sale de cuadro ni a velocidad máxima', () => {
  let camera = 0;
  for (let x = 22; x <= 2858; x += 2400 / 120) {
    camera = follow(camera, x, 1);
    assert.ok(x >= camera + 22 && x <= camera + view - 22, `x=${x} cámara=${camera}`);
  }
});
