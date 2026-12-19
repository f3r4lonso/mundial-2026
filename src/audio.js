const muteKey = 'mundial-2026:muted';

export function createAudio() {
  const win = globalThis.window;
  let muted = false;
  try {
    muted = win?.localStorage?.getItem(muteKey) === 'true';
  } catch { /* Almacenamiento restringido: preferencia solo en memoria. */ }

  let context, output, noise, crowd;
  let unlocked = false;
  let wantsCrowd = false;
  let disposed = false;

  function murmur() {
    if (!noise) {
      const rate = context.sampleRate;
      noise = context.createBuffer(1, rate * 3, rate);
      const samples = noise.getChannelData(0);
      let low = 0;
      for (let i = 0; i < samples.length; i++) {
        low += 0.13 * (Math.random() * 2 - 1 - low);
        samples[i] = low * (0.8 + 0.2 * Math.sin(4 * Math.PI * i / samples.length));
      }
    }
    const source = context.createBufferSource();
    source.buffer = noise;
    return source;
  }

  function sync() {
    const audible = unlocked && !muted && context && !disposed;
    if (crowd && (!audible || !wantsCrowd)) {
      crowd.stop();
      crowd = null;
    }
    if (!audible) {
      // Descartar también los efectos programados, p. ej. el segundo silbato.
      output?.disconnect();
      output = null;
      return;
    }
    if (!output) {
      output = context.createGain();
      output.gain.value = 0.55;
      output.connect(context.destination);
    }
    if (wantsCrowd && !crowd) {
      crowd = murmur();
      crowd.loop = true;
      const gain = context.createGain();
      gain.gain.value = 0.09;
      crowd.connect(gain).connect(output);
      crowd.start();
    }
  }

  function blur() {
    unlocked = false;
    sync();
  }
  win?.addEventListener('blur', blur);

  // Llamar desde el manejador de teclado o puntero, también al reanudar.
  function unlock() {
    if (disposed || win?.document?.hidden) return;
    const Audio = win?.AudioContext ?? win?.webkitAudioContext;
    if (!Audio) return;
    try {
      context ??= new Audio();
      if (context.state !== 'running') context.resume().catch(() => {});
      unlocked = true;
      sync();
    } catch { /* Un iframe puede impedir la creación o reanudación. */ }
  }

  function pulse(source, start, duration, level, attack = 0.004) {
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(level, start + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(envelope).connect(output);
    source.start(start);
    source.stop(start + duration);
  }

  function tone(from, to, duration, level, delay = 0, wave = 'sine') {
    const start = context.currentTime + delay;
    const osc = context.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(from, start);
    osc.frequency.exponentialRampToValueAtTime(to, start + duration);
    pulse(osc, start, duration, level);
  }

  function play(events) {
    // Con el reloj detenido, los efectos se acumularían hasta la reanudación.
    if (!output || context.state !== 'running') return;
    for (const { type, speed = 0 } of events) {
      switch (type) {
        case 'bounce': {
          const force = Math.min(1, Math.abs(speed) / 1000);
          tone(240 - 120 * force, 65, 0.16, 0.05 + 0.32 * force);
          break;
        }
        case 'kick':
          tone(180, 42, 0.22, 0.44, 0, 'triangle');
          pulse(murmur(), context.currentTime, 0.1, 0.55);
          break;
        case 'header':
          tone(310, 105, 0.13, 0.25);
          break;
        case 'post':
          tone(790, 784, 0.55, 0.18);
          tone(1920, 1900, 0.32, 0.1);
          break;
        case 'whistle':
        case 'end':
          for (const delay of type === 'end' ? [0, 0.23, 0.46] : [0]) {
            tone(2330, 2070, 0.38, 0.09, delay);
            tone(2360, 2100, 0.38, 0.07, delay);
          }
          break;
        case 'goal':
          pulse(murmur(), context.currentTime, 2.7, 0.85, 0.3);
          for (const pitch of [330, 392, 494]) {
            tone(pitch, pitch * 1.6, 1.4, 0.055, 0.12, 'triangle');
          }
          break;
        case 'click':
          tone(890, 540, 0.06, 0.12);
          break;
      }
    }
  }

  return {
    unlock, play,
    get muted() { return muted; },
    setMuted(value) {
      muted = Boolean(value);
      sync();
      try {
        win?.localStorage?.setItem(muteKey, String(muted));
      } catch { /* La preferencia sigue vigente en esta sesión. */ }
    },
    setCrowd(value) {
      wantsCrowd = Boolean(value);
      sync();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      win?.removeEventListener('blur', blur);
      blur();
      context?.close().catch(() => {});
      context = noise = null;
    }
  };
}
