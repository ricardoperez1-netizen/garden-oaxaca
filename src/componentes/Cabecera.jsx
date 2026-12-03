import { useState } from "react";
import BotonWhatsApp from "./BotonWhatsApp.jsx";
import BotonFacebook from "./BotonFacebook.jsx";
import { subirFoto } from "../cloudinary.js";
import { guardarAjustes } from "../basedatos.js";

// Foto de portada en buena calidad pero ligera.
function fotoPortada(url) {
  return url.replace("/upload/", "/upload/c_fill,g_auto,w_1600,h_900/f_auto,q_auto/");
}

export default function Cabecera({ portada, esDueno }) {
  const [subiendo, setSubiendo] = useState(null);

  async function cambiarPortada(e) {
    const archivo = e.target.files[0];
    e.target.value = "";
    if (!archivo) return;
    try {
      const url = await subirFoto(archivo, (p) => setSubiendo(p));
      await guardarAjustes({ portada: url });
    } catch (err) {
      window.alert(
        err.code === "permission-denied"
          ? "La foto se subió, pero Firebase no dejó guardarla como portada. Revisa que publicaste las reglas nuevas (con 'ajustes') en Firestore."
          : err.message
      );
    } finally {
      setSubiendo(null);
    }
  }

  // Si hay foto de portada, va de fondo con una capa verde encima para que se lea el texto.
  const estilo = portada
    ? {
        backgroundImage: `linear-gradient(160deg, rgba(11,59,60,.88) 0%, rgba(20,92,92,.7) 55%, rgba(31,138,131,.45) 100%), url("${fotoPortada(portada)}")`,
      }
    : undefined;

  return (
    <header className={`hero ${portada ? "con-foto" : ""}`} id="inicio" style={estilo}>
      {!portada && (
        <>
          <div className="hoja h1"></div>
          <div className="hoja h2"></div>
          <div className="hoja h3"></div>
        </>
      )}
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
          <BotonFacebook />
          <a href="#sobre-mi" className="boton boton-claro">Conóceme</a>
        </div>
        {esDueno && (
          <label className="cambiar-portada">
            {subiendo !== null ? `Subiendo… ${subiendo}%` : portada ? "📷 Cambiar foto de portada" : "📷 Poner foto de portada"}
            <input type="file" accept="image/jpeg,image/png,image/webp" hidden
              disabled={subiendo !== null} onChange={cambiarPortada} />
          </label>
        )}
      </div>
      <svg className="ola" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,35 C240,70 480,0 720,30 C960,60 1200,10 1440,35 L1440,70 L0,70 Z" fill="#f3faf8" />
      </svg>
    </header>
  );
}
