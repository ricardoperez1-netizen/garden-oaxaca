// Tus tareas del jardín. Solo aparece en modo dueño.
// Antes eran ~100 líneas con document.createElement y una función pintar().
// Ahora guardamos las tareas en un "estado" (useState) y React redibuja solo.
import { useEffect, useState } from "react";

const CLAVE = "garden-oaxaca-tareas"; // la misma de antes: tus tareas guardadas siguen ahí

function cargar() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    if (Array.isArray(datos)) return datos;
  } catch { /* datos dañados: empezamos de cero */ }
  return [
    { id: Date.now() + 1, texto: "Cambiar el agua del estanque", hecha: false },
    { id: Date.now() + 2, texto: "Abonar los nenúfares", hecha: false },
    { id: Date.now() + 3, texto: "Retirar hojas secas de las colocasias", hecha: true },
  ];
}

const MENSAJES_VACIO = {
  todas: ["🌱", "No hay tareas. ¡Agrega la primera!"],
  pendientes: ["🎉", "¡Todo listo! No hay tareas pendientes."],
  hechas: ["🪴", "Aún no has completado ninguna tarea."],
};

export default function ListaTareas() {
  const [tareas, setTareas] = useState(cargar);
  const [filtro, setFiltro] = useState("todas");
  const [texto, setTexto] = useState("");

  // Cada vez que cambian las tareas, se guardan en el navegador
  useEffect(() => {
    try { localStorage.setItem(CLAVE, JSON.stringify(tareas)); } catch { /* sin almacenamiento */ }
  }, [tareas]);

  function agregar(e) {
    e.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return;
    setTareas([{ id: Date.now(), texto: limpio, hecha: false }, ...tareas]);
    setTexto("");
  }

  function alternar(id) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  function borrar(id) {
    setTareas(tareas.filter((t) => t.id !== id));
  }

  const visibles = tareas.filter((t) =>
    filtro === "todas" ? true : filtro === "hechas" ? t.hecha : !t.hecha
  );
  const pendientes = tareas.filter((t) => !t.hecha).length;
  const hayHechas = tareas.some((t) => t.hecha);

  return (
    <section className="tareas" id="tareas">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Solo tú ves esta sección</small>
          <h2>Mis tareas del jardín</h2>
        </div>
        <div className="panel-tareas">
          <form className="form-tarea" onSubmit={agregar}>
            <input
              type="text"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Ej. Cambiar el agua del estanque"
              maxLength={120}
              autoComplete="off"
              aria-label="Nueva tarea"
              required
            />
            <button type="submit" className="boton">Agregar</button>
          </form>

          <div className="barra-filtros">
            <div className="filtros" role="group" aria-label="Filtrar tareas">
              {["todas", "pendientes", "hechas"].map((f) => (
                <button
                  key={f}
                  className={"filtro" + (filtro === f ? " activo" : "")}
                  onClick={() => setFiltro(f)}
                >
                  {f[0].toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <span className="contador">
              {pendientes === 1 ? "1 pendiente" : `${pendientes} pendientes`}
            </span>
          </div>

          <ul className="lista-tareas">
            {visibles.length === 0 && (
              <li className="vacio">
                <div>{MENSAJES_VACIO[filtro][0]}</div>
                {MENSAJES_VACIO[filtro][1]}
              </li>
            )}
            {visibles.map((t) => (
              <li key={t.id} className={"tarea" + (t.hecha ? " hecha" : "")}>
                <input
                  type="checkbox"
                  checked={t.hecha}
                  onChange={() => alternar(t.id)}
                  aria-label={"Marcar como hecha: " + t.texto}
                />
                <span className="texto">{t.texto}</span>
                <button
                  type="button"
                  className="borrar"
                  title="Eliminar tarea"
                  aria-label={"Eliminar: " + t.texto}
                  onClick={() => borrar(t.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <div className="pie-tareas">
            <button
              className="limpiar"
              style={{ visibility: hayHechas ? "visible" : "hidden" }}
              onClick={() => setTareas(tareas.filter((t) => !t.hecha))}
            >
              Borrar tareas hechas
            </button>
          </div>
          <p className="nota-guardado">💾 Tus tareas se guardan automáticamente en este navegador.</p>
        </div>
      </div>
    </section>
  );
}
