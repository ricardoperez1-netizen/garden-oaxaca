import { PLANTAS } from "../datos.js";
import TarjetaPlanta from "./TarjetaPlanta.jsx";

export default function Plantas() {
  return (
    <section className="plantas" id="plantas">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Lo que cultivo</small>
          <h2>Plantas acuáticas</h2>
        </div>
        <div className="tarjetas">
          {/* Una tarjeta por cada planta de la lista en datos.js */}
          {PLANTAS.map((planta) => (
            <TarjetaPlanta key={planta.nombre} {...planta} />
          ))}
        </div>
      </div>
    </section>
  );
}
