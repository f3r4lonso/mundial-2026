# Mundial 2026: diseño

Fecha: 2026-12-19. Estado: pendiente de aprobación del usuario.

## Intención

Un juego de fútbol 1 contra 1 visto de lado, con personajes cabezones, para el salón recreativo
(`TestGame`). Nace de querer tener en la galería algo como *1 on 1 Soccer* (Agame) pero propio:
nuestro código, nuestro arte y sin anuncios.

**Lo que más importa es la física, sobre todo la del balón.** Tiene que sentirse viva: bote alto
que se apaga poco a poco, giro real que cambia los botes, cabezazos que salen según por dónde se
golpea y chuts que trazan su parábola (sin comba en el aire). Si la física no convence, el juego no sirve aunque todo lo demás funcione.

Primera versión: **Messi contra Lamine Yamal** (caricaturas).

## Objetivos

- Partido 1 contra 1 jugable en ordenador y en móvil.
- Ordenador: contra un bot o contra otra persona en el mismo teclado.
- Móvil: solo contra el bot, con controles táctiles y en horizontal.
- Física del balón propia, ajustable en vivo con un panel oculto y cubierta por pruebas.
- Arte de Nano Banana ya generado; sonidos sintetizados con WebAudio.
- Repositorio propio `mundial-2026`, publicado en GitHub Pages y enlazado desde el salón como
  «Web externa», igual que Corta Frutas.

## Fuera de alcance (por ahora)

- Juego en línea.
- Más personajes. Haaland y Mbappé ya están dibujados en la hoja de personajes, pero quedan para
  una segunda versión.
- Torneos, mejoras (power-ups), estadísticas o récords guardados.
- Dos jugadores en el mismo móvil.

## Anti-objetivos (sería un fracaso aunque funcione)

- Un balón que flota como un globo o que pesa como una piedra.
- Un balón que atraviesa cabezas, palos o paredes cuando va rápido.
- Un balón que tiembla o salta solo al quedar aplastado entre dos cabezas, o entre cabeza y suelo.
- Un bot imposible de ganar o tan torpe que aburre.
- Controles táctiles que tapan la jugada.

## Restricciones

- JavaScript puro con módulos ES, sin framework ni paso de compilación (igual que el salón).
- Sin dependencias en tiempo de ejecución. En desarrollo se admiten las herramientas habituales del
  salón: ESLint, Prettier y Playwright.
- La interfaz está en español.
- Sin errores de consola. Jugable en escritorio y en móvil.
- Debe funcionar dentro del iframe del salón: tiene `sandbox` sin `allow-top-navigation` y en
  móvil pide pantalla completa y horizontal (`games/portal/player.js`). El juego no puede depender
  de navegar la pestaña superior.
- Peso de la primera carga: menos de 1,5 MB en total, arte incluido.

## Enfoques considerados

| Enfoque | Ventajas | Inconvenientes | Decisión |
| --- | --- | --- | --- |
| **A. Motor de física propio** (círculos y segmentos) | Control total de la sensación, peso cero, resultado repetible y fácil de probar | Hay que resolver bien el balón aplastado entre dos cuerpos | **Elegido por el usuario** |
| B. planck.js (versión de Box2D) en `vendor/` | Motor probado: contactos apilados, giro y objetos rápidos | Unos 50 KB, dependencia que hay que justificar, se pelea con los trucos de arcade | Descartado |
| C. Matter.js | Conocido | Rebota mal y deja pasar objetos rápidos | Descartado |

También se decidió **un repositorio propio** en lugar de una carpeta dentro de `TestGame/games/`.

## Diseño

### Estructura del repositorio

```
mundial-2026/
  index.html            página única del juego
  style.css
  src/
    main.js             arranque, bucle, cambio de pantallas
    physics.js          motor: cuerpos, contactos, giro (sin DOM, probado con node --test)
    world.js            campo, porterías, jugadores y balón sobre el motor
    player.js           movimiento, salto y chut de un jugador
    bot.js              IA del oponente
    input.js            teclado y controles táctiles
    render.js           dibujo en canvas
    audio.js            sonidos sintetizados
    screens.js          menú, selección, partido, gol, final
    tuning.js           valores de física y panel oculto de ajuste
  assets/               arte ya recortado (WebP/PNG con transparencia)
  art-source/           originales de Nano Banana (JPG con fondo magenta), no se cargan en el juego
  tools/process-art.mjs recorta el magenta y genera assets/
  tests/                pruebas de física (node --test) y e2e (Playwright)
  docs/
```

### Pantallas

1. **Menú:** estadio de fondo, título «Mundial 2026» con la letra Bungee y los botones «1 jugador»
   y «2 jugadores». En táctil solo aparece «1 jugador».
2. **Selección:** retratos de Messi y Yamal. En 1 jugador eliges quién eres; tú juegas siempre a la
   izquierda (atacas hacia la derecha) y el bot lleva al otro a la derecha. Debajo, la dificultad del
   bot (Fácil, Normal, Difícil). En 2 jugadores, el jugador 1 (izquierda, WASD) elige primero y el
   jugador 2 (derecha, flechas) se queda con el otro. *(Decisión del diseñador: siempre a la
   izquierda para que los controles no cambien de lado.)*
3. **Partido:** marcador y reloj arriba, en el centro.
4. **Gol:** el balón se para, aparece «¡GOL!», suena el grito, el que marcó pone cara de alegría y
   el que encajó la de mareo. A los 2 s se recolocan todos.
5. **Final:** la celebración del ganador a pantalla grande y los botones «Revancha» y «Menú».
6. **Gira el móvil:** en vertical se pausa y se pide girar.

### Reglas del partido

- Dura 2 minutos de reloj. Se puede elegir 1, 2 o 3 en la selección.
- Si al final hay empate, se juega **gol de oro**: el siguiente gol gana.
- Saque: los jugadores vuelven a su lado y el balón cae desde el centro, a media altura.
- Es gol cuando el balón entero cruza la línea de gol por debajo del larguero.
- No hay faltas ni fueras: las paredes invisibles laterales y el techo devuelven el balón.
- Pausa con Escape o P, o con el botón de pausa táctil.

### Controles

| | Mover | Saltar | Chutar |
| --- | --- | --- | --- |
| Jugador 1 (izquierda) | A / D | W | S |
| Jugador 2 (derecha) | ← / → | ↑ | ↓ |
| 1 jugador, teclado | A / D o ← / → | W o ↑ | S, ↓ o Espacio |
| Táctil | ◀ ▶ abajo a la izquierda | botón abajo a la derecha | botón abajo a la derecha |

Los botones táctiles son semitransparentes, de al menos 64 px y quedan sobre el césped, por debajo
de la altura de las cabezas. Se pueden pulsar a la vez con varios dedos.

### El campo

- Mundo virtual de 1280 × 720 unidades (1 unidad = 1 px a ese tamaño). El canvas se escala para
  llenar la pantalla manteniendo la proporción, con franjas si hace falta, y respeta `devicePixelRatio`.
- Suelo a 620 de alto. Paredes invisibles en x = 0 y x = 1280 y techo en y = 0.
- Portería izquierda y derecha: la del arte, volteada para la derecha. Larguero a unos 230 de
  altura sobre el suelo y unos 110 de fondo.
- El estadio es el fondo y el césped del arte coincide con el suelo.

### Cuerpos físicos

Todo son **círculos** y **segmentos con extremos redondos**:

| Cuerpo | Forma | Notas |
| --- | --- | --- |
| Balón | círculo, radio ≈ 22 | dinámico, con giro |
| Cabeza | círculo, radio ≈ 48 | la cabeza dibujada es casi redonda |
| Cuerpo y piernas | círculo pequeño debajo de la cabeza | para que el balón no pase entre cabeza y suelo |
| Bota | círculo, radio ≈ 16 | se mueve en arco al chutar |
| Suelo, paredes, techo | segmentos | estáticos |
| Larguero | segmento con extremo redondo | el extremo es el «palo» que se ve de lado |
| Fondo de la red | segmento inclinado | frena el balón (red blanda) |

### Motor de física (`physics.js`)

- **Paso fijo** de 1/120 s, con subpasos si el balón va rápido, para que nunca avance más de
  medio radio por subpaso. Así no atraviesa nada.
- **Integración** semi-implícita de Euler con gravedad, frenado por el aire proporcional a la
  velocidad y un tope de velocidad.
- **Contactos círculo-círculo y círculo-segmento**, resueltos con impulsos y varias iteraciones
  por paso. Se corrige la posición para que no se metan unos en otros.
- **Rebote** (restitución) por pareja de materiales: balón-suelo, balón-cabeza, balón-palo,
  balón-red y balón-bota.
- **Roce y giro:** en cada contacto, el deslizamiento entre las superficies crea un impulso de roce
  que cambia la velocidad del balón y su giro. Así:
  - un balón con efecto hacia delante sale más rápido al botar, y con efecto hacia atrás se frena;
  - un balón que rueda acaba girando a la velocidad que le toca, sin patinar;
  - un roce de cabeza o de bota le da efecto.
- **Rodar:** pierde velocidad poco a poco hasta pararse.
- **Jugadores contra balón:** los jugadores son mucho más pesados. El balón sale despedido y el
  jugador casi no nota el golpe. La velocidad del jugador (al correr o saltar) se suma al golpe.
- **Jugadores contra jugadores:** los cuerpos y las cabezas se empujan y no pueden atravesarse.
  **La bota solo choca con el balón:** atraviesa al rival y nadie queda aturdido (decidido por el
  usuario, como en el original).
- **Sin curva en el aire:** el giro solo actúa en los contactos, como en el original, cuyo motor
  no tiene efecto Magnus. En vuelo, el balón solo sufre la gravedad y el frenado del aire
  (decidido por el usuario). El panel de ajustes incluye un control de «comba» (fuerza de Magnus)
  que empieza en 0 para poder probarla; con 0, el motor no la calcula.
- **Balón aplastado:** cuando el balón queda atrapado entre dos cuerpos, se resuelve con
  iteraciones extra y un pequeño margen de contacto que evita el temblor. Si sigue atrapado
  más de un instante, sale despedido hacia arriba.
- Sin DOM: se puede ejecutar en Node para las pruebas.

### Sensación del balón (valores de partida, se ajustan jugando)

1. **Bote vivo:** cae rápido y bota alto. Cada bote pierde fuerza y da unos 4 o 5 botes hasta
   rodar. Restitución balón-suelo de partida ≈ 0,75.
2. **Peso medio:** bota bastante pero no flota.
3. **Cabezazo:** el punto de contacto decide la dirección. Se puede llevar el balón sobre la
   cabeza moviéndose con cuidado.
4. **Chut:** la bota hace un arco de unos 0,18 s. Golpe por debajo: sale alto. Golpe de lleno: sale
   raso y fuerte.
5. **Palos:** rebote seco en el larguero y en su extremo. El balón puede botar sobre la línea.
6. **Red:** dentro de la portería el balón se frena y cae.
7. **Aire:** frena un poco los balones muy fuertes.

`tuning.js` guarda todos estos números en un solo objeto. Un panel oculto, que se abre con la
tecla `F2` o con `?ajustes` en la dirección, muestra controles deslizantes para ajustarlos en vivo
y un botón para copiar los valores.

### Jugadores

- Andan con aceleración y frenada cortas, para que se sientan ágiles pero con peso.
- Salto de altura fija. No hay doble salto.
- El chut tiene un pequeño tiempo de recarga.
- Caras: normal; enfadada al chutar o saltar; alegre al marcar o ganar; mareada al encajar.
- Animación por piezas: la cabeza se balancea y se aplasta un poco al aterrizar, el cuerpo se
  inclina al correr, la pierna y la bota giran al chutar y las piernas se alternan al correr.
- Por ahora, los dos personajes tienen las mismas características.

### Bot

- Calcula dónde va a caer el balón y se coloca entre el balón y su portería.
- Ataca cuando el balón está en su zona de chut, mirando hacia la portería rival. Salta a por los
  balones altos.
- Dificultad: el tiempo de reacción, el error al apuntar, la velocidad de decisión y la
  frecuencia de saltos. En Fácil se equivoca a menudo y en Difícil casi nunca, pero sin
  ver el futuro más allá de lo que vería una persona.
- Usa los mismos controles virtuales que un jugador: no tiene ventajas físicas.

### Arte

- Los originales están en `C:\Users\falon\Downloads\new chess art\`. Aunque se llaman `.png`, por
  dentro son JPG. Se copian a `art-source/` con nombres limpios.
- `tools/process-art.mjs` usa el Chromium de Playwright, que ya es dependencia de desarrollo, para:
  1. quitar el magenta con tolerancia y limpiar el borde (sin halo rosa);
  2. recortar cada pieza de las hojas (4 caras, cuerpo, pierna y bota);
  3. reducir al tamaño de uso y exportar WebP con transparencia a `assets/`.
- El estadio y los retratos no llevan magenta: solo se reducen.
- La portería derecha y el jugador de la derecha se voltean al dibujar.
- El título, el marcador, los botones y los textos usan la letra Bungee (licencia OFL, se copia del
  salón con su licencia).

### Sonido

Todos los sonidos se sintetizan con WebAudio en `audio.js`, sin archivos:

- bote (más grave y fuerte cuanto mayor es el golpe)
- chut
- cabezazo
- golpe metálico en el palo
- silbato de inicio y de final
- murmullo del público
- grito de gol
- clic

El audio arranca con la primera pulsación del usuario, como exigen los navegadores. Hay un botón
para silenciar y se recuerda la elección.

### Integración con el salón

Es un cambio aparte, en `TestGame`, cuando el juego esté publicado:

- `games/portal/catalog.js`: entrada `mundial-2026` con `external: true`, apuntando a
  `https://f3r4lonso.github.io/mundial-2026/`, `players: '1-2'` y categoría de deportes o arcade.
- `games/portal/assets/cabinet-art.js`: color y dibujo SVG de la máquina (balón que bota sobre una
  cabeza, con clase `loop-*`).
- `games/portal/layout.js`: hueco en el pasillo.
- Un test e2e que simule la página externa.

### Pruebas

- **Física (`node --test`):**
  - un balón soltado desde una altura conocida bota a la altura esperada y se para en un tiempo
    razonable;
  - el giro cambia el bote como se espera;
  - un balón a velocidad máxima no atraviesa el larguero, una cabeza ni una pared;
  - un balón aplastado entre dos cabezas no gana energía;
  - con los mismos datos de entrada sale siempre el mismo resultado.
- **Reglas:** el gol cuenta solo bajo el larguero, el reloj funciona y el gol de oro se aplica.
- **Bot:** en partidas simuladas sin pantalla, el Difícil le gana al Fácil y nadie se queda
  atascado.
- **E2E (Playwright):** escritorio y móvil horizontal; carga sin errores de consola, se juega un
  partido corto y los botones táctiles responden.

### Publicación

- Repositorio **público** `f3r4lonso/mundial-2026` (decidido por el usuario: Pages gratis lo exige).
  Ya está creado en GitHub y vacío. Cada `git push` se confirma con el usuario.
- GitHub Pages desde la rama `main`, en `https://f3r4lonso.github.io/mundial-2026/`.
- El trabajo termina con el juego publicado **y** con la entrada en el salón (sección «Integración
  con el salón»).
- Riesgo asumido por el usuario: las caricaturas de jugadores reales quedan publicadas.

## Lo que queda en manos de quien lo construya

- Los valores exactos de física, que se ajustan jugando con el panel.
- La forma exacta de cada cuerpo después de medir el arte recortado.
- Los detalles de animación y los colores de la interfaz, siguiendo la paleta del salón
  (tinta `#201744`, mostaza `#f7c23c`, crema `#fff1d2`, tomate `#e9472f`).
- La síntesis concreta de cada sonido.
