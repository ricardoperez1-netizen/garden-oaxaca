// Ficha completa de una planta: galería de fotos, video, cuidados y botón para pedir.
// Se abre encima de la página (ventana "modal") y se cierra con ✕, Esc o tocando afuera.
import { useEffect, useState } from "react";
import { fotoParaTarjeta, videoParaTarjeta, portadaDeVideo } from "../cloudinary.js";
import { fotosDe } from "../basedatos.js";
import BotonPedir from "./BotonPedir.jsx";
import { precioBonito } from "../datos.js";
import Etiquetas from "./Etiquetas.jsx";

function enlaceSeguro(url) {
  return /^https?:\/\//i.test(url || "") ? url : null;
}

// Botones para mandar esta planta a alguien (abre directo su ficha, con foto en la vista previa).
function Compartir({ planta, enlace }) {
  const [copiado, setCopiado] = useState(false);
  const mensaje = `Mira esta planta de Garden Oaxaca: ${planta.nombre} 🌿`;

  async function compartir() {
    if (navigator.share) {
      try { await navigator.share({ title: planta.nombre, text: mensaje, url: enlace }); } catch { /* canceló */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(enlace);
    } catch {
      window.prompt("Copia este enlace:", enlace);
      return;
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  return (
    <div className="compartir">
      <button type="button" className="boton boton-gris" onClick={compartir}>
        {copiado ? "✅ Enlace copiado" : "🔗 Compartir"}
      </button>
      <a className="boton boton-gris" target="_blank" rel="noopener noreferrer"
        href={`https://wa.me/?text=${encodeURIComponent(`${mensaje}
${enlace}`)}`}>
        💬 Enviar por WhatsApp
      </a>
    </div>
  );
}

export default function FichaPlanta({ planta, enlace, alCerrar }) {
  const fotos = fotosDe(planta);
  // Lista de lo que se puede ver: primero las fotos, al final el video.
  const medios = [
    ...fotos.map((url) => ({ tipo: "foto", url })),
    ...(planta.video ? [{ tipo: "video", url: planta.video }] : []),
  ];
  const [actual, setActual] = useState(0);
  const medio = medios[actual];
  const referencia = enlaceSeguro(planta.enlace);

  useEffect(() => {
    function tecla(e) {
      if (e.key === "Escape") alCerrar();
      if (e.key === "ArrowRight") setActual((i) => Math.min(i + 1, medios.length - 1));
      if (e.key === "ArrowLeft") setActual((i) => Math.max(i - 1, 0));
    }
    window.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden"; // que no se mueva la página de atrás
    return () => {
      window.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
    };
  }, [alCerrar, medios.length]);

  return (
    <div className="fondo-modal" onClick={alCerrar}>
      <div className="ficha" role="dialog" aria-modal="true" aria-label={planta.nombre}
        onClick={(e) => e.stopPropagation()}>
        <button className="cerrar-ficha" onClick={alCerrar} aria-label="Cerrar">✕</button>

        <div className="galeria">
          <div className="medio-principal">
            {!medio && <div className="foto-vacia grande">{planta.icono || "🌱"}</div>}
            {medio?.tipo === "foto" && (
              <img src={fotoParaTarjeta(medio.url, 1000)} alt={planta.nombre} />
            )}
            {medio?.tipo === "video" && (
              <video key={medio.url} src={videoParaTarjeta(medio.url)} poster={portadaDeVideo(medio.url, 1000)}
                controls muted playsInline autoPlay={false} />
            )}
            <Etiquetas planta={planta} />
            {medios.length > 1 && (
              <>
                <button className="flecha izq" disabled={actual === 0}
                  onClick={() => setActual(actual - 1)} aria-label="Anterior">‹</button>
                <button className="flecha der" disabled={actual === medios.length - 1}
                  onClick={() => setActual(actual + 1)} aria-label="Siguiente">›</button>
              </>
            )}
          </div>
          {medios.length > 1 && (
            <div className="miniaturas">
              {medios.map((m, i) => (
                <button key={m.url} className={i === actual ? "activa" : ""} onClick={() => setActual(i)}
                  aria-label={m.tipo === "video" ? "Ver video" : `Ver foto ${i + 1}`}>
                  <img src={m.tipo === "video" ? portadaDeVideo(m.url, 160) : fotoParaTarjeta(m.url, 160)} alt="" />
                  {m.tipo === "video" && <span>▶</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="info-ficha">
          {planta.tipo && <small className="tipo-planta">{planta.tipo}</small>}
          <h2>{planta.nombre}</h2>
          {planta.cientifico && <div className="cientifico">{planta.cientifico}</div>}
          <div className="precio-ficha">{precioBonito(planta.precio)}</div>
          <div className={`estado ${planta.disponible === false ? "no" : "si"}`}>
            {planta.disponible === false ? "● Agotada por ahora" : "● Disponible"}
          </div>

          {planta.descripcion && <p>{planta.descripcion}</p>}

          {planta.cuidados?.length > 0 && (
            <>
              <h4>Cuidados</h4>
              <ul className="lista-cuidados">
                {planta.cuidados.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </>
          )}

          <BotonPedir planta={planta} grande />
          <p className="nota-envio">🚚 Envío desde Oaxaca a todo México · Entrega en la ciudad de Oaxaca</p>

          {enlace && <Compartir planta={planta} enlace={enlace} />}

          {referencia && (
            <a className="referencia" href={referencia} target="_blank" rel="noopener noreferrer">
              Más información de referencia ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
