// Inicio de sesión real con Google.
//
// ¿Cómo sabe la página que eres el dueño sin escribir tu correo en el código?
// Intenta leer el documento privado "dueno/acceso". Las reglas de Firestore solo
// dejan leerlo a tu Gmail; a cualquier otra persona Firebase le responde "sin permiso".
//
// Para que la página abra rápido, la parte de inicio de sesión se descarga
// un momento DESPUÉS de que la página ya se ve (sesionFirebase.js).
import { useEffect, useRef, useState } from "react";
import { doc, getDoc } from "firebase/firestore/lite";
import { db } from "./firebase.js";

let cargando = null;
function cargarSesion() {
  cargando ??= import("./sesionFirebase.js");
  return cargando;
}

export function useSesion() {
  const [usuario, setUsuario] = useState(null);
  const [esDueno, setEsDueno] = useState(false);
  const [aviso, setAviso] = useState("");
  const modulo = useRef(null); // ya descargado: así el botón abre la ventana de Google al instante

  useEffect(() => {
    let dejarDeEscuchar = () => {};
    let activo = true;
    const empezar = () => cargarSesion().then((m) => {
      if (!activo) return;
      modulo.current = m;
      dejarDeEscuchar = m.alCambiarSesion(async (u) => {
        setUsuario(u);
        if (!u) {
          setEsDueno(false);
          return;
        }
        try {
          await getDoc(doc(db, "dueno", "acceso"));
          setEsDueno(true);
          setAviso("");
        } catch {
          // No es el dueño: cerramos su sesión para no confundir.
          setEsDueno(false);
          setAviso("Esa cuenta no es la del dueño. Solo Ricardo puede editar el catálogo.");
          m.salirDeSesion();
        }
      });
    });
    // Espera a que el navegador esté desocupado (máximo 2 segundos).
    const id = window.requestIdleCallback
      ? window.requestIdleCallback(empezar, { timeout: 2000 })
      : window.setTimeout(empezar, 800);
    return () => {
      activo = false;
      dejarDeEscuchar();
      if (window.cancelIdleCallback) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  async function entrar() {
    setAviso("");
    try {
      const m = modulo.current || (await cargarSesion());
      await m.entrarConGoogle();
    } catch (e) {
      if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") {
        setAviso("No se pudo iniciar sesión: " + e.message);
      }
    }
  }

  function salir() {
    cargarSesion().then((m) => m.salirDeSesion());
  }

  return { usuario, esDueno, aviso, entrar, salir };
}
