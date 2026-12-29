// Makes the site's social preview, public/social-preview.png, on the site's near-black night:
//
//   npm run social
//
// It takes the brand's social preview (docs/brand/social-preview.png, 1280 by 640) and keeps its
// layout, but draws it again without the plum: the painted moon from src/assets/brand/moon/
// (made by `npm run moon` from docs/brand/source/logo.png, untouched), the name from the outlines of
// docs/brand/lockup-dark.svg, and the line under it lifted from the brand file by taking its flat
// plum away. brand/ is not changed.
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const W = 1280, H = 640;
const night = { r: 0x0b, g: 0x09, b: 0x09 };
const blood = "#c92b2b";
const ink = "#f3ece6";
const muted = { r: 0xa6, g: 0x9d, b: 0x9a };

// Where things stand in the brand file.
const moonBox = { left: 152, top: 108, height: 432 };
const nameBox = { left: 647, top: 249, width: 548 };
const lineBox = { left: 640, top: 362, width: 528, height: 52 };
const plum = [0x15, 0x0a, 0x1c];

// The moon, already cropped to the painting.
const moon = await sharp(at("../src/assets/brand/moon/moon-1040.webp")).resize({ height: moonBox.height }).png().toBuffer();
const moonWidth = (await sharp(moon).metadata()).width;

// A faint red light behind it, as on the landing page.
const cx = moonBox.left + moonWidth * 0.42, cy = moonBox.top + moonBox.height * 0.36, r = moonBox.height * 0.62;
const glow = Buffer.from(
	`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g"><stop offset="0" stop-color="${blood}" stop-opacity="0.13"/><stop offset="1" stop-color="${blood}" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#g)"/></svg>`,
);

// The name: the last path of the dark lockup, which is the word in outlines.
const lockup = await readFile(at("../../../docs/brand/lockup-dark.svg"), "utf8");
const viewBox = /viewBox="([^"]+)"/.exec(lockup)[1];
const paths = [...lockup.matchAll(/<path fill="([^"]+)" d="([^"]+)"/g)];
const word = paths.at(-1)[2];
const name = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="2400"><path fill="${ink}" d="${word}"/></svg>`))
	.trim({ threshold: 0 })
	.resize({ width: nameBox.width })
	.png()
	.toBuffer();

// The line under it: how far each pixel is from the plum is how much of the text covers it.
const { data, info } = await sharp(at("../../../docs/brand/social-preview.png"))
	.extract(lineBox)
	.removeAlpha()
	.raw()
	.toBuffer({ resolveWithObject: true });
const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const back = luma(...plum);
let top = 0;
for (let i = 0; i < data.length; i += 3) top = Math.max(top, luma(data[i], data[i + 1], data[i + 2]));
const line = Buffer.alloc(info.width * info.height * 4);
for (let p = 0; p < info.width * info.height; p++) {
	const a = Math.max(0, Math.min(1, (luma(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]) - back) / (top - back)));
	line.set([muted.r, muted.g, muted.b, Math.round(a * 255)], p * 4);
}
const lineImage = await sharp(line, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();

await sharp({ create: { width: W, height: H, channels: 3, background: night } })
	.composite([
		{ input: glow, left: 0, top: 0 },
		{ input: moon, left: moonBox.left, top: moonBox.top },
		{ input: name, left: nameBox.left, top: nameBox.top },
		{ input: lineImage, left: lineBox.left, top: lineBox.top },
	])
	.png({ compressionLevel: 9 })
	.toFile(at("../public/social-preview.png"));
console.log("public/social-preview.png");
