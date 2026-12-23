import {
  barY, center, goalLine, ground, serveY, width
} from './field.js';
import { defaults } from './tuning.js';
import { stepBall } from './physics.js';
import { createPlayer, stepPlayers } from './player.js';

function segment(material, ax, ay, bx, by, r = 0) {
  return { material, ax, ay, bx, by, r, vx: 0, vy: 0 };
}

// Sin techo: las paredes suben mucho más de lo que puede volar el balón.
const sky = -10000;
const netX = 38;

export const field = [
  segment('post', netX, barY, goalLine, barY, 7),
  segment('post', width - goalLine, barY, width - netX, barY, 7),
  segment('net', netX, barY, 0, ground),
  segment('net', width - netX, barY, width, ground),
  segment('ground', 0, ground, width, ground),
  segment('wall', 0, sky, 0, ground),
  segment('wall', width, sky, width, ground)
];

function serve(w) {
  w.players = [createPlayer(0), createPlayer(1)];
  w.ball = { x: center, y: serveY, vx: 0, vy: 0, angle: 0, omega: 0,
    r: w.params.ballRadius ?? defaults.ballRadius };
  w.phase = w.remaining ? 'play' : 'golden';
  w.scorer = null;
}

export function createWorld({ minutes = 2, difficulty = 'normal', params = defaults, theme } = {}) {
  const w = { params, difficulty, theme, score: [0, 0], remaining: minutes * 60, frame: 0 };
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
  if (y - r <= barY) return null;
  if (x - r > width - goalLine) return 0;
  if (x + r < goalLine) return 1;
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
  b.x = Math.max(b.r, Math.min(width - b.r, b.x));
  b.y = Math.min(ground - b.r, b.y);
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
