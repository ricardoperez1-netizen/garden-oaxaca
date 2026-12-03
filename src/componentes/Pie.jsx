import BotonFacebook from "./BotonFacebook.jsx";

export default function Pie({ esDueno, aviso, alEntrar }) {
  return (
    <footer>
      <div className="contenedor">
        <p>
          © {new Date().getFullYear()} <strong>Garden Oaxaca</strong> · Ricardo · Plantas acuáticas
          hechas con cariño en Oaxaca 🪷
        </p>
        <BotonFacebook pequeno />
        {!esDueno && (
          <button className="acceso-dueno" onClick={alEntrar}>🔑 Acceso del dueño</button>
        )}
        {aviso && <p className="aviso-sesion">{aviso}</p>}
      </div>
    </footer>
  );
}
