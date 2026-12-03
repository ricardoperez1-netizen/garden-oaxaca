import { FACEBOOK } from "../datos.js";

// Solo aparece cuando pones la dirección de tu página en datos.js (FACEBOOK).
export default function BotonFacebook({ pequeno = false }) {
  if (!FACEBOOK) return null;
  return (
    <a
      className={pequeno ? "facebook-pie" : "boton boton-facebook"}
      href={FACEBOOK}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
      </svg>
      {pequeno ? "Síguenos en Facebook" : "Facebook"}
    </a>
  );
}
