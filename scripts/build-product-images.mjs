// Optimised logos, screenshots and share images for the product pages (src/data/products.ts).
// Originals live in assets-original/products/ and are never modified:
//   <slug>-logo.png            official logo, square
//   <slug>-og.png              official 1200x630 share artwork
//   <slug>-<name>.<ext>        wide screenshot (16:10)
//   <slug>-<name>-phone.<ext>  optional tall version (13:20), shown on phones
// Run with:  npm run images
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const from = (f) => path.join(root, "assets-original", "products", f);
const to = (f) => path.join(root, "public", "images", "products", f);
await mkdir(to(""), { recursive: true });

const files = (await readdir(from(""))).sort();
const logos = [];
for (const file of files) {
  const name = path.parse(file).name;
  if (name.endsWith("-logo")) {
    // trimmed, then centred on a square, so every logo has the same visual size
    const mark = await sharp(from(file)).trim().toBuffer({ resolveWithObject: true });
    const opaque = (await sharp(from(file)).stats()).isOpaque;
    const background = opaque ? "#ffffff" : { r: 255, g: 255, b: 255, alpha: 0 };
    const side = Math.max(mark.info.width, mark.info.height);
    const square = await sharp(mark.data).resize(side, side, { fit: "contain", background }).png().toBuffer();
    logos.push(square);
    for (const size of [128, 256]) await sharp(square).resize(size, size).webp({ quality: 90, alphaQuality: 100 }).toFile(to(`${name}-${size}.webp`));
  } else if (name.endsWith("-og")) {
    await sharp(from(file)).resize(1200, 630).flatten({ background: "#ffffff" }).jpeg({ quality: 88, mozjpeg: true }).toFile(to(`${name}.jpg`));
  } else if (name.endsWith("-phone")) {
    await sharp(from(file)).resize(780, 1200).webp({ quality: 80, effort: 5 }).toFile(to(`${name}.webp`));
  } else {
    for (const width of [800, 1600]) await sharp(from(file)).resize(width, width * 0.625).webp({ quality: 80, effort: 5 }).toFile(to(`${name}-${width}.webp`));
  }
}

// share image of the directory: the official logos side by side
const size = 260, gap = 90;
const left = Math.round((1200 - logos.length * size - (logos.length - 1) * gap) / 2);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } })
  .composite(await Promise.all(logos.map(async (logo, i) => ({ input: await sharp(logo).resize(size, size).png().toBuffer(), left: left + i * (size + gap), top: (630 - size) / 2 }))))
  .jpeg({ quality: 88, mozjpeg: true }).toFile(to("sinc-products-og.jpg"));
console.log(`product images done (${files.length} originals)`);
