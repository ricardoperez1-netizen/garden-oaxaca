export default function SobreMi() {
  return (
    <section className="sobre-mi" id="sobre-mi">
      <div className="contenedor">
        <div className="titulo-seccion">
          <small>Sobre mí</small>
          <h2>La pasión detrás del jardín</h2>
        </div>
        <div className="grid">
          <div className="foto" aria-label="Foto de Ricardo">R</div>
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
