import { stepBall } from './physics.js';
import { field } from './world.js';

const levels = {
  easy: { delay: 28, error: 58, jump: 0.35 },
  normal: { delay: 18, error: 36, jump: 0.65 },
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
  if (!last && w.ball.x === 640 && w.ball.y === 310) {
    const reaction = level.delay + Math.floor(rng() * 60);
    memory.set(p, { next: w.frame + reaction, difficulty, action: idle });
    return { ...idle };
  }
  const future = predict(w);
  const error = (rng() * 2 - 1) * level.error;
  const distance = (w.ball.x - p.x) * p.facing;
  const close = Math.abs(distance) < 160;
  // Después de tirar, cubrir el rechace desde nuestro campo. Perseguir el
  // disparo deja la espalda libre cuando el rival lo devuelve de cabeza.
  const advancing = w.ball.vx * p.facing > 220;
  const retreat = 640 - p.facing * 290;
  const incoming = w.ball.vx * p.facing < -300;
  const intercept = close ? w.ball.x : future.x;
  const guard = 640 - p.facing * 430;
  // Si llega un tiro, situarse delante de la línea y dejar que se acerque.
  // Así no desviamos hacia atrás un balón alto que ya nos sobrevuela.
  const target = (advancing ? retreat : incoming ? guard : intercept - p.facing * 75) + error;
  const dx = target - p.x - p.vx * 0.04;
  const action = {
    move: Math.abs(dx) < 12 ? 0 : Math.sign(dx),
    jump: !advancing && p.grounded && distance > 30 && w.ball.y < 455 && w.ball.y > 150 &&
      (!incoming || w.ball.vy > 0) &&
      (close || (incoming && distance < Math.abs(w.ball.vx) * 0.27)) && rng() < level.jump,
    kick: distance > 45 && distance + error < 140 && w.ball.y > p.y - 100
  };
  memory.set(p, { next: w.frame + level.delay, difficulty, action });
  return { ...action };
}
