// Textos en italiano. Traducción de es.ts: mismas claves, mismo orden.
import type { Textos } from "./index";

const it: Textos = {
  sitio: {
    titulo: "itargalo | Automazione per attività e professionisti",
    descripcion:
      "Automatizzo i compiti che si ripetono nella tua attività o nel tuo studio: rispondere alle richieste, ricordare gli appuntamenti e seguire i preventivi. Dimmi quale ti porta via più tempo.",
  },
  comun: {
    saltar: "Vai al contenuto",
    otraPestana: "(si apre in un'altra scheda)",
    idioma: "Lingua",
  },
  whatsapp: {
    mensaje: "Ciao Ian, ho visto il tuo sito. Il compito che mi porta via più tempo è: ",
    boton: "Scrivimi su WhatsApp",
    corto: "Scrivimi",
    lector: "(apre WhatsApp in un'altra scheda)",
    flotanteLector: "su WhatsApp (si apre in un'altra scheda)",
  },
  menu: {
    inicio: "itargalo, inizio",
    secciones: "Sezioni",
    abrir: "Menu",
    enlaces: ["Cosa automatizzo", "Come lavoro", "Chi sono", "Dubbi"],
  },
  portada: {
    titulo: "Smetti di fare a mano quello che si può fare da",
    destacada: "solo",
    bajada:
      "Automatizzo i compiti che si ripetono nella tua attività o nel tuo studio: rispondere alle richieste su WhatsApp, ricordare gli appuntamenti e seguire i preventivi. Mi dici quale ti porta via più tempo e te lo lascio funzionante.",
    nota: "Ti rispondo io, Ian. La prima chiacchierata è gratis.",
    elegir: "Guarda l'esempio del tuo settore:",
    escena:
      "Esempio: alle 23:07 arriva una richiesta, la risposta parte da sola, resta segnata nel foglio e alle 8:00 arriva un riepilogo.",
    ejemplo: "Esempio",
    deManana: "di domani",
    deHoy: "di oggi",
    libre: "Libero",
    cerrado: "Chiuso. Apre alle 8:00.",
    buenDia: "Buongiorno",
    rubros: [
      {
        nombre: "Studio",
        mensajes: [
          "Ciao, hai un appuntamento per domani?",
          "Ciao Caro. Sì, alle 10:30 o alle 16:00. Quale preferisci?",
          "10:30",
          "Fatto, ti aspetto domani alle 10:30.",
        ],
        planilla: "Appuntamenti",
        filas: [["09:00", "Marta"], ["10:30", "Caro"], ["12:00", "Luis"], ["16:00", "Libero"]],
        resumen: "Ieri sera è arrivato 1 nuovo appuntamento. Nessuno è rimasto senza risposta.",
        anotado: "L'appuntamento resta segnato.",
      },
      {
        nombre: "Ristorazione",
        mensajes: [
          "Ciao, avete un tavolo per 4 domani sera?",
          "Ciao Flor. Sì, alle 20:30 o alle 22:00. Quale preferisci?",
          "20:30",
          "Fatto, tavolo per 4 domani alle 20:30.",
        ],
        planilla: "Prenotazioni",
        filas: [["20:00", "Vega · 2"], ["20:30", "Flor · 4"], ["21:30", "Ruiz · 6"], ["22:00", "Libero"]],
        resumen: "Ieri sera è arrivata 1 nuova prenotazione. Nessuno è rimasto senza risposta.",
        anotado: "La prenotazione resta segnata.",
      },
      {
        nombre: "Negozio",
        mensajes: [
          "Ciao, avete la giacca nera in M?",
          "Ciao Nico. Sì, ne è rimasta una in M. Te la tengo da parte fino a domani?",
          "Sì, grazie",
          "Fatto, te la tengo fino a domani alle 18.",
        ],
        planilla: "Ordini",
        filas: [["Spedizione", "Sofía"], ["Riservato", "Nico"], ["Ritiro", "Paula"], ["Spedizione", "Diego"]],
        resumen: "Ieri sera è arrivato 1 nuovo ordine. Nessuno è rimasto senza risposta.",
        anotado: "L'ordine resta segnato.",
      },
      {
        nombre: "Estetica",
        mensajes: [
          "Ciao, hai posto domani per il colore?",
          "Ciao Juli. Sì, alle 17:30 o alle 19:30. Quale preferisci?",
          "17:30",
          "Fatto, ti aspetto domani alle 17:30.",
        ],
        planilla: "Appuntamenti",
        filas: [["16:00", "Sol · taglio"], ["17:30", "Juli · colore"], ["18:30", "Ema · unghie"], ["19:30", "Libero"]],
        resumen: "Ieri sera è arrivato 1 nuovo appuntamento. Nessuno è rimasto senza risposta.",
        anotado: "L'appuntamento resta segnato.",
      },
    ],
    pasos: [
      { titulo: "Ti scrivono di sera e la risposta parte da sola.", texto: "Con i tuoi orari e i tuoi prezzi. Se serve una persona, la passa a te." },
      { titulo: "", texto: "Nessuno lo copia dalla chat al foglio." },
      { titulo: "Apri ed è già fatto.", texto: "Ti arriva un riepilogo di quello che è successo mentre non c'eri." },
    ],
  },
  problema: {
    titulo: "Quale di queste ti è capitata questa settimana?",
    escenas: [
      "Ti hanno chiesto un prezzo di sera. L'hai visto la mattina e avevano già comprato da un altro.",
      "Un paziente non si è presentato. Nessuno gli aveva ricordato l'appuntamento.",
      "Hai mandato un preventivo ed è rimasto lì. Nessuno ha più scritto a quel cliente.",
      "Hai chiuso il negozio e sei rimasto a copiare gli ordini da WhatsApp al foglio.",
    ],
    remate: "Sono compiti semplici. Il problema è che sono tanti e li fai sempre tu.",
  },
  tareas: {
    titulo: "Tre compiti che posso toglierti dalle spalle",
    consultas: {
      titulo: "Rispondere alle richieste",
      texto:
        "Il tuo WhatsApp risponde su prezzi, orari e sulle domande di sempre, anche quando hai chiuso. Quello che richiede una persona lo passa a te.",
      preguntas: ["Quanto costa?", "Fino a che ora siete aperti?", "Dove siete?"],
      respondida: "Risposto",
      hablar: "Vorrei parlare con qualcuno",
      paraVos: "Per te",
    },
    seguimiento: {
      titulo: "Ricordare e dare seguito",
      texto:
        "Il promemoria dell'appuntamento parte da solo. Se un preventivo è rimasto senza risposta, il sistema riscrive al cliente.",
      recorrido: [
        ["Lunedì", "Mandi il preventivo"],
        ["Giovedì", "Il cliente non ha risposto"],
        ["Giovedì", "Gli arriva un messaggio per riprenderlo"],
      ],
    },
    datos: {
      titulo: "Passare i dati e preparare riepiloghi",
      texto: "Gli ordini arrivano ordinati nel tuo foglio e a fine giornata ricevi un riepilogo.",
      pedido: "Ciao, vorrei 2 dozzine di cornetti per sabato. Sono Nora.",
      celdas: [["Cliente", "Nora"], ["Ordine", "2 doz. cornetti"], ["Giorno", "Sabato"]],
    },
    otra: "Il tuo non c'è? Raccontamelo lo stesso.",
  },
  proceso: {
    titulo: "Cominciamo da un solo compito",
    pasos: [
      { nombre: "Mi racconti come lo fai oggi.", texto: "Su WhatsApp o in una chiamata." },
      { nombre: "Ti dico se conviene automatizzarlo.", texto: "Se conviene, ti dico cosa farei e quanto costa. Se non conviene, te lo dico lo stesso." },
      { nombre: "Lo costruisco e lo proviamo con casi tuoi.", texto: "Ti insegno a usarlo e resta in funzione." },
    ],
    despues: "Quando quello funziona, vediamo se vale la pena aggiungerne un altro.",
  },
  historia: {
    titulo: "Tutto è cominciato nella cucina di un ristorante in Italia",
    foto: "Ian che taglia la lattuga nella cucina del ristorante.",
    parrafos: [
      "Lavoravo come aiuto cuoco. Con la cucina a pieno ritmo, bisognava anche controllare la merce e parlare con i fornitori per fare gli ordini.",
      "In quel periodo studiavo intelligenza artificiale e ho pensato: questo si deve fare in automatico. Nessuno può avere la testa su così tante cose insieme.",
      "Ho continuato a studiare e ho costruito le mie automazioni. Oggi le uso tutti i giorni per organizzare il mio lavoro e produrre i miei video.",
      "Potevo cominciare in Europa. Ho preferito tornare in Argentina, dove conosco le regole del gioco. Oggi costruisco itargalo con la mia famiglia, da Buenos Aires.",
      "Adesso cerco le prime tre attività per fare lo stesso con i loro compiti.",
    ],
    videos: "Guarda i miei video:",
  },
  dudas: {
    titulo: "Quello che chiederei io prima di affidarmi il lavoro",
    lista: [
      {
        duda: "E se risponde una cosa sbagliata a un cliente?",
        respuesta:
          "È la prima cosa che proviamo. Prima di attivarlo gli facciamo le domande difficili, con casi tuoi. Non risponde a nessuno finché non sei soddisfatto di come risponde. Quello che non sa lo passa a te.",
      },
      {
        duda: "I miei clienti vogliono parlare con una persona.",
        respuesta:
          "Potranno farlo. In automatico si risponde solo a quello che si ripete: prezzo, orario, indirizzo. Se qualcuno ha bisogno di parlare, la conversazione arriva a te.",
      },
      {
        duda: "Sarà caro per una piccola attività.",
        respuesta:
          "A volte non conviene. Se il compito ti prende dieci minuti a settimana, ti dico di continuare a farlo a mano. Se conviene, sai quanto costa prima di cominciare.",
      },
      {
        duda: "In cosa è diverso da un programma di chatbot?",
        respuesta:
          "Quei programmi li devi configurare e mantenere tu. Qui lo costruisco io, con i tuoi orari, i tuoi prezzi e il tuo modo di rispondere, e te lo lascio in funzione. Se poi c'è qualcosa da cambiare, scrivi a me.",
      },
      {
        duda: "E se poi sparisci?",
        respuesta:
          "Ti lascio scritto come funziona tutto, così non dipendi da me. Se vuoi che lo mantenga io, lo concordiamo a parte.",
      },
    ],
  },
  cinta: [
    "Rispondere alle richieste",
    "Ricordare gli appuntamenti",
    "Seguire i preventivi",
    "Confermare le prenotazioni",
    "Passare gli ordini al foglio",
    "Preparare riepiloghi",
  ],
  cierre: {
    titulo: "Cerco tre attività per cominciare",
    libre: "Libero",
    ocupado: "Occupato",
    parrafos: [
      "Sto costruendo i miei primi casi. Alle prime tre non faccio pagare il mio lavoro: pagano solo i costi, e li conoscono prima di cominciare.",
      "In cambio chiedo due cose: che tu mi dica con sincerità com'è andata e che tu mi lasci mostrarlo, con il tuo nome o senza.",
    ],
    pregunta: "Quale compito vuoi smettere di fare a mano?",
    sinOferta: "Raccontami come lo fai oggi e ti dico se conviene automatizzarlo.",
    lugar: "Buenos Aires, Argentina",
  },
};

export default it;
