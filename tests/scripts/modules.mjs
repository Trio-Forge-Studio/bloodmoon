// node tests/scripts/modules.mjs [--write] [TEXT]
// `run.mjs` for what takes several files: runs the programs of tests/fixtures/modules, or those whose name has TEXT, in Lune and
// as JavaScript. Both must print the same. `blood test` holds Bloodmoon to the Luau that runs here.
//
// NAME/src/      the files. `main.ts` is the one that starts, and what it exports is listed too
// NAME/made/     written: what Bloodmoon makes of them, which is what runs
// NAME/stock/    written: what stock roblox-ts makes of them. It runs too, to say whether ours repairs something
//
// With `--write` it writes those first, with ./bloodmoon.exe, or the program that BLOODMOON names, and with stock.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { interpreted } from "./ours.mjs";
import { give } from "./run/library.mjs";
import { lune } from "./run/lune.mjs";

const root = path.join(import.meta.dirname, "../..");
const here = path.join(root, "tests/fixtures/modules");
const oracle = path.join(root, "tests/reference/roblox-ts/node_modules");
const ts = createRequire(path.join(oracle, "roblox-ts/package.json"))("typescript");
const writes = process.argv.includes("--write");
// Stock has to be on TypeScript 6.0.3, and only writing asks it.
if (writes) await import("../reference/typescript/on-six.mjs");
const text = process.argv.slice(2).find(arg => arg !== "--write") ?? "";
const names = fs.readdirSync(here).filter(name => name.includes(text));

const SETTINGS = {
	compilerOptions: {
		allowSyntheticDefaultImports: true, downlevelIteration: true, jsx: "react", jsxFactory: "React.createElement", jsxFragmentFactory: "React.Fragment",
		module: "commonjs", moduleResolution: "Node", noLib: true, resolveJsonModule: true, experimentalDecorators: true,
		forceConsistentCasingInFileNames: true, moduleDetection: "force", strict: true, target: "ESNext", typeRoots: ["node_modules/@rbxts"], rootDir: "src", outDir: "out",
	},
	include: ["src"],
};
const PLACE = { name: "game", tree: { $className: "DataModel", ReplicatedStorage: { rbxts_include: { $path: "include" }, TS: { $path: "out" } } } };

/** What the files of `name` hold, by the name of the module. */
function read(name, folder, ending) {
	const dir = path.join(here, name, folder);
	return Object.fromEntries(fs.readdirSync(dir).filter(f => ending.test(f)).map(f => [f.replace(ending, ""), fs.readFileSync(path.join(dir, f), "utf8")]));
}

/** Writes what the two compilers make of each program. */
function write() {
	const dir = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-modules-")));
	const compilers = {
		made: [process.env.BLOODMOON ?? path.join(root, "bloodmoon.exe"), "-p", dir],
		stock: [process.execPath, path.join(oracle, "roblox-ts/out/CLI/cli.js"), "build", "-p", dir],
	};
	try {
		for (const p of ["types", "compiler-types"]) fs.cpSync(path.join(oracle, "@rbxts", p), path.join(dir, "node_modules/@rbxts", p), { recursive: true });
		fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: "game" }));
		fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify(SETTINGS));
		fs.writeFileSync(path.join(dir, "default.project.json"), JSON.stringify(PLACE));
		for (const name of names) {
			fs.rmSync(path.join(dir, "src"), { recursive: true, force: true });
			fs.cpSync(path.join(here, name, "src"), path.join(dir, "src"), { recursive: true });
			for (const [folder, [program, ...args]] of Object.entries(compilers)) {
				fs.rmSync(path.join(dir, "out"), { recursive: true, force: true });
				const done = spawnSync(program, args, { cwd: dir, encoding: "utf8" });
				if (done.status !== 0) throw new Error(`${folder}: ${name} is refused:\n${done.error ?? done.stdout + done.stderr}`);
				const to = path.join(here, name, folder);
				fs.rmSync(to, { recursive: true, force: true });
				fs.cpSync(path.join(dir, "out"), to, { recursive: true, filter: f => !/\.\w+$/.test(f) || f.endsWith(".luau") });
			}
		}
	} finally {
		fs.rmSync(dir, { recursive: true, force: true });
	}
}

const prelude = new vm.Script(fs.readFileSync(path.join(import.meta.dirname, "run/prelude.js"), "utf8"), { filename: "prelude.js" });

/** A module runs its imports before the rest of it, wherever they stand, and CommonJS as TypeScript writes it does not. */
function importsFirst(name, source) {
	const file = ts.createSourceFile(`${name}.ts`, source, ts.ScriptTarget.ES2022, true);
	const imports = file.statements.filter(s => ts.isImportDeclaration(s) || (ts.isExportDeclaration(s) && s.moduleSpecifier !== undefined));
	let rest = source;
	for (const s of [...imports].reverse()) rest = rest.slice(0, s.getStart()) + rest.slice(s.end);
	return [...imports.map(s => s.getText()), rest].join("\n");
}

/** Runs the modules `sources` as JavaScript, beginning with `main`, and answers the lines they print. */
async function runTypeScript(sources) {
	const compilerOptions = { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, strict: true, experimentalDecorators: true, jsx: ts.JsxEmit.React };
	const made = Object.entries(sources).map(([name, source]) => `${JSON.stringify(name)}: (exports, module, require) => {${ts.transpileModule(importsFirst(name, source), { fileName: `${name}.ts`, compilerOptions }).outputText}\n}`);
	const lines = [];
	const context = vm.createContext({ __print: line => lines.push(line), __run: "{}", setTimeout });
	give(context, {});
	context.__main = prelude.runInContext(context);
	vm.runInContext(`globalThis.__files = {${made.join(",\n")}};
		globalThis.__loaded = {};
		globalThis.__require = spec => {
			const name = spec.replace("./", "");
			if (!__loaded[name]) __files[name]((__loaded[name] = { exports: {} }).exports, __loaded[name], __require);
			return __loaded[name].exports;
		};`, context);
	await vm.runInContext("__main((exports, module) => __files.main(exports, module, __require))", context, { timeout: 5000 });
	await new Promise(done => setTimeout(done, 50));
	return lines;
}

/** What each of `jobs` prints in Lune. */
function runLuau(jobs) {
	const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-modules-"));
	try {
		const [input, output] = [path.join(scratch, "jobs.json"), path.join(scratch, "lines.json")];
		fs.writeFileSync(input, JSON.stringify(jobs));
		const done = spawnSync(lune(), ["run", path.join(import.meta.dirname, "run/lune.luau"), input, output, path.join(root, "packages/compiler/runtime")], { encoding: "utf8", timeout: 60000, env: interpreted });
		if (done.error) throw done.error;
		if (done.status !== 0) throw new Error(done.stdout + done.stderr);
		// Lune writes an empty list as `{}`.
		return JSON.parse(fs.readFileSync(output, "utf8")).map(lines => (Array.isArray(lines) ? lines : []));
	} finally {
		fs.rmSync(scratch, { recursive: true });
	}
}

if (writes) write();
const said = runLuau(names.flatMap(name => ["made", "stock"].map(folder => {
	const { main, ...modules } = read(name, folder, /\.luau$/);
	return { name: `${name}`, run: {}, luau: main, modules };
})));
let failed = 0;
for (const [i, name] of names.entries()) {
	const wanted = await runTypeScript(read(name, "src", /\.tsx?$/));
	const [made, stock] = [said[2 * i], said[2 * i + 1]];
	const at = [...Array(Math.max(wanted.length, made.length)).keys()].filter(n => wanted[n] !== made[n]);
	for (const n of at.slice(0, 3)) console.log(`${name}, line ${n + 1}:\n    TypeScript: ${wanted[n] ?? "(nothing)"}\n    Luau:       ${made[n] ?? "(nothing)"}`);
	if (wanted.length === 0) console.log(`${name} prints nothing, so it shows nothing`);
	if (at.length > 0 || wanted.length === 0) failed++;
	const first = wanted.findIndex((line, n) => line !== stock[n]);
	console.log(`${name}: ${wanted.length} lines. ${first < 0 ? "Stock's Luau prints the same" : `Stock's prints something else, at line ${first + 1} ${stock[first] ?? "nothing"} for ${wanted[first]}`}`);
}
console.log(`${names.length - failed} of ${names.length} programs print the same`);
process.exitCode = failed > 0 || names.length === 0 ? 1 : 0;
