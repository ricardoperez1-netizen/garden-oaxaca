// "Lo que dicen mis clientes": opiniones y referencias reales.
// Los clientes las escriben con "Dejar mi opinión" y quedan PENDIENTES hasta que el dueño las aprueba.
// El dueño también puede agregar una a mano (por ejemplo, de un mensaje de WhatsApp, con permiso).
import { lazy, Suspense, useState } from "react";
import { agregar, borrar, useColeccion } from "../basedatos.js";
const FormOpinionCliente = lazy(() => import("./FormOpinionCliente.jsx")); // se descarga al abrirlo
import { subirFoto, fotoParaTarjeta } from "../cloudinary.js";

const VACIA = { nombre: "", lugar: "", texto: "", estrellas: 5, planta: "", foto: "" };

function Estrellas({ n }) {
  return <span className="estrellas" aria-label={`${n} de 5 estrellas`}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;
}

export default function Opiniones({ opiniones, esDueno }) {
  const [nueva, setNueva] = useState(null);
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState("");
  const [clienteEscribe, setClienteEscribe] = useState(false);
  // Solo el dueño lee las opiniones pendientes (las reglas no dejan a nadie más)
  const { items: pendientes } = useColeccion(esDueno ? "opinionesPendientes" : null);

  const lista = [...(opiniones || [])].reverse(); // las más recientes primero

  async function aprobar(p) {
    const { id, orden, telefono, ...datos } = p; // el teléfono NUNCA se publica
    await agregar("opiniones", { ...datos, foto: "" });
    await borrar("opinionesPendientes", id);
  }

  async function descartar(p) {
    if (window.confirm(`¿Descartar la opinión de ${p.nombre}? No se publicará.`)) {
      await borrar("opinionesPendientes", p.id);
    }
  }

  const promedio = lista.length
    ? (lista.reduce((suma, o) => suma + (Number(o.estrellas) || 5), 0) / lista.length).toFixed(1)
    : null;

  function cambiar(campo) {
    return (e) => setNueva({ ...nueva, [campo]: e.target.value });
  }

  async function elegirFoto(e) {
    const archivo = e.target.files[0];
    e.target.value = "";
    if (!archivo) return;
    setSubiendo(true);
    setError("");
    try {
      const url = await subirFoto(archivo);
      setNueva((n) => ({ ...n, foto: url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubiendo(false);
    }
  }

  async function guardar(e) {
    e.preventDefault();
    if (!nueva.nombre.trim() || !nueva.texto.trim()) {
      setError("Escribe el nombre del cliente y su opinión.");
      return;
    }
    try {
      await agregar("opiniones", { ...nueva, estrellas: Number(nueva.estrellas) });
      setNueva(null);
      setError("");
    } catch (err) {
      setError("No se pudo guardar: " + err.message);
    }
  }

  async function quitar(o) {
    if (window.confirm(`¿Borrar la opinión de ${o.nombre}?`)) await borrar("opiniones", o.id);
  }

  return (
    <section className="opiniones" id="opiniones">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Mensajes de clientes</small>
          <h2>Referencias de clientes</h2>
          {promedio && (
            <p className="promedio"><Estrellas n={Math.round(promedio)} /> {promedio} · {lista.length} {lista.length === 1 ? "referencia" : "referencias"}</p>
          )}
        </div>

        {esDueno && pendientes?.length > 0 && (
          <div className="pendientes">
            <h3>🔔 Referencias nuevas por revisar ({pendientes.length})</h3>
            {pendientes.map((p) => (
              <div key={p.id} className="pendiente">
                <Estrellas n={Number(p.estrellas) || 5} />
                <p>“{p.texto}”</p>
                <small>
                  <strong>{p.nombre}</strong>{p.lugar && ` · ${p.lugar}`}{p.planta && ` · 🪷 ${p.planta}`}
                </small>
                {p.telefono && (
                  <div className="telefono-privado">
                    📱 {p.telefono} <span>(privado: solo tú lo ves, para confirmar que es tu cliente)</span>
                  </div>
                )}
                <div className="acciones-dueno">
                  <button onClick={() => aprobar(p)}>✅ Publicar</button>
                  <button className="peligro" onClick={() => descartar(p)}>🗑️ Descartar</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!esDueno && !clienteEscribe && (
          <div className="invitar-opinion">
            {lista.length === 0 && <p>¿Ya compraste en Garden Oaxaca? ¡Déjanos tu referencia y cuéntanos tu experiencia!</p>}
            <button className="boton boton-verde" onClick={() => setClienteEscribe(true)}>✍️ Dejar mi referencia</button>
          </div>
        )}
        {!esDueno && clienteEscribe && (
          <Suspense fallback={<p className="cargando">Cargando…</p>}>
            <FormOpinionCliente alCerrar={() => setClienteEscribe(false)} />
          </Suspense>
        )}

        {esDueno && !nueva && (
          <div className="panel-dueno">
            <button className="boton boton-verde" onClick={() => setNueva(VACIA)}>➕ Agregar referencia de cliente</button>
          </div>
        )}

        {esDueno && nueva && (
          <form className="form-planta" onSubmit={guardar}>
            <h3>➕ Nueva opinión</h3>
            <small className="nota">💡 Pide permiso al cliente antes de publicar su nombre y su mensaje.</small>
            <div className="fila">
              <label>Nombre del cliente *
                <input value={nueva.nombre} onChange={cambiar("nombre")} placeholder="Ej. María G." />
              </label>
              <label>Ciudad (opcional)
                <input value={nueva.lugar} onChange={cambiar("lugar")} placeholder="Ej. Oaxaca de Juárez" />
              </label>
            </div>
            <label>Su opinión *
              <textarea value={nueva.texto} onChange={cambiar("texto")} rows={3}
                placeholder="Ej. Mis nenúfares llegaron perfectos y ya florecieron." />
            </label>
            <div className="fila">
              <label>Estrellas
                <select value={nueva.estrellas} onChange={cambiar("estrellas")}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
                </select>
              </label>
              <label>Planta que compró (opcional)
                <input value={nueva.planta} onChange={cambiar("planta")} placeholder="Ej. Nenúfar rosa" />
              </label>
            </div>
            <div className="campo-foto">
              {nueva.foto ? <img src={fotoParaTarjeta(nueva.foto, 300)} alt="" /> : <div className="sin-foto">📷</div>}
              <label className="boton boton-foto">
                {subiendo ? "Subiendo…" : "📷 Foto del cliente con su planta (opcional)"}
                <input type="file" accept="image/jpeg,image/png,image/webp" hidden disabled={subiendo} onChange={elegirFoto} />
              </label>
            </div>
            {error && <p className="error">{error}</p>}
            <div className="botones-form">
              <button type="button" className="boton boton-gris" onClick={() => setNueva(null)}>Cancelar</button>
              <button type="submit" className="boton boton-verde" disabled={subiendo}>Guardar</button>
            </div>
          </form>
        )}

        {lista.length > 0 && (
          <div className="lista-opiniones">
            {lista.map((o) => (
              <figure key={o.id} className="opinion">
                {o.foto && <img src={fotoParaTarjeta(o.foto, 500)} alt={`Planta de ${o.nombre}`} loading="lazy" />}
                <Estrellas n={Number(o.estrellas) || 5} />
                <blockquote>“{o.texto}”</blockquote>
                <figcaption>
                  <strong>{o.nombre}</strong>
                  {o.lugar && <span> · {o.lugar}</span>}
                  {o.planta && <div className="planta-comprada">🪷 {o.planta}</div>}
                </figcaption>
                {esDueno && <button className="borrar-opinion" onClick={() => quitar(o)}>🗑️ Borrar</button>}
              </figure>
            ))}
          </div>
        )}
        {esDueno && lista.length === 0 && !nueva && (
          <p className="vacio">Todavía no hay referencias publicadas. Tus clientes ven el botón «Dejar mi referencia»; cuando alguien escriba, te aparecerá aquí para aprobarla.</p>
        )}
      </div>
    </section>
  );
}
