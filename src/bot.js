import { stepBall } from './physics.js';
import { field } from './world.js';

const levels = {
  easy: { delay: 42, error: 110, jump: 0.35 },
  normal: { delay: 24, error: 55, jump: 0.65 },
  hard: { delay: 10, error: 18, jump: 0.9 }
};
const memory = new WeakMap();
const idle = { move: 0, jump: false, kick: false };

// Proyección libre: no presupone cómo se moverá el otro jugador.
function predict(w) {
  const ball = { ...w.ball };
  for (let i = 0; i < 72; i++) {
    stepBall(ball, field, w.params);
    if (ball.y >= 590 && ball.vy >= 0) break;
  }
  return ball;
}

export function decide(w, side, difficulty = w.difficulty, rng = Math.random) {
  if (w.phase !== 'play' && w.phase !== 'golden') return { ...idle };
  const p = w.players[side];
  const last = memory.get(p);
  if (last && last.next > w.frame && last.difficulty === difficulty) return { ...last.action };
  const level = levels[difficulty];
  const future = predict(w);
  const error = (rng() * 2 - 1) * level.error;
  const distance = (w.ball.x - p.x) * p.facing;
  const close = Math.abs(distance) < 160;
  const target = (close ? w.ball.x : future.x) - p.facing * 62 + error;
  const dx = target - p.x - p.vx * 0.04;
  const action = {
    move: Math.abs(dx) < 12 ? 0 : Math.sign(dx),
    jump: p.grounded && w.ball.y < 455 && w.ball.y > 150 &&
      (close || Math.abs(future.x - p.x) < 135) && rng() < level.jump,
    kick: distance > 0 && distance + error < 140 && w.ball.y > p.y - 100
  };
  memory.set(p, { next: w.frame + level.delay, difficulty, action });
  return { ...action };
}
