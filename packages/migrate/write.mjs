// node packages/migrate/write.mjs
// Writes `language.d.ts`, the types that `bloodmoon migrate` reads a project with, into `src/language.blood`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const text = fs.readFileSync(path.join(here, "language.d.ts"), "utf8").replaceAll("\r\n", "\n");
if (text.includes('"#')) throw new Error("language.d.ts cannot stand in a raw string");
fs.writeFileSync(path.join(here, "src/language.blood"), `namespace migrate\n\n// Written by packages/migrate/write.mjs from packages/migrate/language.d.ts.\n\npub const LANGUAGE: str = r#"${text}"#\n`);
