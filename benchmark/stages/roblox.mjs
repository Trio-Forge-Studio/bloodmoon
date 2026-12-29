// node benchmark/stages/roblox.mjs FILE.ts parse|stages
// Times stock roblox-ts on one file, as `stage microseconds` lines and then `peak bytes`.
// `parse` only scans and parses; `stages` compiles the file as oracle's whole project.
import fs from "node:fs";
import path from "node:path";
import Module, { createRequire } from "node:module";

const [file, what] = process.argv.slice(2);
const project = path.join(import.meta.dirname, "../../tests/reference/roblox-ts");
const cli = path.join(project, "node_modules/roblox-ts/out/CLI/cli.js");
const require = createRequire(cli);
const ts = require("typescript");
const say = (stage, ms) => console.error(stage, Math.round(ms * 1000));
const timed = (stage, run) => {
	const start = performance.now();
	const out = run();
	say(stage, performance.now() - start);
	return out;
};
process.on("exit", () => console.error("peak", process.resourceUsage().maxRSS * 1024));

if (what === "parse") {
	const text = fs.readFileSync(file, "utf8");
	timed("scan", () => {
		const scanner = ts.createScanner(ts.ScriptTarget.ESNext, true, ts.LanguageVariant.Standard, text);
		while (scanner.scan() !== ts.SyntaxKind.EndOfFileToken);
	});
	timed("scan+parse", () => ts.createSourceFile(file, text, ts.ScriptTarget.ESNext, true));
} else {
	const src = path.join(project, "src");
	fs.mkdirSync(src, { recursive: true });
	for (const f of fs.readdirSync(src)) if (f.endsWith(".ts")) fs.unlinkSync(path.join(src, f));
	fs.copyFileSync(file, path.join(src, "bench.ts"));
	process.on("exit", () => fs.unlinkSync(path.join(src, "bench.ts")));
	process.chdir(project);
	// Its stages are calls between modules, so wrapping what the modules export times them.
	const stages = {
		createProjectProgram: "program",
		getPreEmitDiagnostics: "bind+check",
		transformSourceFile: "lower",
		renderAST: "print",
	};
	const load = Module._load;
	const wrapped = new Map();
	// An index module passes on what another one exports.
	const timers = new Set();
	Module._load = function (...args) {
		const real = load.apply(this, args);
		if (typeof real !== "object" || real === null) return real;
		if (wrapped.has(real)) return wrapped.get(real);
		const found = Object.keys(stages).filter(name => typeof real[name] === "function" && !timers.has(real[name]));
		if (found.length === 0) return real;
		const copy = Object.create(real);
		for (const name of found) {
			const value = (...given) => timed(stages[name], () => real[name](...given));
			timers.add(value);
			Object.defineProperty(copy, name, { value, enumerable: true });
		}
		wrapped.set(real, copy);
		return copy;
	};
	const start = performance.now();
	process.on("exit", () => say("whole", performance.now() - start));
	process.argv = [process.argv[0], cli];
	require(cli);
}
