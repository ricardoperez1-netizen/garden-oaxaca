import BotonWhatsApp from "./BotonWhatsApp.jsx";

export default function Cabecera() {
  return (
    <header className="hero" id="inicio">
      <div className="hoja h1"></div>
      <div className="hoja h2"></div>
      <div className="hoja h3"></div>
      <div className="contenedor">
        <span className="etiqueta">🪷 Plantas acuáticas desde Oaxaca</span>
        <h1>Hola, soy <em>Ricardo</em></h1>
        <p>
          Fundador de <strong>Garden Oaxaca</strong>. Cultivo y comparto plantas acuáticas:
          nenúfares, colocasias palustres, lotos y más, para dar vida a estanques, fuentes y
          jardines de agua.
        </p>
        <div className="botones">
          <a href="#plantas" className="boton boton-rosa">Ver plantas</a>
          <BotonWhatsApp />
          <a href="#sobre-mi" className="boton boton-claro">Conóceme</a>
        </div>
      </div>
      <svg className="ola" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,35 C240,70 480,0 720,30 C960,60 1200,10 1440,35 L1440,70 L0,70 Z" fill="#f3faf8" />
      </svg>
    </header>
  );
}
