// Pantallas de la campaña: elegir selección, presentación, camino, campeón y eliminado.
import { opponent, rounds } from './bracket.js';
import { createCampaign, finishMatch, load, medal, save } from './state.js';
import { teams } from './teams.js';

const medalNames = { gold: 'Medalla de oro', silver: 'Medalla de plata', bronze: 'Medalla de bronce' };
const stadiums = ['stadium-r32', 'stadium-r16', 'stadium-qf', 'stadium', 'ui/stadium-final'];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function image(src, className, alt = '') {
  const node = element('img', className);
  node.src = src;
  node.alt = alt;
  return node;
}

const flag = (id, alt = '') => image(`assets/flags/${teams[id].flag}.png`, 'flag', alt);

// Carta de la presentación: el retrato asoma por la ventana del marco.
function contender(id) {
  const node = element('figure', 'contender');
  const card = element('div', 'card');
  card.append(image(`assets/${id}/portrait.webp`, 'face'), image('assets/ui/card-frame.webp', 'frame'),
    flag(id), element('span', '', teams[id].name));
  node.append(card, element('figcaption', '', teams[id].country));
  return node;
}

export function createCampaignScreens({ show, onMatch }) {
  const el = id => document.getElementById(id);
  const game = el('game');
  let campaign = load();
  let picked = 'messi';

  function menu() {
    el('campaign-continue').hidden = campaign?.status !== 'playing';
  }

  function pick(id) {
    picked = id;
    for (const card of el('team-grid').children) {
      card.setAttribute('aria-pressed', card.dataset.team === id);
    }
    const rival = opponent(id, 0);
    el('first-rival').replaceChildren(
      element('span', '', `${teams[id].country}: en dieciseisavos, contra ${teams[rival].name}`), flag(rival));
  }

  function chooseTeam() {
    const grid = el('team-grid');
    if (!grid.children.length) {
      for (const id of Object.keys(teams)) {
        const card = element('button');
        card.dataset.team = id;
        card.setAttribute('aria-description', teams[id].country);
        card.append(image(`assets/${id}/thumb.webp`, 'face'), element('span', '', teams[id].name), flag(id));
        grid.append(card);
      }
    }
    pick(picked);
    show('teams');
  }

  function presentation() {
    const { team, round } = campaign;
    const rival = opponent(team, round);
    // Ruta completa: una relativa se saldría de la carpeta del juego al publicarlo.
    const stadium = new URL(`../../assets/${stadiums[round]}.webp`, import.meta.url);
    el('versus').style.setProperty('--stadium', `url("${stadium}")`);
    el('versus-round').textContent = rounds[round].name;
    const badge = element('div', 'badge');
    badge.append(image('assets/ui/vs-badge.webp', ''), element('strong', '', 'VS'));
    el('versus-teams').replaceChildren(contender(team), badge, contender(rival));
    show('versus');
  }

  function road() {
    const { team, round, results } = campaign;
    el('bracket-title').textContent = `El camino de ${teams[team].country}`;
    el('road').replaceChildren(...rounds.map(({ name }, index) => {
      const result = results[index];
      const rival = result?.rival ?? opponent(team, index);
      const step = element('li', result ? 'done' : index === round ? 'next' : '');
      step.append(element('strong', '', name), image(`assets/${rival}/thumb.webp`, 'face'),
        flag(rival, teams[rival].country), element('span', '', teams[rival].name),
        element('b', '', result ? result.score.join(' - ') : index === round ? 'Ahora' : ''));
      return step;
    }));
    show('bracket');
  }

  function ending() {
    const { team, status, round, results } = campaign;
    const won = status === 'champion';
    const kind = medal(campaign);
    const screen = won ? 'champion' : 'eliminated';
    const prizes = element('div', 'prizes');
    if (won) prizes.append(image('assets/ui/trophy.webp', 'trophy'));
    prizes.append(image(`assets/${team}/${won ? 'celebration' : 'dizzy'}.webp`, 'star'));
    if (kind) prizes.append(image(`assets/ui/medal-${kind}.webp`, 'medal', medalNames[kind]));
    const last = results.at(-1);
    el(screen).querySelector('.prize-slot').replaceChildren(prizes);
    el(screen).querySelector('h2').textContent = won ? `¡${teams[team].country} campeón!` : 'Te vas a casa';
    el(screen).querySelector('p').textContent = won
      ? `${teams[team].name} levanta la copa.`
      : `${teams[last.rival].name} gana ${last.score[1]} - ${last.score[0]} en ${round === 4 ? 'la final' : round === 3 ? 'la semifinal' : rounds[round].name.toLowerCase()}.`;
    show(screen);
  }

  function match() {
    const { team, round } = campaign;
    const { level, theme } = rounds[round];
    return onMatch({ players: 1, left: team, right: opponent(team, round), difficulty: level, minutes: 2, theme });
  }

  game.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'campaign') chooseTeam();
    else if (button.id === 'campaign-continue') presentation();
    else if (button.dataset.team) pick(button.dataset.team);
    else if (button.id === 'campaign-start') {
      campaign = createCampaign(picked);
      save(campaign);
      presentation();
    } else if (button.id === 'campaign-play') {
      const notice = el('versus-loading');
      button.disabled = true;
      notice.textContent = 'Cargando jugadores.';
      try {
        await match();
        notice.textContent = '';
      } catch {
        notice.textContent = 'No se pudieron cargar los jugadores. Vuelve a pulsar Jugar.';
      } finally {
        button.disabled = false;
      }
    } else if (button.id === 'next') {
      if (campaign.status === 'playing') road();
      else ending();
    } else if (button.id === 'campaign-next') presentation();
  });

  menu();

  return {
    menu,
    // Se guarda al terminar el partido: recargar no permite repetirlo.
    finish(score) {
      campaign = finishMatch(campaign, score);
      save(campaign);
    }
  };
}
