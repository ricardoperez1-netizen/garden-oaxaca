// Parte "pesada" del inicio de sesión. Se carga después de que la página ya se ve,
// para que los clientes no esperen por algo que solo usa el dueño.
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { app } from "./firebase.js";

export const auth = getAuth(app);
const proveedorGoogle = new GoogleAuthProvider();

export const alCambiarSesion = (fn) => onAuthStateChanged(auth, fn);
export const entrarConGoogle = () => signInWithPopup(auth, proveedorGoogle);
export const salirDeSesion = () => signOut(auth);
