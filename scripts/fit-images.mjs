// After `astro build`: every image the site serves must stay under 200 KB (rulebook 63).
// Photo.astro already picks a quality per width, so this usually finds nothing. If a very detailed photo
// still comes out too large, this re-encodes only that file, one quality step at a time, until it fits,
// and says which files it changed. Run by `npm run build`.
//
// First it removes the full-size originals. Astro publishes every imported photo's original because the site has
// a server route (the enquiry form) that might use it; ours does not, and pages only use the resized files.
// An original that any built page, style or script does mention is kept.
import { readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const LIMIT = 200 * 1024;
const TARGET = 195 * 1024;
// Each host's build puts the served files in its own folder; Node builds use dist/client.
const served = process.env.VERCEL
  ? "../.vercel/output/static/"
  : process.env.WORKERS_CI || process.env.DEPLOY_TARGET === "cloudflare"
    ? "../.cloudflare/output/v1/workers/default/assets/"
    : "../dist/client/";
const root = fileURLToPath(new URL(served, import.meta.url));

async function* files(dir, type = /\.(avif|webp|jpe?g|png)$/i) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path, type);
    else if (type.test(entry.name)) yield path;
  }
}

const encode = (input, ext, quality) => {
  const img = sharp(input);
  if (ext === "avif") return img.avif({ quality }).toBuffer();
  if (ext === "webp") return img.webp({ quality }).toBuffer();
  if (ext === "png") return img.png({ palette: true, quality, compressionLevel: 9, effort: 10 }).toBuffer();
  return img.jpeg({ quality, mozjpeg: true }).toBuffer();
};

// Originals are named <file>.<hash>.<ext>, after their file in src/assets; resized copies end in _<hash>.
const originals = new Set();
for await (const path of files(fileURLToPath(new URL("../src/assets/", import.meta.url)))) {
  originals.add(path.split(/[\\/]/).pop());
}
let text = "";
for await (const path of files(root, /\.(html|css|js|json|xml|txt|webmanifest)$/i)) text += await readFile(path, "utf8");
let removed = 0;
for await (const path of files(join(root, "_astro"))) {
  const name = path.split(/[\\/]/).pop();
  const source = name.replace(/\.[\w-]{8}(\.\w+)$/, "$1");
  if (source === name || !originals.has(source) || text.includes(name)) continue;
  await unlink(path);
  removed++;
}
console.log(`fit-images: ${removed} unused full-size original(s) removed.`);

let changed = 0;
let failed = 0;
for await (const path of files(root)) {
  const { size } = await stat(path);
  if (size <= LIMIT) continue;
  const ext = path.split(".").pop().toLowerCase().replace("jpeg", "jpg");
  const input = await readFile(path);
  let out;
  for (let q = ext === "png" ? 90 : 48; q >= 30; q -= 4) {
    out = await encode(input, ext, q);
    if (out.length <= TARGET) break;
  }
  const name = path.split(/[\\/]/).pop();
  if (out && out.length <= LIMIT) {
    await writeFile(path, out);
    changed++;
    console.log(`fit-images: ${name} ${Math.round(size / 1024)} KB -> ${Math.round(out.length / 1024)} KB`);
  } else {
    failed++;
    console.error(`fit-images: ${name} is still over 200 KB`);
  }
}
console.log(`fit-images: ${changed ? `${changed} file(s) recompressed` : "every image is under 200 KB"}.`);
if (failed) process.exit(1);
