// "Modo dueño": muestra la sección de Tareas solo en tu navegador.
//
// Cómo se activa: abre https://ricardoperez1-netizen.github.io/garden-oaxaca/?dueno
// Tu navegador lo recuerda; los visitantes nunca ven la sección.
// Nota: no es una contraseña. Sirve para ocultar, no para proteger secretos
// (tus tareas de todos modos solo se guardan en tu propio navegador).
import { useState } from "react";

const CLAVE = "garden-oaxaca-dueno";

function leerModoDueno() {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("dueno")) {
      localStorage.setItem(CLAVE, "si");
      // Quitamos ?dueno de la barra de direcciones para que no se comparta por error
      url.searchParams.delete("dueno");
      window.history.replaceState(null, "", url);
    }
    return localStorage.getItem(CLAVE) === "si";
  } catch {
    return false;
  }
}

export function useModoDueno() {
  const [esDueno, setEsDueno] = useState(leerModoDueno);

  function salir() {
    try { localStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ }
    setEsDueno(false);
  }

  return [esDueno, salir];
}
