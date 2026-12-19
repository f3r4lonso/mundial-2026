import assert from 'node:assert/strict';
import test from 'node:test';
import { stepBall } from '../src/physics.js';
import { defaults } from '../src/tuning.js';

const ball = (changes = {}) => ({
  x: 0, y: 0, vx: 0, vy: 0, r: 22, angle: 0, omega: 0, ...changes
});
const obstacle = (material, ax, ay, r, bx = ax, by = ay) =>
  ({ material, ax, ay, bx, by, r, vx: 0, vy: 0 });
const floor = obstacle('ground', -2000, 620, 0, 2000, 620);

test('caída de 300: bote alto, 4 o 5 botes visibles y reposo estable', () => {
  const b = ball({ y: 298 });
  const heights = [];
  for (let i = 0; i < 720; i++) {
    const vy = b.vy;
    stepBall(b, [floor], defaults);
    if (vy < 0 && b.vy >= 0) heights.push(598 - b.y);
  }
  const [firstHeight] = heights;
  const visibleBounces = heights.filter(h => h >= 20).length;
  assert.ok(firstHeight > 140 && firstHeight < 180, heights.join(', '));
  assert.ok([4, 5].includes(visibleBounces), heights.join(', '));
  assert.equal(b.y, 598);
  assert.equal(b.vy, 0);
  assert.deepEqual(stepBall(b, [floor], defaults), []);
});

test('el giro modifica el bote y la rodadura se frena hasta parar', () => {
  const forward = ball({ y: 597, vx: 200, vy: 600, omega: 20 });
  const back = { ...forward, omega: -20 };
  for (const b of [forward, back]) stepBall(b, [floor], defaults);
  assert.ok(forward.vx > back.vx);
  assert.ok(forward.omega < 20 && back.omega > -20);
  for (let i = 0; i < 960; i++) stepBall(forward, [floor], defaults);
  assert.deepEqual([forward.vx, forward.omega], [0, 0]);
});

test('vuelo de 1/120 s con gravedad, resistencia y sin comba', () => {
  const flightWithSpin = ball({ vx: 600, omega: 12 });
  const flightWithoutSpin = ball({ vx: 600 });
  for (const b of [flightWithSpin, flightWithoutSpin]) stepBall(b, [], defaults);
  assert.equal(flightWithSpin.x, flightWithoutSpin.x);
  assert.equal(flightWithSpin.y, flightWithoutSpin.y);
  assert.equal(flightWithSpin.angle, 0.1);
  assert.ok(flightWithSpin.x > 4.9 && flightWithSpin.x < 5);
  assert.ok(flightWithSpin.vy > 0);
});

for (const c of [
  obstacle('wall', 100, -500, 0, 100, 500),
  obstacle('head', 100, 0, 48),
  obstacle('post', 100, 0, 6, 250, 0)
]) {
  test(`impacto a velocidad máxima: ${c.material}`, () => {
    const b = ball({ vx: defaults.maxSpeed });
    const hits = [];
    for (let i = 0; i < 12; i++) {
      hits.push(...stepBall(b, [c], defaults));
      assert.ok(b.x <= 100 - c.r - b.r + 0.1);
      assert.ok(Math.hypot(b.vx, b.vy) <= defaults.maxSpeed);
    }
    assert.ok(b.vx < 0);
    assert.equal(hits.length, 1);
    assert.equal(hits[0].material, c.material);
    assert.ok(hits[0].speed > defaults.maxSpeed * 0.9);
  });
}

test('una bota rápida transmite velocidad sin superar el límite', () => {
  const b = ball();
  const boot = { ...obstacle('boot', -37, 0, 16), vx: defaults.maxSpeed };
  stepBall(b, [boot], defaults);
  assert.ok(b.vx > 0.95 * defaults.maxSpeed);
  assert.ok(Math.hypot(b.vx, b.vy) <= defaults.maxSpeed);
});

test('el pinzamiento se libera hacia arriba sin energía descontrolada y es repetible', () => {
  function replay() {
    const b = ball();
    const heads = [obstacle('head', -65, 0, 48), obstacle('head', 65, 0, 48)];
    const frames = [];
    for (let i = 0; i < 24; i++) {
      stepBall(b, heads, defaults);
      assert.ok(Math.hypot(b.vx, b.vy) <= defaults.maxSpeed);
      assert.ok(Math.abs(b.x) < 10);
      frames.push({ ...b });
    }
    assert.ok(b.y < -30);
    return frames;
  }
  assert.deepEqual(replay(), replay());
});

test('una patada encadena un roce con un palo que viene en sentido contrario', () => {
  const b = ball();
  const boot = { ...obstacle('boot', -27, 0, 16), vx: 2400 };
  // El palo pasa a 27,5 del centro (radios sumados: 28). Con saltos
  // relativos de 20 se omite el roce entre la patada y el fin del paso.
  const post = { ...obstacle('post', 3.5, 27.5, 6), vx: -2400 };
  const hits = stepBall(b, [boot, post], { gravity: 0, airDrag: 0 });
  assert.deepEqual(hits.map(hit => hit.material), ['boot', 'post']);
  assert.ok(b.vy < 0);
  assert.ok(Math.hypot(b.vx, b.vy) <= defaults.maxSpeed);
});

for (const y of [535, 555]) {
  const head = obstacle('head', 640, y, 48);
  for (const obstacles of [[floor, head], [head, floor]]) {
    test(`sale bajo la cabeza en y=${y} sin cruzar el suelo (${obstacles[0].material} primero)`, () => {
      const b = ball({ x: 640, y: 598 });
      for (let i = 0; i < 24; i++) {
        stepBall(b, obstacles, defaults);
        assert.ok(b.y <= 598.001, `paso ${i + 1}: y=${b.y}`);
        assert.ok(Math.hypot(b.vx, b.vy) <= defaults.releaseSpeed);
      }
      assert.ok(Math.abs(b.x - 640) > Math.sqrt(70 ** 2 - (598 - y) ** 2));
    });
  }
}
