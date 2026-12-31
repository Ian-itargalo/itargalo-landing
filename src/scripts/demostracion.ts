// La demostración de la portada: cada texto que llega a la pantalla lleva la escena a su momento.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function iniciar() {
  const portada = document.querySelector<HTMLElement>(".portada");
  if (!portada) return;
  const $ = gsap.utils.selector(portada);

  const linea = gsap.timeline({ paused: true, defaults: { ease: "power3.out", duration: 0.45 } });
  const mensaje = (quien: string, cuando?: string) =>
    linea.fromTo($(quien), { autoAlpha: 0, y: 24, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1 }, cuando);

  linea.addLabel("p0");

  // 1. La respuesta sale sola: primero "escribiendo", después el texto.
  gsap.set($(".dicho"), { autoAlpha: 0 });
  linea.to($(".cerrado"), { autoAlpha: 0, duration: 0.2 });
  mensaje(".m2");
  linea
    .to($(".puntos i"), { y: -5, duration: 0.18, stagger: 0.09, repeat: 1, yoyo: true, ease: "sine.inOut" })
    .to($(".puntos"), { autoAlpha: 0, duration: 0.12 })
    .to($(".dicho"), { autoAlpha: 1, duration: 0.25 });
  mensaje(".m3", "+=0.35");
  mensaje(".m4", "+=0.35");
  linea.addLabel("p1");

  // 2. El chat se corre y el nombre cae en su lugar de la planilla.
  linea
    .to($(".chat"), { y: -60, autoAlpha: 0, duration: 0.4, ease: "power2.in" })
    .fromTo($(".planilla"), { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0 }, "-=0.1")
    .fromTo($(".planilla li"), { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, stagger: 0.06, duration: 0.3 }, "<0.1")
    .fromTo(
      $(".ficha"),
      { autoAlpha: 0, x: 90, y: -90, scale: 1.5 },
      { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" },
    )
    .addLabel("p2");

  // 3. Se hace de día: cambia la hora y llega el resumen.
  linea
    .to($(".noche"), { yPercent: -110, duration: 0.6, ease: "power3.inOut" })
    .fromTo($(".manana"), { autoAlpha: 1, yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power3.inOut" }, "<")
    .to($(".dia-manana"), { autoAlpha: 0, duration: 0.2 }, "<")
    .fromTo($(".dia-hoy"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, "<0.2")
    .to($(".planilla"), { y: () => $(".aviso")[0].offsetHeight + 12, scale: 0.96, transformOrigin: "50% 0%", duration: 0.6, ease: "power3.inOut" }, "<")
    .fromTo($(".aviso"), { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0 }, "-=0.25")
    .addLabel("p3");

  // Hacia atrás, o al saltear un paso, va más rápido para no quedar atrasada.
  const irA = (indice: number) => {
    const distancia = linea.labels[`p${indice}`] - linea.time();
    linea.tweenTo(`p${indice}`, { overwrite: true, duration: distancia > 0 ? Math.min(distancia, 3.2) : Math.min(-distancia, 0.7) });
    portada.classList.toggle("amanece", indice === 3);
  };

  $(".paso").forEach((paso: Element, indice: number) => {
    ScrollTrigger.create({
      trigger: paso,
      start: "top 72%",
      onEnter: () => irA(indice + 1),
      onLeaveBack: () => irA(indice),
    });
  });
}
