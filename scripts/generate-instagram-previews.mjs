import { createHash } from "node:crypto";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDirectory = path.join(root, "public");
const imageDirectory = path.join(publicDirectory, "images/instagram-portfolio");
const outputDirectory = path.join(imageDirectory, "variants");
const manifest = {};

await mkdir(outputDirectory, { recursive: true });
for (const name of (await readdir(imageDirectory)).filter(name => name.endsWith("-profile.webp")).sort()) {
  const source = path.join(imageDirectory, name);
  const { width: originalWidth } = await sharp(source).metadata();
  const variants = [];

  for (const width of [480, 640]) {
    if (width >= originalWidth) continue;
    const data = await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 88, smartSubsample: true, effort: 5 })
      .toBuffer();
    const fingerprint = createHash("sha256").update(data).digest("hex").slice(0, 10);
    const filename = `${path.parse(name).name}-${width}.${fingerprint}.webp`;
    await writeFile(path.join(outputDirectory, filename), data);
    variants.push({ src: `/images/instagram-portfolio/variants/${filename}`, width });
  }

  manifest[`/images/instagram-portfolio/${name}`] = variants;
}

await writeFile(path.join(root, "src/content/instagram-preview-variants.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Generated responsive previews for ${Object.keys(manifest).length} Instagram profiles.`);
