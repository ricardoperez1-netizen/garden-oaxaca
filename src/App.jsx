// App: la página completa, armada con piezas (componentes).
import { lazy, Suspense } from "react";
import BarraAviso from "./componentes/BarraAviso.jsx";
import Navegacion from "./componentes/Navegacion.jsx";
import Cabecera from "./componentes/Cabecera.jsx";
import SobreMi from "./componentes/SobreMi.jsx";
import FranjaConfianza from "./componentes/FranjaConfianza.jsx";
import Plantas from "./componentes/Plantas.jsx";
import ComoComprar from "./componentes/ComoComprar.jsx";
import Preguntas from "./componentes/Preguntas.jsx";
import Opiniones from "./componentes/Opiniones.jsx";
const ListaTareas = lazy(() => import("./componentes/ListaTareas.jsx")); // solo dueño
import BarraDueno from "./componentes/BarraDueno.jsx";
import BotonWhatsApp from "./componentes/BotonWhatsApp.jsx";
import Pie from "./componentes/Pie.jsx";
import { useSesion } from "./useSesion.js";
import { useAjustes, useColeccion } from "./basedatos.js";

export default function App() {
  // esDueno es true solo cuando Ricardo inicia sesión con su Gmail
  const { usuario, esDueno, aviso, entrar, salir } = useSesion();
  const ajustes = useAjustes();
  const { items: opiniones } = useColeccion("opiniones");

  return (
    <>
      {esDueno && <BarraDueno usuario={usuario} alSalir={salir} />}
      <BarraAviso texto={ajustes.aviso} esDueno={esDueno} />
      <Navegacion esDueno={esDueno} hayOpiniones={true} />
      <Cabecera portada={ajustes.portada} esDueno={esDueno} />
      <FranjaConfianza />
      <main>
        <Plantas esDueno={esDueno} opiniones={opiniones} />
        <ComoComprar />
        <Opiniones opiniones={opiniones} esDueno={esDueno} />
        <SobreMi foto={ajustes.fotoRicardo} esDueno={esDueno} />
        <Preguntas guardadas={ajustes.preguntas} esDueno={esDueno} />
        {esDueno && <Suspense fallback={null}><ListaTareas /></Suspense>}
      </main>
      <Pie esDueno={esDueno} aviso={aviso} alEntrar={entrar} />
      <BotonWhatsApp flotante />
    </>
  );
}
