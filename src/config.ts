// Datos de contacto y del sitio. Es el único lugar donde se cambian.

// Número de WhatsApp en formato internacional, solo dígitos y sin "+".
export const WHATSAPP_NUMERO = "5491177421692";

export const WHATSAPP_MENSAJE = "Hola Ian, vi tu página. La tarea que más tiempo me lleva es: ";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`;

// Lugares que quedan de la oferta de los primeros tres negocios.
// Bajarlo cada vez que se ocupa uno. En 0, el cierre pasa solo a la versión sin oferta.
export const LUGARES_TOTALES = 3;
export const LUGARES_LIBRES = 3;

export const SITIO = {
  nombre: "itargalo",
  titulo: "itargalo | Automatización para negocios y profesionales",
  descripcion:
    "Automatizo las tareas que se repiten en tu negocio o en tu consultorio: contestar consultas, recordar turnos y seguir presupuestos. Contame cuál te saca más tiempo.",
};

// Redes de Ian. Se muestran en "Quién soy" y en el pie. Para sacar una, borrar su línea.
export const REDES = [
  { nombre: "Instagram", icono: "instagram", url: "https://www.instagram.com/iangattopereyra.ia/" },
  { nombre: "TikTok", icono: "tiktok", url: "https://www.tiktok.com/@iangattopereyra" },
  { nombre: "YouTube", icono: "youtube", url: "https://www.youtube.com/@ian_gattopereyra" },
] as const;

// Contador de visitas (GoatCounter). El panel está en https://itargalo.goatcounter.com
// Si cambia esta dirección, cambiarla también en la política de seguridad de astro.config.mjs.
export const CONTADOR = "https://itargalo.goatcounter.com/count";
