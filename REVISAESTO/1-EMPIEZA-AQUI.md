# Empieza aquí

Guías para mantener tu portafolio sin un agente de IA.

| Archivo | Para qué |
|---|---|
| `1-EMPIEZA-AQUI.md` | Este resumen y la receta rápida. |
| `2-COMO-AGREGAR-PROMPTS.md` | **Guía completa para llenar las carpetas de prompts** (imagen-ia, ux-ui, auditoria, skills). |
| `3-DOCUMENTACION-GENERAL.md` | Cómo funciona todo el sitio: archivos, secciones, fotos, CV, publicar, arreglar errores. |
| `plantilla-tarjeta.json` | Una tarjeta lista para copiar en `prompts/prompts.json`. Solo `titulo` es obligatorio: borra los campos que no uses (y la coma de la línea anterior al último que quede). |

---

## Receta rápida: subir un prompt nuevo

1. **Guarda tus archivos** en su carpeta (nombres en minúsculas, sin espacios ni acentos):
   - imagen → `prompts/imagen-ia/mi-imagen.webp`
   - captura de UI → `prompts/ux-ui/mi-pantalla.webp`
   - prompt largo en archivo → `prompts/auditoria/mi-prompt.md`
2. **Abre `prompts/prompts.json`** y pega la plantilla (`plantilla-tarjeta.json`) dentro de la carpeta que toca:
   ```json
   "imagen-ia": [
     { "titulo": "…", "prompt": "…", "imagen": "prompts/imagen-ia/mi-imagen.webp" }
   ]
   ```
   Si ya hay tarjetas, sepáralas con **coma**: `{ … }, { … }`.
3. **Revisa el JSON** en https://jsonlint.com (debe decir *Valid JSON*).
4. **Pruébalo** en tu compu:
   ```bash
   cd D:\portafolio
   python -m http.server 8000
   ```
   Abre http://localhost:8000 → sección prompts → abre la carpeta.
5. **Súbelo** (agrega los archivos por nombre, no uses `git add -A` porque subiría tus fotos personales de la raíz):
   ```bash
   git add prompts/prompts.json prompts/imagen-ia/mi-imagen.webp
   git commit -m "prompts: agrega mi imagen"
   git push
   ```
   En 1–2 minutos aparece en https://gabgari.github.io (recarga con Ctrl + F5).

**Si te equivocas en el JSON, la página no se rompe**: las carpetas solo se ven vacías hasta que lo corrijas.
