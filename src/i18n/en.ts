// Textos en inglés. Traducción de es.ts: mismas claves, mismo orden.
import type { Textos } from "./index";

const en: Textos = {
  sitio: {
    titulo: "itargalo | Automation for businesses and professionals",
    descripcion:
      "I automate the tasks that repeat in your business or practice: answering enquiries, appointment reminders and quote follow-ups. Tell me which one takes most of your time.",
  },
  comun: {
    saltar: "Skip to content",
    otraPestana: "(opens in a new tab)",
    idioma: "Language",
  },
  whatsapp: {
    mensaje: "Hi Ian, I saw your website. The task that takes me the most time is: ",
    boton: "Message me on WhatsApp",
    corto: "Message me",
    lector: "(opens WhatsApp in a new tab)",
    flotanteLector: "on WhatsApp (opens in a new tab)",
  },
  menu: {
    inicio: "itargalo, home",
    secciones: "Sections",
    abrir: "Menu",
    enlaces: ["What I automate", "How I work", "About me", "Questions"],
  },
  portada: {
    titulo: "Stop doing by hand what can run by",
    destacada: "itself",
    bajada:
      "I automate the tasks that repeat in your business or practice: answering WhatsApp enquiries, sending appointment reminders and following up on quotes. Tell me which one takes most of your time and I'll get it running.",
    nota: "It's me, Ian, who replies. The first chat is free.",
    elegir: "See the example for your line of work:",
    escena:
      "Example: at 23:07 an enquiry comes in, it gets answered automatically, it's logged in the spreadsheet and at 8:00 a summary arrives.",
    ejemplo: "Example",
    deManana: "for tomorrow",
    deHoy: "for today",
    libre: "Free",
    cerrado: "Closed. Opens at 8:00.",
    buenDia: "Good morning",
    rubros: [
      {
        nombre: "Practice",
        mensajes: [
          "Hi, do you have an appointment for tomorrow?",
          "Hi Caro. Yes, at 10:30 or 16:00. Which one suits you?",
          "10:30",
          "Done, see you tomorrow at 10:30.",
        ],
        planilla: "Appointments",
        filas: [["09:00", "Marta"], ["10:30", "Caro"], ["12:00", "Luis"], ["16:00", "Free"]],
        resumen: "1 new appointment came in last night. Nobody was left without a reply.",
        anotado: "The appointment is logged.",
      },
      {
        nombre: "Restaurant",
        mensajes: [
          "Hi, do you have a table for 4 tomorrow night?",
          "Hi Flor. Yes, at 20:30 or 22:00. Which one suits you?",
          "20:30",
          "Done, table for 4 tomorrow at 20:30.",
        ],
        planilla: "Bookings",
        filas: [["20:00", "Vega · 2"], ["20:30", "Flor · 4"], ["21:30", "Ruiz · 6"], ["22:00", "Free"]],
        resumen: "1 new booking came in last night. Nobody was left without a reply.",
        anotado: "The booking is logged.",
      },
      {
        nombre: "Shop",
        mensajes: [
          "Hi, do you have the black jacket in M?",
          "Hi Nico. Yes, there's one left in M. Shall I hold it for you until tomorrow?",
          "Yes, please",
          "Done, I'll hold it until tomorrow at 18:00.",
        ],
        planilla: "Orders",
        filas: [["Delivery", "Sofía"], ["On hold", "Nico"], ["Pickup", "Paula"], ["Delivery", "Diego"]],
        resumen: "1 new order came in last night. Nobody was left without a reply.",
        anotado: "The order is logged.",
      },
      {
        nombre: "Beauty salon",
        mensajes: [
          "Hi, do you have a slot tomorrow for colour?",
          "Hi Juli. Yes, at 17:30 or 19:30. Which one suits you?",
          "17:30",
          "Done, see you tomorrow at 17:30.",
        ],
        planilla: "Appointments",
        filas: [["16:00", "Sol · cut"], ["17:30", "Juli · colour"], ["18:30", "Ema · nails"], ["19:30", "Free"]],
        resumen: "1 new appointment came in last night. Nobody was left without a reply.",
        anotado: "The appointment is logged.",
      },
    ],
    pasos: [
      { titulo: "They message you at night and the reply goes out by itself.", texto: "With your hours and your prices. If a person is needed, it hands it over to you." },
      { titulo: "", texto: "Nobody copies it from the chat into the spreadsheet." },
      { titulo: "You open up and it's already done.", texto: "You get a summary of what happened while you were away." },
    ],
  },
  problema: {
    titulo: "Which of these happened to you this week?",
    escenas: [
      "Someone asked for a price at night. You saw it in the morning and they had already bought from someone else.",
      "A patient didn't show up. Nobody had reminded them of the appointment.",
      "You sent a quote and it just sat there. Nobody wrote to that customer again.",
      "You closed the shop and stayed behind copying orders from WhatsApp into the spreadsheet.",
    ],
    remate: "They're simple tasks. The problem is there are a lot of them and it's always you doing them.",
  },
  tareas: {
    titulo: "Three tasks I can take off your plate",
    consultas: {
      titulo: "Answering enquiries",
      texto:
        "Your WhatsApp answers prices, opening hours and the usual questions, even after you've closed. Whatever needs a person gets passed to you.",
      preguntas: ["How much is it?", "What time are you open until?", "Where are you?"],
      respondida: "Answered",
      hablar: "I'd like to talk to someone",
      paraVos: "For you",
    },
    seguimiento: {
      titulo: "Reminders and follow-ups",
      texto:
        "The appointment reminder goes out by itself. If a quote got no reply, the system writes to the customer again.",
      recorrido: [
        ["Monday", "You send the quote"],
        ["Thursday", "The customer hasn't replied"],
        ["Thursday", "They get a message to pick it back up"],
      ],
    },
    datos: {
      titulo: "Moving data and building summaries",
      texto: "Orders land neatly in your spreadsheet and at the end of the day you get a summary.",
      pedido: "Hi, I'd like 2 dozen pastries for Saturday. It's Nora.",
      celdas: [["Customer", "Nora"], ["Order", "2 doz. pastries"], ["Day", "Saturday"]],
    },
    otra: "Yours isn't here? Tell me anyway.",
  },
  proceso: {
    titulo: "We start with just one task",
    pasos: [
      { nombre: "You tell me how you do it today.", texto: "On WhatsApp or on a call." },
      { nombre: "I tell you whether it's worth automating.", texto: "If it is, I send you what I'd do and what it costs. If it isn't, I tell you that too." },
      { nombre: "I build it and we test it with your own cases.", texto: "I show you how to use it and leave it running." },
    ],
    despues: "Once that one works, we see whether it's worth adding another.",
  },
  historia: {
    titulo: "This started in a restaurant kitchen in Italy",
    foto: "Ian chopping lettuce in the restaurant kitchen.",
    parrafos: [
      "I was working as a kitchen hand. With the kitchen flat out, someone also had to check the stock and talk to the suppliers to place the orders.",
      "At the time I was studying artificial intelligence and I thought: this has to run automatically. Nobody can keep their head on that many things at once.",
      "I kept studying and built my own automations. Today I use them every day to organise my work and produce my videos.",
      "I could have started in Europe. I chose to go back to Argentina, where I know the rules of the game. Today I'm building itargalo with my family, from Buenos Aires.",
      "Now I'm looking for the first three businesses to do the same with their tasks.",
    ],
    videos: "Watch my videos:",
  },
  dudas: {
    titulo: "What I'd ask before hiring me",
    lista: [
      {
        duda: "What if it tells a customer something wrong?",
        respuesta:
          "That's the first thing we test. Before switching it on we ask it the hard questions, using your own cases. It doesn't deal with anyone until you're happy with how it answers. What it doesn't know, it passes to you.",
      },
      {
        duda: "My customers want to talk to a person.",
        respuesta:
          "They'll be able to. Only what repeats gets answered automatically: price, hours, address. If someone needs to talk, the conversation comes to you.",
      },
      {
        duda: "This must be expensive for a small business.",
        respuesta:
          "Sometimes it isn't worth it. If the task takes you ten minutes a week, I'll tell you to keep doing it by hand. If it is worth it, you know what it costs before we start.",
      },
      {
        duda: "How is this different from chatbot software?",
        respuesta:
          "With that software, you have to set it up and maintain it yourself. Here I build it, with your hours, your prices and your way of answering, and I leave it running for you. If something needs changing later, you write to me.",
      },
      {
        duda: "What if you disappear afterwards?",
        respuesta:
          "I leave you a written explanation of how everything works, so you don't depend on me. If you want me to maintain it, we agree on that separately.",
      },
    ],
  },
  cinta: [
    "Answering enquiries",
    "Appointment reminders",
    "Following up on quotes",
    "Confirming bookings",
    "Orders into the spreadsheet",
    "Building summaries",
  ],
  cierre: {
    titulo: "I'm looking for three businesses to start with",
    libre: "Free",
    ocupado: "Taken",
    parrafos: [
      "I'm building my first case studies. I don't charge the first three for my work: they pay only the costs, and they know them before we start.",
      "In return I ask for two things: that you tell me honestly how it went, and that you let me show it, with or without your name.",
    ],
    pregunta: "Which task do you want to stop doing by hand?",
    sinOferta: "Tell me how you do it today and I'll tell you whether it's worth automating.",
    lugar: "Buenos Aires, Argentina",
  },
};

export default en;
