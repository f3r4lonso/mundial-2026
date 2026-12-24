import { follow, frame } from './camera.js';
import { barY, goalLine, ground, height, view, width } from './field.js';
import { drawStadium } from './stadium.js';

const parts = ['normal', 'kick', 'happy', 'dizzy', 'leg', 'boot', 'body'];

async function load(name) {
  const img = new Image();
  img.src = new URL(`../assets/${name}.webp`, import.meta.url);
  await img.decode();
  return img;
}

export async function loadKit(name, clash) {
  const kit = Object.fromEntries(await Promise.all(parts.map(async part =>
    [part, await load(`${name}/${part}`)])));
  if (clash) {
    kit.body = recolor(kit.body, clash);
    kit.leg = recolor(kit.leg, clash);
  }
  return kit;
}

// Tonos de cada color de camiseta; el blanco y las rayas se reconocen por su claridad.
const hues = { red: [345, 14], orange: [15, 38], yellow: [39, 65], green: [120, 180], blue: [200, 250], navy: [200, 250] };

// Cambiar la camiseta del rival cuando las dos selecciones visten igual.
function recolor(image, color) {
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const p = pixels.data;
  const [from, to] = hues[color] ?? [];
  const alternative = color === 'navy' || color === 'blue' ? [236, 232, 220] : [52, 72, 150];
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], g = p[i + 1], b = p[i + 2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b), range = max - min;
    let cloth;
    if (from === undefined) cloth = max > 170 && range < 40;
    else {
      const hue = range === 0 ? -1 : (60 * (max === r ? (g - b) / range : max === g ? 2 + (b - r) / range
        : 4 + (r - g) / range) + 360) % 360;
      // La piel está menos saturada que la tela.
      cloth = range / max > 0.72 && max > 90 && (from < to ? hue >= from && hue <= to : hue >= from || hue <= to);
    }
    if (!cloth) continue;
    const light = 0.45 + 0.55 * (max / 255);
    [p[i], p[i + 1], p[i + 2]] = alternative.map(v => Math.min(255, v * light * 1.1));
  }
  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

export async function loadArt() {
  const [goal, ball] = await Promise.all([load('goal'), load('ball')]);
  return { goal, ball };
}

function shadow(ctx, x, height, radius) {
  const scale = 1 / (1 + height / 360);
  ctx.fillStyle = `rgba(19, 19, 46, ${0.38 * scale})`;
  ctx.beginPath();
  ctx.ellipse(x, ground, radius * scale, radius * 0.18 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

function goal(ctx, image, right) {
  ctx.save();
  if (right) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }
  // En el recorte de 445×512 el poste está en x=425 y el larguero en y=22.
  ctx.drawImage(image, 0, barY - 11, goalLine + 5, ground - barY + 19);
  ctx.restore();
}

function leg(ctx, art, hip, x, y, angle, radius) {
  // La caña une la cadera al talón, incluso al extenderse la bota en el chut.
  const heelX = x - 6 * Math.cos(angle);
  const heelY = y - 6 * Math.sin(angle);
  const length = Math.hypot(heelX - hip, heelY + 33);
  ctx.save();
  ctx.translate(hip, -33);
  ctx.rotate(Math.atan2(hip - heelX, heelY + 33));
  ctx.drawImage(art.leg, -8, -5, 20, length + 8);
  ctx.restore();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.drawImage(art.boot, -radius * 1.25, -12, radius * 2.3, 23);
  ctx.restore();
}

// Balón por encima del borde: señalar su x para saber dónde va a caer.
function arrow(ctx, x) {
  ctx.beginPath();
  ctx.moveTo(x, 8);
  ctx.lineTo(x + 17, 28);
  ctx.lineTo(x + 7, 28);
  ctx.lineTo(x + 7, 38);
  ctx.lineTo(x - 7, 38);
  ctx.lineTo(x - 7, 28);
  ctx.lineTo(x - 17, 28);
  ctx.closePath();
  ctx.fillStyle = 'rgba(19, 19, 46, .5)';
  ctx.save();
  ctx.translate(0, 5);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#ffcd35';
  ctx.strokeStyle = '#201744';
  ctx.lineWidth = 3;
  ctx.fill();
  ctx.stroke();
}

const poses = new WeakMap();

// Hacia dónde se dibuja: al correr hacia atrás se da la vuelta. Para chutar mira al rival,
// porque la bota solo golpea por ese lado.
export function look({ facing, vx, kicking }, phase) {
  const retreating = vx * facing < -40 && !kicking && phase !== 'goal' && phase !== 'final';
  return retreating ? -facing : facing;
}

function player(ctx, p, art, world) {
  const { head, boot, facing, grounded, kicking } = p;
  const { phase, frame, score } = world;
  const celebration = phase === 'goal' || phase === 'final';
  const winner = phase === 'goal' ? world.scorer : Number(score[1] > score[0]);
  const happy = celebration && winner === p.side;
  const face = celebration ? (happy ? 'happy' : 'dizzy') : kicking || !grounded ? 'kick' : 'normal';
  const pose = poses.get(p) ?? { grounded, landing: -100 };
  if (!pose.grounded && grounded) pose.landing = frame;
  pose.grounded = grounded;
  poses.set(p, pose);
  const squash = 0.07 * Math.max(0, 1 - (frame - pose.landing) / 14);
  const speed = celebration ? 0 : Math.min(1, Math.abs(p.vx) / 400);
  const stride = grounded ? Math.sin(p.x / 16) * speed : 0;
  const toward = look(p, phase);
  const tilt = p.vx * toward * 0.00026;
  const hop = happy ? Math.abs(Math.sin(frame * 0.055)) * 27 : 0;
  ctx.save();
  ctx.translate(p.x, p.y - hop);
  ctx.scale(toward, 1);
  leg(ctx, art, -11, -16 - stride * 13, -11 - Math.max(0, stride * 12) - (grounded ? 0 : 13),
    grounded ? stride * 0.22 : 0.45, boot.r);
  const swing = kicking ? Math.sin(Math.PI * p.kickProgress) : 0;
  leg(ctx, art, 9, (boot.x - p.x) * facing + stride * (kicking ? 0 : 8),
    boot.y - p.y + (grounded && !kicking ? 4 - Math.max(0, -stride * 9) : 0),
    -swing * 0.85, boot.r);
  ctx.save();
  ctx.translate(0, -27);
  ctx.rotate(tilt - swing * 0.15);
  ctx.drawImage(art.body, -30, -55, 60, 61);
  ctx.restore();
  ctx.translate((head.x - p.x) * facing, head.y - p.y + squash * head.r);
  ctx.rotate(stride * 0.055 + Math.sin(frame / 31 + p.side) * (celebration ? 0.17 : 0.025));
  ctx.scale(1 + squash, 1 - squash);
  ctx.drawImage(art[face], -head.r, -head.r, head.r * 2, head.r * 2.1);
  ctx.restore();
}

// La cancha entera se pinta una vez; cada cuadro copia el tramo de la cámara.
const backgrounds = new WeakMap();

function pitch(ctx, scale, assets, goals, theme) {
  const cached = backgrounds.get(ctx);
  if (cached && cached.scale === scale && cached.assets === assets && cached.goals === goals &&
      cached.theme === theme) {
    return cached.canvas;
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  const bg = canvas.getContext('2d', { alpha: false });
  bg.scale(scale, scale);
  drawStadium(bg, theme);
  if (goals) {
    goal(bg, assets.goal, false);
    goal(bg, assets.goal, true);
  }
  backgrounds.set(ctx, { canvas, scale, assets, goals, theme });
  return canvas;
}

// Una cámara por partido: al empezar se coloca sobre la pelota sin transición.
const cameras = new WeakMap();

function cameraX(world) {
  if (!world) return frame(width / 2);
  const last = cameras.get(world);
  const x = last ? follow(last.x, world.ball.x, world.frame - last.frame) : frame(world.ball.x);
  cameras.set(world, { x, frame: world.frame });
  return x;
}

export function draw(ctx, world, assets, kits = ['messi', 'yamal']) {
  const scale = ctx.canvas.width / view;
  const background = pitch(ctx, scale, assets, Boolean(world), world?.theme);
  // Desplazar en píxeles enteros para que el fondo no vibre.
  const left = Math.round(cameraX(world) * scale);
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(background, -left, 0);
  if (world) {
    ctx.translate(-left, 0);
    ctx.scale(scale, scale);
    const b = world.ball;
    for (const p of world.players) shadow(ctx, p.x, ground - p.y, 47);
    shadow(ctx, b.x, Math.max(0, ground - b.y - b.r), b.r);
    for (const p of world.players) player(ctx, p, assets[kits[p.side]], world);
    if (b.y + b.r < 0) arrow(ctx, b.x);
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);
    ctx.drawImage(assets.ball, -b.r, -b.r, b.r * 2, b.r * 2);
  }
  ctx.restore();
}
