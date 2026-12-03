// Etiquetas sobre la foto: Destacada, Nueva, Agotada.
export default function Etiquetas({ planta }) {
  return (
    <div className="etiquetas">
      {planta.disponible === false && <span className="etiqueta-agotada">Agotada</span>}
      {planta.destacado && <span className="etiqueta-destacada">⭐ Destacada</span>}
      {planta.nuevo && <span className="etiqueta-nueva">🆕 Nueva</span>}
    </div>
  );
}
