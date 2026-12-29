// node packages/library/write.mjs
// Puts the Luau of our own library inside the program: `packages/library/src/source_NAME.blood` for each module, and
// `packages/library/src/modules.blood`, which lists them. After a conflict in one of these, run it again.
import fs from "node:fs";
import path from "node:path";
import { modules, root } from "./folders.mjs";

const out = path.join(import.meta.dirname, "src");
const all = modules();
const short = name => name.replaceAll(/\W/g, "_");
const text = file => JSON.stringify(fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n")).replaceAll("$", "$$$$");
for (const f of fs.readdirSync(out)) if (/^source_.*\.blood$/.test(f)) fs.rmSync(path.join(out, f));
for (const { name, file } of all) {
	fs.writeFileSync(
		path.join(out, `source_${short(name)}.blood`),
		`namespace kit

// Written by packages/library/write.mjs from ${path.relative(root, file).replaceAll("\\", "/")}.

const ${short(name).toUpperCase()}: str = ${text(file)}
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
${all.map(({ name }) => `        "${name}",`).join("\n")}
    ]
}

/// The source of a module, before anything is left out.
pub fn source_of(module: str) -> str {
    match module {
${all.map(({ name }) => `        "${name}" => ${short(name).toUpperCase()}`).join("\n")}
        _ => ""
    }
}
`,
);
