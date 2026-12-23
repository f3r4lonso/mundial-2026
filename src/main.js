import { createAudio } from './audio.js';
import { decide } from './bot.js';
import { createCampaignScreens } from './campaign/screens.js';
import { teams } from './campaign/teams.js';
import { createInput } from './input.js';
import { mountTuning } from './panel.js';
import { draw, loadArt, loadKit } from './render.js';
import { createScreens } from './screens.js';
import { defaults } from './tuning.js';
import { createWorld, tick } from './world.js';

const canvas = document.querySelector('#field');
const ctx = canvas.getContext('2d', { alpha: false });
const params = { ...defaults };
const audio = createAudio();
async function startMatch(settings, inCampaign = false) {
  const { left, right } = settings;
  const clash = teams[left].color === teams[right].color ? teams[right].color : undefined;
  const nextKits = [left, clash ? `${right}:alt` : right];
  const pitch = await getArt();
  await Promise.all(nextKits.map(async (key, side) => {
    pitch[key] ??= await loadKit([left, right][side], key.endsWith(':alt') ? clash : undefined);
  }));
  campaignMatch = inCampaign;
  ui.setMatch(settings, inCampaign);
  world = createWorld({ ...settings, params });
  kits = nextKits;
  solo = settings.players === 1;
  input.setMode(settings.players);
  paused = document.hidden;
  sync();
}

const ui = createScreens({
  onStart: settings => startMatch(settings),
  onMenu() {
    world = null;
    paused = false;
    campaign.menu();
    sync();
  },
  onPause,
  onMute() {
    audio.setMuted(!audio.muted);
    ui.setMuted(audio.muted);
  },
  onClick() {
    fullscreen();
    audio.unlock();
    audio.play([{ type: 'click' }]);
  }
});
const campaign = createCampaignScreens({
  show: screen => ui.show(screen),
  onMatch: settings => startMatch(settings, true)
});
const input = createInput({ onPause });
ui.setMuted(audio.muted);
mountTuning(params);

let world, kits, solo, assets, animation, previous;
let campaignMatch = false;
let elapsed = 0;
let paused = false;
let rotated = false;

// El navegador solo deja entrar en pantalla completa tras un toque: la portada lo pide.
// No sale en el iPhone (no puede), dentro del salón ni instalado en la pantalla de inicio.
const cover = document.getElementById('tap');
cover.hidden = !ui.touch || window !== window.top || !document.documentElement.requestFullscreen ||
  matchMedia('(display-mode: fullscreen)').matches;
cover.addEventListener('click', () => { cover.hidden = true; });

// En móvil, el primer toque quita la barra del navegador y fija el apaisado.
// El iPhone no lo permite: allí el juego se queda girado por CSS.
function fullscreen() {
  const root = document.documentElement;
  if (!ui.touch || window !== window.top || document.fullscreenElement) return;
  root.requestFullscreen?.()
    .then(() => screen.orientation.lock('landscape'))
    .catch(() => {});
}

let loadingArt;
function getArt() {
  loadingArt ??= loadArt().then(art => (assets = art)).catch(error => {
    loadingArt = undefined;
    throw error;
  });
  return loadingArt;
}

function paint() {
  if (assets) draw(ctx, world, assets, kits);
}

function sync() {
  cancelAnimationFrame(animation);
  previous = undefined;
  elapsed = 0;
  const active = Boolean(world && world.phase !== 'final');
  input.clear();
  input.setActive(active);
  audio.setCrowd(active && !paused);
  if (world) ui.update(world);
  if (!world) ui.show('menu');
  else if (paused) ui.show('paused');
  else ui.show(world.phase === 'golden' ? 'play' : world.phase);
  paint();
  if (assets && active && !paused) animation = requestAnimationFrame(frame);
}

function frame(now) {
  elapsed += Math.min(0.1, (now - (previous ?? now)) / 1000);
  previous = now;
  while (elapsed >= params.dt) {
    elapsed -= params.dt;
    const phase = world.phase;
    const actions = input.readActions();
    if (solo && phase !== 'goal') actions[1] = decide(world, 1);
    audio.play(tick(world, actions));
    if (phase !== world.phase) {
      if (world.phase === 'final' && campaignMatch) campaign.finish(world.score);
      sync();
      return;
    }
  }
  ui.update(world);
  paint();
  animation = requestAnimationFrame(frame);
}

function onPause() {
  if (!world || world.phase === 'final' || document.hidden) return;
  audio.unlock();
  paused = !paused;
  sync();
}

function suspend() {
  input.clear();
  if (!world || world.phase === 'final' || paused) return;
  paused = true;
  sync();
}

function resize() {
  const portrait = ui.touch && innerHeight > innerWidth;
  if (portrait !== rotated) {
    rotated = portrait;
    input.clear();
    document.documentElement.classList.toggle('rotated', rotated);
  }
  // El tamaño de maquetación: getBoundingClientRect vendría girado.
  const { width, height } = getComputedStyle(canvas);
  const w = Math.round(parseFloat(width) * devicePixelRatio);
  const h = Math.round(parseFloat(height) * devicePixelRatio);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  paint();
}

window.addEventListener('resize', resize);
window.addEventListener('blur', suspend);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) suspend();
});
window.addEventListener('pagehide', event => {
  suspend();
  if (!event.persisted) {
    input.destroy();
    audio.dispose();
  }
});
resize();
getArt().then(paint, () => {
  // El estadio del menú también es un fondo CSS. Al pulsar Jugar se reintenta.
});
