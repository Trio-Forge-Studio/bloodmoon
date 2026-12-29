// node packages/library/run.mjs [TEXT]
// node packages/library/run.mjs --game EXE [TEXT]
// Runs the tests of our own library under Lune, those whose path has TEXT:
// - each `modules/NAME.spec.luau` of `packages/*/`, a function that gets all of the module `modules/NAME.luau`, those functions
//   included that no game sees by themselves, and the folder `modules`; it can `require` each `modules/**/NAME.help.luau` as `./NAME.help`;
// - the `tests/fixtures/kit/NAME.luau` of each NAME.ts or NAME.tsx there: what the compiler made of every call. Its asserts have to hold.
//   One that the compiler did not write yet fails.
//   Each runs at Luau's optimization levels 1 and 2. Studio runs at 2, where a small function is put into its caller,
//   and an error that counts callers may then name another line.
//   With a NAME.spec.luau too, that is run instead: a function that gets the paths of NAME.luau and of `modules`.
// With --game, the compiler EXE makes a game of the fixtures, and they run with the functions that this game got: a function
// that the compiler forgets to give it is only missing there.
// A fixture that calls `readsFromText` gets that of `packages/library/modules/buffer_text.help.luau`, in both ways.
// Lune's `Vector3` and other datatypes stand for Roblox's. LUNE can name another Lune.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { files, modules as listedModules } from "./folders.mjs";
import { game } from "./game.mjs";

const here = path.join(import.meta.dirname, "modules");
const golden = path.join(import.meta.dirname, "../../tests/fixtures/kit");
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
const datatypes = `local task = require("@lune/task")\nlocal roblox = require("@lune/roblox")\nlocal ${DATATYPES.join(", ")} = ${DATATYPES.map(d => `roblox.${d}`).join(", ")}\n${vector}\n`;
// Lune's instances have no events. So a NAME.tsx, which has elements, runs with the Roblox of `bloodmoon test` and gets its `fire`.
// And it gets `living`, which makes a state object, `piece`, which runs a function in a piece of a screen, and `reported`, the count of errors.
const world = folder => `local world = require("${path.relative(folder, path.join(import.meta.dirname, "../testing/luau/roblox")).replaceAll("\\", "/")}")({
	is_server = false,
	is_client = true,
	now = os.clock,
	print = function(_, text) print(text) end,
})
local ${[...DATATYPES, "Font"].join(", ")} = ${[...DATATYPES, "Font"].map(d => `world.env.${d}`).join(", ")}
local fire = world.fire
local core, faults = modules["/state"], 0
core.report = function() faults += 1 end
local function living(value) return core.object(value, { k = "object", f = {} }) end
local function piece(make) return (core.scope(make, nil, true)) end
local function reported() return faults end
`;
const listed = dir => fs.readdirSync(dir, { recursive: true }).map(f => f.replaceAll("\\", "/")).sort();
const short = name => `module_${name.replaceAll("/", "_")}`;

let failed = made?.status ? 1 : 0;
function run(name, main, folder = temp) {
	if (!name.includes(only)) return;
	fs.writeFileSync(path.join(folder, "main.luau"), main);
	const { status, stdout, stderr, error } = spawnSync(process.env.LUNE ?? "lune", ["run", path.join(folder, "main.luau")], { encoding: "utf8" });
	if (error) throw error;
	if (status !== 0) failed++;
	console.log(`${status === 0 ? "ok    " : "FAILED"} ${name}${status === 0 ? "" : `\n${stdout}${stderr}`}`);
}

const sources = listedModules();
const modules = sources.map(m => m.name);
/** The Luau of `module`, whose `require(script.Parent.state)` finds the file that stands for that module here. */
const found = (module, luau) =>
	luau.replace(/\brequire\(script((?:\.\w+)*)\)/g, (_, way) => {
		const at = module.replace(/(^|\/)init$/, "").split("/").filter(Boolean);
		for (const step of way.split(".").slice(1)) step === "Parent" ? at.pop() : at.push(step);
		const to = [at.join("/"), [...at, "init"].join("/")].find(name => modules.includes(name));
		if (!to) throw new Error(`${module} asks for a module that is not there: script${way}`);
		return `require("./${short(to)}")`;
	});
for (const { name: module, file } of sources) {
	const source = found(module, fs.readFileSync(file, "utf8"));
	const cut = made && path.join(made.temp, `include/bloodmoon/${module}.luau`);
	if (cut) {
		fs.writeFileSync(path.join(temp, `${short(module)}.luau`), `${datatypes}\n${fs.existsSync(cut) ? found(module, fs.readFileSync(cut, "utf8")) : "return {}"}`);
		continue;
	}
	if (/^return /m.test(source)) {
		// It gives what it has by itself.
		fs.writeFileSync(path.join(temp, `${short(module)}.luau`), `${datatypes}\n${source}`);
		continue;
	}
	const names = [...source.matchAll(/^local function (\w+)/gm)].map(m => m[1]);
	fs.writeFileSync(path.join(temp, `${short(module)}.luau`), `--!strict\n${datatypes}\n${source}\nreturn { ${names.map(n => `${n} = ${n}`).join(", ")} }\n`);
}
for (const { name, file } of files().filter(f => f.name.endsWith(".help.luau"))) {
	const to = path.join(temp, path.basename(name));
	if (fs.existsSync(to)) throw new Error(`two files are called ${path.basename(name)}`);
	fs.copyFileSync(file, to);
}
for (const { name, file, folder } of made ? [] : files().filter(f => f.name.endsWith(".spec.luau"))) {
	fs.copyFileSync(file, path.join(temp, "spec.luau"));
	run(`modules/${name}`, `require("./spec")(require("./${short(name.slice(0, -".spec.luau".length))}"), ${JSON.stringify(folder.replaceAll("\\", "/"))})\n`);
}
const levels = [1, 2].map(level => ({ level, folder: path.join(temp, `level${level}`) }));
for (const { level, folder } of levels) {
	fs.mkdirSync(folder);
	for (const f of fs.readdirSync(temp).filter(f => /^module_.*\.luau$|\.help\.luau$/.test(f))) fs.writeFileSync(path.join(folder, f), `--!optimize ${level}\n${fs.readFileSync(path.join(temp, f), "utf8")}`);
}
// The compiler's Luau asks for `TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "maths", "random")`.
const loads = `${datatypes}
local modules = { ${modules.map(m => `["/${m.replace(/(^|\/)init$/, "")}"] = require("./${short(m)}")`).join(", ")} }
local game = { GetService = function(_, name) return name end }
local script = nil
local TS = { import = function(_, _, folder, ...)
	if folder == "TS" then return require("./used_" .. ...) end
	return modules["/" .. table.concat({ select(2, ...) }, "/")]
end }
`;
const texts = f => fs.readFileSync(made ? path.join(made.temp, "out", f) : path.join(golden, f), "utf8").replace(/^local TS = require\(.*\)$/m, "");
const runs = (text, more = "") => `${loads}${text.includes("readsFromText(") ? 'local readsFromText = require("./buffer_text.help")\n' : ""}${more}\n${text}`;
for (const f of listed(golden).filter(f => /\.tsx?$/.test(f)).map(f => f.replace(/tsx?$/, "luau"))) {
	const hasElements = fs.existsSync(path.join(golden, f.replace(/luau$/, "tsx")));
	const from = made ? path.join(made.temp, "out", f) : path.join(golden, f);
	const whole = fs.existsSync(from) ? fs.readFileSync(from, "utf8") : "";
	if (!whole.startsWith("-- Compiled with ")) {
		// An empty file, or one that only holds its place, would run without a word.
		if (!`tests/fixtures/kit/${f}`.includes(only)) continue;
		failed++;
		console.log(`FAILED tests/fixtures/kit/${f}\nThe compiler did not write this one yet: node packages/library/golden.mjs EXE ${f.slice(0, -".luau".length)}`);
		continue;
	}
	const text = texts(f);
	const spec = path.join(golden, f.replace(/luau$/, "spec.luau"));
	if (fs.existsSync(spec)) {
		if (made) continue; // Its world loads the whole module.
		// It needs more than that around it, or another file that uses it.
		fs.copyFileSync(spec, path.join(temp, "spec.luau"));
		run(`tests/fixtures/kit/${f}`, `require("./spec")(${JSON.stringify(path.join(golden, f).replaceAll("\\", "/"))}, ${JSON.stringify(here.replaceAll("\\", "/"))})\n`);
		continue;
	}
	for (const { level, folder } of levels) {
		fs.writeFileSync(path.join(folder, "fixture.luau"), `--!optimize ${level}\n${runs(text, hasElements ? world(folder) : "")}`);
		// Another fixture that this one imports: `TS.import(script, …, "TS", "serializer")`.
		for (const [, used] of text.matchAll(/TS\.import\(.*, "TS", "(\w+)"\)/g)) fs.writeFileSync(path.join(folder, `used_${used}.luau`), `--!optimize ${level}\n${runs(texts(`${used}.luau`))}`);
		run(`tests/fixtures/kit/${f}${level === 1 ? "" : `, optimized at level ${level}`}`, 'require("./fixture")\n', folder);
	}
}
fs.rmSync(temp, { recursive: true });
if (made) fs.rmSync(made.temp, { recursive: true });
process.exitCode = failed > 0 ? 1 : 0;
