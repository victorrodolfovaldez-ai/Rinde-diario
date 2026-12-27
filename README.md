# Rinde Diario

(Antes «Rendición Diaria».)

App web para seguir la dieta, el entrenamiento y la salud día a día. Cada persona carga su perfil y la app calcula sus calorías, su proteína y sus fases.

## Qué hace

- **Mi día:** saludo con el progreso del día, actividad de hoy (entreno, alimentación, hidratación, descanso y hábitos), lo que te queda de calorías y proteína con carbohidratos y grasa, la indicación del momento, hasta cuatro accesos rápidos que elegís vos, tu resumen con los indicadores que elijas (peso y tendencia, adherencia, calorías de la semana, salud, entreno, sueño, racha), el entreno de hoy y los hábitos (pasos, agua, suplementos, sueño, peso y pulso).
- **Entreno:** cabecera con la rutina, la duración estimada y una pila de placas que se llena con cada serie, una columna por ejercicio; cada ejercicio con su pictograma y su grupo muscular; primero la rutina del día (kilos, repeticiones y RIR; cada serie se anota con un toque como normal, de calentamiento, descendente o al fallo; dos ejercicios seguidos se unen en superserie y el descanso va después del par; se puede cambiar un ejercicio por otro, sumar uno extra o cambiar el orden, solo por ese día, y dejarlo fijo en la rutina si sirvió; la carga sugerida se redondea a los discos, mancuernas, máquinas y poleas de tu gimnasio; calentamiento, modo foco), el temporizador de descanso, el resumen de la sesión, «¿Tirón o molestia?» con un dibujo del cuerpo y el mapa del cuerpo, que pinta las series de la semana o la recuperación de cada músculo. En apartados: progreso y estadísticas (series por músculo, fuerza estimada, carga, Wilks, DOTS e IPF GL, semana de descarga), cardio y bici (las salidas se cargan a mano, con la foto del resumen o con el archivo GPX o TCX del reloj), la biblioteca con la teoría y una biblioteca abierta de más de 800 ejercicios con nombres e instrucciones en castellano.
- **Nutrición:** arriba lo de todos los días (fase y objetivo, anotar alimentos escribiendo, dictando, con foto o por gramos, lo que anotaste, el plan alimentario y qué comer ahora). En apartados: recetas y comidas (recetario, 14 comidas rápidas, comidas de la zona, kiosco, sanguchería y pizzería, tengo hambre, ¿vale la pena?), objetivos y fases, adherencia e historial (tu semana, racha, últimos 14 días) y compras y cocina.
- **Salud y progreso:** cabecera con peso, cintura, sueño, actividad y presión comparados con los 7 días anteriores. Tres partes: evolución corporal (peso, medidas y composición), controles de salud (medicación, testosterona, presión, laboratorio, observaciones y suplementación) y tendencias y análisis. El «Informe para la consulta» arma una hoja para imprimir o guardar en PDF con el peso y las medidas, la presión, los análisis, la medicación y los hábitos de las últimas 4, 8 o 12 semanas, para llevarle al médico o al nutricionista. Cada dato dice si es medición, declarado, calculado, estimación o referencia. La app no indica dosis ni diagnostica.
- **Más:** un cuaderno con las últimas cuatro semanas que muestra qué días tienen copia y cuáles no, con el botón para descargarla. Debajo, el menú por categorías: perfil y objetivos, inicio y personalización, accesibilidad y privacidad, rutina, planes y controles, datos y copias de seguridad (copia completa o por partes con huella SHA-256, o cifrada con AES-GCM; copias automáticas; papelera de 30 días; registro de operaciones), ciencia y método, y ayuda.

Las ilustraciones y los pictogramas son SVG propios embebidos en el archivo: la app no carga imágenes de otros sitios.

Lo secundario está en apartados que empiezan cerrados. El buscador (Ctrl K o la lupa) encuentra cualquier herramienta aunque esté dentro de uno, y lo abre.

En Salud, «Evolución del peso» estima cuándo llegás a tu meta con la tendencia de las últimas 4 semanas y su margen de error. Es solo una estimación: no cambia tus metas ni tus calorías.

En «Evaluaciones de composición corporal» podés cargar la fecha real de la evaluación y, si querés, los seis pliegues uno por uno y la masa muscular. La app muestra cuánto cambió cada pliegue, el tronco y brazos y piernas desde la evaluación anterior, y marca como igual lo que entra en el error de medición. Si cargás el somatotipo de tu informe, lo ubica en la somatocarta, dice su categoría y cuánto se movió desde la evaluación anterior.

En Más › Datos y copias de seguridad, «Planilla para Excel o Google Sheets» descarga tus días (peso, comidas, sueño, hábitos, rutina y bici) o tus entrenos (series, mejor serie, RIR y 1RM estimado) en un archivo .csv, con punto y coma entre columnas y coma decimal. Es solo para mirar o hacer gráficos: no incluye datos de salud y la app no la vuelve a importar.

En Nutrición › Objetivos y fases, «Después de una cirugía de vesícula» carga etapas desde el día de la operación: una recuperación con poca grasa (40 g por día), la grasa que vuelve de a 5-10 g y la vuelta a las fases de definición con el alta del cirujano. Cada etapa trae su grasa del día y su plan de comidas, que la app cambia sola mientras no elijas otro. En Nutrición, debajo de «Qué comer ahora», aparecen las reglas para comer sin vesícula y cuándo consultar. Se puede deshacer o quitar.

En Entreno › Progreso y estadísticas, debajo de «Tus récords», podés elegir un ejercicio y ver sus últimas sesiones: la serie guardada cada día, las series hechas, el 1RM estimado y cuándo marcaste un récord nuevo.

## Instalarla como app

Abrí la página publicada en el teléfono o en la computadora:

- **Android y computadora (Chrome o Edge):** en Más aparece «Instalá Rinde Diario». También se puede desde el menú del navegador → **Instalar app**.
- **iPhone (Safari):** **Compartir → Agregar a pantalla de inicio**.

Instalada, se abre en pantalla completa y funciona sin conexión: la primera vez que abre con internet guarda las letras, la biblioteca de ejercicios y los dibujos. Los lectores de PDF y de fotos (unos 11 MB) se guardan desde **Más → Ayuda → Para usar sin conexión**. Abre con la copia guardada en el teléfono, así no espera a internet aunque haya poca señal, y por detrás busca si hay cambios. Cuando se publica una versión nueva, la app avisa y ofrece actualizar.

## Pantalla Hoy

Mantené apretado el ícono de Rinde Diario en el teléfono y elegí **Hoy**: se abre una pantalla con solo los ejercicios del día y los tildes diarios (pasos, agua y suplementos). Cada ejercicio se tilda como hecho o suma una serie con un toque, con el mismo descanso que en Entreno. Lo que se tilda ahí es lo mismo que en Mi día y en Entreno, así que no hay que anotarlo dos veces. También se abre desde Mi día, con «Ver solo ejercicios y tildes».

## Horarios según el clima

En **Entreno → Horarios según el clima**, la app propone a qué hora conviene entrenar hoy, mañana y pasado, afuera o adentro. Está apagado hasta que se elige una ciudad. Recién ahí pide el pronóstico a [Open-Meteo](https://open-meteo.com/) (gratis para uso no comercial, datos con licencia CC BY 4.0) y le manda solo las coordenadas de la ciudad, o la ubicación redondeada a unos 10 km. La ciudad y el último pronóstico quedan en el teléfono y no entran en la copia de seguridad.

## Etiquetas sin internet ni IA

En **Nutrición → Crear un alimento propio**, la foto de la tabla nutricional se lee en el propio teléfono con Tesseract cuando la app no está abierta desde claude.ai: la foto no sale del teléfono. Antes de leer, la imagen se pasa a blanco y negro y se le borran las líneas de la tabla. Si el lector confunde una «g» con un 9, la app prueba las variantes y se queda con la que cuadra con las calorías (4 kcal por gramo de proteína y de carbohidratos, 9 por gramo de grasa). Los números siempre se revisan con la caja antes de guardar.

## Cómo usarla

Abrí `index.html` en el navegador o publicala con GitHub Pages. Los datos se guardan en el navegador de cada dispositivo (`localStorage`). Para pasarlos a otro dispositivo, usá **Más → Datos y copias de seguridad → Tus datos → Descargar copia** y después **Importar**. Los enlaces viejos `#analisis` y `#semana` llevan a Salud y progreso, y `#plan` a Nutrición.

## Dibujos de los ejercicios

En «Técnica del ejercicio», 42 tipos de ejercicio tienen además un dibujo con las dos posiciones del movimiento (botón «Ver dibujo del ejercicio»). Son de [Everkinetic](https://github.com/everkinetic/data), con licencia CC BY-SA 4.0, adaptados. Están en la carpeta `dibujos/`; ahí también están la licencia, los cambios hechos y cómo regenerarlos (`dibujos/LEEME.md`).

## Valores de los alimentos de kiosco

Los productos de marca argentinos salen de rótulos cargados en [Open Food Facts](https://world.openfoodfacts.org), con licencia [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Los demás salen de la tabla SR Legacy del USDA, de dominio público. Si el envase dice otra cosa, vale el envase.

## Privacidad

El archivo no contiene datos personales. No subas al repositorio las copias de seguridad (`.json`): un repositorio público lo puede leer cualquiera.

## Aviso

Las calorías y los cálculos son estimaciones con fines informativos. No reemplazan la consulta con un profesional de la salud.

## Para desarrollar con Claude Code

El repositorio trae la configuración de Claude Code para revisar y probar la app. No es parte de la app y no se publica en ella.

- `.mcp.json`: Playwright, para probar la app como en un celular Android, sin ventana y sin guardar el perfil, y Chrome DevTools, para medir el rendimiento con un celular lento y mala señal. Chrome DevTools va con `--no-usage-statistics` y `--no-performance-crux`, así no le manda a Google datos de uso ni las direcciones medidas.
- `.claude/settings.json`: los plugins Modern Web Guidance, Security Guidance, Frontend Design y Superpowers (del catálogo oficial), Web Quality Skills (Lighthouse y Core Web Vitals) y Accessibility Agents (WCAG 2.2 AA). Accessibility Agents frena los cambios de archivos de pantalla hasta que pasa su revisión de accesibilidad; sus cinco herramientas GLOW están prohibidas porque mandan archivos a un servicio externo. La telemetría de Superpowers está apagada.
- `.mwgrc`: apaga la telemetría de Modern Web Guidance.
- Graphify (github.com/Graphify-Labs/graphify, Apache-2.0): arma un mapa del código en `graphify-out/` para que Claude lo consulte en lugar de buscar archivo por archivo (`/graphify .`). Analiza el código en el equipo, sin mandarlo afuera; `GRAPHIFY_BACKEND=none` le impide usar Gemini, Kimi, OpenAI u otro servicio. Necesita el programa `graphify` (paquete `graphifyy` de PyPI), que la habilidad instala la primera vez que se usa. Como casi todo el código está dentro de `index.html`, por ahora el mapa ve poco de la app. `graphify-out/` no se sube y `.graphifyignore` deja afuera `libs/`.
- ast-grep (github.com/ast-grep/ast-grep y su plugin ast-grep/agent-skill, MIT): busca y cambia código por su estructura, también dentro de los `<script>` de `index.html` (en la prueba encontró 1.176 funciones ahí). Trabaja en el equipo. Necesita el programa `ast-grep` (`npm install -g @ast-grep/cli`).
- Serena (github.com/oraios/serena, GPL-3.0): servidor MCP en `.mcp.json` para moverse y editar por símbolo. Se abre con `uvx` (necesita uv y Python 3.13), sin panel web y con `SERENA_USAGE_REPORTING=false`, para que no le avise a Oraios el sistema, la versión y la configuración al arrancar. Como no lee el código dentro de `index.html`, acá solo ve `sw.js` y `dibujos/armar.js`. `.serena/project.yml` se sube; el resto de `.serena/` no.
- html-validate (html-validate.org, MIT) y Biome (biomejs.dev, MIT o Apache-2.0): revisan el HTML (`.htmlvalidate.json`) y el JavaScript, CSS y JSON (`biome.json`, solo errores y posibles errores, sin formateo). `.claude/hooks/revisar.mjs` corre después de cada cambio de Claude y le pasa solo los errores del archivo que cambió; si los programas no están instalados (`npm install -g html-validate @biomejs/biome`), no hace nada. Biome no lee el JavaScript dentro de `index.html`; html-validate sí revisa su HTML (al 27/12 marca 31 errores viejos, como títulos vacíos e imágenes sin archivo, que no se corrigen sin pedirlo).
- Impeccable (github.com/pbakaus/impeccable, Apache-2.0, versión 4.13.21): la habilidad `/impeccable` en `.claude/skills/impeccable/` y sus ayudantes en `.claude/agents/impeccable-*.md`, para revisar y pulir el diseño (`/impeccable critique`, `/impeccable audit`, `/impeccable polish`). Sus avisos en `.claude/settings.json` revisan cada pantalla que Claude cambia y le marcan lo que se ve «hecho por IA» (bordes de color a un costado, brillos, degradados violeta). La primera vez baja su motor de GitHub a `~/.impeccable/bin/` y lo comprueba con `engine-checksums.txt`. Tiene la telemetría apagada (`DO_NOT_TRACK`, `IMPECCABLE_NO_TELEMETRY` y `"telemetry": false` en `.impeccable/config.json`) y sin aviso de versiones nuevas (`IMPECCABLE_NO_UPDATE_CHECK`); nunca manda código ni archivos. Se copió del repositorio porque el instalador baja de impeccable.style; para actualizarlo, copiar de nuevo `.claude/skills/impeccable` y los ayudantes de una versión nueva. No usar `/impeccable live` en el sitio publicado.

Para probar con estas herramientas, usá un perfil inventado: nunca tus datos de salud reales ni una copia de seguridad.
