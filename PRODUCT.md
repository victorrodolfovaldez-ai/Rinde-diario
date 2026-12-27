# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Una sola persona, que además es dueña del proyecto: la usa todos los días en un Moto g24 para anotar y consultar su entrenamiento, su comida y su salud. El momento más exigente es el gimnasio: de pie, entre series, con una mano y poca atención para leer. También la usa para anotar comidas y para preparar la consulta médica.

## Product Purpose

Seguir la dieta, el entrenamiento y la salud día a día en un solo lugar. Sirve si se entiende de un vistazo qué toca ahora y si anotar lleva pocos toques.

## Positioning

Funciona entera en el teléfono, sin cuenta ni conexión. Los cálculos muestran su origen: cada dato dice si es medición, declarado, calculado, estimación o referencia.

## Operating Context

- PWA instalada en Android; tiene que abrir y anotar sin conexión.
- Cuatro áreas de uso diario: Mi día (Hoy), Entreno, Nutrición y Salud. «Más» reúne los ajustes y las copias.
- En el gimnasio se usa entre series, con el temporizador de descanso y el modo foco.

## Capabilities and Constraints

- Casi todo el código está en `index.html`; `sw.js` maneja el uso sin conexión.
- Los registros, la dieta y los análisis viven solo en el navegador del teléfono. No se cambia cómo se guardan sin avisar antes.
- Los cálculos y las funciones no cambian por un trabajo de aspecto.
- La app no indica dosis ni diagnostica.
- El repositorio es público: no lleva datos personales, copias de seguridad ni capturas con datos reales.

## Brand Commitments

- Nombre: Rinde Diario.
- Español rioplatense con voseo, tono calmo y directo.
- Tiene que verse profesional y no «hecha por IA».

## Evidence on Hand

- Dibujos de ejercicios de Everkinetic (CC BY-SA 4.0) en `dibujos/`; íconos propios en `icons/`.
- Las fuentes de los cálculos y de los alimentos se citan dentro de la app y en `README.md`.
- No hay testimonios, métricas de uso ni marcas de terceros: no inventarlos.

## Product Principles

1. Primero lo que toca ahora; lo demás, a un toque.
2. Anotar tiene que costar menos que olvidarse.
3. Cada número dice de dónde sale y qué tan seguro es.
4. Los datos de la persona nunca se arriesgan por una mejora visual.
5. Lo conocido gana: la misma acción se ve y funciona igual en todas las pantallas.

## Accessibility & Inclusion

- Se lee con una mano y a la distancia del brazo, en modo oscuro.
- Zonas para tocar de 44 px como mínimo.
- Respeta el movimiento reducido, la letra grande, los botones grandes y el alto contraste que ofrece la app.
