# Morita3D — sitio estático de la línea Morita

Repo independiente (NO relacionado visualmente con Dr.Code). Producto de impresión 3D con identidad cálida y navideña.

- **Estructura**: `index.html` + `morita.css` + `morita.js`. 100% estático: sin build, sin dependencias, sin `package.json`.
- **Identidad**: fondo crema, acentos rojo suave (`#C0504A`) y dorado (`#C69A3B`), tipografías Poppins + Quicksand. Nunca copiar la estética oscura/verde neón de Dr.Code.
- **Teléfono WhatsApp duplicado** en `index.html`: botón flotante `.wa-fab`, CTA del hero, cierre, pie y los 5 botones "Pedir" del catálogo (`wa.me/593999806465`). Si cambia el número, actualizar todas las copias.
- **Placeholders**: las fotos de productos/taller son `.ph` (emoji + label) dentro de `morita.css`; reemplazar por `<img>` reales manteniendo la misma proporción.
- **Filtros del catálogo**: `morita.js` usa `data-filtro` en botones y `data-categoria` en `.producto` (`adornos` | `litofanias` | `llaveros`).
- **Deploy**: GitHub Pages desde la raíz del repo (URL por definir). No hay suite de tests.
