// App: la página completa, armada con piezas (componentes).
import Navegacion from "./componentes/Navegacion.jsx";
import Cabecera from "./componentes/Cabecera.jsx";
import SobreMi from "./componentes/SobreMi.jsx";
import Plantas from "./componentes/Plantas.jsx";
import ListaTareas from "./componentes/ListaTareas.jsx";
import BarraDueno from "./componentes/BarraDueno.jsx";
import BotonWhatsApp from "./componentes/BotonWhatsApp.jsx";
import Pie from "./componentes/Pie.jsx";
import { useModoDueno } from "./useModoDueno.js";

export default function App() {
  // true solo en TU navegador, después de abrir la página con ?dueno
  const [esDueno, salirModoDueno] = useModoDueno();

  return (
    <>
      {esDueno && <BarraDueno alSalir={salirModoDueno} />}
      <Navegacion esDueno={esDueno} />
      <Cabecera />
      <main>
        <SobreMi />
        <Plantas />
        {esDueno && <ListaTareas />}
      </main>
      <Pie />
      <BotonWhatsApp flotante />
    </>
  );
}
