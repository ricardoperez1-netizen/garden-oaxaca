import { PASOS_COMPRA } from "../datos.js";
import BotonWhatsApp from "./BotonWhatsApp.jsx";

export default function ComoComprar() {
  return (
    <section className="como-comprar" id="como-comprar">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Fácil y seguro</small>
          <h2>¿Cómo comprar?</h2>
        </div>
        <ol className="pasos">
          {PASOS_COMPRA.map((paso, i) => (
            <li key={paso.titulo} className="paso">
              <span className="numero">{i + 1}</span>
              <div className="icono-paso">{paso.icono}</div>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </li>
          ))}
        </ol>
        <div className="centrado">
          <BotonWhatsApp />
        </div>
      </div>
    </section>
  );
}
