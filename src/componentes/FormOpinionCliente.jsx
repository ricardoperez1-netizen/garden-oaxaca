// Formulario para que un CLIENTE deje su opinión desde la página.
// La opinión no aparece de inmediato: se guarda "pendiente" y Ricardo la aprueba.
import { useState } from "react";
import { addDoc, collection } from "firebase/firestore/lite";
import { db } from "../firebase.js";

const VACIA = { nombre: "", lugar: "", texto: "", estrellas: 5, planta: "", telefono: "", sitio: "" };

export default function FormOpinionCliente({ alCerrar }) {
  const [datos, setDatos] = useState(VACIA);
  const [estado, setEstado] = useState("escribiendo"); // escribiendo · enviando · enviada
  const [error, setError] = useState("");

  function cambiar(campo) {
    return (e) => setDatos({ ...datos, [campo]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    if (datos.sitio) return; // campo trampa: solo lo llenan los robots
    if (!datos.nombre.trim() || !datos.texto.trim()) {
      setError("Escribe tu nombre y tu mensaje, por favor.");
      return;
    }
    setEstado("enviando");
    setError("");
    try {
      await addDoc(collection(db, "opinionesPendientes"), {
        nombre: datos.nombre.trim().slice(0, 60),
        lugar: datos.lugar.trim().slice(0, 60),
        texto: datos.texto.trim().slice(0, 600),
        planta: datos.planta.trim().slice(0, 80),
        telefono: datos.telefono.replace(/[^\d+ ]/g, "").slice(0, 20),
        estrellas: Number(datos.estrellas),
        orden: Date.now(),
      });
      setEstado("enviada");
    } catch {
      setError("No se pudo enviar. Revisa tu internet e inténtalo otra vez.");
      setEstado("escribiendo");
    }
  }

  if (estado === "enviada") {
    return (
      <div className="form-planta gracias">
        <div className="icono-gracias">🪷</div>
        <h3>¡Muchas gracias por tu referencia!</h3>
        <p>Ricardo la revisará y aparecerá en la página muy pronto.</p>
        <button className="boton boton-verde" onClick={alCerrar}>Cerrar</button>
      </div>
    );
  }

  return (
    <form className="form-planta" onSubmit={enviar}>
      <h3>✍️ Deja tu referencia</h3>
      <small className="nota">Tu mensaje se publica después de que Ricardo lo revise.</small>

      <div className="elegir-estrellas" role="radiogroup" aria-label="Calificación">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={datos.estrellas === n}
            aria-label={`${n} estrellas`}
            className={n <= datos.estrellas ? "llena" : ""}
            onClick={() => setDatos({ ...datos, estrellas: n })}>★</button>
        ))}
      </div>

      <div className="fila">
        <label>Tu nombre *
          <input value={datos.nombre} onChange={cambiar("nombre")} maxLength={60} placeholder="Ej. María G." />
        </label>
        <label>Ciudad (opcional)
          <input value={datos.lugar} onChange={cambiar("lugar")} maxLength={60} placeholder="Ej. Oaxaca de Juárez" />
        </label>
      </div>
      <label>¿Qué planta compraste? (opcional)
        <input value={datos.planta} onChange={cambiar("planta")} maxLength={80} placeholder="Ej. Nenúfar rosa" />
      </label>
      <label>Tu WhatsApp (opcional)
        <input value={datos.telefono} onChange={cambiar("telefono")} inputMode="tel" maxLength={20}
          placeholder="Solo lo ve Ricardo, para confirmar tu compra" />
      </label>
      <label>Tu mensaje *
        <textarea value={datos.texto} onChange={cambiar("texto")} rows={4} maxLength={600}
          placeholder="¿Cómo llegó tu planta? ¿Qué te pareció la atención?" />
      </label>
      {/* Campo trampa para robots: las personas no lo ven */}
      <input className="trampa" tabIndex={-1} autoComplete="off" value={datos.sitio}
        onChange={cambiar("sitio")} aria-hidden="true" />

      {error && <p className="error">{error}</p>}
      <div className="botones-form">
        <button type="button" className="boton boton-gris" onClick={alCerrar}>Cancelar</button>
        <button type="submit" className="boton boton-verde" disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando…" : "Enviar referencia"}
        </button>
      </div>
    </form>
  );
}
