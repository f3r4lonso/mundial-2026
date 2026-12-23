import { opponent, rounds } from './bracket.js';
import { teams } from './teams.js';

const key = 'mundial2026.campaign';

export function createCampaign(team) {
  return { team, round: 0, results: [], status: 'playing' };
}

// El marcador llega como [propios, rival]; el partido nunca acaba empatado.
export function finishMatch(campaign, [own, rival]) {
  if (campaign.status !== 'playing') return campaign;
  const { team, round, results } = campaign;
  const next = { team, round, results: [...results, { rival: opponent(team, round), score: [own, rival] }] };
  if (own < rival) return { ...next, status: 'out' };
  if (round === rounds.length - 1) return { ...next, status: 'champion' };
  return { ...next, round: round + 1, status: 'playing' };
}

export function medal({ status, round }) {
  if (status === 'champion') return 'gold';
  if (status !== 'out') return null;
  return round === 4 ? 'silver' : round === 3 ? 'bronze' : null;
}

export function save(campaign, storage) {
  try {
    (storage ?? localStorage).setItem(key, JSON.stringify(campaign));
  } catch {
    // Sin almacenamiento el progreso dura lo que la visita.
  }
}

export function load(storage) {
  try {
    const c = JSON.parse((storage ?? localStorage).getItem(key));
    const valid = c && Object.hasOwn(teams, c.team) && rounds[c.round] && Array.isArray(c.results) &&
      c.results.every(r => Object.hasOwn(teams, r.rival) && Array.isArray(r.score)) &&
      ['playing', 'out', 'champion'].includes(c.status);
    return valid ? c : null;
  } catch {
    return null;
  }
}
