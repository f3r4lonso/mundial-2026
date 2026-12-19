const ground = 620;
const parts = ['normal', 'kick', 'happy', 'dizzy', 'leg', 'boot', 'body'];

export async function loadArt() {
  async function load(name) {
    const img = new Image();
    img.src = new URL(`../assets/${name}.webp`, import.meta.url);
    await img.decode();
    return img;
  }
  async function kit(name) {
    return Object.fromEntries(await Promise.all(parts.map(async part =>
      [part, await load(`${name}/${part}`)])));
  }
  const [stadium, goal, ball, messi, yamal] = await Promise.all([
    load('stadium'), load('goal'), load('ball'), kit('messi'), kit('yamal')
  ]);
  return { stadium, goal, ball, messi, yamal };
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
    ctx.translate(1280, 0);
    ctx.scale(-1, 1);
  }
  // En el recorte de 445×512 el poste está en x=425 y el larguero en y=22.
  ctx.drawImage(image, 0, 379, 115, 249);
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

const poses = new WeakMap();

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
  const tilt = p.vx * facing * 0.00026;
  const hop = happy ? Math.abs(Math.sin(frame * 0.055)) * 27 : 0;
  ctx.save();
  ctx.translate(p.x, p.y - hop);
  ctx.scale(facing, 1);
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

export function draw(ctx, world, assets, kits = ['messi', 'yamal']) {
  ctx.save();
  ctx.setTransform(ctx.canvas.width / 1280, 0, 0, ctx.canvas.height / 720, 0, 0);
  ctx.drawImage(assets.stadium, 0, 0, 1280, 728);
  ctx.fillStyle = 'rgba(24,18,59,.27)';
  ctx.fillRect(0, 0, 1280, 598);
  if (world) {
    goal(ctx, assets.goal, false);
    goal(ctx, assets.goal, true);
    const b = world.ball;
    for (const p of world.players) shadow(ctx, p.x, ground - p.y, 47);
    shadow(ctx, b.x, Math.max(0, ground - b.y - b.r), b.r);
    for (const p of world.players) player(ctx, p, assets[kits[p.side]], world);
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);
    ctx.drawImage(assets.ball, -b.r, -b.r, b.r * 2, b.r * 2);
  }
  ctx.restore();
}
