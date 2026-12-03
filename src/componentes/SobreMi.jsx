import { useState } from "react";
import { subirFoto } from "../cloudinary.js";
import { guardarAjustes } from "../basedatos.js";

// Tu foto, recortada en cuadro y centrada en la cara.
function fotoPerfil(url) {
  return url.replace("/upload/", "/upload/c_fill,g_face,w_520,h_520/f_auto,q_auto/");
}

export default function SobreMi({ foto, esDueno }) {
  const [subiendo, setSubiendo] = useState(null);

  async function cambiarFoto(e) {
    const archivo = e.target.files[0];
    e.target.value = "";
    if (!archivo) return;
    try {
      const url = await subirFoto(archivo, (p) => setSubiendo(p));
      await guardarAjustes({ fotoRicardo: url });
    } catch (err) {
      window.alert(err.message);
    } finally {
      setSubiendo(null);
    }
  }

  return (
    <section className="sobre-mi" id="sobre-mi">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Sobre mí</small>
          <h2>La pasión detrás del jardín</h2>
        </div>
        <div className="grid">
          <div className="columna-foto">
            {foto ? (
              <img loading="lazy" className="foto foto-real" src={fotoPerfil(foto)} alt="Ricardo, de Garden Oaxaca" />
            ) : (
              <div className="foto" aria-label="Foto de Ricardo">R</div>
            )}
            {esDueno && (
              <label className="cambiar-foto-perfil">
                {subiendo !== null ? `Subiendo… ${subiendo}%` : foto ? "📷 Cambiar mi foto" : "📷 Poner mi foto"}
                <input type="file" accept="image/jpeg,image/png,image/webp" hidden
                  disabled={subiendo !== null} onChange={cambiarFoto} />
              </label>
            )}
          </div>
          <div>
            <h3>Ricardo · Garden Oaxaca</h3>
            <p>
              Desde Oaxaca me dedico al cultivo de plantas acuáticas. Lo que empezó como un pequeño
              estanque en casa se convirtió en <strong>Garden Oaxaca</strong>, un emprendimiento para
              compartir la belleza de los nenúfares y las plantas palustres con más personas.
            </p>
            <p>
              Me gusta ayudar a quien empieza: elegir la planta correcta, preparar el estanque y
              mantener el agua sana para que florezca todo el año.
            </p>
            <div className="datos">
              <div className="dato"><strong>🌊 Estanques</strong><span>Diseño y asesoría</span></div>
              <div className="dato"><strong>🪷 Nenúfares</strong><span>Rústicos y tropicales</span></div>
              <div className="dato"><strong>🌿 Palustres</strong><span>Colocasias y más</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
