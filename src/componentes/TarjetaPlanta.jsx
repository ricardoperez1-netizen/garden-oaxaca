// Una sola pieza que se reusa para cada planta.
// Recibe sus datos como "props": icono, nombre, cientifico, descripcion, cuidados.
export default function TarjetaPlanta({ icono, nombre, cientifico, descripcion, cuidados }) {
  return (
    <article className="tarjeta">
      <div className="icono">{icono}</div>
      <h3>{nombre}</h3>
      <div className="cientifico">{cientifico}</div>
      <p>{descripcion}</p>
      <div className="cuidados">
        {cuidados.map((c) => <span key={c}>{c}</span>)}
      </div>
    </article>
  );
}
