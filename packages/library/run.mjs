// node packages/library/run.mjs [TEXT]
// node packages/library/run.mjs --game EXE [TEXT]
// Runs the tests of our own library under Lune, those whose path has TEXT:
// - each `modules/NAME.spec.luau`, a function that gets all of the module `modules/NAME.luau`, those functions included that
//   no game sees by themselves;
// - each `tests/fixtures/kit/NAME.luau` that has a NAME.ts beside it: what the compiler made of every call. Its asserts have to hold.
// With --game, the compiler EXE makes a game of the fixtures, and they run with the functions that this game got: a function
// that the compiler forgets to give it is only missing there.
// Lune's `Vector3` and other datatypes stand for Roblox's. LUNE can name another Lune.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { game, MODULES } from "./game.mjs";

const golden = path.join(import.meta.dirname, "../../tests/fixtures/kit");
const made = process.argv[2] === "--game" ? game(process.argv[3], []) : undefined;
const only = process.argv[made ? 4 : 2] ?? "";
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-kit-"));
const DATATYPES = ["Vector2", "Vector3", "CFrame", "Color3", "UDim", "UDim2", "Enum", "Instance"];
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
const datatypes = `local task = require("@lune/task")\nlocal roblox = require("@lune/roblox")\nlocal ${DATATYPES.join(", ")} = ${DATATYPES.map(d => `roblox.${d}`).join(", ")}\n${vector}\n`;
const listed = dir => fs.readdirSync(dir, { recursive: true }).map(f => f.replaceAll("\\", "/")).sort();
/** The files of all modules that end with `ending`: the name of each, and where it is. */
const files = ending => MODULES.flatMap(from => listed(from).filter(f => f.endsWith(ending)).map(f => ({ name: f.slice(0, -ending.length), at: path.join(from, f) })));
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

const sources = files(".luau").filter(f => !f.name.endsWith(".spec"));
const modules = sources.map(f => f.name);
for (const { name: module, at } of sources) {
	const source = fs.readFileSync(at, "utf8");
	const cut = made && path.join(made.temp, `include/bloodmoon/${module}.luau`);
	if (cut) {
		fs.writeFileSync(path.join(temp, `${short(module)}.luau`), `${datatypes}\n${fs.existsSync(cut) ? fs.readFileSync(cut, "utf8") : "return {}"}`);
		continue;
	}
	const names = [...source.matchAll(/^local function (\w+)/gm)].map(m => m[1]);
	fs.writeFileSync(path.join(temp, `${short(module)}.luau`), `--!strict\n${datatypes}\n${source}\nreturn { ${names.map(n => `${n} = ${n}`).join(", ")} }\n`);
}
for (const { name, at } of made ? [] : files(".spec.luau")) {
	fs.copyFileSync(at, path.join(temp, "spec.luau"));
	run(`modules/${name}.spec.luau`, `require("./spec")(require("./${short(name)}"))\n`);
}
// The compiler's Luau asks for `TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths", "random")`.
const loads = `${datatypes}
local modules = { ${modules.map(m => `["/${m.replace(/(^|\/)init$/, "")}"] = require("./${short(m)}")`).join(", ")} }
local game = { GetService = function(_, name) return name end }
local script = nil
local TS = { import = function(_, _, _, _, ...) return modules["/" .. table.concat({ ... }, "/")] end }
`;
for (const f of listed(golden).filter(f => f.endsWith(".luau") && fs.existsSync(path.join(golden, f.replace(/luau$/, "ts"))))) {
	const text = fs.readFileSync(made ? path.join(made.temp, "out", f) : path.join(golden, f), "utf8").replace(/^local TS = require\(.*\)$/m, "");
	fs.writeFileSync(path.join(temp, "fixture.luau"), `${loads}\n${text}`);
	run(`tests/fixtures/kit/${f}`, 'require("./fixture")\n');
}
fs.rmSync(temp, { recursive: true });
if (made) fs.rmSync(made.temp, { recursive: true });
process.exitCode = failed > 0 ? 1 : 0;
