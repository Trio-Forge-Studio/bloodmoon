// The landing page's moon: the painting, as scripts/moon.mjs cut it into src/assets/brand/moon/.
// To change it, run that script on the new painting; nothing here needs to change.
import shape from "../assets/brand/moon/moon.json";

const files = import.meta.glob<ImageMetadata>("../assets/brand/moon/moon-*.{avif,webp}", { eager: true, import: "default" });

function srcset(format: "avif" | "webp"): { srcset: string; largest: ImageMetadata } {
	const found = Object.entries(files)
		.filter(([path]) => path.endsWith(`.${format}`))
		.map(([, image]) => image)
		.sort((a, b) => a.width - b.width);
	if (!found.length) throw new Error(`src/assets/brand/moon has no ${format} moon: run npm run moon`);
	return { srcset: found.map((i) => `${i.src} ${i.width}w`).join(", "), largest: found[found.length - 1] };
}

const avif = srcset("avif");
const webp = srcset("webp");

export const moon = {
	avif: avif.srcset,
	webp: webp.srcset,
	/** For browsers without srcset, and the size the layout reserves. */
	fallback: webp.largest.src,
	width: shape.width,
	height: shape.height,
	/** Where the falling drop starts, as a fraction of the height; null when it does not fall apart. */
	drop: shape.drop as number | null,
};
