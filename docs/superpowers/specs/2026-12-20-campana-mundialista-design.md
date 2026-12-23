# Campaña mundialista: diseño

Fecha: 2026-12-20. Estado: **aprobado e implementado** (2026-12-23).

## Intención

Un modo de juego nuevo, **Campaña**, que recrea la fase eliminatoria del Mundial 2026 (dieciseisavos a final).
El jugador elige una de las 32 selecciones que pasaron de grupos, juega como su figura y avanza por el cuadro real
hasta ganar o caer. Quiere sentir que "juega el Mundial", con rivales reales, dificultad creciente y una final dura.

## Objetivos

- Elegir uno de los 32 equipos clasificados, cada uno representado por un jugador.
- El primer rival es **el que de verdad le tocó** a ese equipo en dieciseisavos.
- Avanzar por el cuadro real: octavos, cuartos, semifinal y final. Una derrota termina la campaña.
- Dificultad creciente: dieciseisavos fáciles, rondas intermedias, final difícil.
- Reutilizar el motor de partido actual (física, bot, controles). No se toca la física.

## Fuera de alcance (por ahora)

- Fase de grupos (llegará más adelante; hoy se parte de dieciseisavos).
- Partido por el tercer puesto.
- Tanda de penales: el desempate sigue siendo el gol de oro que ya existe.
- Juego en línea y dos jugadores en la campaña (la campaña es de un jugador contra el bot).
- Estadísticas globales o clasificaciones.

## Anti-objetivos (sería un fracaso aunque funcione)

- Un cuadro que no coincida con el Mundial real.
- Una final fácil, o unos dieciseisavos que frustren.
- Perder el progreso al recargar la página a mitad de campaña.
- Que la primera carga del juego pese mucho más: los 32 jugadores y los fondos se cargan solo cuando se usan.

## Reglas del cuadro (decididas por el usuario)

1. El primer rival es el real de dieciseisavos.
2. Después se respeta el **cuadro real**: el rival de cada ronda es el **ganador real** del cruce vecino
   en esa posición del cuadro, aunque el jugador haya cambiado la historia con su equipo.
3. Por tanto la final siempre es **España o Argentina**: la del lado contrario del cuadro.
   Con España se juega la final contra Argentina, y al revés.
4. Una derrota termina la campaña y muestra la pantalla de eliminado.
5. Vozinha (Cabo Verde) se juega **como un jugador cualquiera**; su equipación de portero es solo estética.

### Cuadro (datos)

Cada cruce de dieciseisavos con su resultado real (ganador en negrita en el código: campo `winner`).

| Id | Equipo A (jugador) | Equipo B (jugador) | Real | Ganador real |
| --- | --- | --- | --- | --- |
| R32-01 | Sudáfrica (Tau) | Canadá (Davies) | 0-1 | Canadá |
| R32-02 | Brasil (Vinícius) | Japón (Mitoma) | 2-1 | Brasil |
| R32-03 | Alemania (Musiala) | Paraguay (Enciso) | 1-1, pen. 3-4 | Paraguay |
| R32-04 | Países Bajos (Gakpo) | Marruecos (Hakimi) | 1-1, pen. 2-3 | Marruecos |
| R32-05 | Costa de Marfil (Diallo) | Noruega (Haaland) | 1-2 | Noruega |
| R32-06 | Francia (Mbappé) | Suecia (Isak) | 3-0 | Francia |
| R32-07 | México (Jiménez) | Ecuador (Caicedo) | 2-0 | México |
| R32-08 | Inglaterra (Bellingham) | RD Congo (Cipenga) | 2-1 | Inglaterra |
| R32-09 | Bélgica (Lukaku) | Senegal (Sarr) | 3-2 pr. | Bélgica |
| R32-10 | EE. UU. (Pulisic) | Bosnia (Džeko) | 2-0 | EE. UU. |
| R32-11 | España (Yamal) | Austria (Sabitzer) | 3-0 | España |
| R32-12 | Portugal (Cristiano) | Croacia (Modrić) | 2-1 | Portugal |
| R32-13 | Suiza (Xhaka) | Argelia (Mahrez) | 2-0 | Suiza |
| R32-14 | Australia (Irvine) | Egipto (Salah) | 1-1, pen. 2-4 | Egipto |
| R32-15 | Argentina (Messi) | Cabo Verde (Vozinha) | 3-2 pr. | Argentina |
| R32-16 | Colombia (Díaz) | Ghana (Kudus) | 1-0 | Colombia |

Emparejamientos posteriores (ganador de cada cruce contra el ganador de su vecino):

- **Mitad de España:** octavos (Paraguay-Francia: R32-03 y R32-06), (Canadá-Marruecos: R32-01 y R32-04),
  (Portugal-España: R32-12 y R32-11), (EE. UU.-Bélgica: R32-10 y R32-09).
  Cuartos: (Francia-Marruecos) y (España-Bélgica). Semifinal: Francia-España. Ganó España.
- **Mitad de Argentina:** octavos (Brasil-Noruega: R32-02 y R32-05), (México-Inglaterra: R32-07 y R32-08),
  (Argentina-Egipto: R32-15 y R32-14), (Suiza-Colombia: R32-13 y R32-16).
  Cuartos: (Noruega-Inglaterra) y (Argentina-Suiza). Semifinal: Inglaterra-Argentina. Ganó Argentina.
- **Final:** España-Argentina. Ganó España (1-0 en la prórroga).

Esto se guarda como datos (`src/campaign/bracket.js`): para un equipo y una ronda, el rival es el ganador real del
cruce vecino. El código no calcula el cuadro: lo lee.

## Cambio del campo (afecta a todo el juego, no solo a la campaña)

Actualizado el 2026-12-23 por decisión del usuario. Sustituye a la idea de un campo que cabía en una pantalla.

- **Cancha más larga que la pantalla:** 2880 de ancho y 900 de alto, suelo en 775. La pantalla enseña un tramo de
  1600 x 900, así que todo se ve un 20 % más pequeño que antes. Los dos arcos nunca salen juntos.
- **Cámara:** sigue a la pelota solo en horizontal, con suavidad, y se frena en los extremos, estén o no los
  jugadores en cuadro. No sigue a la pelota en altura.
- **Sin techo.** Cuando la pelota sale por arriba, una flecha en el borde superior marca su `x`.
- **Pelota un 10 % más grande** (radio 24,2), también para los choques. Jugadores, arcos y física, sin cambios.
- **Saque:** pelota en el centro y jugadores a 400 de ella, los dos a la vista.
- **Fondo y césped:** dibujados por código (`src/stadium.js`), vistos de frente y a lo largo de toda la cancha.
- **Bot:** con esta cancha el orden de dificultad se mantiene sin cambiar sus niveles. Hay menos goles que antes
  (de 7-9 a 3-4 por minuto entre bots) y más partidos llegan al gol de oro.

## Dificultad

La dificultad depende de la **ronda**, no del equipo. El bot ya tiene `easy`, `normal` y `hard` en `src/bot.js`.
Propuesta de partida (se ajusta jugando):

| Ronda | Nivel del bot |
| --- | --- |
| Dieciseisavos | `easy` |
| Octavos | `soft` |
| Cuartos | `normal` |
| Semifinal | `tough` |
| Final | `hard` |

La semifinal necesita un nivel intermedio nuevo entre `normal` y `hard`, y el octavo uno entre `easy` y `normal`.
Se añaden como entradas nuevas en la tabla de niveles; los tres actuales no cambian.

## Pantallas

1. **Menú:** nuevo botón "Campaña" junto a los modos actuales.
2. **Elegir equipo:** cuadrícula de 32 tarjetas (bandera, jugador, retrato). Se ve a quién te tocará primero.
3. **Presentación (VS):** retratos y banderas de los dos, nombre de la ronda, estadio de esa ronda.
4. **Partido:** el motor actual, con el fondo y el nivel de la ronda. 2 minutos por partido, gol de oro si hay empate.
5. **Cuadro:** muestra el recorrido real y dónde está el jugador, entre partidos.
6. **Campeón:** pantalla con trofeo, confeti y medalla de oro.
7. **Eliminado:** pantalla con la medalla que le corresponde (plata si cayó en la final, bronce en semifinal).

Los textos los dibuja el código con la fuente Bungee. La IA no escribe texto en el arte.

## Estado y guardado

- El progreso (equipo, ronda y resultados) se guarda en `localStorage` bajo una clave propia (`mundial2026.campaign`).
- Al abrir el juego con una campaña a medias aparece "Continuar campaña".
- Una campaña terminada se borra al empezar otra. No hay estadísticas guardadas.

## Arte

Está especificado en `docs/art/prompts-copiar-pegar.md`: 24 jugadores nuevos (72 imágenes) y 15 imágenes de campaña
(fondos por ronda, trofeo, VS, marco de tarjeta, medallas, pantallas). Las 24 banderas ya están descargadas.
Si dos equipos visten del mismo color, la camiseta se tinta por código (decisión del constructor, ver abajo).

## Enfoques considerados

| Enfoque | Qué es | Qué cuesta | Resultado |
| --- | --- | --- | --- |
| **A. Cuadro real fijo (elegido)** | El rival de cada ronda es el ganador real del cruce vecino | Cada equipo tiene un camino fijo y la final es España o Argentina | **Elegido por el usuario** |
| B. Final sorteada | Real hasta cuartos; semifinal y final al azar entre los más fuertes | Menos fiel, más variedad | Descartado por ahora; se añade sin rehacer lo demás |
| C. Cuadro libre | Sorteo completo cada vez | No recrea el Mundial | Descartado |

## Decisiones del constructor (el usuario las puede cambiar)

- **Camisetas iguales:** se tintan por código para evitar choques de color (por ejemplo España y Austria, ambos de rojo).
- **Carga bajo demanda:** el arte de cada jugador y de cada fondo se descarga solo cuando hace falta.
- **Nombres:** el código y los datos usan los ids de `docs/art/prompts-copiar-pegar.md` (`tau`, `davies`...).

## Decisiones cerradas por el usuario

- **Duración:** 2 minutos por partido, fijos. No hay selector de minutos en la campaña.
- **Derrota:** "pierdes y te vas a casa". La campaña termina, se muestra la pantalla de eliminado con su medalla
  y el único botón útil es volver al menú. Para jugar otra vez se elige equipo de nuevo, sin "reintentar" directo.

## Preguntas abiertas

Ninguna.

## Pruebas

- Unitarias: el cuadro entrega el rival correcto para cada uno de los 32 equipos y cada ronda, y la final es
  siempre España o Argentina.
- Unitarias: el nivel del bot por ronda.
- Unitarias: el guardado y la recuperación de la campaña.
- E2E: elegir equipo, jugar un partido forzado a gol y ver la presentación de la siguiente ronda; la derrota lleva
  a la pantalla de eliminado; recargar a mitad conserva el progreso.
- Sin errores de consola; jugable en escritorio y móvil. La primera carga no crece de forma notable.
