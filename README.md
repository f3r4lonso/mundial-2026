# Mundial 2026

[Jugar en el navegador](https://f3r4lonso.github.io/mundial-2026/)

Elige entre los 32 jugadores, el tuyo y el rival. Gana quien marque más goles en 1, 2 o 3 minutos. Si hay empate, el siguiente gol decide el partido.

## Campaña

Elige una de las 32 selecciones de la fase eliminatoria y avanza desde dieciseisavos por el cuadro real. Son cinco partidos contra el bot, de 2 minutos con gol de oro, cada uno más difícil que el anterior. Si pierdes, te vas a casa. El progreso se guarda en el dispositivo después de cada partido.

| Mando | Moverse | Saltar | Chutar |
| --- | --- | --- | --- |
| Izquierda | A / D | W | S |
| Derecha | ← / → | ↑ | ↓ |
| Contra el bot | A / D o ← / → | W o ↑ | S, ↓ o espacio |

En móvil se juega contra el bot y el juego se abre ya apaisado; el primer toque pide pantalla completa. Puedes moverte con un pulgar y saltar o chutar con el otro. En ordenador, pulsa P o Escape para pausar.

## Probar la física

Abre el panel con **F2** o añade `?ajustes` a la URL. Cambia un valor cada vez y compara el saque, un cabezazo en carrera y un disparo contra el larguero. Con la comba a cero, el giro se nota al tocar una superficie. Copia los valores del panel para compartir un ajuste.

## Desarrollo local

Con Node.js 24 y npm, ejecuta desde la raíz:

```sh
npm ci
npx playwright install chromium
node tools/serve.mjs
```

Abre <http://127.0.0.1:4176/>. Para ejecutar las pruebas de navegador, para antes el servidor local: Playwright inicia el suyo.

```sh
npm run lint
npm test
npm run test:e2e
```

El juego se sirve como sitio estático. El navegador carga el arte procesado de `assets/`. Para regenerarlo desde `art-source/`, ejecuta `node tools/process-art.mjs` (o añade `ui` o el id de un jugador para rehacer solo eso). Los efectos de sonido se sintetizan con Web Audio.

Proyecto independiente de fútbol arcade. Las ilustraciones fueron aportadas para este proyecto. La fuente Bungee se distribuye con su licencia OFL.
