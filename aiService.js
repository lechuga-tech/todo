// src/services/aiService.js

// Mapa de temas → palabras clave y respuesta
const INTENCIONES = [
  {
    nombre: "servicios",
    keywords: [
      "servicio",
      "servicios",
      "ofrecen",
      "ofrecéis",
      "ofreces",
      "ofreceis",
      "qué hacéis",
      "que haceis",
      "que hacéis",
      "que hacen",
      "web",
      "página web",
      "pagina web",
      "tienda online",
      "ecommerce",
      "chatbot",
      "bots",
      "automatización",
      "automatizacion",
    ],
    respuesta: `🌐 **SERVICIOS QUE OFRECEMOS**

- Desarrollo web a medida (landing, webs corporativas, e‑commerce).
- Chatbots y automatización de citas / leads.
- Integración con WhatsApp, llamadas y Google Calendar.
- Mantenimiento y mejoras continuas.

Si me cuentas tu negocio, te digo qué servicio encaja mejor.`,
  },
  {
    nombre: "precios",
    keywords: [
      "precio",
      "precios",
      "cuánto cuesta",
      "cuanto cuesta",
      "cuanto vale",
      "cuánto vale",
      "tarifa",
      "tarifas",
      "coste",
      "costo",
      "presupuesto",
    ],
    respuesta: `💰 **PRECIOS ORIENTATIVOS**

- Landing page simple: desde ~1.500 €.
- Web completa / e‑commerce: desde ~3.500 €.
- Chatbot + automatización de citas: desde ~200–300 €/mes según complejidad.

Siempre hacemos presupuesto personalizado según lo que necesites.`,
  },
  {
    nombre: "citas",
    keywords: [
      "cita",
      "citas",
      "agendar",
      "reservar",
      "reserva",
      "agenda",
      "calendario",
      "booking",
      "llamada",
      "reunión",
      "reunion",
    ],
    respuesta: `📅 **CÓMO AGENDAR UNA CITA**

Puedes reservar una demo desde el formulario de booking de la web o mandarnos un mensaje con tu disponibilidad.  
Automatizamos: recordatorios, confirmaciones y gestión de cancelaciones.`,
  },
  {
    nombre: "contacto",
    keywords: [
      "contacto",
      "contactar",
      "hablar",
      "escribir",
      "correo",
      "email",
      "teléfono",
      "telefono",
      "whatsapp",
    ],
    respuesta: `📞 **DATOS DE CONTACTO**

- Email: contact@settwebs.com  
- WhatsApp / Teléfono: +34 123 456 789  

Dime cómo prefieres que te contactemos y en qué horario.`,
  },
];

// Respuesta genérica por defecto
const RESPUESTAS_GENERICAS = [
  "Te entiendo. Cuéntame un poco más para darte una respuesta concreta.",
  "Interesante. ¿Puedes explicarme mejor lo que necesitas?",
  "Perfecto, dime más detalles para poder orientarte bien.",
  "Vale, ¿qué objetivo quieres conseguir exactamente con tu proyecto?",
  "Genial, estoy aquí para ayudarte. ¿Qué tienes en mente exactamente?",
];

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // quita acentos
}

async function generarRespuestaIA(mensaje, contexto = "") {
  const msg = normalizarTexto(mensaje);

  // 1) Buscar si coincide con alguna intención
  for (const intent of INTENCIONES) {
    const coincide = intent.keywords.some((kw) => msg.includes(kw));
    if (coincide) {
      return intent.respuesta;
    }
  }

  // 2) Si no hay intención clara → respuesta genérica aleatoria
  const randomIndex = Math.floor(Math.random() * RESPUESTAS_GENERICAS.length);
  return RESPUESTAS_GENERICAS[randomIndex];
}

module.exports = { generarRespuestaIA };
