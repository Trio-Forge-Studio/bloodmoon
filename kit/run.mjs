// node kit/run.mjs
// Runs the tests of our own library under Lune: each `kit/NAME.spec.luau` is a function that gets all of the
// module `kit/NAME.luau`, those functions included that no game sees by themselves. LUNE can name another Lune.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = import.meta.dirname;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-kit-"));
let failed = 0;
for (const spec of fs.readdirSync(here, { recursive: true }).filter(f => f.endsWith(".spec.luau")).sort()) {
	const source = fs.readFileSync(path.join(here, spec.replace(".spec.luau", ".luau")), "utf8");
	const names = [...source.matchAll(/^local function (\w+)/gm)].map(m => m[1]);
	fs.writeFileSync(path.join(temp, "module.luau"), `--!strict\n${source}\nreturn { ${names.map(n => `${n} = ${n}`).join(", ")} }\n`);
	fs.copyFileSync(path.join(here, spec), path.join(temp, "spec.luau"));
	fs.writeFileSync(path.join(temp, "main.luau"), 'require("./spec")(require("./module"))\n');
	const { status, stdout, stderr, error } = spawnSync(process.env.LUNE ?? "lune", ["run", path.join(temp, "main.luau")], { encoding: "utf8" });
	if (error) throw error;
	if (status !== 0) failed++;
	console.log(`${status === 0 ? "ok    " : "FAILED"} ${spec.replaceAll("\\", "/")}${status === 0 ? "" : `\n${stdout}${stderr}`}`);
}
fs.rmSync(temp, { recursive: true });
process.exitCode = failed > 0 ? 1 : 0;
