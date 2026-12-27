// node kit/run.mjs [TEXT]
// node kit/run.mjs --game EXE [TEXT]
// Runs the tests of our own library under Lune, those whose path has TEXT:
// - each `kit/NAME.spec.luau`, a function that gets all of the module `kit/NAME.luau`, those functions included that
//   no game sees by themselves, and the folder `kit`; it can `require` each `kit/**/NAME.help.luau` as `./NAME.help`;
// - the `golden/kit/NAME.luau` of each NAME.ts there: what the compiler made of every call. Its asserts have to hold.
//   One that the compiler did not write yet fails.
//   With a NAME.spec.luau too, that is run instead: a function that gets the paths of NAME.luau and of `kit`;
// With --game, the compiler EXE makes a game of the fixtures, and they run with the functions that this game got: a function
// that the compiler forgets to give it is only missing there.
// A fixture that calls `readsFromText` gets that of `kit/buffer_text.help.luau`, in both ways.
// Lune's `Vector3` and other datatypes stand for Roblox's. LUNE can name another Lune.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { game } from "./game.mjs";

const here = import.meta.dirname;
const golden = path.join(here, "../golden/kit");
const made = process.argv[2] === "--game" ? game(process.argv[3], []) : undefined;
const only = process.argv[made ? 4 : 2] ?? "";
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-kit-"));
const DATATYPES = ["Vector2", "Vector3", "CFrame", "Color3", "UDim", "UDim2", "NumberRange", "Enum", "Instance"];
// In Roblox a `Vector3` is Luau's own vector. Lune's is not, so the functions of `vector` have to be others here.
const vector = `local vector = {
	create = Vector3.new,
	zero = Vector3.zero,
	one = Vector3.one,
	dot = function(a, b) return a:Dot(b) end,
	cross = function(a, b) return a:Cross(b) end,
	magnitude = function(a) return a.Magnitude end,
	normalize = function(a) return a.Unit end,
	min = function(a, b) return a:Min(b) end,
	max = function(a, b) return a:Max(b) end,
}`;
const datatypes = `local roblox = require("@lune/roblox")\nlocal ${DATATYPES.join(", ")} = ${DATATYPES.map(d => `roblox.${d}`).join(", ")}\n${vector}\n`;
const listed = dir => fs.readdirSync(dir, { recursive: true }).map(f => f.replaceAll("\\", "/")).sort();
const short = name => `module_${name.replaceAll("/", "_")}`;

let failed = made?.status ? 1 : 0;
function run(name, main) {
	if (!name.includes(only)) return;
	fs.writeFileSync(path.join(temp, "main.luau"), main);
	const { status, stdout, stderr, error } = spawnSync(process.env.LUNE ?? "lune", ["run", path.join(temp, "main.luau")], { encoding: "utf8" });
	if (error) throw error;
	if (status !== 0) failed++;
	console.log(`${status === 0 ? "ok    " : "FAILED"} ${name}${status === 0 ? "" : `\n${stdout}${stderr}`}`);
}

const modules = listed(here).filter(f => f.endsWith(".luau") && !/\.(spec|help)\.luau$/.test(f)).map(f => f.slice(0, -".luau".length));
for (const module of modules) {
	const source = fs.readFileSync(path.join(here, `${module}.luau`), "utf8");
	const cut = made && path.join(made.temp, `include/bloodmoon/${module}.luau`);
	if (cut) {
		fs.writeFileSync(path.join(temp, `${short(module)}.luau`), `${datatypes}\n${fs.existsSync(cut) ? fs.readFileSync(cut, "utf8") : "return {}"}`);
		continue;
	}
	const names = [...source.matchAll(/^local function (\w+)/gm)].map(m => m[1]);
	fs.writeFileSync(path.join(temp, `${short(module)}.luau`), `--!strict\n${datatypes}\n${source}\nreturn { ${names.map(n => `${n} = ${n}`).join(", ")} }\n`);
}
for (const f of listed(here).filter(f => f.endsWith(".help.luau"))) fs.copyFileSync(path.join(here, f), path.join(temp, path.basename(f)));
for (const spec of made ? [] : listed(here).filter(f => f.endsWith(".spec.luau"))) {
	fs.copyFileSync(path.join(here, spec), path.join(temp, "spec.luau"));
	run(`kit/${spec}`, `require("./spec")(require("./${short(spec.slice(0, -".spec.luau".length))}"), ${JSON.stringify(here.replaceAll("\\", "/"))})\n`);
}
// The compiler's Luau asks for `TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths", "random")`.
const loads = `${datatypes}
local modules = { ${modules.map(m => `["/${m.replace(/(^|\/)init$/, "")}"] = require("./${short(m)}")`).join(", ")} }
local game = { GetService = function(_, name) return name end }
local script = nil
local TS = { import = function(_, _, _, _, ...) return modules["/" .. table.concat({ ... }, "/")] end }
`;
for (const f of listed(golden).filter(f => f.endsWith(".ts")).map(f => f.replace(/ts$/, "luau"))) {
	const from = made ? path.join(made.temp, "out", f) : path.join(golden, f);
	const whole = fs.existsSync(from) ? fs.readFileSync(from, "utf8") : "";
	if (!whole.startsWith("-- Compiled with ")) {
		// An empty file, or one that only holds its place, would run without a word.
		if (!`golden/kit/${f}`.includes(only)) continue;
		failed++;
		console.log(`FAILED golden/kit/${f}\nThe compiler did not write this one yet: node kit/golden.mjs EXE ${f.slice(0, -".luau".length)}`);
		continue;
	}
	const text = whole.replace(/^local TS = require\(.*\)$/m, "");
	const spec = path.join(golden, f.replace(/luau$/, "spec.luau"));
	if (fs.existsSync(spec)) {
		if (made) continue; // Its world loads the whole module.
		// It needs more than that around it, or another file that uses it.
		fs.copyFileSync(spec, path.join(temp, "spec.luau"));
		run(`golden/kit/${f}`, `require("./spec")(${JSON.stringify(path.join(golden, f).replaceAll("\\", "/"))}, ${JSON.stringify(here.replaceAll("\\", "/"))})\n`);
		continue;
	}
	fs.writeFileSync(path.join(temp, "fixture.luau"), `${loads}${text.includes("readsFromText(") ? 'local readsFromText = require("./buffer_text.help")\n' : ""}\n${text}`);
	run(`golden/kit/${f}`, 'require("./fixture")\n');
}
fs.rmSync(temp, { recursive: true });
if (made) fs.rmSync(made.temp, { recursive: true });
process.exitCode = failed > 0 ? 1 : 0;
