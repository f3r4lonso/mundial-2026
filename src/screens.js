import { names } from './roster.js';

export function createScreens({ onStart, onMenu, onPause, onMute, onClick }) {
  const el = id => document.getElementById(id);
  const game = el('game');
  const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
  const settings = { players: 1, left: 'messi', right: 'yamal', difficulty: 'normal', minutes: 2 };
  const rival = el('rival');
  const roster = el('roster');
  const pick = el('select');
  const heroPortraits = Array.from(game.querySelectorAll('.portrait'));
  let starting = false;
  if (touch) game.querySelector('[data-players="2"]').remove();

  for (const [id, name] of Object.entries(names)) {
    const card = document.createElement('button');
    card.dataset.left = id;
    const image = document.createElement('img');
    image.alt = '';
    image.src = `assets/${id}/portrait.webp`;
    const label = document.createElement('span');
    label.textContent = name;
    card.append(image, label);
    roster.append(card);
    const option = document.createElement('option');
    option.value = id;
    option.textContent = name;
    rival.append(option);
  }

  function lineups() {
    if (settings.right === settings.left) {
      settings.right = settings.left === 'messi' ? 'yamal' : 'messi';
    }
    for (const option of rival.options) option.disabled = option.value === settings.left;
    rival.value = settings.right;
    el('home').textContent = names[settings.left];
    el('away').textContent = names[settings.right];
  }

  rival.addEventListener('change', () => {
    settings.right = rival.value;
    lineups();
  });

  function selection() {
    const solo = settings.players === 1;
    el('difficulty').hidden = !solo;
    pick.querySelector('h2').textContent = solo ? 'Elige tu jugador' : 'J1: elige tu jugador';
    el('rival-label').textContent = solo ? 'Rival (bot)' : 'Jugador 2';
    el('keys').hidden = touch;
    el('keys').textContent = solo
      ? 'A / D mover · W saltar · S chutar'
      : 'J1: A D · W saltar · S chutar\nJ2: ← → · ↑ saltar · ↓ chutar';
    for (const key of ['left', 'minutes', 'difficulty']) {
      for (const button of pick.querySelectorAll(`[data-${key}]`)) {
        button.setAttribute('aria-pressed', String(settings[key]) === button.dataset[key]);
      }
    }
    lineups();
  }

  function show(screen) {
    if (game.dataset.screen === screen) return;
    game.dataset.screen = screen;
    const lobby = screen === 'menu' || screen === 'select';
    el('lobby').hidden = !lobby;
    el('hud').hidden = lobby;
    el('controls').hidden = !touch || screen !== 'play';
    el('pause').hidden = !['play', 'goal'].includes(screen);
    for (const id of ['menu', 'select', 'goal', 'paused', 'final']) {
      el(id).hidden = id !== screen;
    }
    for (const portrait of heroPortraits) portrait.hidden = screen !== 'menu';
    if (screen === 'select') selection();
    if (game.contains(document.activeElement)) document.activeElement.blur();
  }

  game.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button || button.dataset.control || starting) return;
    onClick?.();
    const { players, left, difficulty, minutes } = button.dataset;
    if (players) {
      settings.players = Number(players);
      show('select');
    } else if (left || difficulty || minutes) {
      if (left) settings.left = left;
      if (difficulty) settings.difficulty = difficulty;
      if (minutes) settings.minutes = Number(minutes);
      selection();
    } else if (button.classList.contains('back')) {
      if (game.dataset.screen === 'select') show('menu');
      else onMenu();
    } else if (button.id === 'mute') onMute();
    else if (button.id === 'start' || button.id === 'again') {
      starting = true;
      rival.disabled = true;
      const notice = el('loading');
      notice.hidden = false;
      notice.textContent = 'Cargando jugadores…';
      try {
        await onStart({ ...settings });
        notice.hidden = true;
      } catch {
        show('select');
        notice.textContent = 'No se pudieron cargar los jugadores. Vuelve a pulsar Jugar.';
      } finally {
        rival.disabled = false;
        starting = false;
      }
    }
    else if (button.id === 'pause' || button.id === 'resume') onPause();
  });

  function update({ score, remaining, phase }) {
    const seconds = Math.max(0, Math.ceil(remaining));
    const time = phase === 'golden' ? 'Gol de oro'
      : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    const goals = score.join(' - ');
    if (el('clock').textContent !== time) el('clock').textContent = time;
    if (el('score').textContent !== goals) el('score').textContent = goals;
    if (phase === 'final') {
      const winner = score[0] > score[1] ? settings.left : settings.right;
      if (el('winner').dataset.name !== winner) {
        el('winner').dataset.name = winner;
        el('winner').src = `assets/${winner}/celebration.webp`;
        el('result').textContent = `¡Gana ${names[winner]}!`;
      }
    }
  }

  return {
    show, update, touch,
    setMuted(muted) {
      el('mute').setAttribute('aria-label', muted ? 'Activar sonido' : 'Silenciar');
      el('mute').setAttribute('aria-pressed', muted);
    },
    rotate(vertical) {
      game.inert = vertical;
      el('rotate').hidden = !vertical;
    }
  };
}
