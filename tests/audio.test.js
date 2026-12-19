import test from 'node:test';
import assert from 'node:assert/strict';
import { createAudio } from '../src/audio.js';

// Node no tiene Web Audio. Registramos las instrucciones enviadas al navegador.
function browser(t) {
  const win = new EventTarget();
  globalThis.window = win;
  t.after(() => { delete globalThis.window; });
  const storage = new Map();
  win.localStorage = {
    getItem: key => storage.get(key),
    setItem: (key, value) => storage.set(key, String(value))
  };
  const param = () => ({
    values: [],
    setValueAtTime(v) { this.values.push(v); },
    linearRampToValueAtTime(v) { this.values.push(v); },
    exponentialRampToValueAtTime(v) { this.values.push(v); }
  });
  const node = () => ({
    connect(out) { this.out = out; return out; },
    disconnect() { this.out = null; }
  });
  const sources = [];
  const source = () => ({
    ...node(),
    start(time) { this.startTime = time; sources.push(this); },
    stop(time = 0) { this.stopTime = time; }
  });
  const contexts = [];
  win.AudioContext = class {
    constructor() { contexts.push(this); }
    state = 'running';
    currentTime = 1;
    sampleRate = 8000;
    destination = node();
    createGain() { return { ...node(), gain: param() }; }
    createOscillator() { return { ...source(), frequency: param() }; }
    createBufferSource() { return source(); }
    createBuffer(_, length) { return { getChannelData: () => new Float32Array(length) }; }
    close() { this.state = 'closed'; return Promise.resolve(); }
  };
  return { win, contexts, sources };
}

test('espera al gesto y programa efectos finitos para cada evento conocido', t => {
  const { contexts, sources } = browser(t);
  const audio = createAudio();
  audio.play([{ type: 'click' }]);
  assert.equal(contexts.length, 0);
  audio.unlock();
  audio.unlock();
  assert.equal(contexts.length, 1);
  audio.play([{ type: 'unknown' }]);
  assert.equal(sources.length, 0);
  for (const type of ['bounce', 'kick', 'header', 'post', 'whistle', 'end', 'goal', 'click']) {
    const before = sources.length;
    audio.play([{ type, speed: 500 }]);
    assert.ok(sources.length > before, type);
    for (const s of sources.slice(before)) {
      assert.ok(s.stopTime > s.startTime && s.stopTime < s.startTime + 4, type);
    }
  }
  audio.dispose();
});

test('el bote fuerte es más grave y más intenso', t => {
  const { sources } = browser(t);
  const audio = createAudio();
  audio.unlock();
  audio.play([{ type: 'bounce', speed: 100 }, { type: 'bounce', speed: 800 }]);
  const [soft, hard] = sources;
  assert.ok(hard.frequency.values[0] < soft.frequency.values[0]);
  assert.ok(Math.max(...hard.out.gain.values) > Math.max(...soft.out.gain.values));
  audio.dispose();
});

test('una sola grada; silencio persistente, pérdida de foco y cierre cortan el sonido', t => {
  const { win, contexts, sources } = browser(t);
  const audio = createAudio();
  audio.setCrowd(true);
  assert.equal(contexts.length, 0);
  audio.unlock();
  audio.setCrowd(true);
  assert.equal(sources.length, 1);
  assert.equal(sources[0].loop, true);
  audio.setCrowd(false);
  assert.equal(sources[0].stopTime, 0);
  audio.setCrowd(true);
  audio.setMuted(true);
  assert.equal(sources[1].stopTime, 0);
  audio.play([{ type: 'click' }]);
  assert.equal(sources.length, 2);
  const other = createAudio();
  assert.equal(other.muted, true);
  other.dispose();
  audio.setMuted(false);
  assert.equal(sources.length, 3);
  win.dispatchEvent(new Event('blur'));
  assert.equal(sources[2].stopTime, 0);
  audio.play([{ type: 'goal' }]);
  assert.equal(sources.length, 3);
  audio.unlock();
  assert.equal(sources.length, 4);
  audio.dispose();
  audio.dispose();
  audio.unlock();
  assert.deepEqual(contexts.map(c => c.state), ['closed']);
});

test('sin almacenamiento o con audio bloqueado el juego sigue funcionando', t => {
  const { win } = browser(t);
  Object.defineProperty(win, 'localStorage', { get() { throw new Error('denied'); } });
  win.AudioContext = class { constructor() { throw new Error('denied'); } };
  const audio = createAudio();
  audio.setMuted(true);
  assert.equal(audio.muted, true);
  audio.setMuted(false);
  audio.unlock();
  audio.play([{ type: 'kick' }]);
  audio.dispose();
  delete win.AudioContext;
  const silent = createAudio();
  silent.unlock();
  silent.dispose();
});

test('descarta efectos tras el rechazo de resume y reproduce solo los nuevos al reintentar', async t => {
  const { win, contexts, sources } = browser(t);
  let attempts = 0;
  win.AudioContext = class extends win.AudioContext {
    state = 'suspended';
    async resume() {
      if (++attempts === 1) throw new Error('denied');
      this.state = 'running';
    }
    async close() { throw new Error('already closed'); }
  };
  const audio = createAudio();
  audio.unlock();
  await Promise.resolve();
  assert.equal(contexts[0].state, 'suspended');
  audio.play([{ type: 'kick' }, { type: 'goal' }]);
  assert.equal(sources.length, 0);
  audio.unlock();
  assert.equal(contexts[0].state, 'running');
  audio.play([{ type: 'click' }]);
  assert.equal(sources.length, 1);
  contexts[0].state = 'interrupted';
  audio.play([{ type: 'end' }]);
  assert.equal(sources.length, 1);
  audio.dispose();
});
