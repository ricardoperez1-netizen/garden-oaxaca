// Conexión de Garden Oaxaca con Firebase.
// Estos datos NO son secretos: identifican el proyecto. Lo que protege el
// catálogo son las reglas de seguridad de Firestore (archivo firestore.rules).
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB7AFRsurXpKMvwSUDqTr07AxQgg7vE9zU",
  authDomain: "garden-oaxaca.firebaseapp.com",
  projectId: "garden-oaxaca",
  storageBucket: "garden-oaxaca.firebasestorage.app",
  messagingSenderId: "666587981561",
  appId: "1:666587981561:web:fc4df4d5ef74ee13c5a428",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const proveedorGoogle = new GoogleAuthProvider();
export const db = getFirestore(app);
