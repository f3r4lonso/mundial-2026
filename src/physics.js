import { defaults } from './tuning.js';

function limitSpeed(b, max) {
  const speed = Math.hypot(b.vx, b.vy);
  if (speed > max) {
    const scale = (max - 1e-9) / speed;
    b.vx *= scale;
    b.vy *= scale;
  }
}

// Los extremos recibidos corresponden al final del paso. Retrocedemos
// ambos por igual para muestrear el movimiento relativo en cada subpaso.
function contact(b, c, remaining, startX, startY, dt) {
  const dx = c.bx - c.ax;
  const dy = c.by - c.ay;
  const x = b.x - c.ax + c.vx * remaining;
  const y = b.y - c.ay + c.vy * remaining;
  const length2 = dx * dx + dy * dy;
  const t = length2 ? Math.max(0, Math.min(1, (x * dx + y * dy) / length2)) : 0;
  const rx = x - t * dx;
  const ry = y - t * dy;
  const radius = b.r + c.r;
  const d2 = rx * rx + ry * ry;
  // Otra proyección puede llevar el centro al otro lado del segmento,
  // incluso más allá del radio. Conservar la cara del inicio del subpaso.
  if (t > 0 && t < 1) {
    const sx = startX - c.ax + c.vx * (remaining + dt);
    const sy = startY - c.ay + c.vy * (remaining + dt);
    const side = Math.sign(dx * sy - dy * sx);
    const signed = side * (dx * y - dy * x);
    if (side && signed <= 0) {
      const length = Math.sqrt(length2);
      return { nx: -side * dy / length, ny: side * dx / length, depth: radius - signed / length };
    }
  }
  if (d2 >= radius * radius) return;
  const d = Math.sqrt(d2);
  return { nx: d ? rx / d : 0, ny: d ? ry / d : -1, depth: radius - d };
}

function restitution(material, p) {
  switch (material) {
    case 'floor':
    case 'ground': return p.groundBounce;
    case 'body':
    case 'head': return p.headBounce;
    case 'post':
    case 'bar': return p.postBounce;
    case 'net': return p.netBounce;
    case 'boot': return p.bootBounce;
    default: return p.wallBounce;
  }
}

function resolve(b, c, { nx, ny, depth }, p, dt) {
  b.x += nx * depth;
  b.y += ny * depth;
  const vx = b.vx - c.vx;
  const vy = b.vy - c.vy;
  const speed = -(vx * nx + vy * ny);
  if (speed <= 0) return 0;
  const bounce = speed > p.restSpeed ? restitution(c.material, p) : 0;
  const normal = (1 + bounce) * speed;
  // Disco de masa unidad, I = r²/2: el impulso tangencial J reduce
  // el deslizamiento relativo en 3J contando traslación y giro.
  const slip = -ny * vx + nx * vy - b.omega * b.r;
  const maxFriction = p.friction * normal;
  const tangent = Math.max(-maxFriction, Math.min(maxFriction, -slip / 3));
  b.vx += nx * normal - ny * tangent;
  b.vy += ny * normal + nx * tangent;
  b.omega -= 2 * tangent / b.r;
  if (!bounce && (c.material === 'ground' || c.material === 'floor') &&
      Math.abs(slip + 3 * tangent) < 1e-6) {
    const loss = p.rollingDeceleration * dt;
    b.vx = Math.abs(b.vx) <= loss ? 0 : b.vx - Math.sign(b.vx) * loss;
    b.omega = b.vx / b.r;
  }
  limitSpeed(b, p.maxSpeed);
  return bounce ? speed : 0;
}

// Si dos normales se oponen y las correcciones no convergen, salir por
// el eje libre: arriba entre dos cabezas, lateralmente contra el suelo.
function release(b, first, second, p, startX, startY) {
  const vertical = Math.abs(first.nx - second.nx) > Math.abs(first.ny - second.ny);
  // No conservar la penetración en el último obstáculo del par.
  if (vertical) b.x = startX;
  else b.y = startY;
  b.vx = vertical ? 0 : (first.nx + second.nx < 0 ? -1 : 1) * p.releaseSpeed;
  b.vy = vertical ? -p.releaseSpeed : 0;
  limitSpeed(b, p.maxSpeed);
}

export function stepBall(b, colliders, params = defaults) {
  const p = params === defaults ? defaults : { ...defaults, ...params };
  b.r ??= p.ballRadius;
  b.angle ??= 0;
  b.omega ??= 0;
  limitSpeed(b, p.maxSpeed);
  let fastest = 0;
  for (const c of colliders) fastest = Math.max(fastest, Math.hypot(c.vx, c.vy));
  // Un golpe en cualquier subpaso puede acelerar el balón hasta el tope.
  const relative = p.maxSpeed + fastest;
  const steps = Math.max(1, Math.ceil(relative * p.dt / (b.r / 2)));
  const dt = p.dt / steps;
  const hits = new Map();
  let trapped = false;
  for (let i = 1; i <= steps; i++) {
    const startX = b.x;
    const startY = b.y;
    const remaining = (steps - i) * dt;
    const curve = p.magnus ? p.magnus * b.omega : 0;
    const ax = -p.airDrag * b.vx - curve * b.vy;
    const ay = p.gravity - p.airDrag * b.vy + curve * b.vx;
    b.vx += ax * dt;
    b.vy += ay * dt;
    limitSpeed(b, p.maxSpeed);
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.angle += b.omega * dt;

    for (let pass = 0; pass < 6; pass++) {
      let first;
      for (const c of colliders) {
        const hit = contact(b, c, remaining, startX, startY, dt);
        if (!hit || (pass && hit.depth < 0.001)) continue;
        if (pass === 5 && first && first.nx * hit.nx + first.ny * hit.ny < -0.75) {
          trapped = true;
          if (b.pinchTicks >= 4) {
            release(b, first, hit, p, startX, startY);
          } else {
            // Las proyecciones alternas amplifican incluso la pequeña
            // caída por gravedad. Descartarlas hasta decidir la salida.
            b.x = startX;
            b.y = startY;
            b.vx = b.vy = b.omega = 0;
          }
          break;
        }
        first ??= hit;
        const speed = resolve(b, c, hit, p, dt);
        if (speed > (hits.get(c) ?? 0)) hits.set(c, speed);
      }
      if (!first) break;
    }
  }
  if (trapped) b.pinchTicks = (b.pinchTicks ?? 0) + 1;
  else if (b.pinchTicks) b.pinchTicks = 0;
  return Array.from(hits, ([c, speed]) => ({ material: c.material, speed }));
}
