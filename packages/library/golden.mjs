// node packages/library/golden.mjs EXE [NAME...]
// Writes `tests/fixtures/kit/NAME.luau` anew: what EXE makes of each `tests/fixtures/kit/NAME.ts` or `NAME.tsx` in a small game. Read the
// difference afterwards, as nothing else says that this Luau is right. `blood test` compares with these files.
import fs from "node:fs";
import path from "node:path";
import { game } from "./game.mjs";

const [exe, ...only] = process.argv.slice(2);
if (!exe) throw new Error("name the compiler to run");
const { temp, names, status } = game(exe, only);
if (status === 0) for (const name of names) fs.copyFileSync(path.join(temp, `out/${name}.luau`), path.join(import.meta.dirname, "../../tests/fixtures/kit", `${name}.luau`));
fs.rmSync(temp, { recursive: true });
process.exitCode = status;
