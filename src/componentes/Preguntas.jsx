// Preguntas frecuentes. Los clientes las abren y cierran tocándolas.
// Ricardo (modo dueño) puede editarlas, agregar o quitar: se guardan en ajustes/general.
import { useState } from "react";
import { PREGUNTAS_INICIALES } from "../datos.js";
import { guardarAjustes } from "../basedatos.js";
import BotonWhatsApp from "./BotonWhatsApp.jsx";

function Editor({ preguntas, alTerminar }) {
  const [lista, setLista] = useState(preguntas.map((x) => ({ ...x })));
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  function cambiar(i, campo, valor) {
    setLista(lista.map((x, j) => (j === i ? { ...x, [campo]: valor } : x)));
  }

  function mover(i, paso) {
    const j = i + paso;
    if (j < 0 || j >= lista.length) return;
    const nueva = [...lista];
    [nueva[i], nueva[j]] = [nueva[j], nueva[i]];
    setLista(nueva);
  }

  async function guardar() {
    const limpias = lista
      .map((x) => ({ p: x.p.trim(), r: x.r.trim() }))
      .filter((x) => x.p && x.r);
    setGuardando(true);
    try {
      await guardarAjustes({ preguntas: limpias });
      alTerminar();
    } catch (e) {
      setError("No se pudo guardar: " + e.message);
      setGuardando(false);
    }
  }

  return (
    <div className="form-planta editor-preguntas">
      <h3>✏️ Editar preguntas frecuentes</h3>
      <small className="nota">Las preguntas sin respuesta no se guardan.</small>
      {lista.map((x, i) => (
        <div key={i} className="pregunta-editable">
          <label>Pregunta {i + 1}
            <input value={x.p} maxLength={120} onChange={(e) => cambiar(i, "p", e.target.value)} />
          </label>
          <label>Respuesta
            <textarea rows={3} value={x.r} maxLength={600} onChange={(e) => cambiar(i, "r", e.target.value)} />
          </label>
          <div className="acciones-pregunta">
            <button type="button" className="boton boton-gris" onClick={() => mover(i, -1)} disabled={i === 0}>↑</button>
            <button type="button" className="boton boton-gris" onClick={() => mover(i, 1)}
              disabled={i === lista.length - 1}>↓</button>
            <button type="button" className="boton boton-gris"
              onClick={() => setLista(lista.filter((_, j) => j !== i))}>🗑️ Quitar</button>
          </div>
        </div>
      ))}
      <button type="button" className="boton boton-gris" onClick={() => setLista([...lista, { p: "", r: "" }])}>
        ➕ Agregar pregunta
      </button>
      {error && <p className="error">{error}</p>}
      <div className="botones-form">
        <button type="button" className="boton boton-gris" onClick={alTerminar}>Cancelar</button>
        <button type="button" className="boton boton-verde" onClick={guardar} disabled={guardando}>
          {guardando ? "Guardando…" : "Guardar preguntas"}
        </button>
      </div>
    </div>
  );
}

export default function Preguntas({ guardadas, esDueno }) {
  const preguntas = guardadas?.length ? guardadas : PREGUNTAS_INICIALES;
  const [editando, setEditando] = useState(false);

  return (
    <section className="preguntas" id="preguntas">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Resolvemos tus dudas</small>
          <h2>Preguntas frecuentes</h2>
        </div>

        {esDueno && !editando && (
          <div className="panel-dueno">
            <button className="boton boton-verde" onClick={() => setEditando(true)}>✏️ Editar preguntas</button>
          </div>
        )}
        {editando && <Editor preguntas={preguntas} alTerminar={() => setEditando(false)} />}

        <div className="lista-preguntas">
          {preguntas.map((x) => (
            <details key={x.p} className="pregunta">
              <summary>{x.p}</summary>
              <p>{x.r}</p>
            </details>
          ))}
        </div>

        <div className="centrado otra-duda">
          <p>¿Tienes otra pregunta?</p>
          <BotonWhatsApp />
        </div>
      </div>
    </section>
  );
}
