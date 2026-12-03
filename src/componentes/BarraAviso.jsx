import { AVISO_INICIAL } from "../datos.js";
import { guardarAjustes } from "../basedatos.js";

// Franja de aviso hasta arriba de la página. El dueño la puede cambiar con ✏️.
export default function BarraAviso({ texto, esDueno }) {
  const aviso = texto || AVISO_INICIAL;

  async function cambiar() {
    const nuevo = window.prompt("Texto de la barra de aviso (déjalo vacío para usar el de siempre):", aviso);
    if (nuevo === null) return; // canceló
    try {
      await guardarAjustes({ aviso: nuevo.trim() });
    } catch (e) {
      window.alert("No se pudo guardar: " + e.message);
    }
  }

  return (
    <div className="barra-aviso">
      {aviso}
      {esDueno && <button onClick={cambiar} title="Cambiar aviso">✏️</button>}
    </div>
  );
}
