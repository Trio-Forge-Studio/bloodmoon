// Reads Roblox's reference: a folder of `.yaml` files for each kind of thing.
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const byName = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);

export function readReference(folder) {
	const root = path.join(folder, "content/en-us/reference/engine");
	const read = kind =>
		fs
			.readdirSync(path.join(root, kind))
			.filter(f => f.endsWith(".yaml"))
			.map(f => YAML.parse(fs.readFileSync(path.join(root, kind, f), "utf8")))
			.sort(byName);
	const colors = fs.readFileSync(path.join(root, "datatypes/BrickColor.yaml"), "utf8").matchAll(/<ColorSwatch.*\n\s*<td>([^<]+)<\/td>/g);
	return {
		/** The names in the table of the page of `BrickColor`, in its order. */
		brick_colors: [...new Set([...colors].map(([, name]) => name.trim()))],
		studio: fs.readFileSync(path.join(root, "STUDIO_VERSION"), "utf8").split("\n")[0].trim(),
		classes: read("classes"),
		enums: read("enums"),
		datatypes: read("datatypes"),
	};
}

/** The first paragraph of a description as plain text: Roblox's links to its own things become code. */
export function plain(text) {
	return (text ?? "")
		.trim()
		.split(/\n\s*\n/)[0]
		.replace(/\s+/g, " ")
		.replace(/`(?:Class|Enum|Datatype|Library|Global)\.([^`|]*)(?:\|([^`]*))?`/g, (_, name, shown) => `\`${shown ?? name}\``)
		.replace(/!\[[^\]]*\]\([^)]*\)/g, "")
		.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replaceAll("**", "")
		.replaceAll("*/", "* /")
		.trim();
}

/** The comment of a thing, on a line of its own behind `pad`; nothing when there is nothing to say. */
export function comment(pad, thing, more = "") {
	const is_old = thing.deprecation_message || thing.tags?.includes("Deprecated");
	const old = is_old ? `@deprecated ${plain(thing.deprecation_message)}`.trim() : "";
	const waits = thing.tags?.includes("Yields") ? "@yields" : "";
	const text = [plain(thing.summary), more, waits, old].filter(Boolean).join(" ");
	return text ? `${pad}/** ${text} */\n` : "";
}

/** Whether a description says what a parameter is when nothing is given for it. */
export const saysDefault = text => /^\W*optional\b|\bdefaults? to\b/i.test(text ?? "");

/** Whether a description says that there may be nothing. */
export const saysNil = text => /\bnil\b/.test(text ?? "");
