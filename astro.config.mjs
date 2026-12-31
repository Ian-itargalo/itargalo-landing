// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages publica el sitio en una subcarpeta con el nombre del repo.
// Al conectar el dominio propio (itargalo.com.ar): cambiar `site` y borrar `base`.
export default defineConfig({
  site: 'https://ian-itargalo.github.io',
  base: '/itargalo-landing',
});
