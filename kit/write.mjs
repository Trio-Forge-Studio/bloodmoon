// node kit/write.mjs
// Writes `kit/written.blood`: the Luau of our own library, which is inside the program.
import fs from "node:fs";
import path from "node:path";

const here = import.meta.dirname;
const modules = fs
	.readdirSync(here, { recursive: true })
	.map(f => f.replaceAll("\\", "/"))
	.filter(f => f.endsWith(".luau") && !f.endsWith(".spec.luau"))
	.map(f => f.slice(0, -".luau".length))
	.sort();
const text = name => JSON.stringify(fs.readFileSync(path.join(here, `${name}.luau`), "utf8").replaceAll("\r\n", "\n")).replaceAll("$", "$$$$");
fs.writeFileSync(
	path.join(here, "written.blood"),
	`namespace kit

// Written by kit/write.mjs from the Luau beside it.

/// The modules of the library that have Luau.
pub fn modules() -> Vec<str> { [${modules.map(m => `"${m}"`).join(", ")}] }

/// The source of a module, before anything is left out.
pub fn source_of(module: str) -> str {
    match module {
${modules.map(m => `        "${m}" => ${text(m)}`).join("\n")}
        _ => ""
    }
}
`,
);
