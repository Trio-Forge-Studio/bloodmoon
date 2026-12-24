// Makes the landing page's moon from the painting, without retouching it:
//
//   npm run moon -- ../brand/source/logo.png
//
// It crops the transparent margin, writes AVIF and WebP at the widths below into
// src/assets/brand/moon/, and moon.json with the size of the crop and where the falling drop
// starts: the middle of the last band of empty rows, as a fraction of the height (null if there
// is none). The page splits the picture there to let the drop fall. It also writes the grain of
// the night sky, a tile of dots in the night's lighter tone.
import sharp from "sharp";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const widths = [400, 640, 832, 1040];
const out = fileURLToPath(new URL("../src/assets/brand/moon/", import.meta.url));
const source = process.argv[2];
if (!source) {
	console.error("usage: npm run moon -- PATH/TO/logo.png");
	process.exit(2);
}

const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
let left = W, top = H, right = -1, bottom = -1;
const filled = new Uint32Array(H);
for (let y = 0; y < H; y++) {
	for (let x = 0; x < W; x++) {
		if (data[(y * W + x) * 4 + 3] === 0) continue;
		filled[y]++;
		if (x < left) left = x;
		if (x > right) right = x;
		if (y < top) top = y;
		if (y > bottom) bottom = y;
	}
}
if (right < 0) throw new Error(`${source} is fully transparent`);
const crop = { left, top, width: right - left + 1, height: bottom - top + 1 };

// The last run of empty rows inside the crop separates the falling drop from the rest.
let drop = null;
for (let y = bottom, end = -1; y >= top; y--) {
	if (filled[y] === 0 && end < 0) end = y;
	if (filled[y] !== 0 && end >= 0) {
		drop = Number(((y + 1 + end) / 2 - top) / crop.height).toFixed(4);
		break;
	}
}

await mkdir(out, { recursive: true });
for (const f of await readdir(out)) await rm(out + f);
const cropped = sharp(source).extract(crop);
for (const w of widths.filter((w) => w <= crop.width)) {
	const resized = cropped.clone().resize({ width: w });
	await resized.clone().avif({ quality: 62, effort: 7 }).toFile(`${out}moon-${w}.avif`);
	await resized.clone().webp({ quality: 82, effort: 6 }).toFile(`${out}moon-${w}.webp`);
}
await writeFile(
	`${out}moon.json`,
	JSON.stringify({ source: source.replace(/^.*?brand\//, "brand/"), width: crop.width, height: crop.height, drop: drop && Number(drop) }, null, "\t") + "\n",
);

// The grain: sparse dots a step above the near-black night, warm and without violet, from a
// fixed seed so that a rerun gives the same file. Faint, so that it does not grey the black.
const tile = 192;
const grain = Buffer.alloc(tile * tile * 4);
let seed = 0x9e3779b9;
const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
for (let i = 0; i < tile * tile; i++) {
	if (random() > 0.16) continue;
	grain.set([0x1e, 0x17, 0x16, Math.round(60 + random() * 110)], i * 4);
}
await sharp(grain, { raw: { width: tile, height: tile, channels: 4 } }).png({ palette: true, colors: 16 }).toFile(`${out}grain.png`);

for (const f of (await readdir(out)).sort()) console.log(f);
