import { useEffect, useState } from "react";
import { enlaceWhatsApp, FACEBOOK, WHATSAPP } from "../datos.js";

// "+52 951 398 9889" a partir de "529513989889"
function telefonoBonito(numero) {
  const n = numero.replace(/^52/, "");
  return `+52 ${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
}

// El botón para que Ricardo entre NO se ve normalmente. Solo aparece con la
// dirección secreta (guardada en sus favoritos): .../garden-oaxaca/#dueno
const DIRECCION_SECRETA = "#dueno";

function useDireccionSecreta() {
  const [activa, setActiva] = useState(() => window.location.hash === DIRECCION_SECRETA);
  useEffect(() => {
    const revisar = () => {
      if (window.location.hash === DIRECCION_SECRETA) setActiva(true);
    };
    window.addEventListener("hashchange", revisar);
    return () => window.removeEventListener("hashchange", revisar);
  }, []);
  useEffect(() => {
    if (activa) document.querySelector(".acceso-dueno")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activa]);
  return activa;
}

export default function Pie({ esDueno, aviso, alEntrar }) {
  const secreta = useDireccionSecreta();
  return (
    <footer className="pie">
      <div className="contenedor columnas-pie">
        <div>
          <div className="marca-pie">🪷 Garden <em>Oaxaca</em></div>
          <p>Plantas acuáticas cultivadas con cariño en Oaxaca: nenúfares, colocasias, lotos y más para tu estanque o jardín de agua.</p>
        </div>

        <div>
          <h4>Explora</h4>
          <ul>
            <li><a href="#plantas">Catálogo de plantas</a></li>
            <li><a href="#como-comprar">Cómo comprar</a></li>
            <li><a href="#preguntas">Preguntas frecuentes</a></li>
            <li><a href="#sobre-mi">Sobre mí</a></li>
          </ul>
        </div>

        <div>
          <h4>Contacto</h4>
          <ul>
            <li>
              <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
                💬 WhatsApp {telefonoBonito(WHATSAPP)}
              </a>
            </li>
            {FACEBOOK && (
              <li><a href={FACEBOOK} target="_blank" rel="noopener noreferrer">📘 Facebook</a></li>
            )}
            <li>📍 Oaxaca, México</li>
            <li>🚚 Envíos a todo México</li>
          </ul>
        </div>
      </div>

      <div className="contenedor base-pie">
        <span>© {new Date().getFullYear()} Garden Oaxaca · Ricardo</span>
        {!esDueno && secreta && (
          <button className="acceso-dueno" onClick={alEntrar}>🔑 Acceso del dueño</button>
        )}
      </div>
      {aviso && <p className="aviso-sesion">{aviso}</p>}
    </footer>
  );
}
