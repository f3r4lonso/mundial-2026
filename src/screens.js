export function createScreens({ onStart, onMenu, onPause, onMute, onClick }) {
  const el = id => document.getElementById(id);
  const game = el('game');
  const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
  const settings = { players: 1, left: 'messi', difficulty: 'normal', minutes: 2 };
  const names = { messi: 'Messi', yamal: 'Yamal' };
  if (touch) game.querySelector('[data-players="2"]').remove();

  function selection() {
    const solo = settings.players === 1;
    el('difficulty').hidden = !solo;
    el('select').querySelector('h2').textContent = solo ? 'Elige tu jugador' : 'J1: elige tu jugador';
    el('keys').hidden = touch;
    el('keys').textContent = solo
      ? 'A / D mover · W saltar · S chutar'
      : 'J1: A D · W saltar · S chutar\nJ2: ← → · ↑ saltar · ↓ chutar';
    for (const key of ['left', 'minutes', 'difficulty']) {
      for (const button of game.querySelectorAll(`[data-${key}]`)) {
        button.setAttribute('aria-pressed', String(settings[key]) === button.dataset[key]);
      }
    }
    settings.right = settings.left === 'messi' ? 'yamal' : 'messi';
    el('home').textContent = names[settings.left];
    el('away').textContent = names[settings.right];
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
    for (const button of game.querySelectorAll('.portrait')) button.inert = screen !== 'select';
    if (screen === 'select') selection();
    if (game.contains(document.activeElement)) document.activeElement.blur();
  }

  game.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.dataset.control) return;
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
    else if (button.id === 'start' || button.id === 'again') onStart({ ...settings });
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
