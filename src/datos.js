// DATOS de la página, separados de la PRESENTACIÓN (los componentes).
// Para cambiar textos, plantas o tu WhatsApp, edita solo este archivo.

// Número con lada de país, solo dígitos (52 = México).
export const WHATSAPP = "529513989889";

// Mensaje que ya aparece escrito cuando alguien abre el chat.
export const MENSAJE_WHATSAPP =
  "Hola Ricardo, vi tu página de Garden Oaxaca y me interesan tus plantas.";

export function enlaceWhatsApp(mensaje = MENSAJE_WHATSAPP) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

// Mensaje ya escrito cuando alguien pide una planta en específico.
export function mensajePedido(planta) {
  return planta.disponible === false
    ? `Hola Ricardo, vi en Garden Oaxaca la planta "${planta.nombre}". ¿Me avisas cuando vuelva a estar disponible?`
    : `Hola Ricardo, me interesa la planta "${planta.nombre}" que vi en Garden Oaxaca. ¿Está disponible?`;
}

// Precio bonito: si escribes solo el número (1000) se muestra "$1,000 MXN".
// Si escribes texto ("Desde $150", "$80 c/u") se muestra tal cual.
export function precioBonito(precio) {
  const texto = String(precio ?? "").trim();
  if (!texto) return "Precio por WhatsApp";
  const numero = Number(texto.replace(/[$,\s]/g, ""));
  if (/^[$\d,.\s]+$/.test(texto) && !Number.isNaN(numero)) {
    return `$${numero.toLocaleString("es-MX")} MXN`;
  }
  return texto;
}

// Texto de la barra de aviso de arriba (el dueño lo puede cambiar desde la página).
export const AVISO_INICIAL = "🚚 Enviamos desde Oaxaca a todo México · Entregas en la ciudad de Oaxaca";

// Tipos de planta para los filtros del catálogo.
export const TIPOS = ["Nenúfares", "Colocasias", "Lotos", "Plantas de orilla", "Flotantes", "Otras"];

// Sección "Cómo comprar".
export const PASOS_COMPRA = [
  { icono: "🪷", titulo: "Elige tu planta", texto: "Mira el catálogo y toca la planta para ver sus fotos, cuidados y precio." },
  { icono: "💬", titulo: "Escríbeme por WhatsApp", texto: "Usa el botón «Pedir por WhatsApp». Te confirmo disponibilidad, tamaño y formas de pago." },
  { icono: "🚚", titulo: "Entrega o envío", texto: "Entrego en la ciudad de Oaxaca o te la envío desde Oaxaca, bien empacada, a cualquier parte de México." },
];

// Tu página de Facebook. Pega aquí la dirección completa, por ejemplo
// "https://www.facebook.com/gardenoaxaca". Si queda vacía, el botón no aparece.
export const FACEBOOK = "https://www.facebook.com/garden.oaxaca";

// Plantas iniciales. Ya NO se editan aquí: ahora viven en la base de datos (Firestore)
// y se manejan desde el panel del dueño. Esta lista solo sirve para la primera carga.
export const PLANTAS = [
  {
    icono: "🪷",
    nombre: "Nenúfares",
    tipo: "Nenúfares",
    cientifico: "Nymphaea spp.",
    descripcion:
      "Las reinas del estanque. Hojas flotantes redondas y flores que abren con el sol en blanco, rosa, amarillo o morado.",
    cuidados: ["☀️ Sol pleno", "💧 30–90 cm de profundidad"],
  },
  {
    icono: "🌿",
    nombre: "Colocasias palustres",
    tipo: "Colocasias",
    cientifico: "Colocasia esculenta",
    descripcion:
      "Grandes hojas en forma de corazón que crecen en las orillas húmedas. Dan un aire tropical a cualquier jardín de agua.",
    cuidados: ["⛅ Sol o semisombra", "💧 Suelo encharcado"],
  },
  {
    icono: "🌸",
    nombre: "Lotos",
    tipo: "Lotos",
    cientifico: "Nelumbo nucifera",
    descripcion:
      "Flores que se elevan sobre el agua y hojas que repelen las gotas. Necesitan calor y espacio para lucir.",
    cuidados: ["☀️ Sol pleno", "💧 10–40 cm de profundidad"],
  },
  {
    icono: "🎋",
    nombre: "Papiros",
    tipo: "Plantas de orilla",
    cientifico: "Cyperus papyrus",
    descripcion:
      "Tallos altos coronados por penachos verdes. Ideales para dar altura y movimiento en los bordes del estanque.",
    cuidados: ["☀️ Sol pleno", "💧 Orilla o agua baja"],
  },
];
