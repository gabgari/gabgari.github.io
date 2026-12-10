---
name: portafolio-gen-z
description: Crea un portafolio personal de una sola página con el estilo de gabgari.github.io (ingeniero gen z, streetwear, gafete 3D que cuelga, tema claro/oscuro al hacer scroll, stack como teclado mecánico 3D, mascota opcional), adaptado a los datos, colores y gustos de quien lo usa. Úsalo cuando alguien pida "una página como la de gabgari", "un portafolio como este" o use el prompt maestro.
---

# Skill: portafolio gen z (estilo gabgari.github.io)

Este skill guía a un agente de IA para construir un portafolio personal **con la misma estructura, interacción y nivel de acabado** que https://gabgari.github.io, pero con el contenido, los colores y las preferencias de la persona que lo pide.

Funciona con cualquier agente que pueda crear archivos (Claude Code, Cursor, Copilot, Windsurf, Gemini CLI, etc.). Si tu agente no lee skills, copia el **prompt maestro** de abajo y adjunta este archivo.

---

## Prompt maestro (copiar y pegar)

```
Usa el skill adjunto "portafolio-gen-z" (SKILL.md) y crea mi portafolio personal idéntico en estructura y estilo a https://gabgari.github.io, pero con MIS datos y preferencias.
Antes de escribir código, hazme la entrevista del paso 1 del skill (una sola tanda de preguntas). No inventes experiencia, proyectos ni habilidades: si falta un dato, pregúntamelo o déjalo fuera.
Entrégame el sitio funcionando, revisado en celular y escritorio, y listo para publicar en GitHub Pages.
```

---

## Reglas que no se rompen

1. **Contenido honesto y modesto.** Nada inventado. Habilidades con nivel real ("básico", "en curso"). Si la persona no lo dijo, no va.
2. **Primero entrevista, luego código.** Haz todas las preguntas del paso 1 en una sola tanda y espera respuesta.
3. **Mostrar antes de terminar.** Si el agente puede, entrega primero una vista previa (captura o página temporal) y pide visto bueno antes de publicar.
4. **Sin copiar a gabgari.** Se replica la estructura y el estilo, no sus textos, fotos, nombre, mascota ni logo.
5. **Créditos y licencias.** Mantén el crédito del componente del gafete (React Bits, MIT + Commons Clause) en el pie de página. Los logos de marcas solo se usan para indicar que la persona usa esa herramienta.
6. **Accesible.** Contraste suficiente, `alt` en imágenes, foco visible, todo usable con teclado y `prefers-reduced-motion` respetado (sin animaciones si la persona lo pidió en su sistema).

---

## Paso 1. Entrevista (una sola tanda)

Pregunta y espera:

**Identidad**
- Nombre como quieres que aparezca y nombre corto/alias (ej. `gabgari`). ¿Quieres un "nombre.exe" en el logo?
- Carrera o rol, escuela/empresa, ciudad, años (ej. 2022–2027).
- Frase corta de portada: a qué te dedicas y qué te interesa (1 línea).
- "Lo que me mueve": 1 frase sobre lo que te interesa hacer + 3 intereses (ej. redes, telecom, IA). ¿Cuál quieres resaltar con color de contraste?

**Fotos**
- Foto para el **frente** del gafete (vertical, buena luz, cara visible).
- Foto para el **reverso** del gafete (puede ser más artística).
- ¿Alguna foto para la sección "sobre mí"? (laboratorio, trabajo, proyecto).
- ¿Tienes mascota/personaje/avatar? Si sí, pásalo (PNG con fondo transparente, varias poses ideal). Si no, se omite.

**Experiencia** (más reciente primero): puesto, lugar, fechas, 2–5 puntos de lo que hiciste de verdad.

**Proyectos** (3–6): nombre, tipo (app móvil, web, IoT…), año, 1–2 líneas, tecnologías, enlaces (sitio, código, PDF), imagen.

**Stack** (cada uno será una tecla del teclado mecánico): herramientas, lenguajes, IAs que usas, idiomas con nivel. Agrúpalos (ej. telecom, desarrollo, IA, herramientas, idiomas).

**Historia** para el chat de "sobre mí": 4–6 momentos (cómo empezaste, qué te enganchó, dónde estás hoy) y un lema si tienes.

**Contacto**: correo, LinkedIn, GitHub, CV en PDF (¿lo tienes o hay que hacerlo?).

**Estilo**
- Color de acento (default: morado UV `#7b3cff`). Evita verdes neón salvo que lo pidan.
- ¿Te late el toque streetwear (etiquetas tejidas, costuras, tipografía gótica con textura grunge) o lo quieres más sobrio?
- Artistas, marcas o estéticas que te gusten (solo como inspiración de paleta y detalles, nunca copiar logos ni portadas).

---

## Paso 2. Arquitectura técnica

- **Sitio estático**: un `index.html` con CSS y JS dentro, más carpetas `img/`, `docs/`, `fonts/`, `js/`. Se publica directo en GitHub Pages sin paso de compilación.
- **Librerías por CDN**: GSAP 3 (ScrollTrigger, SplitText, Draggable, InertiaPlugin) y Lenis para scroll suave.
- **Gafete 3D**: componente **Lanyard de React Bits** (three.js + React) compilado aparte a un módulo `js/badge.js` que exporta `mountBadge(el, opciones)` y devuelve `{ update(props) }`. Referencia de cómo hacerlo: el repo `github.com/gabgari/gabgari.github.io` (`src/lanyard-standalone.jsx`, `src/components/badgeTextures.js`, `vite.badge.config.js`). Las caras del gafete (frente con foto, reverso con foto y cinta con el alias) se dibujan en `<canvas>` con las fuentes del sitio.
- **Fuentes**: una display pesada (Cabinet Grotesk 800), una de texto (Satoshi), una monoespaciada (JetBrains Mono), una manuscrita (Caveat) y una gótica de acento (UnifrakturMaguntia). Descarga las de Fontshare como `woff2` en `fonts/`.
- **Logos del teclado**: paquete `simple-icons` (SVG). Las marcas que no estén (ej. Excel, Photoshop, ChatGPT) se dibujan como glifos simples propios.
- **Imágenes**: conviértelas a `.webp`, tamaño razonable (≤ 1280 px de lado).

---

## Paso 3. Sistema visual

- **Paleta base**: fondo hueso `#ebe7df` con cuadrícula sutil, tinta negro deslavado `#171615`, concreto `#bdb8af`, acento (default UV `#7b3cff`, oscuro `#4c1d95`, claro `#b9a3ff`). Color de contraste para el interés destacado (default degradado UV → azul eléctrico `#2f6bff` → `#5ec8ff`).
- **Textura**: capa de ruido tipo tela fija sobre toda la página (muy sutil).
- **Tipografía gótica solo como acento** (apellido en la portada, firma del pie, palabras clave), siempre con **textura grunge**: degradado del color + ruido multiplicado + máscara de desgaste. Debe seguir leyéndose bien.
- **Detalles streetwear**: parches con costura punteada, barra de navegación como etiqueta tejida, cinta tejida con tecnologías, etiqueta de cuidado colgando en cada encabezado (`marca® 01 · frase · frase`), puff print (relieve) en el nombre.
- **Botones**: bordes de 2 px y sombra sólida desplazada que se hunde al presionar.

---

## Paso 4. Secciones (en este orden)

1. **Portada (clara)**: barra tipo etiqueta con logo (mascota o iniciales) + `alias.exe` + estado "disponible". Stickers (rol, escuela, ciudad). `hola, soy <nombre> <apellido en gótica grunge>`. Frase de portada. Botones "ver proyectos" y "descargar cv". Tip: "el gafete se arrastra y se voltea con clic". Nota manuscrita con flecha "sí, ese soy yo". Cinta tejida inclinada con tecnologías que se tuerce con la velocidad del scroll. **El lienzo del gafete cubre toda la portada** (para que al arrastrarlo nunca se recorte) y el texto queda encima con `pointer-events: none` salvo enlaces y botones.
2. **Lo que me mueve (oscura)**: frase grande que se enciende palabra por palabra con el scroll, palabras clave en gótica grunge. Tres tarjetas de intereses con icono; la destacada con borde de degradado que gira y brillo.
3. **Experiencia (oscura)**: terminal con `git log --graph`: cada puesto es un commit con su rama, fecha y puntos.
4. **Proyectos (clara)**: escritorio con tarjetas tipo polaroid con cinta, **arrastrables** con inercia en escritorio (en celular, cuadrícula fija). Cada tarjeta: imagen, tipo, año, título, descripción, tecnologías y botones (sitio, código, PDF). Mascota señalando con globo de texto.
5. **Stack (oscura)**: **teclado mecánico 3D**. Ver paso 5.
6. **Prompts (clara)**: ventana tipo explorador con carpetas (imagen-ia, ux-ui, auditoría, skills) que se abren con breadcrumb y botón "volver"; vacías muestran "próximamente".
7. **Sobre mí (clara)**: historia en formato chat (preguntas de "tú" y respuestas en globos del color de acento), con foto y la publicación o logro principal.
8. **Contacto (oscura)**: "¿hacemos algo?" con la palabra clave en gótica grunge, botón grande del correo, copiar correo, LinkedIn, GitHub, CV, y una **terminal interactiva** con comandos (`help`, `sobre`, `experiencia`, `proyectos`, `contacto`, `cv`, `ping`, `clear`; la mascota no es un comando). Pie con créditos y reloj local. Firma gigante del alias en gótica grunge (mitad tinta, mitad acento).

**Tema claro/oscuro al hacer scroll**: cada `<section>` lleva `data-theme="dark"` o nada. Con ScrollTrigger, al cruzar la mitad de la pantalla se pone o quita la clase `dark` en `<html>`; el fondo y el texto hacen transición de ~0.7 s.

---

## Paso 5. Teclado mecánico del stack

- **Solo teclas del stack**. Cada tecla: color de su marca, logo en vector blanco (o negro si la marca es amarilla), biselado (falda más oscura + tapa con degradado y brillo), nombre corto abajo. Idiomas: tecla blanca (nativo) y negra (segundo idioma).
- **Teclas negras vacías** solo para simetría, más una barra espaciadora negra.
- Pantallita **OLED** arriba que muestra nombre y nivel de la tecla al pasar el mouse, enfocar o presionar.
- Teclas que se **hunden** al presionarlas y brillan con el color de su marca.
- El **teclado físico** de quien visita presiona la tecla en la misma posición (Q–P, A–Ñ, Z–M). **Espacio** hace una ola de izquierda a derecha.
- **Destello en loop** cada 5 s (la misma ola), solo mientras el teclado está a la vista; se pausa unos segundos si la persona presionó algo.
- Teclado **fijo** con inclinación leve (`rotateX` ~16°). No lo hagas seguir al mouse ni girar con el scroll (parece pantalla de laptop).
- Animación de entrada: anima **solo la tapa** (`.cap`) de cada tecla, nunca el `transform` de la tecla completa, y limpia los estilos al terminar.
- Debajo, la leyenda en columnas por grupo con nivel real.

---

## Paso 6. Responsivo (obligatorio)

- Modo "apilado" si `max-width: 900px` **o** `orientation: portrait and max-width: 1180px`. Así se cubren celulares, tablets en vertical y celulares en "versión de escritorio" (≈980 px de ancho pero vertical).
- **Tamaño del gafete por JS** según ancho y alto reales: en escritorio, alto de tarjeta ≈ `min(48% alto, 620px, 27% ancho / 0.711)`, anclado a la derecha. En apilado, ancho de tarjeta ≈ `min(56% ancho, 400px, 50% alto)`, centrado arriba, y el texto empieza debajo (calcula el `padding-top` de la portada). Recalcula al cambiar el tamaño o la orientación, pero ignora el cambio de alto de la barra del navegador.
- En el apilado: tarjetas de proyecto en cuadrícula (2 columnas desde 640 px), teclado con ancho de tecla `(100vw − márgenes) / 10`, terminal y chat a todo lo ancho.
- Monitores grandes (≥1800 px): contenedor más ancho y tipografía un poco mayor.

---

## Paso 7. Revisión antes de entregar (lista de errores reales que ya pasaron)

- [ ] **Choques de nombres de clase**: no reutilices clases genéricas (`.msg`, `.row`, `.top`, `.logo`) en componentes distintos. Prefija (`.chat-msg`, `.kb-row`).
- [ ] **Texto invisible en modo oscuro**: los componentes claros (tarjetas, globos, explorador, etiquetas, botones blancos) deben fijar su propio `color` oscuro.
- [ ] **Texto con `background-clip: text` + SplitText**: no partas en letras un elemento con textura (se vuelve invisible). Anímalo completo.
- [ ] El gafete no tapa el texto en ningún tamaño; se puede arrastrar sin recortarse.
- [ ] El teclado no se desacomoda tras la animación de entrada y nada se asoma detrás de la pantallita.
- [ ] Revisa con capturas: 360, 390/412, 768×1024, 980×2000 (celular en versión escritorio), 1024×768, 1280×720, 1920×1080, 2560×1440. **Prueba también con animaciones y scroll reales**, no solo en vista estática.
- [ ] Todos los enlaces reales (CV, PDFs, sitios, correo) funcionan; nada apunta a `#` por error.
- [ ] Sin errores en la consola. `prefers-reduced-motion` desactiva animaciones.

---

## Paso 8. Publicar en GitHub Pages

1. Repo `TU-USUARIO.github.io` (o cualquier repo con Pages activado).
2. Archivos en la raíz de la rama `main`: `index.html`, `img/`, `docs/`, `fonts/`, `js/` (+ la fuente del gafete en `src/` si quieres poder recompilarlo).
3. Settings → Pages → Deploy from a branch → `main` / `(root)`.
4. Espera el build y revisa el sitio en celular (normal y "versión de escritorio") y en computadora.

---

Hecho por Gabriel García (gabgari.github.io). Úsalo libremente para tu portafolio; un crédito o una estrella en el repo se agradece.
