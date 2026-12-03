import { useEffect, useState } from "react";
import BotonWhatsApp from "./BotonWhatsApp.jsx";

export default function Navegacion({ esDueno, hayOpiniones }) {
  // En celular el menú se esconde detrás del botón ☰ (hamburguesa).
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = () => setAbierto(false);
    const tecla = (e) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", tecla);
    window.addEventListener("scroll", cerrar, { passive: true });
    return () => {
      window.removeEventListener("keydown", tecla);
      window.removeEventListener("scroll", cerrar);
    };
  }, [abierto]);

  return (
    <nav className={`nav${abierto ? " abierto" : ""}`}>
      <div className="contenedor">
        <a href="#inicio" className="logo" aria-label="Garden Oaxaca, inicio">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <ellipse cx="32" cy="48" rx="28" ry="10" fill="#7cc7bd" />
            <path d="M32 14c6 8 8 18 0 30-8-12-6-22 0-30z" fill="#e56b8f" />
            <path d="M32 44c-10-2-18-10-20-22 10 2 17 9 20 22z" fill="#f39ab4" />
            <path d="M32 44c10-2 18-10 20-22-10 2-17 9-20 22z" fill="#f39ab4" />
          </svg>
          <span>Garden <em>Oaxaca</em></span>
        </a>
        <button type="button" className="hamburguesa" aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto} aria-controls="menu-principal" onClick={() => setAbierto(!abierto)}>
          <span /><span /><span />
        </button>
        {/* Al tocar cualquier enlace del menú, se cierra */}
        <ul id="menu-principal" onClick={(e) => e.target.closest("a") && setAbierto(false)}>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#plantas">Plantas</a></li>
          <li><a href="#como-comprar">Cómo comprar</a></li>
          {(hayOpiniones || esDueno) && <li><a href="#opiniones">Referencias</a></li>}
          <li><a href="#sobre-mi">Sobre mí</a></li>
          <li><a href="#preguntas">Preguntas</a></li>
          {/* El enlace a Tareas solo aparece en modo dueño */}
          {esDueno && <li><a href="#tareas">Tareas</a></li>}
          <li className="solo-celular"><BotonWhatsApp /></li>
        </ul>
      </div>
    </nav>
  );
}
