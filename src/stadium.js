// Estadio y césped vistos de frente, dibujados a lo largo de toda la cancha.
import { center, goalLine, ground, height, width } from './field.js';

const ink = '#1b1740';
const shirts = ['#e4483f', '#f2872f', '#f7c948', '#3f7fc4', '#5aa46a', '#8a6bb8', '#e9e6dc'];
const skins = ['#f1b98a', '#d99a6c', '#a86f4c'];
const boards = ['#d8433f', '#2f6fae', '#ee8230', '#f4cd46', '#2b3a70'];
const grassTop = ground - 35;

function rect(ctx, x, y, w, h, fill, line = 0) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  if (line) {
    ctx.lineWidth = line;
    ctx.strokeStyle = ink;
    ctx.strokeRect(x, y, w, h);
  }
}

// Azar repetible: el público es el mismo en todos los partidos.
function random(seed) {
  return () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32);
}

// Un ambiente por ronda de la campaña; el partido suelto se juega de noche.
const themes = {
  day: { sky: ['#6ec3ee', '#c4ecfb'], lamps: '#6b7292', dim: 0.06, clouds: true },
  sunset: { sky: ['#e97f78', '#ffc36b'], lamps: '#fff3b0', dim: 0.16, shade: '120, 50, 30', clouds: true, flags: true },
  dusk: { sky: ['#241c55', '#8a3b7c'], lamps: '#fff3b0', dim: 0.24, stars: true, flares: true },
  night: { sky: ['#15112f', '#2b2358'], lamps: '#fff3b0', dim: 0.27, stars: true },
  final: { sky: ['#0b0a2a', '#1f2a68'], lamps: '#ffe27a', dim: 0.2, stars: true, gold: true }
};

function sky(ctx, rng, theme) {
  const fill = ctx.createLinearGradient(0, 0, 0, 260);
  fill.addColorStop(0, theme.sky[0]);
  fill.addColorStop(1, theme.sky[1]);
  rect(ctx, 0, 0, width, grassTop, fill);
  if (theme.stars) {
    ctx.fillStyle = theme.gold ? '#ffe9a0' : '#8fa0d0';
    for (let i = 0; i < 70; i++) ctx.fillRect(rng() * width, rng() * 170, 3, 3);
  }
  if (theme.clouds) {
    ctx.fillStyle = 'rgba(255, 255, 255, .7)';
    for (let x = 120; x < width; x += 430) {
      const y = 40 + rng() * 70;
      for (const [dx, r] of [[0, 22], [30, 32], [64, 20]]) {
        ctx.beginPath();
        ctx.arc(x + dx, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

// Banderines, bengalas, pancartas y confeti según la ronda.
function party(ctx, rng, theme) {
  if (theme.flags) {
    for (let x = 40; x < width; x += 74) {
      const y = 300 + rng() * 300;
      rect(ctx, x, y, 3, 26, ink);
      rect(ctx, x + 3, y, 22, 14, shirts[Math.floor(rng() * shirts.length)], 2);
    }
  }
  if (theme.flares) {
    for (let x = 200; x < width; x += 410) {
      const y = 360 + rng() * 220;
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = `rgba(255, ${120 + i * 20}, ${110 + i * 20}, ${0.5 - i * 0.06})`;
        ctx.beginPath();
        ctx.arc(x + rng() * 16, y - i * 15, 9 + i * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  if (theme.gold) {
    for (let x = 150; x < width; x += 360) {
      rect(ctx, x, 226, 60, 92, '#f4cd46', 4);
      rect(ctx, x + 22, 244, 16, 48, '#fff1a8');
    }
    for (let i = 0; i < 520; i++) {
      rect(ctx, rng() * width, rng() * (grassTop - 70), 5, 11, ['#ffcd35', '#fff1d2', '#f4a62a'][i % 3]);
    }
  }
}

function floodlight(ctx, x, lamps) {
  rect(ctx, x - 26, 150, 10, 75, '#59617f', 3);
  rect(ctx, x + 16, 150, 10, 75, '#59617f', 3);
  rect(ctx, x - 68, 82, 136, 72, '#8d96b4', 4);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      rect(ctx, x - 59 + col * 24, 91 + row * 20, 18, 14, lamps);
    }
  }
}

function roof(ctx) {
  rect(ctx, 0, 215, width, 85, '#2c3556');
  rect(ctx, 0, 208, width, 18, '#9aa3bd', 3);
  for (let x = 0; x <= width; x += 240) rect(ctx, x - 7, 226, 14, 74, '#59617f', 3);
}

function spectator(ctx, x, y, rng) {
  ctx.lineWidth = 2;
  ctx.strokeStyle = ink;
  ctx.fillStyle = shirts[Math.floor(rng() * shirts.length)];
  ctx.beginPath();
  ctx.roundRect(x - 9, y, 18, 20, [8, 8, 0, 0]);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = skins[Math.floor(rng() * skins.length)];
  ctx.beginPath();
  ctx.arc(x, y - 4, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

// Gradería: bloques de público separados por escaleras cada 360.
function tier(ctx, top, rows, rng) {
  const rowHeight = 30;
  rect(ctx, 0, top, width, rows * rowHeight + 8, '#4a4f6e');
  for (let row = 0; row < rows; row++) {
    const y = top + 16 + row * rowHeight;
    for (let x = 12; x < width; x += 21) {
      if (x % 360 > 300) continue;
      spectator(ctx, x + (row % 2) * 6, y + rng() * 3, rng);
    }
  }
  for (let x = 312; x < width; x += 360) {
    rect(ctx, x, top, 48, rows * rowHeight + 8, '#7b829e', 3);
    for (let y = top + 14; y < top + rows * rowHeight; y += 15) rect(ctx, x, y, 48, 3, ink);
  }
}

function hoardings(ctx, colors) {
  for (let i = 0; i * 192 < width; i++) {
    rect(ctx, i * 192, grassTop - 62, 192, 62, colors[i % colors.length], 4);
  }
}

function pitch(ctx) {
  const stripe = 160;
  for (let i = 0; i * stripe < width; i++) {
    rect(ctx, i * stripe, grassTop, stripe, height - grassTop, i % 2 ? '#569544' : '#66a64b');
  }
  // Sombra junto a las vallas.
  rect(ctx, 0, grassTop, width, 10, 'rgba(19, 19, 46, .28)');
  ctx.strokeStyle = 'rgba(255, 255, 255, .75)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, grassTop + 18);
  ctx.lineTo(width, grassTop + 18);
  // Medio campo, líneas de gol y áreas.
  for (const x of [center, goalLine, width - goalLine, goalLine + 330, width - goalLine - 330]) {
    ctx.moveTo(x, grassTop + 18);
    ctx.lineTo(x, height);
  }
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(center, ground + 40, 210, 62, 0, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawStadium(ctx, name = 'night') {
  const rng = random(2026);
  const theme = themes[name];
  sky(ctx, rng, theme);
  for (let x = 240; x < width; x += 480) floodlight(ctx, x, theme.lamps);
  roof(ctx);
  tier(ctx, 300, 5, rng);
  rect(ctx, 0, 458, width, 26, '#9aa3bd', 3);
  rect(ctx, 0, 484, width, 24, '#2c3556');
  tier(ctx, 508, 5, rng);
  rect(ctx, 0, 666, width, grassTop - 62 - 666, '#9aa3bd', 3);
  // Apagar el público para que jugadores y pelota resalten.
  rect(ctx, 0, 0, width, grassTop, `rgba(${theme.shade ?? '24, 18, 59'}, ${theme.dim})`);
  party(ctx, rng, theme);
  hoardings(ctx, theme.gold ? ['#f4cd46', '#fff1d2'] : boards);
  pitch(ctx);
}
