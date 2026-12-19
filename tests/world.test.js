import test from 'node:test';
import assert from 'node:assert/strict';
import { createWorld, tick } from '../src/world.js';

function advance(w, n, actions) {
  for (let i = 0; i < n; i++) tick(w, actions);
}

test('solo vale el balón entero bajo el larguero en ambos lados', () => {
  for (const [x, y, score] of [
    [1191, 520, [0, 0]], [89, 520, [0, 0]], [1200, 320, [0, 0]],
    [1193, 520, [1, 0]], [87, 520, [0, 1]]
  ]) {
    const w = createWorld();
    Object.assign(w.ball, { x, y });
    tick(w);
    assert.deepEqual(w.score, score);
  }
});

test('última fracción: gol antes del final, sin repetir eventos', () => {
  const w = createWorld();
  w.remaining = 1 / 120;
  Object.assign(w.ball, { x: 1190, y: 520, vx: 600 });
  const events = tick(w);
  assert.deepEqual(w.score, [1, 0]);
  assert.equal(w.phase, 'final');
  assert.deepEqual(events.slice(-2).map(e => e.type), ['goal', 'end']);
  assert.deepEqual(tick(w), []);
});

test('reloj exacto y gol de oro', () => {
  const w = createWorld({ minutes: 1 });
  advance(w, 7199);
  assert.equal(w.phase, 'play');
  tick(w);
  assert.equal(w.phase, 'golden');
  assert.equal(w.remaining, 0);
  Object.assign(w.ball, { x: 80, y: 500 });
  tick(w);
  assert.equal(w.phase, 'final');
  assert.deepEqual(w.score, [0, 1]);
});

test('dos segundos de festejo con reloj parado y saque limpio', () => {
  const w = createWorld();
  w.ball.x = 1200;
  w.ball.y = 500;
  assert.equal(tick(w, [{ move: 1 }]).at(-1).side, 0);
  const time = w.remaining;
  advance(w, 239);
  assert.equal(w.phase, 'goal');
  assert.equal(tick(w)[0].type, 'whistle');
  assert.equal(w.phase, 'play');
  assert.equal(w.remaining, time);
  assert.deepEqual(w.ball, createWorld().ball);
  assert.deepEqual(w.players, createWorld().players);
});

test('acelera, frena y no repite salto en el aire ni manteniendo pulsado', () => {
  const w = createWorld();
  const p = w.players[0];
  tick(w, [{ move: 1, jump: true }]);
  const { vx, vy } = p;
  tick(w, [{ move: 1 }]);
  assert.ok(p.vx > vx && vx > 0);
  tick(w, [{ jump: true }]);
  assert.ok(p.vy > vy && p.vy < 0);
  advance(w, 150, [{ jump: true }]);
  assert.ok(p.grounded && p.y === 620 && p.vx === 0);
});

test('las cabezas se bloquean; la bota atraviesa al rival sin empujarlo', () => {
  const w = createWorld();
  const [a, b] = w.players;
  a.x = 300;
  b.x = 400;
  advance(w, 30, [{ move: 1 }, { move: -1 }]);
  assert.ok(b.x - a.x >= 96);
  const x = b.x;
  advance(w, 11, [{ kick: true }]);
  assert.ok(Math.hypot(a.boot.x - b.body.x, a.boot.y - b.body.y) < 51);
  assert.equal(b.x, x);
  advance(w, 12, [{ kick: true }]);
  assert.equal(a.kicking, false);
});

test('aterrizar sobre el rival separa los cuerpos sin producir impulso horizontal', () => {
  const w = createWorld();
  const [a, b] = w.players;
  Object.assign(a, { x: b.x, y: 458, vy: 450, grounded: false });
  for (let i = 0; i < 40; i++) {
    tick(w);
    for (const p of w.players) assert.equal(p.vx, 0);
  }
  assert.ok(a.grounded && b.x - a.x >= 96);
});

test('la bota golpea el balón y transmite velocidad', () => {
  const w = createWorld();
  Object.assign(w.ball, { x: w.players[0].x + 80, y: 598 });
  const events = Array.from({ length: 12 }, () => tick(w, [{ kick: true }])).flat();
  assert.ok(events.some(e => e.type === 'kick' && e.side === 0 && e.speed > 0));
  assert.ok(w.ball.vx > 300);
});
