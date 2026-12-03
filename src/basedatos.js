// Todo lo que vive en la base de datos (Firestore):
//   plantas   -> el catálogo
//   opiniones -> lo que dicen tus clientes
//   ajustes/general -> textos de la página: barra de aviso y foto de portada
// Todos pueden LEER; solo el dueño puede ESCRIBIR (lo deciden las reglas de Firestore).
//
// Usamos Firestore "lite" (más ligero): lee los datos al abrir la página. Cuando el dueño
// guarda algo, avisamos a la página para que vuelva a leer esa colección al momento.
import { useEffect, useState } from "react";
import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, setDoc, updateDoc, writeBatch,
} from "firebase/firestore/lite";
import { db } from "./firebase.js";
import { PLANTAS } from "./datos.js";

// Aviso de "esta colección cambió, vuelve a leerla".
const oyentes = new Set();
function avisarCambio(nombre) {
  oyentes.forEach((fn) => fn(nombre));
}
function useCambios(nombre) {
  const [vuelta, setVuelta] = useState(0);
  useEffect(() => {
    const fn = (cambio) => { if (cambio === nombre) setVuelta((v) => v + 1); };
    oyentes.add(fn);
    return () => oyentes.delete(fn);
  }, [nombre]);
  return vuelta;
}

// Lee una colección completa (y otra vez cuando el dueño la cambia).
export function useColeccion(nombre) {
  const [items, setItems] = useState(null); // null = cargando
  const [error, setError] = useState(null);
  const vuelta = useCambios(nombre);

  useEffect(() => {
    if (!nombre) { // null = no leer nada (por ejemplo, si no es el dueño)
      setItems([]);
      return;
    }
    let vigente = true;
    getDocs(query(collection(db, nombre), orderBy("orden")))
      .then((foto) => {
        if (!vigente) return;
        setItems(foto.docs.map((d) => ({ id: d.id, ...d.data() })));
        setError(null);
      })
      .catch((e) => {
        if (!vigente) return;
        setError(e);
        setItems([]);
      });
    return () => { vigente = false; };
  }, [nombre, vuelta]);

  return { items, error };
}

// Lee los ajustes de la página (barra de aviso, foto de portada, preguntas).
export function useAjustes() {
  const [ajustes, setAjustes] = useState({});
  const vuelta = useCambios("ajustes");
  useEffect(() => {
    let vigente = true;
    getDoc(doc(db, "ajustes", "general"))
      .then((foto) => vigente && setAjustes(foto.exists() ? foto.data() : {}))
      .catch(() => vigente && setAjustes({}));
    return () => { vigente = false; };
  }, [vuelta]);
  return ajustes;
}

export async function guardarAjustes(cambios) {
  await setDoc(doc(db, "ajustes", "general"), cambios, { merge: true });
  avisarCambio("ajustes");
}

export async function agregar(coleccion, datos) {
  const nuevo = await addDoc(collection(db, coleccion), { ...datos, orden: Date.now() });
  avisarCambio(coleccion);
  return nuevo;
}

export async function editar(coleccion, id, datos) {
  await updateDoc(doc(db, coleccion, id), datos);
  avisarCambio(coleccion);
}

export async function borrar(coleccion, id) {
  await deleteDoc(doc(db, coleccion, id));
  avisarCambio(coleccion);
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
  return lote.commit().then(() => avisarCambio("plantas"));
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
