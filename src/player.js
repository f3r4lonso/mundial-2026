const hz = 120;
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
    side, x: side ? 960 : 320, y: 620, facing: side ? -1 : 1,
    vx: 0, vy: 0, grounded: true, jumpHeld: false,
    kicking: false, kickProgress: 0, cooldown: 0
  };
  pose(p);
  return p;
}

function movePlayer(p, { move = 0, jump = false, kick = false } = {}) {
  const target = clamp(move, -1, 1) * 410;
  p.vx += clamp(target - p.vx, -42, 42);
  p.x = clamp(p.x + p.vx / hz, 48, 1232);
  if (jump && !p.jumpHeld && p.grounded) p.vy = -920;
  p.jumpHeld = jump;
  p.vy += 2200 / hz;
  p.y = Math.min(620, p.y + p.vy / hz);
  p.grounded = p.y === 620;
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
    a.x = clamp((a.x + b.x - gap) / 2, 48, 1232 - gap);
    b.x = a.x + gap;
  }
}

export function stepPlayers(players, actions) {
  const oldX = players.map(p => p.x);
  players.forEach((p, i) => movePlayer(p, actions[i]));
  const [a, b] = players;
  if (a.x <= b.x) separate(a, b);
  else separate(b, a);
  const colliders = [];
  for (const p of players) {
    p.vx = (p.x - oldX[p.side]) * hz;
    const previous = p.boot;
    pose(p);
    for (const material of ['head', 'body', 'boot']) {
      const boot = material === 'boot';
      if (boot && !p.kicking) continue;
      const { x, y, r } = p[material];
      colliders.push({
        ax: x, bx: x, ay: y, by: y, r, material,
        vx: boot ? (x - previous.x) * hz : p.vx,
        vy: boot ? (y - previous.y) * hz : p.vy
      });
    }
  }
  return colliders;
}
