# Dibujos de los ejercicios

Los archivos `.svg` de esta carpeta son dibujos de **Everkinetic** (everkinetic.com, creado por Greg Priday), tomados de [github.com/everkinetic/data](https://github.com/everkinetic/data).

**Licencia:** [Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Los dibujos adaptados de esta carpeta se comparten con la misma licencia. El resto de Rinde Diario no cambia de licencia por usarlos.

**Cambios hechos a los originales:**

- Se sacó el relleno blanco, para que el trazo tome el color del texto y se vea en modo claro y oscuro.
- Las dos posiciones de cada ejercicio (`relaxation` y `tension`) se juntaron en un solo archivo, en los grupos `.f0` (estirado) y `.f1` (contraído).

La app los muestra en «Técnica del ejercicio» con el botón «Ver dibujo del ejercicio», con el crédito al pie. El crédito también está en «Más», «Acerca de Rinde Diario». El service worker los guarda la primera vez que se ven, así después funcionan sin conexión.

## Qué dibujo corresponde a cada figura

El nombre del archivo es el tipo de figura animada de la app (ver `XRX` en `index.html`). El número es el ejercicio de Everkinetic.

| Archivo | Ejercicio de Everkinetic | N.º |
|---|---|---|
| `abd.svg` | Thigh Abductor | 0156 |
| `bench.svg` | Bench Press | 0042 |
| `benchdb.svg` | Bench Press Dumbbell | 0055 |
| `boxsquat.svg` | Squat to Bench with Barbell | 0133 |
| `bridge.svg` | Bridging | 0109 |
| `cablerow.svg` | Seated Cable Rows | 0025 |
| `calf.svg` | Standing Barbell Calf Raise | 0281 |
| `calfseat.svg` | Seated Calf Raise using Machine | 0279 |
| `chestpress.svg` | Machine Bench Press | 0066 |
| `crunch.svg` | Crunches | 0291 |
| `curl.svg` | Biceps Curl with Dumbbell | 0224 |
| `curlband.svg` | Quick Alternating Biceps Curls with Band | 0261 |
| `curlbar.svg` | Biceps Curls with Barbell | 0211 |
| `deadlift.svg` | Barbell Dead Lifts | 0099 |
| `deadliftdb.svg` | Dumbbell Dead Lifts | 0107 |
| `dip.svg` | Chest Dips | 0054 |
| `fly.svg` | Dumbbell Flys | 0056 |
| `frontsquat.svg` | Front Squat with Barbell | 0138 |
| `goblet.svg` | Squats using Dumbbells | 0130 |
| `goodmorning.svg` | Barbell Good Mornings | 0101 |
| `incline.svg` | Incline Bench Press | 0043 |
| `inclinedb.svg` | Dumbbell Incline Bench Press | 0061 |
| `invrow.svg` | Body Row | 0086 |
| `lateral.svg` | Lateral Dumbbell Raises | 0018 |
| `legcurl.svg` | Lying Leg Curl Machine | 0117 |
| `legcurls.svg` | Seated Leg Curl | 0119 |
| `legext.svg` | Leg Extensions | 0142 |
| `legpress.svg` | Leg Press | 0127 |
| `lunge.svg` | Dumbbell Lunges | 0115 |
| `lungebar.svg` | Barbell Lunges | 0114 |
| `ohpseat.svg` | Seated Military Press | 0004 |
| `pulldown.svg` | V Bar Pull Down | 0096 |
| `pullover.svg` | Dumbbell Bent Arm Pullover | 0046 |
| `pullup.svg` | Pull Ups | 0087 |
| `pushdown.svg` | Triceps Pushdown with Cable | 0205 |
| `pushup.svg` | Push Ups | 0077 |
| `rdl.svg` | Romanian Dead Lift | 0118 |
| `rowdb.svg` | Rear Deltoid Row Dumbbell | 0024 |
| `skull.svg` | Lying Triceps Press with Barbell | 0183 |
| `squat.svg` | Barbell Squat | 0122 |
| `stepup.svg` | Step Ups with Dumbbells | 0137 |
| `tri.svg` | Standing Triceps Extension | 0198 |

Las figuras de la app que no tienen dibujo parecido en Everkinetic (bici, carrera, remo ergómetro, saltos, balón medicinal, cargada y arranque, entre otras) no muestran el botón.

## Cómo regenerarlos

```
git clone --depth 1 https://github.com/everkinetic/data /tmp/everkinetic
node dibujos/armar.js /tmp/everkinetic dibujos
```

Para sumar un dibujo, agregá el tipo de figura y el número de Everkinetic en `M` dentro de `armar.js`, regenerá los dibujos y sumá el tipo a la lista `DIBK` de `index.html`.
