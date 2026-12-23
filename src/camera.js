import { view, width } from './field.js';

// Pasos de simulación que tarda en recorrer dos tercios de la distancia.
const lag = 12;

// Borde izquierdo de la pantalla con x centrada, sin salir de la cancha.
export function frame(x) {
  return Math.max(0, Math.min(width - view, x - view / 2));
}

// La cámara solo se mueve en horizontal.
export function follow(camera, x, steps) {
  return camera + (frame(x) - camera) * (1 - Math.exp(-steps / lag));
}
