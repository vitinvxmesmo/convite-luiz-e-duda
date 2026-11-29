import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const sourceDir = "public/images/presentes";
const outputDir = "public/images/presentes-tratadas";
fs.mkdirSync(outputDir, { recursive: true });

const files = fs.readdirSync(sourceDir).filter((name) => /^\d+\.jpg$/.test(name)).sort();

for (const file of files) {
  const source = path.join(sourceDir, file);
  const metadata = await sharp(source).metadata();
  const width = metadata.width ?? 0;
  const height = metadata.height ?? 0;
  let crop;

  if (width < 400) {
    crop = { left: 0, top: 0, width, height: Math.round(height * 0.55) };
  } else if (width >= 900) {
    crop = {
      left: 0,
      top: 0,
      width: Math.round(width * (height < 400 ? 0.42 : 0.58)),
      height: Math.round(height * (height < 400 ? 0.88 : 1)),
    };
  } else {
    crop = { left: 0, top: 0, width: Math.round(width * 0.48), height };
  }

  await sharp(source)
    .extract(crop)
    .resize({ width: 800, height: 600, fit: "contain", background: "#f8f5ee" })
    .webp({ quality: 86 })
    .toFile(path.join(outputDir, file.replace(".jpg", ".webp")));
}

const cellWidth = 220;
const cellHeight = 180;
const columns = 4;
const rows = Math.ceil(files.length / columns);
const composites = [];

for (let index = 0; index < files.length; index += 1) {
  const file = files[index].replace(".jpg", ".webp");
  const image = await sharp(path.join(outputDir, file))
    .resize(210, 150, { fit: "contain", background: "#f8f5ee" })
    .png()
    .toBuffer();
  const svg = Buffer.from(`<svg width="220" height="180"><rect width="220" height="180" fill="#f8f5ee"/><image href="data:image/png;base64,${image.toString("base64")}" x="5" y="5" width="210" height="150"/><text x="10" y="172" font-size="14" fill="#171612">${file}</text></svg>`);
  composites.push({ input: svg, left: (index % columns) * cellWidth, top: Math.floor(index / columns) * cellHeight });
}

await sharp({
  create: { width: columns * cellWidth, height: rows * cellHeight, channels: 4, background: "#f8f5ee" },
}).composite(composites).png().toFile("public/images/presentes-tratadas-preview.png");

console.log(`Processed ${files.length} images into ${outputDir}`);
