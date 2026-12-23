import test from 'node:test';
import assert from 'node:assert/strict';
import { createWorld, tick } from '../src/world.js';
import { decide } from '../src/bot.js';

function random(seed) {
  return () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32);
}

test('solo devuelve controles, sin modificar el mundo ni su predicción del balón', () => {
  for (const difficulty of ['easy', 'normal', 'hard']) {
    const w = createWorld({ difficulty });
    const before = structuredClone(w);
    for (const side of [0, 1]) {
      const { move, jump, kick } = decide(w, side, difficulty, random(42));
      assert.ok([-1, 0, 1].includes(move));
      assert.equal(typeof jump, 'boolean');
      assert.equal(typeof kick, 'boolean');
    }
    assert.deepEqual(w, before);
  }
});

for (const difficulty of ['easy', 'normal', 'hard']) {
  test(`${difficulty}: gana la mayoría al rival inmóvil sin golear de saque`, t => {
    let wins = 0;
    let losses = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const w = createWorld({ minutes: 1, difficulty });
      const rng = random(seed);
      const side = seed % 2;
      for (let i = 0; i < 36000 && w.phase !== 'final'; i++) {
        const actions = [];
        actions[side] = decide(w, side, difficulty, rng);
        tick(w, actions);
      }
      assert.ok(w.score[side] <= 12, `goleada en la semilla ${seed}: ${w.score.join('-')}`);
      if (w.score[side] > w.score[1 - side]) wins++;
      else if (w.score[side] < w.score[1 - side]) losses++;
    }
    t.diagnostic(`${wins} ganados, ${losses} perdidos`);
    assert.ok(wins >= 2 * losses, `${wins}-${losses}`);
  });
}

test('20 partidos de un minuto alternando lados: difícil supera a fácil', t => {
  let hardWins = 0;
  let easyWins = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const w = createWorld({ minutes: 1 });
    const rng = random(seed);
    const hard = seed % 2;
    for (let i = 0; i < 21600 && w.phase !== 'final'; i++) {
      tick(w, [0, 1].map(side => decide(w, side, side === hard ? 'hard' : 'easy', rng)));
      const { x, y, r } = w.ball;
      assert.ok(x >= r - 1 && x <= 2881 - r && y <= 776 - r,
        `balón fuera: semilla ${seed}, paso ${i}, (${x}, ${y})`);
    }
    assert.equal(w.phase, 'final', `partido atascado: ${seed}`);
    if (w.score[hard] > w.score[1 - hard]) hardWins++;
    else easyWins++;
  }
  t.diagnostic(`Difícil ${hardWins}, fácil ${easyWins}`);
  assert.ok(hardWins > easyWins);
});
