## Proyecto
Landing de itargalo: automatización de tareas y procesos para negocios y profesionales. Única acción buscada: que escriban por WhatsApp.
Stack: Astro 7 (sitio estático), CSS propio sin framework, TypeScript y GSAP (solo para la demostración de la portada). Fuente Montserrat servida desde el propio sitio. Los dibujos de WhatsApp y de las redes salen del paquete simple-icons al armar el sitio (`src/components/Icono.astro`).
Se publica en GitHub Pages con el workflow `.github/workflows/deploy.yml`, que corre con cada push a `main`: https://ian-itargalo.github.io/itargalo-landing/

## Comandos
- npm run dev: servidor local en http://localhost:4321/itargalo-landing/. Para agentes: `npx astro dev --background`, y se maneja con `astro dev stop`, `astro dev status` y `astro dev logs`.
- npm run check: revisa tipos y errores en los archivos .astro y .ts.
- npm run build: genera el sitio en `dist/`.
- npm run preview: sirve lo que quedó en `dist/`, para ver el resultado real del build.
- No hay tests ni linter todavía.

## Definición de terminado
Una tarea no está terminada hasta correr `npm run check` y `npm run build` y mostrar los resultados.
Si no corriste alguno, decilo explícitamente. Si solo cambió documentación (.md), no hace falta.
Todo cambio visual se mira en el navegador en tamaño celular (375 px) y escritorio antes de darlo por hecho.

## Git
- Nunca commitear ni pushear directamente a main.
- Trabajar siempre en una rama. Mergear a main solo cuando Ian lo pida.
- Antes de cualquier commit, mostrar la rama actual.

## Seguridad
- No leer, modificar ni mostrar archivos .env* salvo .env.example.
- El repo es público: nada de datos de clientes, claves ni notas internas.

## Contenido y marca
- El texto aprobado vive en la nota de Obsidian `10_Projects/Itargalo - Landing - Mensaje y texto.md`. Si el texto cambia, se cambia primero ahí.
- Idiomas: español (origen, en la raíz), inglés (`/en/`) e italiano (`/it/`). Todos los textos visibles están en `src/i18n/es.ts`, `en.ts` e `it.ts`, con las mismas claves; ningún componente lleva texto escrito a mano. Un cambio de texto se hace primero en español (y en la nota de Obsidian) y después en los otros dos archivos. Los componentes leen con `textos(Astro.currentLocale)`. La página de error es una sola (GitHub Pages no permite una por idioma) y va en español. La imagen para compartir también está solo en español.
- Posicionamiento y palabras prohibidas: `.agents/product-marketing.md`.
- Nunca usar "monitoreo", "central" ni "respuesta ante eventos" (Ley 12.297 de la Provincia de Buenos Aires). Nunca "agencia".
- Sin testimonios, cifras ni precios inventados.
- Cámaras, sensores y domótica no se mencionan: no son un servicio disponible.
- La oferta de los tres primeros negocios se maneja con `LUGARES_LIBRES` en `src/config.ts`. En 0, el cierre cambia solo a la versión sin oferta.
- Colores y tipografía: los mismos de los videos de Ian (paleta Arena, Montserrat), como variables en `src/styles/global.css`. El terracota va solo en los botones (incluido el flotante de WhatsApp), en la barra del título (que se usa una vez) y en el ojo del logo. Los brillos y los detalles animados van en dorado o en salvia.
- Ningún color se escribe a mano en los componentes: todos salen de las variables de `global.css`, con `color-mix` para las transparencias. Las sombras usan `--sombra` (nunca negro puro), los brillos `--luz` y los degradados que se apagan usan `--degrade-suave` como máscara.
- Animaciones: la página tiene que entenderse completa sin JavaScript y con movimiento reducido.
  - Lo que entra al bajar se marca con `data-ver` (y `--orden` para escalonar). El código que lo activa está al final de `Layout.astro`.
  - `animation-timeline` se escribe siempre con las variables `--al-pasar` o `--al-bajar` de `global.css`. Escrito directo, el build lo mete dentro de `animation` y el navegador descarta la regla entera (verificado el 31/12/2026: pasaba en el sitio publicado).
  - Sin rebote: las entradas usan la curva `--salida`. Los latidos (botón flotante, botón del cierre, punto del recorrido) corren tres veces y paran; solo queda latiendo el punto de los lugares libres.
  - Cada `@keyframes` lleva adelante el nombre de su componente (`portada-`, `tarea-`…): Astro no los aísla y dos con el mismo nombre se pisan.
- El botón flotante y el del encabezado aparecen cuando `<html>` tiene la clase `sigue`, que pone `Flotante.astro`.
- El número de WhatsApp y las redes de Ian: `src/config.ts`. El mensaje ya escrito de WhatsApp y los textos para buscadores van por idioma, en `src/i18n`.
- Contador de visitas: GoatCounter, sin cookies. `public/count.js` es el archivo oficial copiado tal cual (no editarlo) y la dirección está en `CONTADOR` de `src/config.ts` y en la política de seguridad de `astro.config.mjs`. Los toques se cuentan con `data-goatcounter-click`: los botones de WhatsApp con el `lugar` de `Boton.astro` (`whatsapp-portada`, `whatsapp-cierre`…) y las redes como `red-instagram`… No cuenta en localhost.
- Logo: `src/assets/logo.png` (logotipo con el ojo, fondo transparente, solo para fondos oscuros). El isotipo va en `public/favicon.png` y `public/apple-touch-icon.png`. No redibujarlo ni escribir "itargalo" con otra fuente como logo.
- El sitio vive en una subcarpeta (`base` en `astro.config.mjs`): los enlaces internos y los archivos de `public/` se arman con `import.meta.env.BASE_URL`.

## Forma de trabajar
- Si una tarea toca más de un archivo, presentar un plan y esperar aprobación antes de editar.
- Explicar cada comando que Ian tenga que correr; no asumir que lo conoce.
- Documentación de Astro: https://docs.astro.build. Consultarla antes de tocar rutas, componentes o estilos.

## Revisión de diseño (skills instaladas solo en la compu de Ian)
- Impeccable y Anatomy están en `.claude/skills/`, que no va al repo. Se instalaron el 31/12/2026, solo para este proyecto y sin hooks.
- Antes de publicar un cambio visual se puede pasar el detector de Impeccable sobre la página armada, en computadora y en celular. Siempre con la telemetría apagada:
  `DO_NOT_TRACK=1 npx impeccable detect http://localhost:4329/itargalo-landing/` y lo mismo con `--viewport 390x844`.
- `.impeccable/config.json` (sí va al repo) apaga la telemetría e ignora la regla `cream-palette`: el fondo arena es la identidad de Ian, no un descuido.
- El detector marca la cinta de tareas (`marquee`). Sigue en la página a la espera de que Ian decida si se queda.
- Impeccable tiene un plan Pro pago que no se usa. No correr `impeccable login`.

## Lecciones aprendidas
Cuando Ian corrija un error, agregar la regla acá, en una línea y con fecha.

- 2026-12-31: las cuentas de redes y cualquier dato de contacto se confirman con Ian antes de escribirlos en el sitio. No alcanza con lo que diga una nota de Obsidian: puede estar vieja (el usuario de YouTube estaba mal).
