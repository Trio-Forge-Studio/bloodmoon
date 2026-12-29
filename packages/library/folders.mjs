// The files of our own library, `bloodmoon/...`. They lie in `packages/*/modules/`: `packages/library/modules/maths/random.luau` is
// `bloodmoon/maths/random`, and another package may have modules beside its own code. All of them make one library, so two cannot have the same name.
import fs from "node:fs";
import path from "node:path";

export const root = path.join(import.meta.dirname, "../..");

/// Every file of the library: its `name` in it, `maths/random.luau`, the `file` itself, and the `folder` it was found in.
export function files() {
	const all = new Map();
	for (const one of fs.readdirSync(path.join(root, "packages")).sort()) {
		const folder = path.join(root, "packages", one, "modules");
		if (!fs.existsSync(folder)) continue;
		for (const f of fs.readdirSync(folder, { recursive: true })) {
			const name = f.replaceAll("\\", "/");
			if (!/\.(luau|d\.ts)$/.test(name)) continue;
			const had = all.get(name);
			if (had) throw new Error(`two files of the library are called ${name}: ${path.relative(root, had.file)} and ${path.relative(root, path.join(folder, f))}`);
			all.set(name, { name, file: path.join(folder, f), folder });
		}
	}
	return [...all.values()].sort((a, b) => (a.name < b.name ? -1 : 1));
}

/// Those that go into a game: `name` is `maths/random`.
export const modules = () =>
	files()
		.filter(f => f.name.endsWith(".luau") && !/\.(spec|help)\.luau$/.test(f.name))
		.map(f => ({ ...f, name: f.name.slice(0, -".luau".length) }));

export const declarations = () => files().filter(f => f.name.endsWith(".d.ts"));
