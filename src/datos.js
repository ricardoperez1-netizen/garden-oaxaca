// DATOS de la página, separados de la PRESENTACIÓN (los componentes).
// Para cambiar textos, plantas o tu WhatsApp, edita solo este archivo.

// Número con lada de país, solo dígitos (52 = México).
export const WHATSAPP = "529513989889";

// Mensaje que ya aparece escrito cuando alguien abre el chat.
export const MENSAJE_WHATSAPP =
  "Hola Ricardo, vi tu página de Garden Oaxaca y me interesan tus plantas.";

export function enlaceWhatsApp() {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`;
}

export const PLANTAS = [
  {
    icono: "🪷",
    nombre: "Nenúfares",
    cientifico: "Nymphaea spp.",
    descripcion:
      "Las reinas del estanque. Hojas flotantes redondas y flores que abren con el sol en blanco, rosa, amarillo o morado.",
    cuidados: ["☀️ Sol pleno", "💧 30–90 cm de profundidad"],
  },
  {
    icono: "🌿",
    nombre: "Colocasias palustres",
    cientifico: "Colocasia esculenta",
    descripcion:
      "Grandes hojas en forma de corazón que crecen en las orillas húmedas. Dan un aire tropical a cualquier jardín de agua.",
    cuidados: ["⛅ Sol o semisombra", "💧 Suelo encharcado"],
  },
  {
    icono: "🌸",
    nombre: "Lotos",
    cientifico: "Nelumbo nucifera",
    descripcion:
      "Flores que se elevan sobre el agua y hojas que repelen las gotas. Necesitan calor y espacio para lucir.",
    cuidados: ["☀️ Sol pleno", "💧 10–40 cm de profundidad"],
  },
  {
    icono: "🎋",
    nombre: "Papiros",
    cientifico: "Cyperus papyrus",
    descripcion:
      "Tallos altos coronados por penachos verdes. Ideales para dar altura y movimiento en los bordes del estanque.",
    cuidados: ["☀️ Sol pleno", "💧 Orilla o agua baja"],
  },
];
