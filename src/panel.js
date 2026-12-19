const sliders = [
  ['gravity', 'Gravedad', 500, 3500, 25],
  ['groundBounce', 'Bote', 0, 1, 0.01],
  ['rollingDeceleration', 'Roce al rodar', 0, 400, 5],
  ['friction', 'Efecto por contacto', 0, 1, 0.01],
  ['magnus', 'Comba', 0, 0.08, 0.001]
];

export function mountTuning(params) {
  const panel = document.createElement('aside');
  panel.id = 'tuning';
  panel.setAttribute('aria-label', 'Ajustes de física');
  panel.style.cssText = `position:fixed;z-index:20;top:8px;left:8px;max-height:calc(100% - 16px);
    overflow:auto;touch-action:pan-y;padding:12px;width:min(245px,90vw);border:2px solid #f7c23c;
    border-radius:14px;background:#201744f5;color:#fff1d2;font:600 14px system-ui;text-align:left`;
  panel.hidden = !new URLSearchParams(location.search).has('ajustes');

  function button(text, action) {
    const b = document.createElement('button');
    b.textContent = text;
    b.style.cssText = 'font:700 14px system-ui;padding:6px;margin:4px 4px 0 0';
    b.addEventListener('click', action);
    panel.append(b);
    return b;
  }

  for (const [key, name, min, max, step] of sliders) {
    const label = document.createElement('label');
    const range = document.createElement('input');
    range.id = `tuning-${key}`;
    label.htmlFor = range.id;
    Object.assign(range, { type: 'range', min, max, step, value: params[key] });
    range.style.cssText = 'display:block;width:100%;margin:2px 0 7px;accent-color:#f7c23c';
    const value = document.createElement('output');
    value.style.cssText = 'float:right;color:#f7c23c';
    value.value = range.value;
    range.addEventListener('input', () => {
      params[key] = range.valueAsNumber;
      value.value = range.value;
      fallback.hidden = true;
      copy.textContent = 'Copiar valores';
    });
    label.append(name, value, range);
    panel.append(label);
  }

  const fallback = document.createElement('textarea');
  fallback.readOnly = fallback.hidden = true;
  fallback.setAttribute('aria-label', 'Valores para copiar');
  const copy = button('Copiar valores', async () => {
    const text = JSON.stringify(params, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = '¡Copiado!';
    } catch {
      fallback.value = text;
      fallback.hidden = false;
      fallback.select();
    }
  });
  button('Cerrar', () => { panel.hidden = true; });
  panel.append(fallback);
  document.body.append(panel);
  window.addEventListener('keydown', event => {
    if (event.code !== 'F2') return;
    event.preventDefault();
    if (!event.repeat) panel.hidden = !panel.hidden;
  });
}
