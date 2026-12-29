// node tests/fuzz/programs.mjs [OPTION...]
// Random typed programs, `Effect` of our own library: each runs as JavaScript, on real generators, and as the Luau that Bloodmoon
// makes of it, and both have to say the same, line by line: every mark it passes, how each run ends, and what its variables hold.
// Many programs go into one build. What the compiler cannot do yet is left out, by the switches in `programs/generate.mjs`.
//   --from SEED     the first program (1); each has a seed of its own
//   --count N       how many (1000)
//   --sizes 0,1,2   how long programs are, taken in turns (0,1,2,4)
//   --show SEED     one program, with --size S: its TypeScript, its Luau, and where the two part
// $BLOODMOON is the compiler, or ./bloodmoon.exe. Needs Lune and `node tests/reference/roblox-ts/setup.mjs`.
// Exits with 1 when one does otherwise, or is refused though it is no larger than Luau takes.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { parseArgs } from "node:util";
import { generate } from "./programs/generate.mjs";
import { print } from "./programs/print.mjs";
import { runJavaScript, toJavaScript } from "./programs/javascript.mjs";
import { lune } from "../scripts/compiles.mjs";
import { declarations, root } from "../../packages/library/folders.mjs";

const { values } = parseArgs({ options: {
	from: { type: "string", default: "1" },
	count: { type: "string", default: "1000" },
	sizes: { type: "string", default: "0,1,2,4" },
	size: { type: "string", default: "2" },
	show: { type: "string" },
} });
const binary = path.resolve(process.env.BLOODMOON ?? path.join(root, "bloodmoon.exe"));
if (!fs.existsSync(binary)) throw new Error("run `blood build bloodmoon.main -o bloodmoon.exe` first");
const BATCH = 200;
/** More `yield*` than this in one function are refused: `packages/compiler/src/lower/programs.blood`. */
const MOST_YIELDS = 90;
/** What Luau itself cannot take, so what the compiler may refuse. */
const TOO_LARGE = /more than 90 `yield\*`|Luau allows \d+ local variables|Luau lets a function use \d+ variables/;

/** A game that the programs of a batch are built in. */
const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-programs-")));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));
function lay() {
	const put = (name, text) => {
		fs.mkdirSync(path.dirname(path.join(temp, name)), { recursive: true });
		fs.writeFileSync(path.join(temp, name), text);
	};
	const version = /VERSION: str = "([^"]+)"/.exec(fs.readFileSync(path.join(root, "packages/library/src/cut.blood"), "utf8"))[1];
	put("package.json", '{ "name": "game" }');
	put("default.project.json", '{ "name": "game", "tree": { "$className": "DataModel", "ReplicatedStorage": { "rbxts_include": { "$path": "include" }, "TS": { "$path": "out" } } } }');
	put("tsconfig.json", JSON.stringify({ compilerOptions: { allowSyntheticDefaultImports: true, module: "commonjs", moduleResolution: "Node", noLib: true, moduleDetection: "force", strict: true, target: "ESNext", typeRoots: ["node_modules/@rbxts"], rootDir: "src", outDir: "out" } }));
	put("node_modules/bloodmoon/package.json", JSON.stringify({ name: "bloodmoon", version }));
	for (const { name, file } of declarations()) put(`node_modules/bloodmoon/${name}`, fs.readFileSync(file));
	fs.mkdirSync(path.join(temp, "node_modules/@rbxts"), { recursive: true });
	for (const name of ["types", "compiler-types"]) fs.symlinkSync(path.join(root, "tests/reference/roblox-ts/node_modules/@rbxts", name), path.join(temp, "node_modules/@rbxts", name), "junction");
}
lay();

/** Builds the programs `list`, and gives each its `file` of Luau, or says why it is `refused`. */
function compile(list) {
	for (const part of ["src", "out"]) fs.rmSync(path.join(temp, part), { recursive: true, force: true });
	fs.mkdirSync(path.join(temp, "src"));
	for (const p of list) fs.writeFileSync(path.join(temp, `src/p${p.seed}.ts`), p.code);
	const done = spawnSync(binary, ["-p", temp], { encoding: "utf8", timeout: 60_000 + 1_000 * list.length, maxBuffer: 1 << 28 });
	if (done.status === 0) {
		for (const p of list) p.file = path.join(temp, `out/p${p.seed}.luau`);
		return;
	}
	const said = `${done.stdout}\n${done.stderr}`;
	const refused = new Map();
	for (const [line, seed] of said.matchAll(/^.*?\bp(\d+)\.ts:\d+:\d+.*$/gm)) if (!refused.has(+seed)) refused.set(+seed, line);
	if (!refused.size) throw new Error(`the build of the seeds ${list.map(p => p.seed).join(", ")} ends with ${done.status ?? done.signal}:\n${said.slice(0, 4000)}`);
	for (const p of list) if (refused.has(p.seed)) p.refused = refused.get(p.seed).replaceAll(temp, "");
	const rest = list.filter(p => !p.refused);
	if (rest.length) compile(rest);
}

/** Runs the Luau of the built programs `list`: what each says. */
function runLuau(list) {
	const input = path.join(temp, "in.json"), output = path.join(temp, "out.json");
	const effect = path.join(temp, "include/bloodmoon/framework/effect.luau");
	fs.writeFileSync(input, JSON.stringify({ effect, programs: list.map(p => ({ file: p.file, fuel: p.fuel, shown: p.shown })) }));
	// Without native code, in which Lune has a fault.
	const done = spawnSync(lune(), ["run", path.join(import.meta.dirname, "programs/run.luau"), input, output], { encoding: "utf8", timeout: 300_000, maxBuffer: 1 << 26, env: { ...process.env, LUNE_LUAU_JIT: "false" } });
	if (done.status !== 0) throw new Error(`lune: ${done.stderr || done.stdout || done.error}`);
	return JSON.parse(fs.readFileSync(output, "utf8"));
}

function make(seed, size, fuel) {
	const tree = generate(seed, size);
	const { code, yields } = print(tree);
	return { seed, size, tree, code, yields, fuel: fuel ?? tree.fuel, shown: tree.shown.length };
}

/** Builds and runs `list`: each gets `said` by JavaScript and `got` by the Luau. */
function compare(list) {
	compile(list);
	const built = list.filter(p => !p.refused);
	const got = built.length ? runLuau(built) : [];
	built.forEach((p, i) => {
		p.got = got[i];
		p.said = runJavaScript(toJavaScript(p.code), p.fuel);
	});
}

/** The first line where the two part, with what led to it. */
function parting(p) {
	const a = p.said.split("\n"), b = p.got.split("\n");
	const i = a.findIndex((x, i) => x !== b[i]);
	const at = i < 0 ? a.length : i;
	return `seed ${p.seed} size ${p.size}, line ${at + 1} of ${a.length}\n  before:     ${a.slice(Math.max(0, at - 4), at).join(" | ")}\n  JavaScript: ${a.slice(at, at + 3).join(" | ")}\n  Luau:       ${b.slice(at, at + 3).join(" | ")}`;
}

/** The forms that a program has, of those that are worth counting. */
function forms(tree) {
	const found = new Set();
	const functions = new Map();
	const has = (node, test) => Array.isArray(node) ? node.some(n => has(n, test)) : !!node && typeof node === "object" && (test(node) || Object.values(node).some(n => has(n, test)));
	const yields = node => has(node, n => n.k === "yield");
	const calls = (node, name) => has(node, n => (n.k === "call" || n.k === "fnref") && n.f === name);
	const visit = (node, loop) => {
		if (Array.isArray(node)) return node.forEach(n => visit(n, loop));
		if (!node || typeof node !== "object") return;
		switch (node.k) {
			case "function":
				functions.set(node.n, node);
				if (calls(node.body, node.n)) found.add("a function that runs itself");
				if (node.params.some(p => p.d)) found.add("a default parameter");
				if (node.params.some(p => p.rest)) found.add("a `...` parameter");
				if (node.params.some(p => p.parts)) found.add("a pattern as a parameter");
				if (loop && has(node.body, n => n.k === "var" && n.n === loop)) found.add("a function in a loop that captures its variable");
				break;
			case "for": case "forof": case "while": case "dowhile":
				if (node.c && yields(node.c.e)) found.add(`\`yield*\` in the condition of a \`${node.k === "for" ? "for" : "while"}\``);
				loop = node.n ?? loop;
				break;
			case "switch": if (yields(node.on) || node.cases.some(c => yields(c.v))) found.add("`yield*` in a `switch`"); else found.add("a `switch`"); break;
			case "unpack": if (yields(node.e) || node.items.some(x => x.d && yields(x.d))) found.add("`yield*` in a destructuring"); else found.add("a destructuring"); break;
			case "template": if (yields(node.parts)) found.add("`yield*` in a template"); break;
			case "logical": if (yields(node.e)) found.add(node.op === "??=" ? "`??= yield*`" : "`||= yield*` or `&&= yield*`"); break;
			case "try": found.add(node.finally ? "a `try` with `finally`" : "a `try` with `catch`"); break;
			case "run": found.add("`Effect.run`"); break;
		}
		for (const n of Object.values(node)) visit(n, loop);
	};
	visit(tree.body);
	// those of the functions that each one calls
	const called = new Map();
	const names = node => {
		const out = new Set();
		has(node, n => { if ((n.k === "call" || n.k === "fnref") && functions.has(n.f)) out.add(n.f); return false; });
		return out;
	};
	for (const [name, f] of functions) called.set(name, names(f.body));
	for (const [name, others] of called) for (const other of others) {
		if (name === other) continue;
		if (called.get(other).has(name)) found.add("two functions that run each other");
		if (+other.slice(1) > +name.slice(1)) found.add("a function declared after the one that runs it");
	}
	return found;
}

if (values.show) {
	const p = make(+values.show, +values.size);
	compare([p]);
	if (p.refused) console.log(`${p.code}\n--------\nrefused: ${p.refused}`);
	else console.log(`${p.code}\n--------\n${fs.readFileSync(p.file, "utf8")}\n--------\n${p.got === p.said ? `the same\n${p.said}` : parting(p)}`);
	process.exit(p.got === p.said && !p.refused ? 0 : 1);
}

const from = +values.from, count = +values.count, sizes = values.sizes.split(",").map(Number), start = Date.now();
const counted = {}, refused = {}, ends = { ok: 0, failed: 0, bug: 0 };
let different = 0, large = 0, ran = 0, lines = 0, deep = 0;
for (let at = 0; at < count; at += BATCH) {
	const list = [];
	for (let i = at; i < Math.min(at + BATCH, count); i++) {
		const p = make(from + i, sizes[i % sizes.length]);
		if (p.yields > MOST_YIELDS) large++; else list.push(p);
	}
	compare(list);
	for (const p of list) {
		if (p.refused) {
			if (TOO_LARGE.test(p.refused)) large++;
			else (refused[p.refused.replace(/^.*?:\d+:\d+:? */, "")] ??= []).push(`${p.seed} (size ${p.size})`);
			continue;
		}
		// Luau lets about 200 threads start one inside another, and JavaScript has no such end. With less fuel a program stays under it.
		if (p.got !== p.said && p.got.includes("stack overflow")) {
			const again = make(p.seed, p.size, 90);
			compare([again]);
			deep++;
			Object.assign(p, again);
		}
		ran++;
		lines += p.said.split("\n").length;
		for (const [, end] of p.said.matchAll(/^run \d+ (ok|failed|bug) /gm)) ends[end]++;
		for (const form of forms(p.tree)) counted[form] = (counted[form] ?? 0) + 1;
		if (p.said.includes("FAULT") || p.said.includes("JS ")) {
			different++;
			console.log(`NOT A PROGRAM, seed ${p.seed} size ${p.size}\n${p.said.slice(p.said.search(/FAULT|JS /)).slice(0, 600)}`);
		} else if (p.got !== p.said && different++ < 5) console.log(`DIFFERENT ${parting(p)}`);
	}
}
console.log(`${count} programs, seeds ${from} to ${from + count - 1}, sizes ${sizes}: ${ran} ran, ${different} different, ${((Date.now() - start) / 1000).toFixed(0)} s`);
console.log(`${lines} lines said; runs ended: ${ends.ok} with a value, ${ends.failed} with a failure, ${ends.bug} with a bug${deep ? `; ${deep} were too deep for Luau, and ran again with less fuel` : ""}`);
if (large) console.log(`${large} are larger than Luau takes: more than ${MOST_YIELDS} \`yield*\` or 200 variables in one function`);
console.log("programs with: " + Object.entries(counted).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(", "));
const all = Object.entries(refused);
for (const [why, seeds] of all.slice(0, 20)) console.log(`REFUSED ${seeds.length}: ${why}\n  seeds ${seeds.slice(0, 5).join(", ")}`);
process.exitCode = different || all.length ? 1 : 0;
