// Franja debajo de la portada con las razones para comprarte a ti.
const RAZONES = [
  { icono: "🌱", titulo: "Cultivadas en Oaxaca", texto: "Plantas sanas, adaptadas al clima" },
  { icono: "📦", titulo: "Empaque seguro", texto: "Enviamos a todo México" },
  { icono: "💬", titulo: "Asesoría gratis", texto: "Te ayudo con tu estanque" },
  { icono: "🤝", titulo: "Trato directo", texto: "Hablas conmigo por WhatsApp" },
];

export default function FranjaConfianza() {
  return (
    <div className="franja-confianza">
      <div className="contenedor">
        {RAZONES.map((r) => (
          <div key={r.titulo} className="razon">
            <span className="razon-icono">{r.icono}</span>
            <div>
              <strong>{r.titulo}</strong>
              <span>{r.texto}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
