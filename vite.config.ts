// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";


import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { createHash } from "node:crypto";
import { inflateRawSync } from "node:zlib";

// Materialize the 22 source archives before Vite scans its public directory.
// Original images are copied byte for byte; the thumbnails are separate files.
function prepareMapAssets() {
  const root = process.cwd();
  const allowed = /^(public\/mapas\/catalog\.json|public\/mapas\/assets\/(a1|a2|b1|b2|c1|c2|expressoes|pronuncia|frases|exercicios|viagem|90dias)\/\d{3}(?:-thumb\.webp|\.jpg|\.png))$/;
  const seen = new Set<string>();
  for (let n = 1; n <= 22; n++) {
    const name = "mdi-mapas-" + String(n).padStart(2, "0") + ".zip";
    const zip = readFileSync(resolve(root, name));
    let eocd = zip.length - 22;
    while (eocd >= Math.max(0, zip.length - 65557) && zip.readUInt32LE(eocd) !== 0x06054b50) eocd--;
    if (eocd < 0 || zip.readUInt32LE(eocd) !== 0x06054b50) throw new Error("ZIP inválido: " + name);
    const count = zip.readUInt16LE(eocd + 10);
    let p = zip.readUInt32LE(eocd + 16);
    for (let i = 0; i < count; i++) {
      if (zip.readUInt32LE(p) !== 0x02014b50) throw new Error("Diretório ZIP inválido: " + name);
      const flags = zip.readUInt16LE(p + 8);
      const method = zip.readUInt16LE(p + 10);
      const packed = zip.readUInt32LE(p + 20);
      const size = zip.readUInt32LE(p + 24);
      const fn = zip.readUInt16LE(p + 28);
      const extra = zip.readUInt16LE(p + 30);
      const comment = zip.readUInt16LE(p + 32);
      const off = zip.readUInt32LE(p + 42);
      const path = zip.subarray(p + 46, p + 46 + fn).toString("utf8");
      p += 46 + fn + extra + comment;
      if (!allowed.test(path) || seen.has(path) || (flags & 1) || size > 25_000_000) throw new Error("Entrada ZIP não permitida: " + path);
      if (zip.readUInt32LE(off) !== 0x04034b50) throw new Error("Cabeçalho ZIP inválido: " + path);
      const dataStart = off + 30 + zip.readUInt16LE(off + 26) + zip.readUInt16LE(off + 28);
      const raw = zip.subarray(dataStart, dataStart + packed);
      const bytes = method === 0 ? raw : method === 8 ? inflateRawSync(raw, { maxOutputLength: 25_000_000 }) : null;
      if (!bytes || bytes.length !== size) throw new Error("Tamanho inválido: " + path);
      const target = resolve(root, path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, bytes);
      seen.add(path);
    }
  }
  const catalog = JSON.parse(readFileSync(resolve(root, "public/mapas/catalog.json"), "utf8")) as Array<{ id: string; pages: Array<{ image: string; thumb: string; sha256: string; originalBytes: number }> }>;
  let total = 0;
  for (const group of catalog) for (const page of group.pages) {
    const image = "public/mapas/" + page.image;
    const thumb = "public/mapas/" + page.thumb;
    if (!seen.has(image) || !seen.has(thumb) || !existsSync(resolve(root, thumb)) || statSync(resolve(root, thumb)).size === 0) throw new Error("Mapa incompleto: " + image);
    const bytes = readFileSync(resolve(root, image));
    if (bytes.length !== page.originalBytes || createHash("sha256").update(bytes).digest("hex") !== page.sha256) throw new Error("Imagem original corrompida: " + image);
    total++;
  }
  if (catalog.length !== 12 || total !== 583 || seen.size !== 1167) throw new Error("Biblioteca incompleta: " + total);
  console.info("[Mapa do Inglês] 583 imagens originais verificadas e 583 miniaturas disponíveis.");
}
prepareMapAssets();

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
