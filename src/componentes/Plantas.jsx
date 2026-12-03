import { useState } from "react";
import { PLANTAS, TIPOS } from "../datos.js";
import {
  useColeccion, agregar, editar, borrar, subirPlantasIniciales, descargarRespaldo,
} from "../basedatos.js";
import TarjetaPlanta from "./TarjetaPlanta.jsx";
import FormPlanta from "./FormPlanta.jsx";
import FichaPlanta from "./FichaPlanta.jsx";

export default function Plantas({ esDueno, opiniones }) {
  const { items: plantas, error } = useColeccion("plantas");
  // null = formulario cerrado · {} = planta nueva · {id,...} = editando esa planta
  const [editando, setEditando] = useState(null);
  const [abierta, setAbierta] = useState(null); // planta cuya ficha está abierta
  const [filtro, setFiltro] = useState("Todas");

  // Mientras carga, o si la base está vacía, mostramos las plantas de datos.js
  const enLinea = plantas && plantas.length > 0;
  const lista = enLinea ? plantas : PLANTAS.map((p) => ({ ...p, id: p.nombre }));

  // Filtros: solo aparecen los que tienen al menos una planta.
  const filtros = [
    "Todas",
    ...(lista.some((p) => p.destacado) ? ["⭐ Destacadas"] : []),
    ...(lista.some((p) => p.nuevo) ? ["🆕 Nuevas"] : []),
    ...TIPOS.filter((t) => lista.some((p) => p.tipo === t)),
  ];
  const visibles = lista.filter((p) =>
    filtro === "Todas" ? true
      : filtro === "⭐ Destacadas" ? p.destacado
      : filtro === "🆕 Nuevas" ? p.nuevo
      : p.tipo === filtro
  );
  // Las destacadas van primero; las agotadas al final.
  visibles.sort((a, b) =>
    (a.disponible === false) - (b.disponible === false) || (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0)
  );

  async function guardar(datos) {
    if (editando.id) await editar("plantas", editando.id, datos);
    else await agregar("plantas", datos);
    setEditando(null);
  }

  async function quitar(planta) {
    if (window.confirm(`¿Borrar "${planta.nombre}" del catálogo? No se puede deshacer.`)) {
      await borrar("plantas", planta.id);
    }
  }

  return (
    <section className="plantas" id="plantas">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Lo que cultivo</small>
          <h2>Plantas acuáticas</h2>
        </div>

        {esDueno && (
          <div className="panel-dueno">
            {plantas && !error && !PLANTAS.some((p) => plantas.some((q) => q.nombre === p.nombre)) && (
              <button className="boton boton-rosa" onClick={subirPlantasIniciales}>
                ⬆️ Agregar las 4 plantas de ejemplo (Nenúfares, Colocasias, Lotos, Papiros)
              </button>
            )}
            <button className="boton boton-verde" onClick={() => setEditando({})}>➕ Agregar planta</button>
            {enLinea && (
              <button className="boton boton-gris"
                onClick={() => descargarRespaldo({ plantas, opiniones: opiniones || [] })}>
                💾 Descargar respaldo
              </button>
            )}
            {error && <p className="error">No se pudo leer la base de datos: {error.message}</p>}
          </div>
        )}

        {editando && (
          <FormPlanta
            key={editando.id || "nueva"}
            planta={editando}
            alGuardar={guardar}
            alCancelar={() => setEditando(null)}
          />
        )}

        {filtros.length > 2 && (
          <div className="filtros-catalogo">
            {filtros.map((f) => (
              <button key={f} className={f === filtro ? "activo" : ""} onClick={() => setFiltro(f)}>{f}</button>
            ))}
          </div>
        )}

        <div className="tarjetas">
          {visibles.map((planta) => (
            <TarjetaPlanta
              key={planta.id}
              planta={planta}
              esDueno={esDueno && enLinea}
              alAbrir={() => setAbierta(planta)}
              alEditar={() => {
                setEditando(planta);
                document.getElementById("plantas").scrollIntoView({ behavior: "smooth" });
              }}
              alBorrar={() => quitar(planta)}
            />
          ))}
        </div>
      </div>

      {abierta && <FichaPlanta planta={abierta} alCerrar={() => setAbierta(null)} />}
    </section>
  );
}
