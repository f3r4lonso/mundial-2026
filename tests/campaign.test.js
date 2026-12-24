import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { matches, opponent, rounds } from '../src/campaign/bracket.js';
import { createCampaign, finishMatch, load, medal, save } from '../src/campaign/state.js';
import { teams } from '../src/campaign/teams.js';

const ids = Object.keys(teams);
const path = team => rounds.map((_, round) => opponent(team, round));

test('32 selecciones, cada una en un solo cruce de dieciseisavos', () => {
  assert.equal(ids.length, 32);
  assert.deepEqual(matches.flatMap(m => m.slice(0, 2)).sort(), [...ids].sort());
  for (const [a, b, winner] of matches) assert.ok(winner === a || winner === b);
});

test('el camino de España y el de Argentina son los reales', () => {
  assert.deepEqual(path('yamal'), ['sabitzer', 'cristiano', 'lukaku', 'mbappe', 'messi']);
  assert.deepEqual(path('messi'), ['vozinha', 'salah', 'xhaka', 'bellingham', 'yamal']);
});

test('quien de verdad cayó ocupa su hueco del cuadro', () => {
  assert.deepEqual(path('sabitzer'), ['yamal', 'cristiano', 'lukaku', 'mbappe', 'messi']);
  assert.deepEqual(path('tau'), ['davies', 'hakimi', 'mbappe', 'yamal', 'messi']);
  assert.deepEqual(path('vinicius'), ['mitoma', 'haaland', 'bellingham', 'messi', 'yamal']);
});

test('para todos: cinco rivales distintos y final contra España o Argentina', () => {
  for (const team of ids) {
    const rivals = path(team);
    assert.equal(new Set([team, ...rivals]).size, 6, team);
    assert.ok(['yamal', 'messi'].includes(rivals[4]), team);
  }
});

test('la dificultad sube con la ronda', () => {
  assert.deepEqual(rounds.map(r => r.level), ['easy', 'easy', 'normal', 'normal', 'hard']);
});

test('ganar avanza, la quinta victoria es el título', () => {
  let c = createCampaign('yamal');
  assert.deepEqual([c.team, c.round, c.status], ['yamal', 0, 'playing']);
  for (let i = 0; i < 5; i++) c = finishMatch(c, [2, 1]);
  assert.deepEqual([c.status, c.round, c.results.length], ['champion', 4, 5]);
  assert.equal(medal(c), 'gold');
  assert.equal(finishMatch(c, [0, 1]), c);
});

test('una derrota termina la campaña con la medalla de su ronda', () => {
  for (const [wins, expected] of [[0, null], [2, null], [3, 'bronze'], [4, 'silver']]) {
    let c = createCampaign('messi');
    for (let i = 0; i < wins; i++) c = finishMatch(c, [1, 0]);
    c = finishMatch(c, [0, 1]);
    assert.equal(c.status, 'out');
    assert.equal(medal(c), expected);
  }
});

test('el progreso se guarda y se recupera; lo dañado o sin almacenamiento no rompe', () => {
  const data = new Map();
  const storage = { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
  const c = finishMatch(createCampaign('salah'), [3, 0]);
  save(c, storage);
  assert.ok(data.has('mundial2026.campaign'));
  assert.deepEqual(load(storage), c);
  for (const bad of ['{', 'null', '{"team":"nadie","round":0,"results":[],"status":"playing"}',
    '{"team":"salah","round":9,"results":[],"status":"playing"}']) {
    data.set('mundial2026.campaign', bad);
    assert.equal(load(storage), null);
  }
  const broken = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
  assert.equal(load(broken), null);
  assert.doesNotThrow(() => save(c, broken));
});

test('cada selección tiene todo su arte y su bandera', async () => {
  const parts = ['normal', 'kick', 'happy', 'dizzy', 'leg', 'boot', 'body', 'portrait', 'thumb', 'celebration'];
  for (const [id, team] of Object.entries(teams)) {
    for (const part of parts) await access(new URL(`../assets/${id}/${part}.webp`, import.meta.url));
    await access(new URL(`../assets/flags/${team.flag}.png`, import.meta.url));
  }
});
