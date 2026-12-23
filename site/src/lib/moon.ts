// The landing page's moon is one file, src/assets/brand/moon with any of these extensions.
// To change it, put the new one there and delete the old: the page takes its size and shape
// from the file. A picture should be about 1040 pixels wide, twice the size it is shown at.
const pictures = import.meta.glob<ImageMetadata>("../assets/brand/moon.{webp,avif,png}", {
	eager: true,
	import: "default",
});
const drawings = import.meta.glob<string>("../assets/brand/moon.svg", { eager: true, query: "?url", import: "default" });
const drawingText = import.meta.glob<string>("../assets/brand/moon.svg", { eager: true, query: "?raw", import: "default" });

export interface Moon {
	src: string;
	width: number;
	height: number;
}

/** The width the hero gives the moon, in CSS pixels. */
const shownWidth = 520;

function find(): Moon {
	const found = [...Object.keys(pictures), ...Object.keys(drawings)];
	if (found.length !== 1) {
		throw new Error(`src/assets/brand needs exactly one moon file (svg, webp, avif or png); it has ${found.length}: ${found.join(", ")}`);
	}
	const [picture] = Object.values(pictures);
	if (picture) return { src: picture.src, width: shownWidth, height: Math.round((shownWidth * picture.height) / picture.width) };

	const [path] = Object.keys(drawings);
	const box = /viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/.exec(drawingText[path]);
	if (!box) throw new Error(`${path} has no viewBox, so its shape is not known`);
	return { src: drawings[path], width: shownWidth, height: Math.round((shownWidth * Number(box[2])) / Number(box[1])) };
}

export const moon = find();
