// node packages/library/write.mjs
// Puts the Luau of our own library inside the program: `packages/library/src/source_NAME.blood` for each module, and
// `packages/library/src/modules.blood`, which lists them. After a conflict in one of these, run it again.
import fs from "node:fs";
import path from "node:path";

const here = path.join(import.meta.dirname, "modules");
const out = path.join(import.meta.dirname, "src");
const modules = fs
	.readdirSync(here, { recursive: true })
	.map(f => f.replaceAll("\\", "/"))
	.filter(f => f.endsWith(".luau") && !/\.(spec|help)\.luau$/.test(f))
	.map(f => f.slice(0, -".luau".length))
	.sort();
const short = name => name.replaceAll(/\W/g, "_");
const text = name => JSON.stringify(fs.readFileSync(path.join(here, `${name}.luau`), "utf8").replaceAll("\r\n", "\n")).replaceAll("$", "$$$$");
for (const f of fs.readdirSync(out)) if (/^source_.*\.blood$/.test(f)) fs.rmSync(path.join(out, f));
for (const name of modules) {
	fs.writeFileSync(
		path.join(out, `source_${short(name)}.blood`),
		`namespace kit

// Written by packages/library/write.mjs from packages/library/modules/${name}.luau.

const ${short(name).toUpperCase()}: str = ${text(name)}
`,
	);
}
fs.writeFileSync(
	path.join(out, "modules.blood"),
	`namespace kit

// Written by packages/library/write.mjs.

/// The modules of the library that have Luau.
pub fn modules() -> Vec<str> {
    [
${modules.map(m => `        "${m}",`).join("\n")}
    ]
}

/// The source of a module, before anything is left out.
pub fn source_of(module: str) -> str {
    match module {
${modules.map(m => `        "${m}" => ${short(m).toUpperCase()}`).join("\n")}
        _ => ""
    }
}
`,
);
