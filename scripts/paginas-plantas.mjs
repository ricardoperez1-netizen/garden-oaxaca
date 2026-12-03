// Después de "vite build": crea una página pequeña por planta en dist/p/<id>/index.html
// Sirve para que WhatsApp y Facebook muestren la FOTO y el NOMBRE de la planta
// al compartir su enlace. La persona que abre el enlace salta directo a su ficha.
// También crea dist/404.html para plantas nuevas que aún no tienen su página.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const PROYECTO = "garden-oaxaca";
const URL_PLANTAS =
  `https://firestore.googleapis.com/v1/projects/${PROYECTO}/databases/(default)/documents/plantas?pageSize=300`;

const plantilla = await readFile("dist/index.html", "utf8");
const sitio = plantilla.match(/property="og:url" content="([^"]+)"/)?.[1];
const fotoGeneral = plantilla.match(/property="og:image" content="([^"]+)"/)?.[1];

// 404.html: /p/<id>/ que todavía no existe -> la página principal con su ficha abierta.
await writeFile("dist/404.html", `<!doctype html>
<meta charset="utf-8"><title>Garden Oaxaca</title>
<script>
  var ruta = location.pathname, i = ruta.indexOf("/p/");
  var base = i >= 0 ? ruta.slice(0, i + 1) : "/${PROYECTO}/";
  var id = i >= 0 ? ruta.slice(i + 3).split("/")[0] : "";
  location.replace(base + (id ? "#planta/" + id : ""));
</script>
`);

// Firestore entrega cada campo envuelto: {stringValue: "..."} / {arrayValue: {values: [...]}}
function valor(campo) {
  if (!campo) return undefined;
  if ("stringValue" in campo) return campo.stringValue;
  if ("booleanValue" in campo) return campo.booleanValue;
  if ("arrayValue" in campo) return (campo.arrayValue.values || []).map(valor);
  return undefined;
}

function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function fotoParaVistaPrevia(planta) {
  const transformar = "c_fill,g_auto,w_1200,h_630/f_jpg,q_auto";
  const foto = planta.fotos?.[0] || planta.foto;
  if (foto?.includes("/upload/")) return foto.replace("/upload/", `/upload/${transformar}/`);
  if (planta.video?.includes("/upload/")) {
    return planta.video.replace("/upload/", `/upload/${transformar},so_1/`).replace(/\.[a-z0-9]+$/i, ".jpg");
  }
  return fotoGeneral;
}

function precioCorto(precio) {
  const p = String(precio ?? "").trim();
  if (!p) return "";
  return /^\d+$/.test(p) ? `$${Number(p).toLocaleString("es-MX")} MXN` : p;
}

let plantas = [];
try {
  const respuesta = await fetch(URL_PLANTAS);
  if (!respuesta.ok) throw new Error(`Firestore respondió ${respuesta.status}`);
  const datos = await respuesta.json();
  plantas = (datos.documents || []).map((d) => {
    const p = { id: d.name.split("/").pop() };
    for (const [clave, campo] of Object.entries(d.fields || {})) p[clave] = valor(campo);
    return p;
  });
} catch (e) {
  // Sin internet no pasa nada grave: los enlaces siguen funcionando gracias a 404.html
  console.warn("⚠️  No se pudieron leer las plantas:", e.message);
}

for (const planta of plantas) {
  const id = encodeURIComponent(planta.id);
  const titulo = `${planta.nombre || "Planta"} · Garden Oaxaca`;
  const partes = [
    precioCorto(planta.precio),
    planta.disponible === false ? "Agotada por ahora" : "Disponible",
    planta.descripcion,
  ].filter(Boolean);
  const descripcion = partes.join(" · ").slice(0, 200);
  const destino = `../../#planta/${id}`;

  await mkdir(`dist/p/${planta.id}`, { recursive: true });
  await writeFile(`dist/p/${planta.id}/index.html`, `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapar(titulo)}</title>
  <meta name="description" content="${escapar(descripcion)}">
  <meta property="og:type" content="product">
  <meta property="og:site_name" content="Garden Oaxaca">
  <meta property="og:title" content="${escapar(titulo)}">
  <meta property="og:description" content="${escapar(descripcion)}">
  <meta property="og:image" content="${escapar(fotoParaVistaPrevia(planta))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  ${sitio ? `<meta property="og:url" content="${escapar(`${sitio}p/${id}/`)}">` : ""}
  <meta property="og:locale" content="es_MX">
  <meta name="twitter:card" content="summary_large_image">
  <meta http-equiv="refresh" content="0; url=${destino}">
  <script>location.replace("${destino}");</script>
</head>
<body><a href="${destino}">Ver ${escapar(planta.nombre)} en Garden Oaxaca</a></body>
</html>
`);
}

console.log(`✅ Páginas para compartir: ${plantas.length} planta(s) + 404.html`);
