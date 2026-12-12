# Librerías de la app

Copias sin modificar, sacadas del registro de npm, para que Rinde Diario no dependa de otros sitios para leer PDF y fotos.

| Carpeta | Paquete de npm | Licencia |
|---|---|---|
| pdfjs-3.11.174 | pdfjs-dist@3.11.174 (build/) | Apache-2.0 |
| tesseract-5.1.1 | tesseract.js@5.1.1 (dist/) | Apache-2.0 |
| tesseract-core-5.1.1 | tesseract.js-core@5.1.1 (solo los núcleos LSTM) | Apache-2.0 |
| tesseract-spa-4.0.0_best_int | @tesseract.js-data/spa@1.0.0 | MIT (datos de Tesseract: Apache-2.0) |
| fonts | @fontsource/barlow y @fontsource/barlow-condensed (solo latin, woff2) | OFL-1.1 |
| data/free-exercise-db-c8b2106 | yuhonas/free-exercise-db, commit c8b2106, dist/exercises.json achicado (mismos datos, sin claves repetidas) | Unlicense (dominio público) |

Para actualizar una, bajá la versión nueva de npm, copiá los mismos archivos en una carpeta con el número nuevo y cambiá la ruta en index.html.

Las fotos de los ejercicios no se copian: la app las pide a raw.githubusercontent.com, al mismo commit, solo cuando tocás «Ver fotos».
