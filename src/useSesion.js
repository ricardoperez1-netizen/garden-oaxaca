// Inicio de sesión real con Google.
//
// ¿Cómo sabe la página que eres el dueño sin escribir tu correo en el código?
// Intenta leer el documento privado "dueno/acceso". Las reglas de Firestore solo
// dejan leerlo a tu Gmail; a cualquier otra persona Firebase le responde "sin permiso".
import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, proveedorGoogle } from "./firebase.js";

export function useSesion() {
  const [usuario, setUsuario] = useState(null);
  const [esDueno, setEsDueno] = useState(false);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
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
        signOut(auth);
      }
    });
  }, []);

  async function entrar() {
    setAviso("");
    try {
      await signInWithPopup(auth, proveedorGoogle);
    } catch (e) {
      if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") {
        setAviso("No se pudo iniciar sesión: " + e.message);
      }
    }
  }

  function salir() {
    signOut(auth);
  }

  return { usuario, esDueno, aviso, entrar, salir };
}
