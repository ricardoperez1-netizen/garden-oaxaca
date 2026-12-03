// Conexión de Garden Oaxaca con Firebase.
// Estos datos NO son secretos: identifican el proyecto. Lo que protege el
// catálogo son las reglas de seguridad de Firestore (archivo firestore.rules).
import { initializeApp } from "firebase/app";
// "lite": versión ligera de Firestore (la página abre mucho más rápido).
import { getFirestore } from "firebase/firestore/lite";

const firebaseConfig = {
  apiKey: "AIzaSyB7AFRsurXpKMvwSUDqTr07AxQgg7vE9zU",
  authDomain: "garden-oaxaca.firebaseapp.com",
  projectId: "garden-oaxaca",
  storageBucket: "garden-oaxaca.firebasestorage.app",
  messagingSenderId: "666587981561",
  appId: "1:666587981561:web:fc4df4d5ef74ee13c5a428",
};

export const app = initializeApp(firebaseConfig);

// El inicio de sesión (firebase/auth) está aparte, en sesionFirebase.js:
// solo lo usa el dueño, así los clientes no lo descargan al abrir la página.
export const db = getFirestore(app);
