import { ground, playerMargin, playerStart, width } from './field.js';

const hz = 120;
const minX = playerMargin;
const maxX = width - playerMargin;
const kickFrames = Math.round(0.18 * hz);
const parts = { head: [112, 48], body: [35, 35] };
const clamp = (x, min, max) => Math.max(min, Math.min(max, x));

function pose(p) {
  for (const [name, [offset, r]] of Object.entries(parts)) {
    p[name] = { x: p.x, y: p.y - offset, r };
  }
  const swing = Math.sin(Math.PI * p.kickProgress);
  p.boot = { x: p.x + p.facing * (14 + 68 * swing), y: p.y - 16 - 26 * swing ** 3, r: 16 };
}

export function createPlayer(side) {
  const p = {
    side, x: side ? width - playerStart : playerStart, y: ground, facing: side ? -1 : 1,
    vx: 0, vy: 0, grounded: true, jumpHeld: false,
    kicking: false, kickProgress: 0, cooldown: 0
  };
  pose(p);
  return p;
}

function movePlayer(p, { move = 0, jump = false, kick = false } = {}) {
  const target = clamp(move, -1, 1) * 520;
  p.vx += clamp(target - p.vx, -53, 53);
  p.x = clamp(p.x + p.vx / hz, minX, maxX);
  if (p.x === minX || p.x === maxX) p.vx = 0;
  if (jump && !p.jumpHeld && p.grounded) p.vy = -920;
  p.jumpHeld = jump;
  p.vy += 2200 / hz;
  p.y = Math.min(ground, p.y + p.vy / hz);
  p.grounded = p.y === ground;
  if (p.grounded) p.vy = 0;

  if (p.cooldown) p.cooldown--;
  if (kick && !p.cooldown) p.cooldown = 42;
  const elapsed = 43 - p.cooldown;
  p.kicking = elapsed <= kickFrames;
  p.kickProgress = p.kicking ? elapsed / kickFrames : 0;
}

// Separación horizontal necesaria para cada par de círculos a su altura actual.
function separate(a, b) {
  let gap = 0;
  for (const [ay, ar] of Object.values(parts)) {
    for (const [by, br] of Object.values(parts)) {
      const dy = a.y - ay - (b.y - by);
      gap = Math.max(gap, Math.sqrt(Math.max(0, (ar + br) ** 2 - dy ** 2)));
    }
  }
  if (b.x - a.x < gap) {
    a.x = clamp((a.x + b.x - gap) / 2, minX, maxX - gap);
    b.x = a.x + gap;
    // Solo se comparte la velocidad de aproximación, nunca el desplazamiento
    // necesario para resolver la penetración al aterrizar.
    if (a.vx > b.vx) {
      const shared = (a.vx + b.vx) / 2;
      a.vx = b.vx = (a.x === minX && shared < 0) || (b.x === maxX && shared > 0) ? 0 : shared;
    }
  }
}

export function stepPlayers(players, actions) {
  players.forEach((p, i) => movePlayer(p, actions[i]));
  const [a, b] = players;
  if (a.x <= b.x) separate(a, b);
  else separate(b, a);
  const colliders = [];
  for (const p of players) {
    const previousOffset = p.boot.x - p.head.x;
    const previousY = p.boot.y;
    pose(p);
    for (const material of ['head', 'body', 'boot']) {
      const boot = material === 'boot';
      if (boot && !p.kicking) continue;
      const { x, y, r } = p[material];
      colliders.push({
        ax: x, bx: x, ay: y, by: y, r, material,
        vx: boot ? p.vx + (x - p.x - previousOffset) * hz : p.vx,
        vy: boot ? (y - previousY) * hz : p.vy
      });
    }
  }
  return colliders;
}
