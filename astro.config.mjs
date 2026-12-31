// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages publica el sitio en una subcarpeta con el nombre del repo.
// Al conectar el dominio propio (itargalo.com.ar): cambiar `site` y borrar `base`.
export default defineConfig({
  site: 'https://ian-itargalo.github.io',
  base: '/itargalo-landing',
  // Tres idiomas: español en la raíz, inglés en /en/ e italiano en /it/. Los textos están en src/i18n.
  i18n: {
    locales: ['es', 'en', 'it'],
    defaultLocale: 'es',
  },
  // Política de seguridad de contenido: el navegador solo corre los scripts y estilos que armó este build
  // (Astro pone la huella de cada uno) y no carga nada de otros sitios. GitHub Pages no deja mandar cabeceras,
  // así que va como <meta> en cada página.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://itargalo.goatcounter.com",
        "font-src 'self'",
        // El contador de visitas avisa cada visita a esta dirección; es lo único que sale del sitio.
        "connect-src 'self' https://itargalo.goatcounter.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      // Los atributos style del HTML (--orden, --i) son del propio build: se permiten aparte,
      // sin aflojar la regla de las hojas de estilo.
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }],
      },
    },
  },
});
