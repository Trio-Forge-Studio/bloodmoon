// node tests/reference/rojo/database.mjs
// Writes `packages/rojo/src/place/classes.blood` from the database of rbx-dom: every class of Roblox with its
// properties and their default values, and every enum. `packages/rojo/src/place/database.blood` reads it.
import fs from "node:fs";
import { decode } from "./msgpack.mjs";
import { RBX_DOM } from "./pin.mjs";

const here = import.meta.dirname;
const [version, classes, enums] = decode(fs.readFileSync(`${here}/rbx-dom/rbx_reflection_database/database.msgpack`));

const byName = (x, y) => (x < y ? -1 : x > y ? 1 : 0);
const sorted = of => Object.entries(of).sort(([x], [y]) => byName(x, y));
/** What is no number in JSON, as `packages/rojo/src/place/explicit.blood` writes it. */
const endless = x => (Number.isNaN(x) ? "nan" : x > 0 ? "1e999" : "-1e999");
/** The shortest decimal that is the same number in 32 bits. */
const f32 = x => {
	if (!Number.isFinite(x)) return endless(x);
	if (Object.is(x, -0)) return "-0";
	for (let digits = 1; digits <= 9; digits++) if (Math.fround(Number(x.toPrecision(digits))) === x) return String(Number(x.toPrecision(digits)));
	throw new Error(`${x} has more than 32 bits`);
};
const list = items => `[${items.join(",")}]`;
const vector = v => list(v.map(f32));
const base64 = bytes => JSON.stringify(Buffer.from(bytes).toString("base64"));
const cframe = ([position, orientation]) => `{"position":${vector(position)},"orientation":${list(orientation.map(vector))}}`;
const bits = names => n => JSON.stringify(names.filter((_, i) => n & (1 << i)));
/** Each kind of value, as a project file names it in full. */
const WRITE = {
	AssetContentMap: v => {
		if (v[0] !== null || Object.keys(v[1]).length > 0) throw new Error("an AssetContentMap that is not empty");
		return `{"entries":{}}`;
	},
	Attributes: v => `{${sorted(v).map(([name, x]) => `${JSON.stringify(name)}:${value(x)}`)}}`,
	Axes: bits(["X", "Y", "Z"]),
	BinaryString: base64,
	Bool: String,
	BrickColor: String,
	CFrame: cframe,
	Color3: vector,
	Color3uint8: JSON.stringify,
	ColorSequence: ([points]) => `{"keypoints":${list(points.map(([time, color]) => `{"time":${f32(time)},"color":${vector(color)}}`))}}`,
	Content: v => (v === "None" ? '"None"' : JSON.stringify(v)),
	ContentId: JSON.stringify,
	Enum: String,
	Faces: bits(["Right", "Top", "Back", "Left", "Bottom", "Front"]),
	Float32: f32,
	Float64: x => (Number.isFinite(x) ? String(x) : endless(x)),
	Font: ([family, weight, style, cachedFaceId]) => JSON.stringify({ family, weight, style, cachedFaceId }),
	Int32: String,
	Int64: String,
	MaterialColors: JSON.stringify,
	NetAssetRef: base64,
	NumberRange: vector,
	NumberSequence: ([points]) => `{"keypoints":${list(points.map(([time, v, envelope]) => `{"time":${f32(time)},"value":${f32(v)},"envelope":${f32(envelope)}}`))}}`,
	OptionalCFrame: v => (v === null ? "null" : cframe(v)),
	PhysicalProperties: v => {
		if (v !== "Default") throw new Error("PhysicalProperties that are not the default");
		return '"Default"';
	},
	Ray: ([origin, direction]) => `{"origin":${vector(origin)},"direction":${vector(direction)}}`,
	Rect: v => list(v.map(vector)),
	Ref: JSON.stringify,
	SecurityCapabilities: String,
	SharedString: base64,
	String: JSON.stringify,
	Tags: JSON.stringify,
	UDim: ([scale, offset]) => `[${f32(scale)},${offset}]`,
	UDim2: v => list(v.map(WRITE_UDIM)),
	UniqueId: v => JSON.stringify(Buffer.from(v).toString("hex")),
	Vector2: vector,
	Vector3: vector,
	Vector3int16: JSON.stringify,
};
function WRITE_UDIM([scale, offset]) {
	return `[${f32(scale)},${offset}]`;
}
function value(v) {
	const [[kind, inner]] = Object.entries(v);
	if (!WRITE[kind]) throw new Error(`no way to write a ${kind}`);
	return `{"${kind}":${WRITE[kind](inner)}}`;
}

const ACCESS = { ReadWrite: "rw", Read: "r", Write: "w", Custom: "c", None: "-" };
const how = ([[kind, [inner]]]) => {
	if (kind === "Alias") return `@${inner}`;
	if (inner === "Serializes") return "=";
	if (inner === "DoesNotSerialize") return "-";
	if (inner.SerializesAs) return `>${inner.SerializesAs}`;
	const [to, migration] = inner.Migrate;
	return `!${migration}:${[to].flat().join(",")}`;
};
const property = ([name, [, access, type, , kind]]) => {
	const [[of, inner]] = Object.entries(type);
	return [name, of === "Enum" ? `Enum.${inner}` : inner, ACCESS[access], how(Object.entries(kind))].join("\t");
};

// What nearly every class that can be created says of its own.
const seen = {};
const lines = defaults => sorted(defaults).map(([name, v]) => `${name}\t${value(v)}`);
for (const [, , , , defaults] of Object.values(classes)) for (const line of lines(defaults)) seen[line] = (seen[line] ?? 0) + 1;
const usual = Object.keys(seen).filter(line => seen[line] > 400).sort(byName);
const described = sorted(classes).map(([name, [, tags, superclass, properties, defaults]]) => {
	const values = lines(defaults);
	const isUsual = usual.every(line => values.includes(line));
	return [
		[name, superclass ?? "-", ...tags].join("\t"),
		...sorted(properties).map(property),
		"",
		...(isUsual ? ["*"] : []),
		...values.filter(line => !isUsual || !usual.includes(line)),
	].join("\n");
});
const items = sorted(enums).map(([name, [, items]]) => [name, ...Object.entries(items).sort(([x, m], [y, n]) => m - n || byName(x, y)).map(([item, n]) => `${item}\t${n}`)].join("\n"));

const quote = text => JSON.stringify(text).replaceAll("$", "$$$$");
const array = (name, says, all) => `/// ${says}\npub const ${name}: [str; ${all.length}] = [\n${all.map(text => `    ${quote(text)}`).join(",\n")}\n]\n`;
const text = `namespace place

// Written by tests/reference/rojo/database.mjs from rbx-dom ${RBX_DOM.slice(0, 7)}, which is under the MIT license:
// Copyright (c) 2018-2025 The Rojo Developers.

/// The version of Roblox that this describes.
pub const ROBLOX_VERSION: str = "${version.join(".")}"

/// The default values that a class with the line \`*\` has.
pub const USUAL_DEFAULTS: str = ${quote(usual.join("\n"))}

${array("CLASSES", "Every class, by name: its name, superclass and tags, its properties, an empty line, and the default values that are not usual. Tabs stand between the parts of a line.", described)}
${array("ENUMS", "Every enum, by name: its name, and each item with its number.", items)}`;
fs.writeFileSync(`${here}/../../../packages/rojo/src/place/classes.blood`, text);
console.log(`packages/rojo/src/place/classes.blood: ${described.length} classes, ${items.length} enums, ${text.length} bytes`);
