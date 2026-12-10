# Documentación del portafolio · gabgari.github.io

Guía para entender cómo está hecho el sitio y cómo cambiarlo **sin romperlo**, aunque no tengas un agente de IA a la mano.

---

## 1. Cómo funciona en una frase

Es un **sitio estático**: un solo archivo `index.html` (con su CSS y su JavaScript adentro) más carpetas de imágenes, fuentes y PDFs. **GitHub Pages** lo publica tal cual desde la rama `main`. No hay servidor ni base de datos: si cambias un archivo y lo subes a GitHub, en 1–2 minutos el cambio está en línea.

---

## 2. Mapa de archivos

| Archivo / carpeta | Qué es | ¿Lo editas? |
|---|---|---|
| `index.html` | **Toda la página**: textos, estilos (CSS) y animaciones (JS). | Sí, con cuidado |
| `prompts/prompts.json` | Contenido de las carpetas de prompts (imagen-ia, ux-ui, auditoria, skills). | **Sí, es el más fácil** |
| `prompts/…` | Archivos que se pueden descargar desde las carpetas (imágenes, `.md`, etc.). | Sí |
| `img/` | Fotos y capturas (`.webp` son las optimizadas que usa la página). | Sí (agregar) |
| `docs/` | PDFs: CV y artículos. | Sí (reemplazar) |
| `fonts/` | Tipografías (Cabinet, Satoshi, Clash). | No |
| `js/badge.js` | El **gafete 3D ya compilado**. Es un archivo generado: no se edita a mano. | No |
| `js/gabgari-portafolio.css` | Estilos mínimos del gafete (generado junto con `badge.js`). | No |
| `src/` | **Código fuente del gafete** (React + three.js). Solo si quieres cambiar el gafete. | Rara vez |
| `vite.badge.config.js`, `package.json` | Configuración para recompilar el gafete. | No |
| `.nojekyll` | Le dice a GitHub Pages que sirva los archivos tal cual (sin esto, los `.md` daban error 404). | **No lo borres** |
| `REVISAESTO/` | Estas guías (empieza por `1-EMPIEZA-AQUI.md`). | Sí |

Las librerías de animación (**GSAP** y **Lenis**) se cargan desde internet (CDN) al inicio de `index.html`; no hay que instalarlas.

---

## 3. Las secciones de la página

Dentro de `index.html`, cada sección es un `<section>` con un `id`. Las que llevan `data-theme="dark"` hacen que la página se ponga oscura al llegar a ellas.

| Sección | `id` | Tema | Dónde cambiar el contenido |
|---|---|---|---|
| Portada (gafete, nombre, frase) | `inicio` | claro | HTML de la sección (busca `class="lead"` para la frase) |
| Lo que me mueve | `enfoque` | oscuro | HTML (busca `id="manifest"` y `class="int"`) |
| Experiencia (estilo `git log`) | `experiencia` | oscuro | HTML: cada línea es un `<div class="commit">` |
| Proyectos (tarjetas arrastrables) | `proyectos` | claro | JS: `const projects = [` |
| Stack (teclado mecánico) | `stack` | oscuro | JS: `const rows = [` (teclas) y `const groups = [` (lista de abajo) |
| Prompts (carpetas) | `prompts` | claro | **`prompts/prompts.json`** (ver la otra guía) |
| Sobre mí (chat) | `sobre-mi` | claro | JS: `const chat = [` |
| Contacto (botones, terminal) | `contacto` | oscuro | HTML de la sección + JS: `const cmds = {` (comandos de la terminal) |

La **cinta inclinada** de la portada sale de `const words = [` y la barra de arriba es el `<nav class="nav">`.

> Tip: en VS Code usa **Ctrl + F** y pega el texto de la columna "Dónde" para llegar directo.

---

## 4. Cambios comunes (recetas)

### 4.1 Cambiar un texto
Busca el texto con Ctrl + F en `index.html` y cámbialo. Respeta las comillas y las etiquetas que lo rodean (`<b>…</b>`, `'…'`).

### 4.2 Agregar un proyecto
En `const projects = [` copia una línea completa `{t:'…', …},` y pégala debajo:

```js
{t:'Nombre', k:'app web', img:'img/mi-captura.webp', d:'Descripción corta.', tags:['react','node.js'], links:[['ver sitio ↗','https://…'],['código ↗','https://github.com/…']], pos:[30,20,2]},
```

- `img`: pon la imagen en `img/` (ideal `.webp`, horizontal, ~1200 px de ancho).
- `ct:true` (opcional) hace que la imagen se vea completa en vez de recortada.
- `pos:[x%, y%, giro°]` es dónde aparece la tarjeta en el "escritorio" de computadora.
- Revisa que **cada `{…}` termine con coma** y que las comillas cierren.

### 4.3 Agregar una experiencia
En la sección `experiencia`, copia un bloque de `<div class="commit">` (el título con `*` y sus líneas con `│ +`) y cambia el texto. El código tipo `7f3a9c1` es decorativo: invéntalo (7 letras/números).

### 4.4 Agregar o cambiar una tecla del stack
En `const rows = [` cada tecla es:

```js
K('id', 'nombre', 'descripción que sale en la pantallita', '#ColorDeLaMarca', icono)
```

- `icono`: `svgPath(SI.nombre)` usa un logo guardado en `const SI = {` (hoy: cisco, css, javascript, nodedotjs, python, mongodb, git, github, googlesheets, googleappsscript, ieee, claude, etc.). Para uno nuevo: búscalo en https://simpleicons.org, copia el valor `d="…"` de su SVG y agrégalo a `SI` como `"nombre": "M…"`. Los íconos dibujados a mano están en `const IC = {`.
- Para que quepa la tecla nueva, **reemplaza una tecla vacía** `B(1)` de esa fila.
- Cada fila debe sumar el **mismo ancho** (10 teclas de ancho 1) para que el teclado quede simétrico. Las teclas `B(n)` son negras vacías de relleno.
- La lista de abajo del teclado se edita en `const groups = [`.

### 4.5 Cambiar el CV o un artículo
Reemplaza el PDF en `docs/` **con el mismo nombre** (`CV_Angel_Gabriel_Garcia_Rivera.pdf`). Así todos los botones siguen funcionando.

### 4.6 Cambiar las fotos del gafete
- Frente: `img/gafete-frente.webp` · Reverso: `img/gafete-reverso.webp`. Reemplázalas con el mismo nombre.
- Si la cara queda mal encuadrada, en `index.html` busca `photoFocus: { zoom: 1.35, focusX: 0.15, focusY: 0.25 }`: `zoom` acerca, `focusX`/`focusY` (de 0 a 1) mueven el encuadre.
- Para convertir a `.webp` puedes usar https://squoosh.app (gratis, en el navegador).

### 4.6.1 Fotos de fondo de la portada (loop de 4 s)
Están en `index.html` dentro de `<div class="hero-photo">`: una `<img>` por foto (`img/torre.webp`, `img/torre-red.webp`, `img/red-global.webp`, `img/chip-ia.webp`). Para agregar otra, copia una línea `<img …>` y cambia `src`. `style="--pos:50% 50%"` mueve el encuadre. El blanco y negro y el desvanecido los pone el CSS, así que puedes subir la foto a color. El tiempo (4000 ms) está en el bloque `fotos de la portada` del JS.

### 4.7 Agregar una red social
En la sección `contacto` copia un botón:

```html
<a class="btn" href="https://…" target="_blank" rel="noopener">nombre ↗</a>
```

---

## 5. Ver los cambios en tu computadora antes de subirlos

Abrir `index.html` con doble clic **no basta** (el navegador bloquea el gafete y las carpetas de prompts). Usa un servidor local:

```bash
cd D:\portafolio
python -m http.server 8000
```

Abre http://localhost:8000 en el navegador. Para detenerlo: **Ctrl + C** en la terminal.

Revisa también en modo celular: **F12 → ícono de celular** (o Ctrl + Shift + M) y prueba varios tamaños.

---

## 6. Publicar (subir a GitHub)

```bash
cd D:\portafolio
git status                 # ver qué cambió
git add -A
git commit -m "describe tu cambio"
git push
```

En 1–2 minutos estará en https://gabgari.github.io (si no ves el cambio, recarga con **Ctrl + F5**).

- Configuración de GitHub Pages (ya está hecha): *Settings → Pages → Deploy from a branch → `main` / `(root)`*.
- Puedes ver si terminó de publicar en la pestaña **Actions** del repo (o "Deployments").
- **No subas** fotos personales sin optimizar, contraseñas ni archivos `.env`. Las fotos `1.jpg`, `2.jpg` y `3.png` de la raíz están fuera del repo a propósito.

### Si algo se rompe
1. Abre la página y presiona **F12 → Consola**: el error en rojo dice la línea del problema (casi siempre una coma o comilla faltante).
2. Para regresar todo a la última versión que funcionaba (antes de hacer commit): `git checkout -- index.html`.
3. Si ya lo subiste: `git log --oneline` para ver versiones y `git revert <código>` para deshacer ese cambio (crea un commit nuevo que lo anula).

---

## 7. El gafete 3D (avanzado)

- Es el componente **Lanyard de React Bits** (three.js + React) con física propia: la cinta es una cuerda de puntos con gravedad y el gafete un cuerpo rígido. Fuente en `src/components/Lanyard/`.
- Las caras del gafete (foto, nombre, cinta "GABGARI ✕") se dibujan en `src/components/badgeTextures.js`.
- `src/lanyard-standalone.jsx` lo empaqueta para usarlo sin React desde `index.html` mediante `mountBadge(...)`.
- El tamaño y posición se calculan en `index.html` en la función `badgeLayout` (escritorio vs. vertical/celular).

**Solo si cambias algo dentro de `src/`** hay que recompilar (necesitas Node.js instalado):

```bash
cd D:\portafolio
npm install                                   # solo la primera vez
npx vite build --config vite.badge.config.js  # genera js/badge.js
```

Luego haz commit de `js/badge.js` junto con tus cambios. Licencia del componente: MIT + Commons Clause (mantén el crédito del pie de página).

---

## 8. Reglas de estilo del sitio (para que todo siga combinando)

- Colores: hueso `#ebe7df`, tinta `#171615`, morado UV `#7b3cff` (oscuro `#4c1d95`, claro `#b9a3ff`). Sin verde neón.
- Tipografía gótica solo como acento (apellido, firma del pie), con la textura grunge ya definida.
- Textos en minúsculas, tono natural y modesto: que hablen los proyectos.
- Animaciones: respetan `prefers-reduced-motion` (si el sistema pide menos movimiento, se apagan).

---

## 9. Atajo de modo captura (para revisar)

Agrega `?shot` a la dirección para ver la página sin animaciones (útil para capturas):
- `http://localhost:8000/?shot&i=3` oculta las primeras 3 secciones (empieza en proyectos).
- `http://localhost:8000/?shot&i=5&open=skills` abre directamente la carpeta `skills`.
