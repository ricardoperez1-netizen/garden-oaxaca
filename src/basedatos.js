// Todo lo que vive en la base de datos (Firestore):
//   plantas   -> el catálogo
//   opiniones -> lo que dicen tus clientes
//   ajustes/general -> textos de la página: barra de aviso y foto de portada
// Todos pueden LEER; solo el dueño puede ESCRIBIR (lo deciden las reglas de Firestore).
import { useEffect, useState } from "react";
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, setDoc, updateDoc, writeBatch,
} from "firebase/firestore";
import { db } from "./firebase.js";
import { PLANTAS } from "./datos.js";

// Lee una colección completa y se actualiza sola cuando algo cambia.
export function useColeccion(nombre) {
  const [items, setItems] = useState(null); // null = cargando
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!nombre) { // null = no leer nada (por ejemplo, si no es el dueño)
      setItems([]);
      return;
    }
    return onSnapshot(
      query(collection(db, nombre), orderBy("orden")),
      (foto) => {
        setItems(foto.docs.map((d) => ({ id: d.id, ...d.data() })));
        setError(null);
      },
      (e) => {
        setError(e);
        setItems([]);
      }
    );
  }, [nombre]);

  return { items, error };
}

// Lee los ajustes de la página (barra de aviso, foto de portada).
export function useAjustes() {
  const [ajustes, setAjustes] = useState({});
  useEffect(() => {
    return onSnapshot(
      doc(db, "ajustes", "general"),
      (foto) => setAjustes(foto.exists() ? foto.data() : {}),
      () => setAjustes({})
    );
  }, []);
  return ajustes;
}

export function guardarAjustes(cambios) {
  return setDoc(doc(db, "ajustes", "general"), cambios, { merge: true });
}

export function agregar(coleccion, datos) {
  return addDoc(collection(db, coleccion), { ...datos, orden: Date.now() });
}

export function editar(coleccion, id, datos) {
  return updateDoc(doc(db, coleccion, id), datos);
}

export function borrar(coleccion, id) {
  return deleteDoc(doc(db, coleccion, id));
}

// Las plantas viejas tenían una sola "foto"; las nuevas tienen una lista "fotos".
export function fotosDe(planta) {
  if (planta.fotos?.length) return planta.fotos;
  return planta.foto ? [planta.foto] : [];
}

// Sube de una vez las 4 plantas que estaban escritas en datos.js.
export function subirPlantasIniciales() {
  const lote = writeBatch(db);
  const ahora = Date.now();
  PLANTAS.forEach((p, i) => {
    lote.set(doc(collection(db, "plantas")), {
      ...p, fotos: [], video: "", enlace: "", precio: "",
      disponible: true, destacado: false, nuevo: false, orden: ahora + 1000 + i,
    });
  });
  return lote.commit();
}

// Descarga todo como archivo .json (tu respaldo gratis).
export function descargarRespaldo(contenido) {
  const texto = JSON.stringify(contenido, null, 2);
  const archivo = new Blob([texto], { type: "application/json" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = `garden-oaxaca-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
  enlace.click();
  URL.revokeObjectURL(enlace.href);
}
