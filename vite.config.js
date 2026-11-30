import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "base" es la carpeta donde vive la página en GitHub Pages:
// https://ricardoperez1-netizen.github.io/garden-oaxaca/
export default defineConfig({
  plugins: [react()],
  base: "/garden-oaxaca/",
});
