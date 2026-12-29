// node packages/library/write.mjs
// Puts the Luau of our own library inside the program. The Luau of `packages/library/modules` goes to `packages/library/src`, and that of
// `packages/framework/modules` to `packages/framework/src`: `source_NAME.blood` for each module, and `modules.blood`, which lists them.
// After a conflict in one of these, run it again.
import fs from "node:fs";
import path from "node:path";

const packages = [
	{ name: "framework", namespace: "framework", also: undefined },
	{ name: "library", namespace: "kit", also: "framework" },
];
const short = name => name.replaceAll(/\W/g, "_");
for (const { name: folder, namespace, also } of packages) {
	const here = path.join(import.meta.dirname, "..", folder, "modules");
	const out = path.join(import.meta.dirname, "..", folder, "src");
	const modules = fs
		.readdirSync(here, { recursive: true })
		.map(f => f.replaceAll("\\", "/"))
		.filter(f => f.endsWith(".luau") && !/\.(spec|help)\.luau$/.test(f))
		.map(f => f.slice(0, -".luau".length))
		.sort();
	const text = name => JSON.stringify(fs.readFileSync(path.join(here, `${name}.luau`), "utf8").replaceAll("\r\n", "\n")).replaceAll("$", "$$$$");
	for (const f of fs.readdirSync(out)) if (/^source_.*\.blood$/.test(f)) fs.rmSync(path.join(out, f));
	for (const name of modules) {
		fs.writeFileSync(
			path.join(out, `source_${short(name)}.blood`),
			`namespace ${namespace}

// Written by packages/library/write.mjs from packages/${folder}/modules/${name}.luau.

const ${short(name).toUpperCase()}: str = ${text(name)}
`,
		);
	}
	const own = `[
${modules.map(m => `        "${m}",`).join("\n")}
    ]`;
	fs.writeFileSync(
		path.join(out, "modules.blood"),
		`namespace ${namespace}

// Written by packages/library/write.mjs.

/// The modules ${also ? `of the library that have Luau, those of \`packages/${also}\` too` : `of \`packages/${folder}\` that have Luau`}.
pub fn modules() -> Vec<str> {
    ${also ? `let all: Vec<str> = ${own}
    all.append_move(${also}.modules())
    all` : own}
}

/// The source of a module, before anything is left out.
pub fn source_of(module: str) -> str {
    match module {
${modules.map(m => `        "${m}" => ${short(m).toUpperCase()}`).join("\n")}
        _ => ${also ? `${also}.source_of(module)` : '""'}
    }
}
`,
	);
}
