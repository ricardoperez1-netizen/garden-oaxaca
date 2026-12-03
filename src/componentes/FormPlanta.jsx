// Formulario del dueño para agregar o editar una planta.
import { useState } from "react";
import { subirFoto, subirVideo, fotoParaTarjeta, videoParaTarjeta, portadaDeVideo } from "../cloudinary.js";
import { fotosDe } from "../basedatos.js";
import { TIPOS } from "../datos.js";

const MAX_FOTOS = 8;

const VACIA = {
  icono: "🌱", nombre: "", cientifico: "", tipo: "", descripcion: "",
  cuidados: [], precio: "", enlace: "", video: "",
  disponible: true, destacado: false, nuevo: true,
};

export default function FormPlanta({ planta, alGuardar, alCancelar }) {
  const inicial = { ...VACIA, ...planta };
  const [datos, setDatos] = useState(inicial);
  const [fotos, setFotos] = useState(fotosDe(inicial));
  const [cuidadosTexto, setCuidadosTexto] = useState(inicial.cuidados.join("\n"));
  // Avance de la subida: null = no se está subiendo nada; texto = qué se está subiendo
  const [subiendo, setSubiendo] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  function cambiar(campo) {
    return (e) => {
      const valor = e.target.type === "checkbox" ? e.target.checked : e.target.value;
      setDatos({ ...datos, [campo]: valor });
    };
  }

  // Varias fotos a la vez: se suben una por una y se van agregando a la galería.
  async function elegirFotos(e) {
    const archivos = [...e.target.files].slice(0, MAX_FOTOS - fotos.length);
    e.target.value = "";
    if (archivos.length === 0) return;
    setError("");
    try {
      for (let i = 0; i < archivos.length; i++) {
        const url = await subirFoto(archivos[i], (p) =>
          setSubiendo(`Foto ${i + 1} de ${archivos.length}… ${p}%`)
        );
        setFotos((f) => [...f, url]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubiendo(null);
    }
  }

  async function elegirVideo(e) {
    const archivo = e.target.files[0];
    e.target.value = "";
    if (!archivo) return;
    setError("");
    try {
      const url = await subirVideo(archivo, (p) => setSubiendo(`Video… ${p}%`));
      setDatos((d) => ({ ...d, video: url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubiendo(null);
    }
  }

  function quitarFoto(i) {
    setFotos(fotos.filter((_, j) => j !== i));
  }

  function hacerPrincipal(i) {
    setFotos([fotos[i], ...fotos.filter((_, j) => j !== i)]);
  }

  async function enviar(e) {
    e.preventDefault();
    if (datos.nombre.trim() === "") {
      setError("La planta necesita un nombre.");
      return;
    }
    if (datos.enlace && !/^https?:\/\//i.test(datos.enlace)) {
      setError("El enlace de referencia debe empezar con https://");
      return;
    }
    setGuardando(true);
    setError("");
    try {
      const { id, orden, foto, ...resto } = datos; // id, orden y la "foto" vieja no se guardan
      await alGuardar({
        ...resto,
        foto: "",
        fotos,
        nombre: resto.nombre.trim(),
        cuidados: cuidadosTexto.split("\n").map((c) => c.trim()).filter(Boolean),
      });
    } catch (err) {
      setError("No se pudo guardar: " + err.message);
      setGuardando(false);
    }
  }

  return (
    <form className="form-planta" onSubmit={enviar}>
      <h3>{planta?.id ? "✏️ Editar planta" : "➕ Nueva planta"}</h3>

      {/* ---- Fotos ---- */}
      <div className="bloque-form">
        <strong>📷 Fotos ({fotos.length} de {MAX_FOTOS})</strong>
        <small className="nota">La primera es la portada. Puedes elegir varias a la vez.</small>
        <div className="galeria-form">
          {fotos.map((url, i) => (
            <div key={url} className={`miniatura-form ${i === 0 ? "principal" : ""}`}>
              <img src={fotoParaTarjeta(url, 240)} alt={`Foto ${i + 1}`} />
              {i === 0 ? (
                <span className="es-portada">Portada</span>
              ) : (
                <button type="button" onClick={() => hacerPrincipal(i)} title="Usar como portada">⭐</button>
              )}
              <button type="button" className="quitar-foto" onClick={() => quitarFoto(i)} title="Quitar foto">✕</button>
            </div>
          ))}
          {fotos.length < MAX_FOTOS && (
            <label className="agregar-foto">
              <span>＋</span>
              Agregar fotos
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
                disabled={!!subiendo} onChange={elegirFotos} />
            </label>
          )}
        </div>
      </div>

      {/* ---- Video ---- */}
      <div className="campo-foto">
        {datos.video ? (
          <video src={videoParaTarjeta(datos.video)} poster={portadaDeVideo(datos.video, 300)}
            muted playsInline controls preload="metadata" />
        ) : (
          <div className="sin-foto">🎬</div>
        )}
        <label className="boton boton-foto">
          {datos.video ? "🎬 Cambiar video" : "🎬 Subir video"}
          <input type="file" accept="video/mp4,video/quicktime,video/webm" hidden
            disabled={!!subiendo} onChange={elegirVideo} />
        </label>
        {datos.video && (
          <button type="button" className="quitar" onClick={() => setDatos({ ...datos, video: "" })}>
            Quitar video
          </button>
        )}
        <small className="nota">Opcional · máximo 100 MB · ideal de 15 a 40 segundos</small>
      </div>

      {subiendo && <p className="avance">⏳ Subiendo {subiendo}</p>}

      {/* ---- Datos ---- */}
      <div className="fila">
        <label className="corto">Ícono
          <input value={datos.icono} onChange={cambiar("icono")} maxLength={4} />
        </label>
        <label>Nombre *
          <input value={datos.nombre} onChange={cambiar("nombre")} placeholder="Ej. Nenúfar rosa" required />
        </label>
      </div>
      <div className="fila">
        <label>Nombre científico
          <input value={datos.cientifico} onChange={cambiar("cientifico")} placeholder="Ej. Nymphaea spp." />
        </label>
        <label>Tipo
          <select value={datos.tipo} onChange={cambiar("tipo")}>
            <option value="">— Elige —</option>
            {TIPOS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label>Descripción
        <textarea value={datos.descripcion} onChange={cambiar("descripcion")} rows={3} />
      </label>
      <label>Cuidados (uno por línea)
        <textarea value={cuidadosTexto} onChange={(e) => setCuidadosTexto(e.target.value)} rows={4}
          placeholder={"☀️ Sol pleno\n💧 30–90 cm de profundidad\n🌡️ 20–32 °C"} />
      </label>
      <div className="fila">
        <label>Precio
          <input value={datos.precio} onChange={cambiar("precio")} placeholder="Ej. $250 MXN" />
        </label>
        <label>Enlace de referencia (opcional)
          <input type="url" value={datos.enlace} onChange={cambiar("enlace")} placeholder="https://…" />
        </label>
      </div>

      <div className="casillas">
        <label><input type="checkbox" checked={datos.disponible} onChange={cambiar("disponible")} /> ✅ Disponible</label>
        <label><input type="checkbox" checked={datos.destacado} onChange={cambiar("destacado")} /> ⭐ Destacada</label>
        <label><input type="checkbox" checked={datos.nuevo} onChange={cambiar("nuevo")} /> 🆕 Nueva</label>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="botones-form">
        <button type="button" className="boton boton-gris" onClick={alCancelar}>Cancelar</button>
        <button type="submit" className="boton boton-verde" disabled={!!subiendo || guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  );
}
