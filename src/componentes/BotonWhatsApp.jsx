import { enlaceWhatsApp } from "../datos.js";

function IconoWhatsApp() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.5L3 29l6.9-1.8c1.9 1 4 1.6 6.1 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1.1-1.7-1.6-3.6-1.6-5.6C5.3 10 10.1 5.3 16 5.3S26.7 10 26.7 15.8 21.9 26.4 16 26.4zm5.9-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.6 5.8 5.1c.8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5c-.1-.1-.3-.2-.6-.4z" />
    </svg>
  );
}

// Un mismo componente, dos formas de verse:
//   <BotonWhatsApp />          -> botón verde con texto (en la cabecera)
//   <BotonWhatsApp flotante /> -> círculo fijo en la esquina de la pantalla
export default function BotonWhatsApp({ flotante = false }) {
  const props = {
    href: enlaceWhatsApp(),
    target: "_blank",
    rel: "noopener noreferrer",
  };

  if (flotante) {
    return (
      <a {...props} className="whatsapp-flotante" aria-label="Escríbeme por WhatsApp" title="Escríbeme por WhatsApp">
        <IconoWhatsApp />
      </a>
    );
  }

  return (
    <a {...props} className="boton boton-whatsapp">
      <IconoWhatsApp /> Escríbeme por WhatsApp
    </a>
  );
}
