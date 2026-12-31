// Todos los textos de la página en español. Es el idioma de origen: el texto aprobado vive en la nota de Obsidian.
// en.ts e it.ts tienen que tener exactamente las mismas claves (TypeScript avisa si falta alguna).
const es = {
  sitio: {
    titulo: "itargalo | Automatización para negocios y profesionales",
    descripcion:
      "Automatizo las tareas que se repiten en tu negocio o en tu consultorio: contestar consultas, recordar turnos y seguir presupuestos. Contame cuál te saca más tiempo.",
  },
  comun: {
    saltar: "Saltar al contenido",
    otraPestana: "(abre en otra pestaña)",
    idioma: "Idioma",
  },
  whatsapp: {
    mensaje: "Hola Ian, vi tu página. La tarea que más tiempo me lleva es: ",
    boton: "Escribime por WhatsApp",
    corto: "Escribime",
    lector: "(abre WhatsApp en otra pestaña)",
    flotanteLector: "por WhatsApp (abre en otra pestaña)",
  },
  menu: {
    inicio: "itargalo, inicio",
    secciones: "Secciones",
    abrir: "Menú",
    enlaces: ["Qué automatizo", "Cómo trabajo", "Quién soy", "Dudas"],
  },
  portada: {
    titulo: "Dejá de hacer a mano lo que se puede hacer",
    destacada: "solo",
    bajada:
      "Automatizo las tareas que se repiten en tu negocio o en tu consultorio: contestar consultas por WhatsApp, recordar turnos y seguir presupuestos. Me contás cuál te saca más tiempo y la dejo funcionando.",
    nota: "Te contesto yo, Ian. La primera charla es gratis.",
    elegir: "Mirá el ejemplo de tu rubro:",
    escena:
      "Ejemplo: a las 23:07 entra una consulta, se responde sola, queda anotada en la planilla y a las 8:00 llega un resumen.",
    ejemplo: "Ejemplo",
    deManana: "de mañana",
    deHoy: "de hoy",
    libre: "Libre",
    cerrado: "Cerrado. Abre a las 8:00.",
    buenDia: "Buen día",
    // Los ejemplos de la demostración, uno por rubro. Son datos inventados y la escena lo dice ("Ejemplo").
    // En cada planilla, la segunda fila es la que entra de noche.
    rubros: [
      {
        nombre: "Consultorio",
        mensajes: [
          "Hola, ¿tenés turno para mañana?",
          "Hola, Caro. Sí, a las 10:30 o a las 16:00. ¿Cuál te sirve?",
          "10:30",
          "Listo, te espero mañana a las 10:30.",
        ],
        planilla: "Turnos",
        filas: [["09:00", "Marta"], ["10:30", "Caro"], ["12:00", "Luis"], ["16:00", "Libre"]],
        resumen: "Anoche entró 1 turno nuevo. No quedó nadie sin respuesta.",
        anotado: "El turno queda anotado.",
      },
      {
        nombre: "Gastronomía",
        mensajes: [
          "Hola, ¿tienen mesa para 4 mañana a la noche?",
          "Hola, Flor. Sí, a las 20:30 o a las 22:00. ¿Cuál te sirve?",
          "20:30",
          "Listo, mesa para 4 mañana a las 20:30.",
        ],
        planilla: "Reservas",
        filas: [["20:00", "Vega · 2"], ["20:30", "Flor · 4"], ["21:30", "Ruiz · 6"], ["22:00", "Libre"]],
        resumen: "Anoche entró 1 reserva nueva. No quedó nadie sin respuesta.",
        anotado: "La reserva queda anotada.",
      },
      {
        nombre: "Comercio",
        mensajes: [
          "Hola, ¿tienen la campera negra en M?",
          "Hola, Nico. Sí, queda una en M. ¿Te la reservo hasta mañana?",
          "Sí, dale",
          "Listo, te la guardo hasta mañana a las 18.",
        ],
        planilla: "Pedidos",
        filas: [["Envío", "Sofía"], ["Reserva", "Nico"], ["Retira", "Paula"], ["Envío", "Diego"]],
        resumen: "Anoche entró 1 reserva nueva. No quedó nadie sin respuesta.",
        anotado: "El pedido queda anotado.",
      },
      {
        nombre: "Estética",
        mensajes: [
          "Hola, ¿tenés turno mañana para color?",
          "Hola, Juli. Sí, a las 17:30 o a las 19:30. ¿Cuál te sirve?",
          "17:30",
          "Listo, te espero mañana a las 17:30.",
        ],
        planilla: "Turnos",
        filas: [["16:00", "Sol · corte"], ["17:30", "Juli · color"], ["18:30", "Ema · uñas"], ["19:30", "Libre"]],
        resumen: "Anoche entró 1 turno nuevo. No quedó nadie sin respuesta.",
        anotado: "El turno queda anotado.",
      },
    ],
    // El título del segundo paso sale de "anotado" del rubro elegido.
    pasos: [
      { titulo: "Te escriben a la noche y la respuesta sale sola.", texto: "Con tus horarios y tus precios. Si hace falta una persona, te lo pasa a vos." },
      { titulo: "", texto: "Nadie lo copia del chat a la planilla." },
      { titulo: "Abrís y ya está hecho.", texto: "Te llega un resumen de lo que pasó mientras no estabas." },
    ],
  },
  problema: {
    titulo: "¿Cuál de estas te pasó esta semana?",
    escenas: [
      "Te preguntaron un precio a la noche. Lo viste a la mañana y ya le habían comprado a otro.",
      "Un paciente faltó. Nadie le había recordado el turno.",
      "Mandaste un presupuesto y quedó ahí. Nadie volvió a escribirle a ese cliente.",
      "Cerraste el local y te quedaste pasando pedidos del WhatsApp a la planilla.",
    ],
    remate: "Son tareas simples. El problema es que son muchas y las hacés siempre vos.",
  },
  tareas: {
    titulo: "Tres tareas que puedo sacarte de encima",
    consultas: {
      titulo: "Contestar consultas",
      texto:
        "Tu WhatsApp responde precios, horarios y preguntas de siempre, también cuando cerraste. Lo que necesita una persona te lo pasa a vos.",
      preguntas: ["¿Cuánto sale?", "¿Hasta qué hora están?", "¿Dónde quedan?"],
      respondida: "Respondida",
      hablar: "Quiero hablar con alguien",
      paraVos: "Para vos",
    },
    seguimiento: {
      titulo: "Recordar y hacer seguimiento",
      texto:
        "El aviso del turno sale solo. Si un presupuesto quedó sin respuesta, el sistema le vuelve a escribir al cliente.",
      recorrido: [
        ["Lunes", "Mandás el presupuesto"],
        ["Jueves", "El cliente no contestó"],
        ["Jueves", "Le llega un mensaje para retomarlo"],
      ],
    },
    datos: {
      titulo: "Pasar datos y armar resúmenes",
      texto: "Los pedidos llegan ordenados a tu planilla y al final del día recibís un resumen.",
      pedido: "Hola, te pido 2 docenas de facturas para el sábado. Soy Nora.",
      celdas: [["Cliente", "Nora"], ["Pedido", "2 doc. facturas"], ["Día", "Sábado"]],
    },
    otra: "¿La tuya no está acá? Contámela igual.",
  },
  proceso: {
    titulo: "Empezamos por una sola tarea",
    pasos: [
      { nombre: "Me contás cómo la hacés hoy.", texto: "Por WhatsApp o en una llamada." },
      { nombre: "Te digo si conviene automatizarla.", texto: "Si conviene, te paso qué haría y cuánto sale. Si no, también te lo digo." },
      { nombre: "La armo y la probamos con casos tuyos.", texto: "Te enseño a usarla y queda funcionando." },
    ],
    despues: "Cuando esa anda, vemos si vale la pena sumar otra.",
  },
  historia: {
    titulo: "Esto empezó en la cocina de un restaurante en Italia",
    foto: "Ian cortando lechuga en la cocina del restaurante.",
    parrafos: [
      "Trabajaba de ayudante de cocina. Con la cocina a full, además había que controlar la mercadería y hablar con los proveedores para hacer los pedidos.",
      "En esa época estaba estudiando inteligencia artificial y pensé: esto se tiene que hacer automático. Nadie puede tener la cabeza en tantas cosas a la vez.",
      "Seguí estudiando y armé mis propias automatizaciones. Hoy las uso todos los días para organizar mi trabajo y producir mis videos.",
      "Podía empezar en Europa. Preferí volver a la Argentina, donde conozco las reglas del juego. Hoy armo itargalo con mi familia, desde Buenos Aires.",
      "Ahora busco los primeros tres negocios para hacer lo mismo con sus tareas.",
    ],
    videos: "Mirá mis videos:",
  },
  dudas: {
    titulo: "Lo que yo preguntaría antes de contratarme",
    lista: [
      {
        duda: "¿Y si le contesta cualquier cosa a un cliente?",
        respuesta:
          "Es lo primero que probamos. Antes de activarla le hacemos las preguntas difíciles, con casos tuyos. No atiende a nadie hasta que estés conforme con cómo contesta. Lo que no sabe te lo pasa a vos.",
      },
      {
        duda: "Mis clientes quieren hablar con una persona.",
        respuesta:
          "Van a poder. Se contesta solo lo que se repite: precio, horario, dirección. Si alguien necesita hablar, la charla te llega a vos.",
      },
      {
        duda: "Esto debe ser caro para un negocio chico.",
        respuesta:
          "A veces no conviene. Si la tarea te lleva diez minutos por semana, te digo que la sigas haciendo a mano. Si conviene, sabés cuánto sale antes de empezar.",
      },
      {
        duda: "¿En qué se diferencia de un programa de chatbots?",
        respuesta:
          "Esos programas los tenés que configurar y mantener vos. Acá lo armo yo, con tus horarios, tus precios y tu forma de contestar, y te lo dejo andando. Si después hay algo para cambiar, me escribís a mí.",
      },
      {
        duda: "¿Y si después desaparecés?",
        respuesta:
          "Te dejo escrito cómo funciona todo, para que no dependas de mí. Si querés que lo mantenga yo, lo acordamos aparte.",
      },
    ],
  },
  cinta: [
    "Contestar consultas",
    "Recordar turnos",
    "Seguir presupuestos",
    "Confirmar reservas",
    "Pasar pedidos a la planilla",
    "Armar resúmenes",
  ],
  cierre: {
    titulo: "Busco tres negocios para empezar",
    libre: "Libre",
    ocupado: "Ocupado",
    parrafos: [
      "Estoy armando mis primeros casos. A los tres primeros no les cobro mi trabajo: pagan solo los costos, y los saben antes de empezar.",
      "A cambio pido dos cosas: que me digas con sinceridad cómo te fue y que me dejes mostrarlo, con tu nombre o sin él.",
    ],
    pregunta: "¿Qué tarea querés dejar de hacer a mano?",
    sinOferta: "Contame cómo la hacés hoy y te digo si conviene automatizarla.",
    lugar: "Buenos Aires, Argentina",
  },
};

export default es;
