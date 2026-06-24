import sharp from "sharp";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const svg = readFileSync(join(here, "og-source.svg"));
const out = join(here, "..", "public", "og-image.png");

// Supersample (density) then resize down for crisp text at 1200x630.
await sharp(svg, { density: 200 })
  .resize(1200, 630, { fit: "fill" })
  .png({ quality: 95 })
  .toFile(out);

console.log("OG image written:", out);
