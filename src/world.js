import { defaults } from './tuning.js';
import { stepBall } from './physics.js';
import { createPlayer, stepPlayers } from './player.js';

function segment(material, ax, ay, bx, by, r = 0) {
  return { material, ax, ay, bx, by, r, vx: 0, vy: 0 };
}

export const field = [
  segment('post', 38, 390, 110, 390, 7),
  segment('post', 1170, 390, 1242, 390, 7),
  segment('net', 38, 390, 0, 620),
  segment('net', 1242, 390, 1280, 620),
  segment('ground', 0, 620, 1280, 620),
  segment('wall', 0, 0, 1280, 0),
  segment('wall', 0, 0, 0, 620),
  segment('wall', 1280, 0, 1280, 620)
];

function serve(w) {
  w.players = [createPlayer(0), createPlayer(1)];
  w.ball = { x: 640, y: 310, vx: 0, vy: 0, angle: 0, omega: 0,
    r: w.params.ballRadius ?? defaults.ballRadius };
  w.phase = w.remaining ? 'play' : 'golden';
  w.scorer = null;
}

export function createWorld({ minutes = 2, difficulty = 'normal', params = defaults } = {}) {
  const w = { params, difficulty, score: [0, 0], remaining: minutes * 60, frame: 0 };
  serve(w);
  return w;
}

function event(type, side = null, speed = 0) {
  return { type, speed, side };
}

function contactEvent(w, { material, speed }) {
  const type = { boot: 'kick', head: 'header', post: 'post' }[material] ?? 'bounce';
  let side = null;
  if (type === 'header' || type === 'kick') {
    const distance = p => Math.hypot(w.ball.x - p[material].x, w.ball.y - p[material].y);
    side = distance(w.players[0]) <= distance(w.players[1]) ? 0 : 1;
  }
  return event(type, side, speed);
}

function goal({ x, y, r }) {
  if (y - r <= 390) return null;
  if (x - r > 1170) return 0;
  if (x + r < 110) return 1;
  return null;
}

export function tick(w, actions = []) {
  if (w.phase === 'final') return [];
  w.frame++;
  if (w.phase === 'goal') {
    if (--w.celebration > 0) return [];
    serve(w);
    return [event('whistle')];
  }
  const events = w.frame === 1 ? [event('whistle')] : [];
  const bodies = stepPlayers(w.players, actions);
  const contacts = stepBall(w.ball, bodies.concat(field), w.params);
  // La salida de un pinzamiento puede interrumpir la última corrección
  // de los bordes. Conservar su impulso sin salir del recinto.
  const b = w.ball;
  b.x = Math.max(b.r, Math.min(1280 - b.r, b.x));
  b.y = Math.max(b.r, Math.min(620 - b.r, b.y));
  for (const hit of contacts) events.push(contactEvent(w, hit));
  w.scorer = goal(w.ball);
  if (w.scorer !== null) {
    w.score[w.scorer]++;
    events.push(event('goal', w.scorer));
    w.ball.vx = w.ball.vy = w.ball.omega = 0;
  }
  // Mantener el reloj en múltiplos de un paso sin acumular redondeo.
  w.remaining = Math.max(0, Math.round(w.remaining * 120) - 1) / 120;
  if (!w.remaining && w.score[0] !== w.score[1]) {
    w.phase = 'final';
    events.push(event('end', w.score[0] > w.score[1] ? 0 : 1));
  } else if (w.scorer !== null) {
    w.phase = 'goal';
    w.celebration = 240;
  } else if (!w.remaining) {
    w.phase = 'golden';
  }
  return events;
}
