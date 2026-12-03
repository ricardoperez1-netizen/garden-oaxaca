// Fotos y videos de las plantas: se suben a Cloudinary y en Firestore solo guardamos su dirección.
// Los "presets" son de tipo Unsigned: permiten subir desde la página sin poner
// ninguna clave secreta aquí. (La API Secret NUNCA va en este código.)
export const CLOUD_NAME = "vdbsf40b";
const PRESET_FOTO = "garden-oaxaca";        // achica las fotos a 1600 px al subirlas
const PRESET_VIDEO = "garden-oaxaca-video"; // guarda el video tal cual; se optimiza al mostrarlo

const MB = 1024 * 1024;

// Sube un archivo y va avisando el avance (0 a 100) con alAvanzar.
function subir(archivo, tipo, preset, alAvanzar) {
  return new Promise((resolver, fallar) => {
    const datos = new FormData();
    datos.append("file", archivo);
    datos.append("upload_preset", preset);

    const peticion = new XMLHttpRequest();
    peticion.open("POST", `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${tipo}/upload`);
    peticion.upload.onprogress = (e) => {
      if (e.lengthComputable && alAvanzar) alAvanzar(Math.round((e.loaded / e.total) * 100));
    };
    peticion.onload = () => {
      let resultado = {};
      try { resultado = JSON.parse(peticion.responseText); } catch { /* respuesta vacía */ }
      if (peticion.status >= 200 && peticion.status < 300) resolver(resultado.secure_url);
      else fallar(new Error(resultado.error?.message || "No se pudo subir el archivo."));
    };
    peticion.onerror = () => fallar(new Error("Sin conexión. Revisa tu internet e inténtalo otra vez."));
    peticion.send(datos);
  });
}

export function subirFoto(archivo, alAvanzar) {
  if (!archivo.type.startsWith("image/")) {
    return Promise.reject(new Error("El archivo debe ser una imagen (JPG, PNG o WebP)."));
  }
  if (archivo.size > 10 * MB) {
    return Promise.reject(new Error("La foto pesa más de 10 MB. Prueba con una más ligera."));
  }
  return subir(archivo, "image", PRESET_FOTO, alAvanzar);
}

export function subirVideo(archivo, alAvanzar) {
  if (!archivo.type.startsWith("video/")) {
    return Promise.reject(new Error("El archivo debe ser un video (MP4, MOV o WebM)."));
  }
  if (archivo.size > 100 * MB) {
    return Promise.reject(new Error("El video pesa más de 100 MB. Usa un clip más corto (15 a 40 segundos)."));
  }
  return subir(archivo, "video", PRESET_VIDEO, alAvanzar);
}

// Pide a Cloudinary una versión recortada y ligera de la foto, ideal para la tarjeta.
export function fotoParaTarjeta(url, ancho = 600) {
  if (!url || !url.includes("/upload/")) return url;
  const alto = Math.round(ancho * 0.75);
  return url.replace("/upload/", `/upload/c_fill,g_auto,w_${ancho},h_${alto}/f_auto,q_auto/`);
}

// Versión del video para celular: máximo 720 px de ancho, calidad automática, en MP4
// (el formato que reproducen todos los navegadores, también iPhone).
export function videoParaTarjeta(url) {
  if (!url || !url.includes("/upload/")) return url;
  return url
    .replace("/upload/", "/upload/c_limit,w_720/q_auto/")
    .replace(/\.[a-z0-9]+$/i, ".mp4");
}

// Imagen de portada del video: Cloudinary saca un cuadro del propio video.
export function portadaDeVideo(url, ancho = 600) {
  if (!url || !url.includes("/upload/")) return undefined;
  const alto = Math.round(ancho * 0.75);
  return url
    .replace("/upload/", `/upload/c_fill,g_auto,w_${ancho},h_${alto}/so_1/`)
    .replace(/\.[a-z0-9]+$/i, ".jpg");
}
