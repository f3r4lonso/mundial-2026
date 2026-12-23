# Prompts listos para copiar y pegar: jugadores y arte de campaña

Modelo: `google/gemini-nano-banana-3`. Cada bloque de código es **un prompt completo**: cópialo tal cual.
Encima de cada bloque tienes el aspecto, la imagen de referencia y el nombre del archivo de salida.

**Imagen de referencia:** adjúntala en la herramienta junto con el prompt. Sin ella el estilo cambia.
Todos los archivos se guardan en `art-source/`; después `node tools/process-art.mjs` recorta el magenta.

## Parte 1: 24 jugadores (72 prompts)

Cada jugador son 3 imágenes. Orden recomendado: primero la **hoja**, revisarla, y luego retrato y celebración
(adjuntando también la hoja del propio jugador como segunda referencia para que la cara coincida).

| Imagen | Aspecto | Referencia de estilo | Archivo |
| --- | --- | --- | --- |
| Hoja | 1:1 | `haaland.jpg` | `<id>.jpg` |
| Retrato | 1:1 | `haaland-portrait.jpg` | `<id>-portrait.jpg` |
| Celebración | 1:1 | `haaland-celebration.jpg` | `<id>-celebration.jpg` |

Inglaterra usa a Bellingham (ya existe). Con esto, los 32 equipos tendrán jugador.
En Cipenga, Vozinha y Sabitzer conviene adjuntar además una foto de referencia, porque su aspecto es menos conocido.

| id | Jugador | Selección | Bandera |
| --- | --- | --- | --- |
| `tau` | Percy Tau | Sudáfrica | `za.png` |
| `davies` | Alphonso Davies | Canadá | `ca.png` |
| `mitoma` | Kaoru Mitoma | Japón | `jp.png` |
| `musiala` | Jamal Musiala | Alemania | `de.png` |
| `enciso` | Julio Enciso | Paraguay | `py.png` |
| `gakpo` | Cody Gakpo | Países Bajos | `nl.png` |
| `hakimi` | Achraf Hakimi | Marruecos | `ma.png` |
| `diallo` | Amad Diallo | Costa de Marfil | `ci.png` |
| `isak` | Alexander Isak | Suecia | `se.png` |
| `jimenez` | Raúl Jiménez | México | `mx.png` |
| `caicedo` | Moisés Caicedo | Ecuador | `ec.png` |
| `cipenga` | Brian Cipenga | RD Congo | `cd.png` |
| `lukaku` | Romelu Lukaku | Bélgica | `be.png` |
| `sarr` | Ismaïla Sarr | Senegal | `sn.png` |
| `pulisic` | Christian Pulisic | Estados Unidos | `us.png` |
| `dzeko` | Edin Džeko | Bosnia | `ba.png` |
| `sabitzer` | Marcel Sabitzer | Austria | `at.png` |
| `xhaka` | Granit Xhaka | Suiza | `ch.png` |
| `mahrez` | Riyad Mahrez | Argelia | `dz.png` |
| `irvine` | Jackson Irvine | Australia | `au.png` |
| `salah` | Mohamed Salah | Egipto | `eg.png` |
| `vozinha` | Vozinha | Cabo Verde | `cv.png` |
| `diaz` | Luis Díaz | Colombia | `co.png` |
| `kudus` | Mohammed Kudus | Ghana | `gh.png` |

---

## Percy Tau (Sudáfrica) · `tau`

### Hoja · `tau.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Percy Tau, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair, light stubble, calm friendly face. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: yellow shirt with green collar and trim, green shorts, yellow socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `tau-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `tau.jpg`

```
Cartoon bust portrait of Percy Tau, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Sudáfrica kit: yellow shirt with green collar and trim, green shorts, yellow socks. Features: short black hair, light stubble, calm friendly face. Flat solid golden yellow background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `tau-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `tau.jpg`

```
Cartoon full-body chibi illustration of Percy Tau celebrating a goal: kneeling slide on the grass with both arms wide open. Wearing the Sudáfrica kit: yellow shirt with green collar and trim, green shorts, yellow socks. Features: short black hair, light stubble, calm friendly face. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Alphonso Davies (Canadá) · `davies`

### Hoja · `davies.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Alphonso Davies, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: very short black hair with a sharp fade, big bright smile, athletic jaw. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red shirt with white trim, red shorts, red socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `davies-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `davies.jpg`

```
Cartoon bust portrait of Alphonso Davies, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Canadá kit: red shirt with white trim, red shorts, red socks. Features: very short black hair with a sharp fade, big bright smile, athletic jaw. Flat solid bright red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `davies-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `davies.jpg`

```
Cartoon full-body chibi illustration of Alphonso Davies celebrating a goal: sprinting with both arms spread like an airplane. Wearing the Canadá kit: red shirt with white trim, red shorts, red socks. Features: very short black hair with a sharp fade, big bright smile, athletic jaw. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Kaoru Mitoma (Japón) · `mitoma`

### Hoja · `mitoma.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Kaoru Mitoma, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: tousled short dark brown hair with a fringe, round gentle face, small smile. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: deep blue shirt with subtle lighter pattern, blue shorts, blue socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `mitoma-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `mitoma.jpg`

```
Cartoon bust portrait of Kaoru Mitoma, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Japón kit: deep blue shirt with subtle lighter pattern, blue shorts, blue socks. Features: tousled short dark brown hair with a fringe, round gentle face, small smile. Flat solid royal blue background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `mitoma-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `mitoma.jpg`

```
Cartoon full-body chibi illustration of Kaoru Mitoma celebrating a goal: standing with hands on hips and a cheeky grin. Wearing the Japón kit: deep blue shirt with subtle lighter pattern, blue shorts, blue socks. Features: tousled short dark brown hair with a fringe, round gentle face, small smile. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Jamal Musiala (Alemania) · `musiala`

### Hoja · `musiala.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Jamal Musiala, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short curly dark brown hair, smooth face, light stubble, friendly confident look. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: white shirt with black and red trim, black shorts, white socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `musiala-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `musiala.jpg`

```
Cartoon bust portrait of Jamal Musiala, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Alemania kit: white shirt with black and red trim, black shorts, white socks. Features: short curly dark brown hair, smooth face, light stubble, friendly confident look. Flat solid soft light grey background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `musiala-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `musiala.jpg`

```
Cartoon full-body chibi illustration of Jamal Musiala celebrating a goal: a little shimmy dance with swinging arms and a hip twist. Wearing the Alemania kit: white shirt with black and red trim, black shorts, white socks. Features: short curly dark brown hair, smooth face, light stubble, friendly confident look. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Julio Enciso (Paraguay) · `enciso`

### Hoja · `enciso.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Julio Enciso, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short dark hair shaved at the sides, curly top, thin light chin beard, mischievous look. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red and white vertical striped shirt, blue shorts, white socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `enciso-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `enciso.jpg`

```
Cartoon bust portrait of Julio Enciso, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Paraguay kit: red and white vertical striped shirt, blue shorts, white socks. Features: short dark hair shaved at the sides, curly top, thin light chin beard, mischievous look. Flat solid bright red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `enciso-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `enciso.jpg`

```
Cartoon full-body chibi illustration of Julio Enciso celebrating a goal: cupping both hands behind his ears to hear the crowd. Wearing the Paraguay kit: red and white vertical striped shirt, blue shorts, white socks. Features: short dark hair shaved at the sides, curly top, thin light chin beard, mischievous look. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Cody Gakpo (Países Bajos) · `gakpo`

### Hoja · `gakpo.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Cody Gakpo, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair with fade, neat short goatee, calm focused face. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: bright orange shirt with black trim, orange shorts, orange socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `gakpo-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `gakpo.jpg`

```
Cartoon bust portrait of Cody Gakpo, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Países Bajos kit: bright orange shirt with black trim, orange shorts, orange socks. Features: short black hair with fade, neat short goatee, calm focused face. Flat solid vivid orange background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `gakpo-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `gakpo.jpg`

```
Cartoon full-body chibi illustration of Cody Gakpo celebrating a goal: arms crossed, standing proud with a smug smile. Wearing the Países Bajos kit: bright orange shirt with black trim, orange shorts, orange socks. Features: short black hair with fade, neat short goatee, calm focused face. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Achraf Hakimi (Marruecos) · `hakimi`

### Hoja · `hakimi.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Achraf Hakimi, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair with a sharp fade, trimmed short beard, confident smile. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red shirt with green collar and trim, red shorts, red socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `hakimi-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `hakimi.jpg`

```
Cartoon bust portrait of Achraf Hakimi, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Marruecos kit: red shirt with green collar and trim, red shorts, red socks. Features: short black hair with a sharp fade, trimmed short beard, confident smile. Flat solid deep red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `hakimi-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `hakimi.jpg`

```
Cartoon full-body chibi illustration of Achraf Hakimi celebrating a goal: jumping with both arms out like wings. Wearing the Marruecos kit: red shirt with green collar and trim, red shorts, red socks. Features: short black hair with a sharp fade, trimmed short beard, confident smile. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Amad Diallo (Costa de Marfil) · `diallo`

### Hoja · `diallo.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Amad Diallo, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair, light stubble, playful grin. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: orange shirt with green and white trim, white shorts, orange socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `diallo-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `diallo.jpg`

```
Cartoon bust portrait of Amad Diallo, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Costa de Marfil kit: orange shirt with green and white trim, white shorts, orange socks. Features: short black hair, light stubble, playful grin. Flat solid bright orange background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `diallo-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `diallo.jpg`

```
Cartoon full-body chibi illustration of Amad Diallo celebrating a goal: a happy dance with one arm up and one down. Wearing the Costa de Marfil kit: orange shirt with green and white trim, white shorts, orange socks. Features: short black hair, light stubble, playful grin. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Alexander Isak (Suecia) · `isak`

### Hoja · `isak.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Alexander Isak, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short swept dark blond hair, sharp cheekbones, light stubble, cool calm expression. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: yellow shirt with blue trim, blue shorts, yellow socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `isak-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `isak.jpg`

```
Cartoon bust portrait of Alexander Isak, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Suecia kit: yellow shirt with blue trim, blue shorts, yellow socks. Features: short swept dark blond hair, sharp cheekbones, light stubble, cool calm expression. Flat solid sunny yellow background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `isak-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `isak.jpg`

```
Cartoon full-body chibi illustration of Alexander Isak celebrating a goal: standing tall with arms folded and a serene smile. Wearing the Suecia kit: yellow shirt with blue trim, blue shorts, yellow socks. Features: short swept dark blond hair, sharp cheekbones, light stubble, cool calm expression. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Raúl Jiménez (México) · `jimenez`

### Hoja · `jimenez.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Raúl Jiménez, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: shaved head, short trimmed dark beard, intense warm eyes. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: dark green shirt with red and white trim, white shorts, green socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `jimenez-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `jimenez.jpg`

```
Cartoon bust portrait of Raúl Jiménez, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the México kit: dark green shirt with red and white trim, white shorts, green socks. Features: shaved head, short trimmed dark beard, intense warm eyes. Flat solid forest green background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `jimenez-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `jimenez.jpg`

```
Cartoon full-body chibi illustration of Raúl Jiménez celebrating a goal: both arms wide open, shouting with joy. Wearing the México kit: dark green shirt with red and white trim, white shorts, green socks. Features: shaved head, short trimmed dark beard, intense warm eyes. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Moisés Caicedo (Ecuador) · `caicedo`

### Hoja · `caicedo.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Moisés Caicedo, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair, young face, light stubble, determined look. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: yellow shirt with blue and red trim, blue shorts, red socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `caicedo-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `caicedo.jpg`

```
Cartoon bust portrait of Moisés Caicedo, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Ecuador kit: yellow shirt with blue and red trim, blue shorts, red socks. Features: short black hair, young face, light stubble, determined look. Flat solid sunny yellow background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `caicedo-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `caicedo.jpg`

```
Cartoon full-body chibi illustration of Moisés Caicedo celebrating a goal: jumping with arms wide and a big laugh. Wearing the Ecuador kit: yellow shirt with blue and red trim, blue shorts, red socks. Features: short black hair, young face, light stubble, determined look. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Brian Cipenga (RD Congo) · `cipenga`

### Hoja · `cipenga.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Brian Cipenga, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair, clean-shaven young face, shy happy smile. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red shirt with blue and yellow trim, blue shorts, red socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `cipenga-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `cipenga.jpg`

```
Cartoon bust portrait of Brian Cipenga, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the RD Congo kit: red shirt with blue and yellow trim, blue shorts, red socks. Features: short black hair, clean-shaven young face, shy happy smile. Flat solid bright red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `cipenga-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `cipenga.jpg`

```
Cartoon full-body chibi illustration of Brian Cipenga celebrating a goal: running with a fist raised to the sky. Wearing the RD Congo kit: red shirt with blue and yellow trim, blue shorts, red socks. Features: short black hair, clean-shaven young face, shy happy smile. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Romelu Lukaku (Bélgica) · `lukaku`

### Hoja · `lukaku.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Romelu Lukaku, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair, thick full beard, broad strong face, powerful look. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red shirt with black and yellow trim, black shorts, red socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `lukaku-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `lukaku.jpg`

```
Cartoon bust portrait of Romelu Lukaku, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Bélgica kit: red shirt with black and yellow trim, black shorts, red socks. Features: short black hair, thick full beard, broad strong face, powerful look. Flat solid deep red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `lukaku-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `lukaku.jpg`

```
Cartoon full-body chibi illustration of Romelu Lukaku celebrating a goal: cupping one hand to his ear, arms flexed. Wearing the Bélgica kit: red shirt with black and yellow trim, black shorts, red socks. Features: short black hair, thick full beard, broad strong face, powerful look. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Ismaïla Sarr (Senegal) · `sarr`

### Hoja · `sarr.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Ismaïla Sarr, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair, thin moustache, quick bright smile. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: white shirt with green and yellow trim, green shorts, white socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `sarr-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `sarr.jpg`

```
Cartoon bust portrait of Ismaïla Sarr, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Senegal kit: white shirt with green and yellow trim, green shorts, white socks. Features: short black hair, thin moustache, quick bright smile. Flat solid bright green background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `sarr-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `sarr.jpg`

```
Cartoon full-body chibi illustration of Ismaïla Sarr celebrating a goal: doing a backflip in mid-air. Wearing the Senegal kit: white shirt with green and yellow trim, green shorts, white socks. Features: short black hair, thin moustache, quick bright smile. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Christian Pulisic (Estados Unidos) · `pulisic`

### Hoja · `pulisic.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Christian Pulisic, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short dark brown hair swept to one side, light stubble, confident smirk. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: white shirt with blue and red stripes at the shoulders, blue shorts, white socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `pulisic-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `pulisic.jpg`

```
Cartoon bust portrait of Christian Pulisic, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Estados Unidos kit: white shirt with blue and red stripes at the shoulders, blue shorts, white socks. Features: short dark brown hair swept to one side, light stubble, confident smirk. Flat solid navy blue background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `pulisic-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `pulisic.jpg`

```
Cartoon full-body chibi illustration of Christian Pulisic celebrating a goal: hands on hips, chest out, in a superhero pose. Wearing the Estados Unidos kit: white shirt with blue and red stripes at the shoulders, blue shorts, white socks. Features: short dark brown hair swept to one side, light stubble, confident smirk. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Edin Džeko (Bosnia) · `dzeko`

### Hoja · `dzeko.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Edin Džeko, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: long face, short thinning dark hair, short grey-flecked stubble, wise calm eyes. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: blue shirt with yellow and white trim, white shorts, blue socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `dzeko-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `dzeko.jpg`

```
Cartoon bust portrait of Edin Džeko, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Bosnia kit: blue shirt with yellow and white trim, white shorts, blue socks. Features: long face, short thinning dark hair, short grey-flecked stubble, wise calm eyes. Flat solid royal blue background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `dzeko-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `dzeko.jpg`

```
Cartoon full-body chibi illustration of Edin Džeko celebrating a goal: both arms raised pointing to the crowd. Wearing the Bosnia kit: blue shirt with yellow and white trim, white shorts, blue socks. Features: long face, short thinning dark hair, short grey-flecked stubble, wise calm eyes. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Marcel Sabitzer (Austria) · `sabitzer`

### Hoja · `sabitzer.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Marcel Sabitzer, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short brown hair, short stubble, determined face. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red shirt with white trim, white shorts, red socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `sabitzer-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `sabitzer.jpg`

```
Cartoon bust portrait of Marcel Sabitzer, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Austria kit: red shirt with white trim, white shorts, red socks. Features: short brown hair, short stubble, determined face. Flat solid bright red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `sabitzer-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `sabitzer.jpg`

```
Cartoon full-body chibi illustration of Marcel Sabitzer celebrating a goal: a double fist pump with a loud shout. Wearing the Austria kit: red shirt with white trim, white shorts, red socks. Features: short brown hair, short stubble, determined face. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Granit Xhaka (Suiza) · `xhaka`

### Hoja · `xhaka.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Granit Xhaka, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short dark brown hair, short beard, hard intense stare, captain energy. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red shirt with white trim, white shorts, red socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `xhaka-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `xhaka.jpg`

```
Cartoon bust portrait of Granit Xhaka, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Suiza kit: red shirt with white trim, white shorts, red socks. Features: short dark brown hair, short beard, hard intense stare, captain energy. Flat solid strong red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `xhaka-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `xhaka.jpg`

```
Cartoon full-body chibi illustration of Granit Xhaka celebrating a goal: crossing his hands to form an eagle, wings spread. Wearing the Suiza kit: red shirt with white trim, white shorts, red socks. Features: short dark brown hair, short beard, hard intense stare, captain energy. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Riyad Mahrez (Argelia) · `mahrez`

### Hoja · `mahrez.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Riyad Mahrez, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair, neatly trimmed beard, relaxed cool expression. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: white shirt with green trim, green shorts, white socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `mahrez-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `mahrez.jpg`

```
Cartoon bust portrait of Riyad Mahrez, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Argelia kit: white shirt with green trim, green shorts, white socks. Features: short black hair, neatly trimmed beard, relaxed cool expression. Flat solid emerald green background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `mahrez-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `mahrez.jpg`

```
Cartoon full-body chibi illustration of Riyad Mahrez celebrating a goal: kneeling with arms wide and head tilted back. Wearing the Argelia kit: white shirt with green trim, green shorts, white socks. Features: short black hair, neatly trimmed beard, relaxed cool expression. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Jackson Irvine (Australia) · `irvine`

### Hoja · `irvine.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Jackson Irvine, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: shaved head, thick full brown beard, tough friendly face. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: yellow shirt with green trim, green shorts, yellow socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `irvine-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `irvine.jpg`

```
Cartoon bust portrait of Jackson Irvine, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Australia kit: yellow shirt with green trim, green shorts, yellow socks. Features: shaved head, thick full brown beard, tough friendly face. Flat solid golden yellow background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `irvine-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `irvine.jpg`

```
Cartoon full-body chibi illustration of Jackson Irvine celebrating a goal: jumping with both fists clenched and mouth wide open. Wearing the Australia kit: yellow shirt with green trim, green shorts, yellow socks. Features: shaved head, thick full brown beard, tough friendly face. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Mohamed Salah (Egipto) · `salah`

### Hoja · `salah.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Mohamed Salah, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: curly black hair, short black beard, warm calm smile. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: red shirt with black and white trim, white shorts, black socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `salah-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `salah.jpg`

```
Cartoon bust portrait of Mohamed Salah, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Egipto kit: red shirt with black and white trim, white shorts, black socks. Features: curly black hair, short black beard, warm calm smile. Flat solid deep red background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `salah-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `salah.jpg`

```
Cartoon full-body chibi illustration of Mohamed Salah celebrating a goal: standing with arms open wide, looking up to the sky. Wearing the Egipto kit: red shirt with black and white trim, white shorts, black socks. Features: curly black hair, short black beard, warm calm smile. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Vozinha (Cabo Verde) · `vozinha`

### Hoja · `vozinha.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Vozinha, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short dark hair, short beard, veteran goalkeeper, calm focused eyes. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: GOALKEEPER kit: bright orange long-sleeve shirt with blue trim, dark blue shorts, orange socks, big white goalkeeper gloves, hands in big gloves; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `vozinha-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `vozinha.jpg`

```
Cartoon bust portrait of Vozinha, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Cabo Verde kit: GOALKEEPER kit: bright orange long-sleeve shirt with blue trim, dark blue shorts, orange socks, big white goalkeeper gloves. Features: short dark hair, short beard, veteran goalkeeper, calm focused eyes. Flat solid bright orange background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `vozinha-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `vozinha.jpg`

```
Cartoon full-body chibi illustration of Vozinha celebrating a goal: hugging the ball tightly against his chest with both gloves, eyes closed, smiling. Wearing the Cabo Verde kit: GOALKEEPER kit: bright orange long-sleeve shirt with blue trim, dark blue shorts, orange socks, big white goalkeeper gloves. Features: short dark hair, short beard, veteran goalkeeper, calm focused eyes. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Luis Díaz (Colombia) · `diaz`

### Hoja · `diaz.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Luis Díaz, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short curly dark hair, a little longer on top, light stubble, big radiant smile. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: yellow shirt with blue and red trim, blue shorts, yellow socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `diaz-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `diaz.jpg`

```
Cartoon bust portrait of Luis Díaz, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Colombia kit: yellow shirt with blue and red trim, blue shorts, yellow socks. Features: short curly dark hair, a little longer on top, light stubble, big radiant smile. Flat solid sunny yellow background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `diaz-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `diaz.jpg`

```
Cartoon full-body chibi illustration of Luis Díaz celebrating a goal: a salsa dance step with both arms swinging. Wearing the Colombia kit: yellow shirt with blue and red trim, blue shorts, yellow socks. Features: short curly dark hair, a little longer on top, light stubble, big radiant smile. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

## Mohammed Kudus (Ghana) · `kudus`

### Hoja · `kudus.jpg` · 1:1 · referencia: `haaland.jpg`

```
Cartoon character sprite sheet on a flat solid magenta background (#FF00FF), 1024 x 1024. Top two rows: four separate head illustrations of Mohammed Kudus, all in side profile facing RIGHT, same size, in a 2 by 2 grid. Top-left: normal face, calm confident small smile. Top-right: angry shouting face, brows down, mouth open. Middle-left: very happy face, eyes closed, big laughing open mouth. Middle-right: dizzy face, one eye with a spiral, flat unhappy mouth. Features: short black hair with fade, short light beard, cheeky confident look. Bottom row, three separate pieces on the magenta: (1) a headless small chibi torso with arms, wearing the kit: white shirt with gold and green trim, white shorts, white socks; (2) a single leg with a sock and no boot, same sock color as the kit; (3) a single football boot, dark, side view, pointing right. Every piece fully separated with magenta around it, nothing touching, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Retrato · `kudus-portrait.jpg` · 1:1 · referencia: `haaland-portrait.jpg` + `kudus.jpg`

```
Cartoon bust portrait of Mohammed Kudus, chest up, slightly turned three-quarter view looking toward the viewer with a confident friendly expression, wearing the Ghana kit: white shirt with gold and green trim, white shorts, white socks. Features: short black hair with fade, short light beard, cheeky confident look. Flat solid bright gold background filling a 1024 x 1024 square, character centered and large. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Celebración · `kudus-celebration.jpg` · 1:1 · referencia: `haaland-celebration.jpg` + `kudus.jpg`

```
Cartoon full-body chibi illustration of Mohammed Kudus celebrating a goal: hands crossed over his chest, bowing his head with a grin. Wearing the Ghana kit: white shirt with gold and green trim, white shorts, white socks. Features: short black hair with fade, short light beard, cheeky confident look. Colorful confetti pieces floating around. Flat solid magenta background (#FF00FF), 1024 x 1024, character centered and large, nothing cropped. Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

---

## Parte 2: arte de la campaña (15 imágenes)

Lo que el juego aún no tiene para un modo torneo. **Fondos:** el césped debe empezar al 82 % de la altura
(como el `stadium.jpg` actual, que el juego estira a todo el campo), así que todos los prompts piden esa misma composición. La semifinal reutiliza
el `stadium.jpg` actual (noche).

| Archivo | Uso | Aspecto |
| --- | --- | --- |
| `stadium-r32.jpg` | Fondo: dieciseisavos (fácil) | 16:9 |
| `stadium-r16.jpg` | Fondo: octavos | 16:9 |
| `stadium-qf.jpg` | Fondo: cuartos | 16:9 |
| `stadium-final.jpg` | Fondo: final (difícil) | 16:9 |
| `trophy.svg` | Trofeo (dibujado a mano en SVG; sustituye a `trophy.jpg`) | 5:8 |
| `champion-bg.jpg` | Pantalla de campeón | 16:9 |
| `menu-bg.jpg` | Fondo del menú de campaña | 16:9 |
| `bracket-bg.jpg` | Fondo del cuadro de eliminatorias | 16:9 |
| `versus-bg.jpg` | Fondo de presentación del partido (VS) | 16:9 |
| `eliminated-bg.jpg` | Fondo de eliminado | 16:9 |
| `vs-badge.jpg` | Emblema VS (sprite) | 1:1 |
| `card-frame.jpg` | Marco de tarjeta de selección (sprite) | 3:4 |
| `medal-gold.jpg` | Medalla de oro: campeón (sprite) | 1:1 |
| `medal-silver.jpg` | Medalla de plata: finalista (sprite) | 1:1 |
| `medal-bronze.jpg` | Medalla de bronce: semifinalista (sprite) | 1:1 |

Los textos (nombres de ronda, marcador, nombres de países, “VS”) no se piden a la IA: los dibuja el código con la
fuente Bungee.

### Fondo: dieciseisavos (fácil) · `stadium-r32.jpg` · 16:9 · referencia: `stadium.jpg`

```
Wide cartoon football stadium interior, exactly the same composition, camera angle and layout as the reference image: two tiers of crowd stands, roof, floodlight towers, advertising boards (blank colored panels, no text) and a green striped pitch occupying the bottom 18% of the image with the grass starting at 82% of the image height. Change only the mood: bright sunny afternoon, clear light-blue sky with a few small white clouds, floodlights switched off, warm daylight, a lively but not full crowd, relaxed cheerful atmosphere.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Fondo: octavos · `stadium-r16.jpg` · 16:9 · referencia: `stadium.jpg`

```
Wide cartoon football stadium interior, exactly the same composition, camera angle and layout as the reference image: two tiers of crowd stands, roof, floodlight towers, blank colored advertising boards and a green striped pitch in the bottom 18% of the image, grass starting at 82% of the image height. Change only the mood: golden-hour sunset, orange and pink sky, long warm light, floodlights just turning on, a fuller crowd waving small flags.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Fondo: cuartos · `stadium-qf.jpg` · 16:9 · referencia: `stadium.jpg`

```
Wide cartoon football stadium interior, exactly the same composition, camera angle and layout as the reference image: two tiers of crowd stands, roof, floodlight towers, blank colored advertising boards and a green striped pitch in the bottom 18% of the image, grass starting at 82% of the image height. Change only the mood: dusk, deep purple and magenta sky fading to dark blue, bright floodlights on, a full noisy crowd, a few flares and smoke puffs in the stands.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Fondo: final (difícil) · `stadium-final.jpg` · 16:9 · referencia: `stadium.jpg`

```
Wide cartoon football stadium interior, exactly the same composition, camera angle and layout as the reference image: two tiers of crowd stands, roof, floodlight towers, blank advertising boards in gold and white, and a green striped pitch in the bottom 18% of the image, grass starting at 82% of the image height. Change only the mood: grand final night, deep navy sky full of stars, brilliant golden floodlights with light beams, completely packed crowd, golden confetti and sparkles floating in the air, big golden banners hanging from the roof (no text), epic atmosphere.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Trofeo (sprite) · `trophy.jpg` · 1:1 · referencia: `ball.jpg`

```
The FIFA World Cup trophy (1974-present design): solid gold, NO handles and NO cup bowl. Two stylized human figures spiral upward and hold a globe of the Earth; round gold base with two green malachite bands. Centered, full object visible, shiny cartoon highlights. Flat solid magenta background (#FF00FF), 1024 x 1024, nothing cropped.
Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Pantalla de campeón · `champion-bg.jpg` · 16:9 · referencia: `stadium.jpg`

```
Wide cartoon victory scene in the same stadium style as the reference: empty center of the image left free for characters, a golden podium with three steps in the center-bottom, an empty golden spotlight cone from above, huge golden and white confetti burst filling the air, fireworks in the night sky, cheering crowd in the background stands. Triumphant celebratory mood.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Fondo del menú de campaña · `menu-bg.jpg` · 16:9 · referencia: `stadium.jpg`

```
Wide cartoon scene: a football stadium entrance tunnel seen from the pitch at night, with warm golden light coming out of the tunnel, floodlights glowing above, crowd silhouettes at both sides, the FIFA World Cup trophy (no handles, two spiraling figures holding a globe) glowing softly on a small pedestal at the right side of the image. The left half and the center bottom stay fairly empty and dark so game buttons can be placed on top.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Fondo del cuadro de eliminatorias · `bracket-bg.jpg` · 16:9 · referencia: `stadium.jpg`

```
Cartoon background for a tournament bracket screen: a top-down football pitch drawn in dark navy and deep green stripes with faint white pitch lines, soft vignette, a few small cartoon footballs and boots scattered at the very corners, a subtle golden glow at the center top. The whole middle area must stay clean and low-contrast so lines and cards can be drawn on top.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Fondo de presentación del partido (VS) · `versus-bg.jpg` · 16:9 · referencia: `stadium.jpg`

```
Cartoon versus splash background: the image split by a bold diagonal lightning-bolt line from top-right to bottom-left. The left half is warm red-orange with radial speed lines, the right half is cool blue with radial speed lines. Dark navy outlines, halftone dots, sparks along the diagonal. The two halves must stay empty (no characters) so portraits can be placed on top.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Fondo de eliminado · `eliminated-bg.jpg` · 16:9 · referencia: `stadium.jpg`

```
Wide cartoon scene in the same stadium style: the stadium after a loss, rainy evening, grey-blue sky, a lot of empty seats, wet pitch, a single football resting alone near the center-bottom, a few fans leaving, soft sad mood but still charming and not dark. The center stays mostly empty for a character and buttons.
Style: clean 2D cartoon illustration, same look, line weight and palette quality as the reference image: thick dark navy outlines (#1b1740), flat colors with simple cel-shading, crowd made of small simple cartoon people, no photo realism. No text, no letters, no numbers, no logos, no watermark.
```

### Emblema VS (sprite) · `vs-badge.jpg` · 1:1 · referencia: `ball.jpg`

```
A bold cartoon "VS" emblem without any letters shown: instead draw a round shield-shaped badge in gold and red with two crossed football boots over a lightning bolt in the middle, sparks and stars around it. Centered, full object visible. Flat solid magenta background (#FF00FF), 1024 x 1024, nothing cropped.
Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Marco de tarjeta de selección (sprite) · `card-frame.jpg` · 3:4 · referencia: `goal.jpg`

```
An empty vertical trading-card frame for a team-select screen, 3:4 ratio: thick golden border with rounded corners and small star ornaments at the corners, a large empty rounded window in the upper two thirds where a portrait will be placed, a small empty circular slot at the bottom-left corner for a flag, and an empty banner ribbon across the bottom for a country name. The windows and slots must be fully filled with flat solid magenta (#FF00FF), and the outside of the card also flat solid magenta. No text, no characters.
Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Medalla de oro: campeón (sprite) · `medal-gold.jpg` · 1:1 · referencia: `ball.jpg`

```
A single shiny gold medal on a short red ribbon with a football and a star engraved in the center, centered, full object visible. Flat solid magenta background (#FF00FF), 1024 x 1024, nothing cropped.
Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Medalla de plata: finalista (sprite) · `medal-silver.jpg` · 1:1 · referencia: `ball.jpg`

```
A single shiny silver medal on a short blue ribbon with a football and a star engraved in the center, centered, full object visible. Flat solid magenta background (#FF00FF), 1024 x 1024, nothing cropped.
Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

### Medalla de bronce: semifinalista (sprite) · `medal-bronze.jpg` · 1:1 · referencia: `ball.jpg`

```
A single shiny bronze medal on a short green ribbon with a football and a star engraved in the center, centered, full object visible. Flat solid magenta background (#FF00FF), 1024 x 1024, nothing cropped.
Style: clean 2D cartoon chibi sports-sticker art, same look as the reference image: thick dark navy outline (#1b1740), flat colors with simple soft cel-shading, no gradients, no photo realism, crisp vector-like edges. No text, no letters, no numbers, no logos, no real sponsor marks, no watermark.
```

---

## Lo que no se genera con prompt

- **Banderas (24):** se descargan de flagcdn.com a `assets/flags/`.
- **Camisetas alternativas:** cuando dos equipos visten del mismo color (por ejemplo España–Austria, ambos de rojo), lo más
  barato es tintar la camiseta por código. Si prefieres arte propio, se piden aparte los cuerpos alternativos.

