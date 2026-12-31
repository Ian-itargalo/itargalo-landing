// Idiomas del sitio. El español es el de origen y vive en la raíz; los demás, en su carpeta (/en/, /it/).
import es from "./es";
import en from "./en";
import it from "./it";

export type Textos = typeof es;

export const IDIOMAS = {
  es: { corto: "ES", nombre: "Español", lang: "es-AR", og: "es_AR", carpeta: "" },
  en: { corto: "EN", nombre: "English", lang: "en", og: "en_US", carpeta: "en/" },
  it: { corto: "IT", nombre: "Italiano", lang: "it", og: "it_IT", carpeta: "it/" },
} as const;

export type Idioma = keyof typeof IDIOMAS;

const todos: Record<Idioma, Textos> = { es, en, it };
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** El idioma de la página que se está armando y sus textos. Se llama con `Astro.currentLocale`. */
export function textos(actual?: string) {
  const idioma: Idioma = actual && actual in todos ? (actual as Idioma) : "es";
  return { idioma, t: todos[idioma], datos: IDIOMAS[idioma], inicio: inicioDe(idioma) };
}

/** La dirección de la página principal en un idioma. */
export function inicioDe(idioma: Idioma) {
  return `${base}/${IDIOMAS[idioma].carpeta}`;
}
