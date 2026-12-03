import { fotoParaTarjeta, portadaDeVideo } from "../cloudinary.js";
import { fotosDe } from "../basedatos.js";
import BotonPedir from "./BotonPedir.jsx";
import { precioBonito } from "../datos.js";
import Etiquetas from "./Etiquetas.jsx";

// Una sola pieza que se reusa para cada planta del catálogo.
// Al tocarla se abre su ficha completa (alAbrir).
// Si esDueno es true, aparecen los botones Editar y Borrar.
export default function TarjetaPlanta({ planta, esDueno, alAbrir, alEditar, alBorrar }) {
  const { icono, nombre, cientifico, descripcion, precio, video } = planta;
  const fotos = fotosDe(planta);
  const portada = fotos[0] ? fotoParaTarjeta(fotos[0]) : portadaDeVideo(video);
  const cantidadFotos = fotos.length + (video ? 1 : 0);

  return (
    <article
      className={`tarjeta ${planta.disponible === false ? "sin-existencia" : ""}`}
      onClick={alAbrir}
      onKeyDown={(e) => e.key === "Enter" && alAbrir()}
      tabIndex={0}
      role="button"
      aria-label={`Ver ficha de ${nombre}`}
    >
      <div className="marco-foto">
        {portada ? (
          <img className="foto-planta" src={portada} alt={nombre} loading="lazy" />
        ) : (
          <div className="foto-vacia">{icono || "🌱"}</div>
        )}
        <Etiquetas planta={planta} />
        {cantidadFotos > 1 && <span className="contador-fotos">📷 {cantidadFotos}</span>}
        {video && <span className="marca-video">▶ Video</span>}
      </div>

      <div className="cuerpo-tarjeta">
        <h3>{nombre}</h3>
        {cientifico && <div className="cientifico">{cientifico}</div>}
        {descripcion && <p className="resumen">{descripcion}</p>}
        <div className="pie-tarjeta">
          <span className="precio">{precioBonito(precio)}</span>
          <span className="ver-mas">Ver ficha →</span>
        </div>
        <BotonPedir planta={planta} />
      </div>

      {esDueno && (
        <div className="acciones-dueno" onClick={(e) => e.stopPropagation()}>
          <button onClick={alEditar}>✏️ Editar</button>
          <button className="peligro" onClick={alBorrar}>🗑️ Borrar</button>
        </div>
      )}
    </article>
  );
}
