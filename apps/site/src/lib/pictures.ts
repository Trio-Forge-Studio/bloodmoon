// Pictures made while the site is built, on its night and with the painted moon as it is: the social picture of
// each page of the documentation, after public/social-preview.png (scripts/social.mjs), and the icons of the
// web manifest. The letters are drawn as outlines from the site's own fonts, so that they are the same on every machine.
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import sharp from "sharp";
import { pictureSize } from "./meta";
import { readRepo } from "./golden";

const night = "#0b0909";
const ink = "#f3ece6";
const muted = "#a69d9a";
const { width: W, height: H } = pictureSize;

const site = process.cwd();
const font = (file: string) => {
	const bytes = fs.readFileSync(path.join(site, "node_modules/@fontsource", file));
	return opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
};
const jost = font("jost/files/jost-latin-500-normal.woff");
const inter = font("inter/files/inter-latin-400-normal.woff");
const painting = path.join(site, "src/assets/brand/moon/moon-1040.webp");

/** `text` in lines of at most `width`. */
function wrap(text: string, size: number, width: number): string[] {
	const lines: string[] = [];
	for (const word of text.split(" ")) {
		const longer = lines.length ? `${lines.at(-1)} ${word}` : word;
		if (lines.length && jost.getAdvanceWidth(longer, size) <= width) lines[lines.length - 1] = longer;
		else lines.push(word);
	}
	return lines;
}

/** The night with the moon, as on public/social-preview.png. */
const sky = (async () => {
	const box = { left: 152, top: 108, height: 432 };
	const moon = await sharp(painting).resize({ height: box.height }).png().toBuffer({ resolveWithObject: true });
	const cx = box.left + moon.info.width * 0.42;
	const cy = box.top + box.height * 0.36;
	const glow = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g"><stop offset="0" stop-color="#c92b2b" stop-opacity="0.13"/><stop offset="1" stop-color="#c92b2b" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${box.height * 0.62}" fill="url(#g)"/></svg>`;
	return sharp({ create: { width: W, height: H, channels: 3, background: night } })
		.composite([{ input: Buffer.from(glow) }, { input: moon.data, left: box.left, top: box.top }])
		.png()
		.toBuffer();
})();

/** The social picture of a page: the part of the documentation, its title, and the name. */
export async function social(part: string, title: string): Promise<Buffer> {
	const left = 647;
	const width = 560;
	const fits = (most: number) =>
		[76, 66, 58, 50].find((s) => {
			const lines = wrap(title, s, width);
			return lines.length <= most && lines.every((l) => jost.getAdvanceWidth(l, s) <= width);
		});
	const size = fits(2) ?? fits(3);
	if (!size) throw new Error(`"${title}" is too long for its social picture`);
	// As narrow as the same number of lines allows, so that they are about as long as each other.
	let narrow = width;
	const count = wrap(title, size, width).length;
	while (narrow > 200 && wrap(title, size, narrow - 10).length === count) narrow -= 10;
	const lines = wrap(title, size, narrow);
	const step = size * 1.1;
	// The three pieces stand together, in the middle of the height.
	const top = (H - (30 + 34 + lines.length * step + 44 + 40)) / 2;
	const first = top + 30 + 34 + size * 0.78;
	const word = [...readRepo("docs/brand/lockup-dark.svg").matchAll(/<path fill="([^"]+)" d="([^"]+)"/g)].at(-1)![2];
	const box = /viewBox="([^"]+)"/.exec(readRepo("docs/brand/lockup-dark.svg"))![1];
	const name = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="2400"><path fill="${muted}" d="${word}"/></svg>`))
		.trim({ threshold: 0 })
		.resize({ width: 190 })
		.png()
		.toBuffer();
	const text = [
		inter.getPath(part, left, top + 26, 28).toSVG(2).replace("<path", `<path fill="${muted}"`),
		...lines.map((l, i) => jost.getPath(l, left, first + i * step, size).toSVG(2).replace("<path", `<path fill="${ink}"`)),
	].join("");
	return sharp(await sky)
		.composite([
			{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${text}</svg>`) },
			{ input: name, left, top: Math.round(first + (lines.length - 1) * step + size * 0.22 + 44) },
		])
		.png({ compressionLevel: 9, palette: true, quality: 90 })
		.toBuffer();
}

/** An icon of the web manifest. The moon keeps to the middle, so that a system may cut the edges round. */
export async function icon(size: number): Promise<Buffer> {
	const moon = await sharp(painting).resize({ height: Math.round(size * 0.62) }).png().toBuffer();
	return sharp({ create: { width: size, height: size, channels: 3, background: night } })
		.composite([{ input: moon, gravity: "centre" }])
		.png({ compressionLevel: 9 })
		.toBuffer();
}
