# Cómo llenar las carpetas de prompts

Las 4 carpetas de la sección **prompts** (`imagen-ia`, `ux-ui`, `auditoria`, `skills`) leen su contenido de **un solo archivo**:

```
prompts/prompts.json
```

No tienes que tocar `index.html`. Si el archivo tiene un error, la página **no se rompe**: las carpetas solo aparecen vacías hasta que lo corrijas.

---

## 1. Cómo es el archivo

```json
{
  "imagen-ia": [],
  "ux-ui": [],
  "auditoria": [],
  "skills": [
    { "titulo": "portafolio-gen-z", "tipo": "skill · SKILL.md", "...": "..." }
  ]
}
```

Cada carpeta es una lista `[ ]`. Cada elemento de la lista es una **tarjeta** `{ }`.

### Campos de una tarjeta

| Campo | ¿Obligatorio? | Qué hace |
|---|---|---|
| `titulo` | **Sí** | Nombre de la tarjeta. Sin título la tarjeta no se muestra. |
| `tipo` | No | Etiqueta negra de arriba (ej. `"prompt · midjourney"`). Si falta, usa el nombre de la carpeta. |
| `descripcion` | No | 1–2 líneas de qué es o para qué sirve. |
| `etiquetas` | No | Lista de palabras: `["ui", "figma"]`. |
| `imagen` | No | Ruta a una imagen; se muestra arriba de la tarjeta y al darle clic se abre en grande. |
| `prompt` | No | El texto del prompt. Aparece el botón **copiar prompt** y un desplegable **ver prompt**. |
| `archivo` | No | Ruta a un archivo descargable (`.md`, `.txt`, `.pdf`, imagen…). Aparece **descargar ↓**. |
| `enlace` | No | Un link externo (ej. el archivo en GitHub, el post, la herramienta). Aparece **ver ↗**. |

Las rutas (`imagen`, `archivo`) son **relativas a la raíz del proyecto** y empiezan con `prompts/…`.

---

## 2. Dónde guardar los archivos

Guarda cada cosa dentro de la carpeta que le toca:

```
prompts/
├── prompts.json              ← la lista de tarjetas
├── imagen-ia/                ← imágenes generadas (+ .txt del prompt si quieres)
├── ux-ui/                    ← capturas de interfaces, prompts de diseño
├── auditoria/                ← prompts de auditoría en .md
└── skills/
    └── portafolio-gen-z/SKILL.md
```

Reglas para los nombres de archivo:
- **minúsculas, sin espacios ni acentos**, separa con guiones: `retrato-neon-01.webp` ✅ · `Retrato Neón (1).PNG` ❌
- Imágenes en **`.webp`**, de ~1200 px de lado, menos de ~400 KB (conviértelas gratis en https://squoosh.app). Las fotos pesadas hacen lenta la página.

---

## 3. Ejemplos listos para copiar

### 3.1 imagen-ia (imagen + prompt)

```json
"imagen-ia": [
  {
    "titulo": "retrato streetwear uv",
    "tipo": "prompt · midjourney v7",
    "descripcion": "retrato con luz morada y textura de película.",
    "etiquetas": ["retrato", "midjourney"],
    "imagen": "prompts/imagen-ia/retrato-uv.webp",
    "prompt": "editorial portrait of a young engineer, streetwear, ultraviolet rim light, 35mm film grain --ar 4:5 --style raw"
  }
]
```

### 3.2 ux-ui (ejemplo de interfaz + prompt)

```json
"ux-ui": [
  {
    "titulo": "dashboard de citas",
    "tipo": "prompt · ui",
    "descripcion": "prompt para diseñar el panel de una barbería, con la captura del resultado.",
    "etiquetas": ["dashboard", "mobile first"],
    "imagen": "prompts/ux-ui/dashboard-citas.webp",
    "prompt": "Diseña un panel para que el dueño de una barbería vea sus citas del día. Mobile first, tarjetas grandes, estados con color, accesible (contraste AA)."
  }
]
```

### 3.3 auditoria (prompt + archivo .md descargable)

```json
"auditoria": [
  {
    "titulo": "auditoría de seguridad web",
    "tipo": "prompt · auditoría",
    "descripcion": "revisa un sitio o api buscando fallas comunes (owasp top 10).",
    "etiquetas": ["seguridad", "owasp"],
    "prompt": "Actúa como auditor de seguridad. Revisa este código buscando fallas del OWASP Top 10. Para cada hallazgo: archivo, línea, riesgo, cómo reproducirlo y cómo corregirlo.",
    "archivo": "prompts/auditoria/auditoria-seguridad.md"
  }
]
```

### 3.4 skills (otro skill)

Crea `prompts/skills/mi-skill/SKILL.md` y agrega:

```json
{
  "titulo": "mi-skill",
  "tipo": "skill · SKILL.md",
  "descripcion": "qué hace en una línea.",
  "etiquetas": ["ia", "agentes"],
  "archivo": "prompts/skills/mi-skill/SKILL.md",
  "enlace": "https://github.com/gabgari/gabgari.github.io/blob/main/prompts/skills/mi-skill/SKILL.md"
}
```

> Formato recomendado de un `SKILL.md`: arriba un bloque con `name:` y `description:` entre líneas `---`, y abajo las instrucciones en pasos. Mira `prompts/skills/portafolio-gen-z/SKILL.md` como modelo.

---

## 4. Paso a paso para agregar algo

1. Copia tu imagen o archivo a la carpeta correcta dentro de `prompts/`.
2. Abre `prompts/prompts.json` en VS Code.
3. Dentro de la lista de la carpeta (`"imagen-ia": [ … ]`) pega la tarjeta `{ … }`.
   - Si ya hay tarjetas, **sepáralas con una coma**: `{ …primera… }, { …segunda… }`.
4. Guarda. VS Code marca en rojo si el JSON quedó mal.
5. Pruébalo en tu compu:
   ```bash
   cd D:\portafolio
   python -m http.server 8000
   ```
   Abre http://localhost:8000, baja a **prompts** y abre la carpeta. (Con doble clic al `index.html` las carpetas no cargan; necesitas el servidor.)
6. Súbelo:
   ```bash
   git add -A
   git commit -m "prompts: agrega retrato uv"
   git push
   ```
   En 1–2 minutos aparece en https://gabgari.github.io (recarga con Ctrl + F5).

El contador de cada carpeta ("1 archivo", "3 archivos", "vacía · pronto") se actualiza solo.

---

## 5. Errores típicos de JSON (y cómo evitarlos)

| Error | Mal | Bien |
|---|---|---|
| Coma al final de la última tarjeta | `{…}, ]` | `{…} ]` |
| Falta coma entre tarjetas | `{…} {…}` | `{…}, {…}` |
| Comillas simples | `'titulo': 'x'` | `"titulo": "x"` |
| Comillas dentro del prompt | `"dice "hola""` | `"dice \"hola\""` |
| Salto de línea dentro del prompt | (Enter real) | escribe `\n` |

Para revisarlo rápido: pega el contenido en https://jsonlint.com y presiona *Validate*. Si dice **Valid JSON**, está listo.

Si después de subir las carpetas aparecen vacías: abre la página, **F12 → Consola**. Verás el mensaje *"prompts.json no se pudo leer"* con la línea del error. Corrígelo y vuelve a subir.

---

## 6. Buenas prácticas

- **Prompts que funcionen**: prueba el prompt antes de publicarlo y, si puedes, muestra el resultado (`imagen`).
- **Nada privado**: no subas prompts con contraseñas, llaves de API, datos de clientes ni de Leganux u otros trabajos.
- **Imágenes con derechos**: solo las que tú generaste o tienes permiso de usar.
- **Tono**: descripciones cortas, en minúsculas y naturales, como el resto del sitio.
- Las carpetas son fijas (4). Si algún día quieres otra, se agrega en `index.html` en `const folders = [` (copia una línea, cambia `id`, `name`, `col` y `desc`) y una lista nueva con el mismo `id` en `prompts.json`.
