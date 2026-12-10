// Junta capturas/<banco>/pasos.json + imágenes en capturas/capturas.js (window.CAPTURAS),
// para que la app las muestre sin depender de archivos sueltos (también dentro del .exe).
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const root = new URL("../capturas/", import.meta.url).pathname;
const mime = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };

export function leerCapturas() {
  const out = {};
  for (const d of readdirSync(root).sort()) {
    const dir = join(root, d);
    if (!statSync(dir).isDirectory() || !existsSync(join(dir, "pasos.json"))) continue;
    const cfg = JSON.parse(readFileSync(join(dir, "pasos.json"), "utf8"));
    cfg.pasos = cfg.pasos.map((p) => {
      const tipo = mime[extname(p.imagen).toLowerCase()];
      if (!tipo) throw new Error(`${d}/${p.imagen}: formato no admitido`);
      const b64 = readFileSync(join(dir, p.imagen)).toString("base64");
      return { ...p, img: `data:${tipo};base64,${b64}` };
    });
    out[cfg.banco] = cfg;
  }
  return out;
}

export const generar = () =>
  "// Generado por tools/capturas.mjs: no editar a mano.\nwindow.CAPTURAS = " + JSON.stringify(leerCapturas()) + ";\n";

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync(join(root, "capturas.js"), generar());
  console.log("capturas/capturas.js actualizado:", Object.keys(leerCapturas()).join(", ") || "(sin capturas)");
}
