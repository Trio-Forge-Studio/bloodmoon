// node packages/migrate/write.mjs
// Writes `language.d.ts`, the types that `bloodmoon migrate` reads a project with, into `src/language.blood`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
// The file comes from the maker of the types. What its comments say of how it was made, and that nothing reads it, goes.
const source = path.join(here, "language.d.ts");
const text = fs
	.readFileSync(source, "utf8")
	.replaceAll("\r\n", "\n")
	.replaceAll("// Written by make.py. The types", "// The types")
	.replaceAll(" Not in use yet: no project and no test reads this file.", "");
fs.writeFileSync(source, text);
if (text.includes('"#')) throw new Error("language.d.ts cannot stand in a raw string");
fs.writeFileSync(path.join(here, "src/language.blood"), `namespace migrate\n\n// Written by packages/migrate/write.mjs from packages/migrate/language.d.ts.\n\npub const LANGUAGE: str = r#"${text}"#\n`);
