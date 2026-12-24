import { teams } from './campaign/teams.js';

function setFlag(image, player, alt = player.country) {
  image.src = `assets/flags/${player.flag}.png`;
  image.alt = alt;
}

export function createScreens({ onStart, onMenu, onPause, onMute, onClick }) {
  const el = id => document.getElementById(id);
  const game = el('game');
  const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
  const settings = { players: 1, left: 'messi', right: 'yamal', difficulty: 'normal', minutes: 2 };
  const sides = Array.from(el('sides').children);
  const cards = el('roster');
  const pick = el('select');
  const heroPortraits = Array.from(game.querySelectorAll('.portrait'));
  let starting = false;
  let match = settings;
  let picking = 'left';
  if (touch) game.querySelector('[data-players="2"]').remove();

  for (const [id, player] of Object.entries(teams)) {
    const card = document.createElement('button');
    card.dataset.player = id;
    const image = document.createElement('img');
    image.className = 'card-portrait';
    image.alt = '';
    image.src = `assets/${id}/thumb.webp`;
    const label = document.createElement('span');
    label.textContent = player.name;
    const flag = document.createElement('img');
    flag.className = 'flag';
    setFlag(flag, player, '');
    card.setAttribute('aria-description', player.country);
    card.append(image, label, flag);
    cards.append(card);
  }

  // Las pestañas dicen quién juega con quién; la cuadrícula elige para la que esté marcada.
  function lineups() {
    const solo = settings.players === 1;
    for (const tab of sides) {
      const side = tab.dataset.side;
      const player = teams[settings[side]];
      tab.setAttribute('aria-pressed', String(side === picking));
      tab.querySelector('small').textContent = side === 'left'
        ? solo ? 'Tú' : 'Jugador 1'
        : solo ? 'Rival (bot)' : 'Jugador 2';
      tab.querySelector('span').textContent = player.name;
      setFlag(tab.querySelector('.flag'), player, '');
    }
    for (const card of cards.children) {
      card.setAttribute('aria-pressed', String(card.dataset.player === settings[picking]));
    }
    scoreboard(settings.left, settings.right);
  }

  function choose(id) {
    const other = picking === 'left' ? 'right' : 'left';
    // Nunca dos iguales: elegir al del otro lado los intercambia.
    if (settings[other] === id) settings[other] = settings[picking];
    settings[picking] = id;
  }

  function scoreboard(home, away) {
    el('home').textContent = teams[home].name;
    el('away').textContent = teams[away].name;
    setFlag(el('home-flag'), teams[home]);
    setFlag(el('away-flag'), teams[away]);
    delete el('winner').dataset.name;
  }

  function selection() {
    const solo = settings.players === 1;
    el('difficulty').hidden = !solo;
    pick.querySelector('h2').textContent = 'Elige los jugadores';
    el('keys').hidden = touch;
    el('keys').textContent = solo
      ? 'A / D mover · W saltar · S chutar'
      : 'J1: A D · W saltar · S chutar\nJ2: ← → · ↑ saltar · ↓ chutar';
    for (const key of ['minutes', 'difficulty']) {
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
    el('hud').hidden = !['play', 'goal', 'paused', 'final'].includes(screen);
    el('controls').hidden = !touch || screen !== 'play';
    el('pause').hidden = !['play', 'goal'].includes(screen);
    for (const id of ['menu', 'select', 'goal', 'paused', 'final', 'teams', 'versus', 'bracket', 'champion', 'eliminated']) {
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
    const { players, player, side, difficulty, minutes } = button.dataset;
    if (players) {
      settings.players = Number(players);
      picking = 'left';
      show('select');
    } else if (player || side || difficulty || minutes) {
      if (player) choose(player);
      if (side) picking = side;
      if (difficulty) settings.difficulty = difficulty;
      if (minutes) settings.minutes = Number(minutes);
      selection();
    } else if (button.classList.contains('back')) {
      if (game.dataset.screen === 'select') show('menu');
      else onMenu();
    } else if (button.id === 'mute') onMute();
    else if (button.id === 'start' || button.id === 'again') {
      starting = true;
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
      const winner = score[0] > score[1] ? match.left : match.right;
      if (el('winner').dataset.name !== winner) {
        el('winner').dataset.name = winner;
        el('winner').src = `assets/${winner}/celebration.webp`;
        el('result').textContent = `¡Gana ${teams[winner].name}!`;
      }
    }
  }

  return {
    show, update, touch,
    // Prepara el marcador y la pantalla final de un partido, suelto o de campaña.
    setMatch({ left, right }, campaign) {
      match = { left, right };
      scoreboard(left, right);
      el('again').hidden = campaign;
      el('final').querySelector('.back').hidden = campaign;
      el('next').hidden = !campaign;
      el('paused').querySelector('.back').textContent = campaign ? 'Salir al menú' : 'Menú';
    },
    setMuted(muted) {
      el('mute').setAttribute('aria-label', muted ? 'Activar sonido' : 'Silenciar');
      el('mute').setAttribute('aria-pressed', muted);
    }
  };
}
