// Cuadro real de la fase eliminatoria. Cada ronda enfrenta a los ganadores de cruces vecinos,
// así que el orden de `matches` es el del cuadro.
export const matches = [
  ['musiala', 'enciso', 'enciso'],
  ['mbappe', 'isak', 'mbappe'],
  ['tau', 'davies', 'davies'],
  ['gakpo', 'hakimi', 'hakimi'],
  ['cristiano', 'modric', 'cristiano'],
  ['yamal', 'sabitzer', 'yamal'],
  ['pulisic', 'dzeko', 'pulisic'],
  ['lukaku', 'sarr', 'lukaku'],
  ['vinicius', 'mitoma', 'vinicius'],
  ['diallo', 'haaland', 'haaland'],
  ['jimenez', 'caicedo', 'jimenez'],
  ['bellingham', 'cipenga', 'bellingham'],
  ['messi', 'vozinha', 'messi'],
  ['irvine', 'salah', 'salah'],
  ['xhaka', 'mahrez', 'xhaka'],
  ['diaz', 'kudus', 'diaz']
];

// Ganadores reales por ronda: dieciseisavos, octavos, cuartos y semifinales.
const winners = [
  matches.map(([, , winner]) => winner),
  ['mbappe', 'hakimi', 'yamal', 'lukaku', 'haaland', 'bellingham', 'messi', 'xhaka'],
  ['mbappe', 'yamal', 'bellingham', 'messi'],
  ['yamal', 'messi']
];

export const rounds = [
  { name: 'Dieciseisavos', level: 'easy', theme: 'day' },
  { name: 'Octavos', level: 'easy', theme: 'sunset' },
  { name: 'Cuartos', level: 'normal', theme: 'dusk' },
  { name: 'Semifinal', level: 'normal', theme: 'night' },
  { name: 'Final', level: 'hard', theme: 'final' }
];

export function opponent(team, round) {
  const slot = matches.findIndex(([a, b]) => a === team || b === team);
  if (!round) return matches[slot].slice(0, 2).find(other => other !== team);
  return winners[round - 1][(slot >> (round - 1)) ^ 1];
}
