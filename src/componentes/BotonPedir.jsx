import { enlaceWhatsApp, mensajePedido } from "../datos.js";

// "Pedir por WhatsApp": abre el chat con el nombre de la planta ya escrito.
export default function BotonPedir({ planta, grande = false }) {
  const agotada = planta.disponible === false;
  return (
    <a
      className={`boton-pedir ${agotada ? "agotada" : ""} ${grande ? "grande" : ""}`}
      href={enlaceWhatsApp(mensajePedido(planta))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
    >
      {agotada ? "🔔 Avísame cuando haya" : "🛒 Pedir por WhatsApp"}
    </a>
  );
}
