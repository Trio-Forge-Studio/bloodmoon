// node golden/edits.mjs EXE [--watch] [--steps N] [--seed N] [--ids full|short|tiny] [--plain] [--versions]
// Holds that in a project with Flamework a build after an edit leaves what roblox-ts leaves after the
// same edits, byte for byte. (golden/rebuild.mjs holds that it means what a full build means.)
// Makes up a project whose files import each other's types, guard them and hold services, edits two
// copies of it at random, and has EXE build one and stock roblox-ts the other: with `incremental`,
// each in a new process, or with --watch, each going on by itself. --plain leaves `incremental` out.
// With --versions the project has another `@rbxts/t` than `@flamework/core`, as many have.
//
// Two differences are allowed, by name: after an edit to a global declaration, roblox-ts leaves the
// files that use it as they were, and after one to what a file adds to a module with
// `declare module`, the module itself. There EXE has to have what a full build of roblox-ts has, but for
// the order of a union. An identifier that hangs on the salt counts as the name `flamework.build` has
// for it, so a wrong one is a difference too: before it begins, the script puts one in and looks.
// Needs `node oracle-flamework/setup.mjs` once. The seed is printed; with it, everything comes again.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { settled } from "./unions.mjs";

const packages = path.join(import.meta.dirname, "../oracle-flamework/node_modules");
const cli = path.join(packages, "roblox-ts/out/CLI/cli.js");
const args = process.argv.slice(2);
const flag = name => args.includes(name) && args.splice(args.indexOf(name), 1).length > 0;
const option = (name, otherwise) => (args.includes(name) ? args.splice(args.indexOf(name), 2)[1] : otherwise);
const watches = flag("--watch");
const isPlain = flag("--plain");
const hasVersions = flag("--versions");
const steps = Number(option("--steps", 40));
const seed = Number(option("--seed", 1));
const ids = option("--ids", ["full", "short", "tiny"][seed % 3]);
if (args[0] === undefined) throw new Error("name the compiler to run");
const ours = [path.resolve(args[0])];
const stock = [process.execPath, cli];

let state = seed;
const below = n => {
	state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
	return Math.floor((state / 2 ** 32) * n);
};
const pick = list => list[below(list.length)];
const chance = n => below(n) === 0;

// The project, as what its files say.
const WORDS = ["zebra", "apple", "kiwi", "fig", "melon"];
const folders = ["shared", "server", "client"];
let next = 0;
let mods = [];
const globals = { Late: "number", Ambient: "number" };
let addition = { to: 0, type: "string" };
const by = id => mods.find(m => m.id === id);
/** The module `to` as `from` imports it. */
const spec = (from, to) => {
	const s = path.posix.relative(path.posix.dirname(from), to.replace(/\.ts$/, ""));
	return s.startsWith(".") ? s : `./${s}`;
};
/** The modules `m` may import: only those before it, so that none leads back to itself. */
const older = m => mods.filter(o => o.id < m.id);
/** Whether `m` may import more than types of `o`: no side may reach into another. */
const canImport = (m, o) => ["shared", m.path.split("/")[1]].includes(o.path.split("/")[1]);
const someWords = () => [...new Set([pick(WORDS), pick(WORDS), pick(WORDS)])].map(w => `"${w}"`).join(" | ");
const aType = m => {
	const shapes = older(m).map(o => `S${o.id}`);
	const plain = () => pick(["number", "string", "boolean", "Vector3", "string[]", "Map<string, number>"]);
	const shape = () => (shapes.length === 0 ? plain() : `${pick(shapes)}${pick(["", "", "[]", " | number", " | undefined"])}`);
	return pick([plain, someWords, someWords, shape, shape, () => (chance(2) ? pick(["LateShape", "AmbientShape"]) : plain())])();
};
const field = m => ({ name: `f${next++}`, type: aType(m), isOptional: chance(5) });
const module = () => {
	const id = next++;
	const m = { id, path: `src/${pick(folders)}/${pick(["", "", "deep/"])}${pick(["a", "k", "z"])}${id}.ts`, fields: [], isGuarded: chance(2), isService: chance(3), needs: undefined, passes: undefined, word: undefined, note: 0, own: 0, seen: "", fault: undefined };
	for (let n = 1 + below(3); n > 0; n--) m.fields.push(field(m));
	return m;
};
const needed = m => {
	const names = m.fields.flatMap(f => [...f.type.matchAll(/\bS(\d+)\b/g)].map(x => Number(x[1])));
	return [...new Set(names)];
};
/** The module that `m` has the interface of the module `id` from: itself, or one that passes it on. */
const giver = (m, id) => mods.find(o => o.passes === id && o.id < m.id) ?? by(id);
/** What to test of an interface of `m`: a field, or what lies in it. How that is written in Luau hangs on its type. */
const tested = m => {
	const f = m.fields[0];
	const inner = f.isOptional ? undefined : /^S(\d+)$/.exec(f.type);
	return inner ? `${f.name}.${tested(by(Number(inner[1])))}` : f.name;
};
const textOf = m => {
	const lines = [];
	const core = [...(m.isGuarded || m.isService ? ["Flamework"] : []), ...(m.isService ? ["Service"] : [])];
	if (core.length > 0) lines.push(`import { ${core.join(", ")} } from "@flamework/core";`);
	for (const id of needed(m)) lines.push(`import type { S${id} } from "${spec(m.path, giver(m, id).path)}";`);
	if (m.passes !== undefined) lines.push(`export type { S${m.passes} } from "${spec(m.path, by(m.passes).path)}";`);
	if (m.needs !== undefined && m.isService) lines.push(`import { Service${m.needs} } from "${spec(m.path, by(m.needs).path)}";`);
	lines.push(`export interface S${m.id} {`, ...m.fields.map(f => `\t${f.name}${f.isOptional ? "?" : ""}: ${f.type};`), "}");
	if (m.word !== undefined) lines.push(`export const word${m.id} = "${m.word}";`);
	if (m.isGuarded) lines.push(`export const isS${m.id} = Flamework.createGuard<S${m.id}>();`);
	if (m.isService) {
		const holds = m.needs === undefined ? "" : `\n\tconstructor(readonly other: Service${m.needs}) {}`;
		lines.push(`@Service()\nexport class Service${m.id} {${holds}\n\treadonly power = ${m.note};\n}`);
		if (m.needs !== undefined) lines.push(`export const other${m.id} = Flamework.id<Service${m.needs}>();`);
	}
	for (const id of needed(m)) if (isAsked(id)) lines.push(`export const has${m.id}S${id} = (x: S${id}) => (x.${tested(by(id))} ? 1 : 2);`);
	// It shows nothing to other files. But types are made on the way, and that can turn a union in their guards.
	if (m.own > 0) lines.push(`function own${m.id}(): number {\n\tconst seen: ${m.seen} = ${m.seen.split(" | ")[0]};\n\treturn seen.size() + ${m.own};\n}`);
	if (m.note > 0) lines.push(`export const note${m.id} = ${m.note};`);
	if (m.fault !== undefined) lines.push(m.fault);
	return `${lines.join("\n")}\n`;
};
/** Every file of the source, by path. */
const source = () => {
	const out = new Map(mods.map(m => [m.path, textOf(m)]));
	out.set("src/shared/globals.ts", `export {};\ndeclare global {\n\tinterface LateShape {\n\t\tsize: ${globals.Late};\n\t}\n}\n`);
	out.set("src/shared/ambient.d.ts", `interface AmbientShape {\n\tsize: ${globals.Ambient};\n}\n`);
	const to = by(addition.to);
	if (to !== undefined) out.set("src/shared/more.ts", `export {};\ndeclare module "${spec("src/shared/more.ts", to.path)}" {\n\tinterface S${to.id} {\n\t\tmore: ${addition.type};\n\t}\n}\n`);
	for (const [name, call] of [["server/main.server.ts", "ignite"], ["client/main.client.ts", "ignite"]]) out.set(`src/${name}`, `import { Flamework } from "@flamework/core";\nFlamework.${call}();\n`);
	return out;
};
/** Whether the file at `f` uses a global declaration, by itself or in what it imports. */
const usesGlobal = f => {
	const seen = new Set();
	const look = m => m !== undefined && !seen.has(m.id) && (seen.add(m.id), m.fields.some(x => /LateShape|AmbientShape/.test(x.type)) || needed(m).some(id => look(by(id))));
	return look(mods.find(m => made(m.path) === f));
};
const made = f => f.replace(/^src\//, "out/").replace(/\.ts$/, ".luau");

/** The modules that anything was added to, as a full build has them. */
const addedTo = new Set();
const isAddedTo = f => mods.some(m => addedTo.has(m.id) && made(m.path) === f);

const isNeeded = m => mods.some(o => needed(o).includes(m.id) || o.needs === m.id || o.passes === m.id) || addition.to === m.id;
/** Whether `m` leads to the module `id`. */
const leadsTo = (m, id, seen = new Set()) => m.id === id || (!seen.has(m.id) && (seen.add(m.id), [...needed(m), m.needs, m.passes].some(n => n !== undefined && leadsTo(by(n), id, seen))));
/** One of the two modules that most others lead to. */
const hub = () => pick([...mods].sort((a, b) => mods.filter(m => leadsTo(m, b.id)).length - mods.filter(m => leadsTo(m, a.id)).length).slice(0, 2));
/** Changes `m` in a way that no other file sees. */
const unseen = m => { m.own++; m.seen = someWords(); return `what only ${m.path} sees: ${m.seen}`; };
const isAsked = id => id % 4 !== 0;
/** Another type for the first field of a module of which one without a guard asks whether that is true. */
const anotherTruth = () => {
	const m = pick(mods.filter(o => isAsked(o.id) && mods.some(x => !x.isGuarded && needed(x).includes(o.id))));
	if (m === undefined) return undefined;
	const f = m.fields[0];
	f.type = pick(["number", "string", "boolean"].filter(x => x !== f.type));
	return `another truth of ${f.name} in ${m.path}: ${f.type}`;
};
const kinds = [
	() => { const m = pick(mods); const f = pick(m.fields); f.type = aType(m); return `another type of ${f.name} in ${m.path}: ${f.type}`; },
	() => { const m = pick(mods); const f = pick(m.fields); f.type = aType(m); return `another type of ${f.name} in ${m.path}: ${f.type}`; },
	() => { const m = pick(mods); const f = field(m); m.fields.splice(below(m.fields.length + 1), 0, f); return `a field in ${m.path}: ${f.type}`; },
	() => { const m = pick(mods); if (m.fields.length < 2) return undefined; m.fields.splice(below(m.fields.length), 1); return `a field less in ${m.path}`; },
	() => { const m = pick(mods); m.note++; return `the inside of ${m.path}`; },
	() => { const m = pick(mods); m.note++; return `the inside of ${m.path}`; },
	() => unseen(hub()),
	() => unseen(hub()),
	() => unseen(hub()),
	() => unseen(pick(mods)),
	() => { const m = hub(); const f = m.fields[0]; f.type = aType(m); return `another type of ${f.name} in the hub ${m.path}: ${f.type}`; },
	// Files without a guard keep their text then, and only their Luau asks in other words whether it is true.
	() => anotherTruth(),
	() => anotherTruth(),
	() => { const m = pick(mods); const o = pick(older(m)); if (o === undefined) return undefined; m.passes = m.passes === undefined ? o.id : undefined; return m.passes === undefined ? `${m.path} passes nothing on` : `${m.path} passes S${o.id} on`; },
	() => { const m = pick(mods); m.word = pick(WORDS); return `the word "${m.word}" in ${m.path}`; },
	() => { const m = pick(mods); m.isGuarded = !m.isGuarded; return `${m.isGuarded ? "a" : "no"} guard in ${m.path}`; },
	() => { const m = pick(mods); if (mods.some(o => o.needs === m.id)) return undefined; m.isService = !m.isService; if (!m.isService) m.needs = undefined; return `${m.isService ? "a" : "no"} service in ${m.path}`; },
	() => { const m = pick(mods.filter(x => x.isService)); if (m === undefined) return undefined; const o = pick(older(m).filter(x => x.isService && canImport(m, x))); m.needs = o?.id; return `${m.path} asks for ${o?.path}`; },
	() => { const m = module(); mods.push(m); return `${m.path} is new`; },
	() => { const m = pick(mods); if (isNeeded(m) || mods.length < 5) return undefined; mods.splice(mods.indexOf(m), 1); return `${m.path} goes`; },
	() => { const m = pick(mods); const was = m.path; m.path = m.path.replace(/([akz])(\d+)\.ts$/, (_, c, n) => `${{ a: "k", k: "z", z: "a" }[c]}${n}.ts`); return `${was} is ${m.path}`; },
	() => { const name = pick(["Late", "Ambient"]); globals[name] = pick(["number", "string", "boolean", '"zebra" | "apple"'].filter(t => t !== globals[name])); return `the global ${name}Shape: ${globals[name]}`; },
	() => { addition = { to: chance(2) ? pick(mods).id : addition.to, type: pick(["string", "number", '"kiwi" | "fig"']) }; return `what is added to ${by(addition.to)?.path}: ${addition.type}`; },
	() => { const m = pick(mods); m.fault = pick([`export const wrong: number = "x";`, `export const wrong = ;`]); return `an error in ${m.path}`; },
];
/** Changes the project, and says how. After an error it is always taken back, now and then with more. */
const edit = () => {
	const said = [];
	for (const m of mods) if (m.fault !== undefined) { m.fault = undefined; said.push(`${m.path} is right again`); }
	const count = said.length > 0 ? below(2) : 1 + (chance(4) ? 1 + below(2) : 0);
	for (let left = count; left > 0; ) {
		const what = pick(said.length > 0 && said[0].includes("right again") ? kinds.slice(0, -1) : kinds)();
		if (what === undefined) continue;
		said.push(what);
		left--;
	}
	return said.join(", and ");
};

const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-edits-")));
const list = (dir, at = "") => !fs.existsSync(path.join(dir, at)) ? [] : fs.readdirSync(path.join(dir, at), { withFileTypes: true }).flatMap(e => (e.isDirectory() ? list(dir, path.posix.join(at, e.name)) : [path.posix.join(at, e.name)]));
const put = (dir, f, text) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), text); };
/** Has the source in `dir` be `now`, and leaves alone what is so already. */
const lay = (dir, now) => {
	for (const f of list(dir, "src")) if (!now.has(f)) fs.rmSync(path.join(dir, f));
	for (const [f, t] of now) if (!fs.existsSync(path.join(dir, f)) || fs.readFileSync(path.join(dir, f), "utf8") !== t) put(dir, f, t);
};
const game = path.join(import.meta.dirname, "flamework/games/arena");
const begin = (name, now) => {
	const dir = path.join(temp, name);
	fs.rmSync(dir, { recursive: true, force: true });
	for (const f of ["package.json", "default.project.json"]) put(dir, f, fs.readFileSync(path.join(game, f)));
	const config = JSON.parse(fs.readFileSync(path.join(game, "tsconfig.json"), "utf8"));
	const plugin = { transform: "rbxts-transformer-flamework", salt: "bloodmoon", ...(ids === "full" ? {} : { idGenerationMode: ids }) };
	Object.assign(config.compilerOptions, { plugins: [plugin] }, isPlain ? {} : { incremental: true, tsBuildInfoFile: "out/tsconfig.tsbuildinfo" });
	put(dir, "tsconfig.json", JSON.stringify(config));
	// Copies, as in `oracle-flamework/games.mjs`.
	for (const [to, from] of hasVersions ? Object.entries(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "flamework/games/versions/installed.json"), "utf8"))) : [])
		fs.cpSync(path.join(packages, from), path.join(dir, "node_modules", to), { recursive: true, filter: f => !path.relative(path.join(packages, from), f).split(path.sep).includes("node_modules") });
	for (const scope of fs.readdirSync(packages).filter(n => !n.startsWith("."))) {
		for (const p of scope.startsWith("@") ? fs.readdirSync(path.join(packages, scope)).map(n => `${scope}/${n}`) : [scope]) {
			if (fs.existsSync(path.join(dir, "node_modules", p))) continue;
			fs.mkdirSync(path.dirname(path.join(dir, "node_modules", p)), { recursive: true });
			fs.symlinkSync(path.join(packages, p), path.join(dir, "node_modules", p), "junction");
		}
	}
	lay(dir, now);
	return dir;
};

const pause = ms => new Promise(done => setTimeout(done, ms));
const bare = said => said.replace(/\x1b\[[0-9;]*[A-Za-z]|\x1bc/g, "");
/** One compiler and its copy of the project. */
class Side {
	constructor(name, command, now) {
		this.command = command;
		this.dir = begin(name, now);
		this.said = "";
		this.ends = 0;
		this.isOver = true;
	}
	#start() {
		this.isOver = false;
		const p = (this.process = spawn(this.command[0], [...this.command.slice(1), "-w"], { cwd: this.dir }));
		for (const from of [p.stdout, p.stderr]) from.on("data", d => { this.said += d; this.ends += (String(d).match(/Watching for file changes/g) ?? []).length; });
		p.on("close", () => (this.isOver = true));
	}
	/** Has it build what the source is `now`. Answers whether that was right. */
	async build(now) {
		if (!watches) {
			lay(this.dir, now);
			const done = spawnSync(this.command[0], this.command.slice(1), { cwd: this.dir, encoding: "utf8" });
			this.said = bare(`${done.stdout}${done.stderr}`);
			return done.status === 0;
		}
		this.said = "";
		const before = this.ends;
		lay(this.dir, now);
		// roblox-ts with Flamework ends when a type is wrong.
		if (this.isOver) this.#start();
		for (let n = 0; this.ends === before && !this.isOver; n++) {
			if (n > 2400) throw new Error(`${this.command.at(-1)} did not build:\n${this.said}`);
			await pause(50);
		}
		// Flamework writes its own files after the message, and two saves can be two builds.
		for (let last = -1, calm = 0; calm < 8 && !this.isOver; last = this.ends) {
			calm = this.ends === last ? calm + 1 : 0;
			await pause(100);
		}
		this.said = bare(this.said);
		return !this.isOver && /Found 0 errors\. Watching for file changes\.\s*(\[Flamework\][^\n]*\s*)*$/.test(this.said);
	}
	/** What is there, by path, with the names that identifiers stand for. */
	files() {
		const known = new Map();
		const at = path.join(this.dir, "flamework.build");
		if (ids !== "full" && fs.existsSync(at)) {
			const build = JSON.parse(fs.readFileSync(at, "utf8"));
			for (const [name, id] of [...Object.entries(build.identifiers ?? {}), ...Object.entries(build.stringHashes ?? {})]) known.set(id, name);
		}
		const out = new Map();
		for (const f of [...list(this.dir, "out"), ...list(this.dir, "include/flamework"), "flamework.build"]) {
			if (f.endsWith(".tsbuildinfo") || !fs.existsSync(path.join(this.dir, f))) continue;
			const text = fs.readFileSync(path.join(this.dir, f), "utf8");
			out.set(f, text.replace(/"((?:[^"\\]|\\.)*)"/g, (all, s) => (known.has(s) ? `<${known.get(s)}>` : all)));
		}
		return out;
	}
	end() { if (!this.isOver) this.process.kill(); }
}

/**
 * By file that differs: why it may not. `full` gives what a full build of roblox-ts leaves. With `isNew`
 * something every file sees changed, or what is added to a module: what both have can be out of date then.
 */
const compare = (a, b, isLate, full, n = 0, isNew = false) => {
	const wrong = [];
	let late = 0;
	for (const f of new Set([...a.keys(), ...b.keys()])) {
		if (a.get(f) === b.get(f)) {
			if (isNew && (usesGlobal(f) || isAddedTo(f)) && settled(a.get(f)) !== settled(full().get(f) ?? "")) wrong.push([f, "what it sees without an import changed, and EXE left it as roblox-ts does"]);
			continue;
		}
		if (!a.has(f) || !b.has(f)) { wrong.push([f, a.has(f) ? "only EXE leaves it" : "EXE does not leave it"]); continue; }
		if ((isLate && usesGlobal(f)) || (n > 0 && isAddedTo(f))) {
			const whole = settled(full().get(f) ?? "");
			if (settled(a.get(f)) === whole && settled(b.get(f)) !== whole) { late++; continue; }
			wrong.push([f, "it uses a global declaration that changed or is added to, and either is not what a full build has, or roblox-ts has that too"]);
			continue;
		}
		const x = a.get(f).split("\n"), y = b.get(f).split("\n");
		const at = x.findIndex((line, i) => line !== y[i]);
		wrong.push([f, `line ${at + 1}\n    EXE        ${x[at]}\n    roblox-ts  ${y[at]}`]);
	}
	return [wrong, late];
};

for (let n = 0; n < 9; n++) mods.push(module());
// Something has to have an identifier, or no wrong one can show.
if (!mods.some(m => m.isService)) mods[0].isService = true;
addition.to = mods[2].id;
let now = source();
const sides = [new Side("ours", ours, now), new Side("stock", stock, now)];
const past = [];
let bad = 0, late = 0, faults = 0;
// What both had when the code was last right.
let before;
// Whether a global declaration changed since roblox-ts last made everything.
let isLate = false;
// Whether one did since the code was last right, or an addition to a module.
let isNew = false;
try {
	for (let n = 0; n <= steps && bad === 0; n++) {
		const was = JSON.stringify(globals), wasAdded = JSON.stringify(addition);
		if (n > 0) past.push(edit());
		addedTo.add(addition.to);
		const last = now;
		now = source();
		// An edit can say what was there already. Nobody who watches builds then.
		if (watches && n > 0 && now.size === last.size && [...now].every(([f, text]) => last.get(f) === text)) continue;
		const [one, other] = await Promise.all(sides.map(s => s.build(now)));
		if (JSON.stringify(globals) !== was) isLate = isNew = true;
		if (JSON.stringify(addition) !== wasAdded) isNew = true;
		const fail = why => {
			bad++;
			console.log(`step ${n} of seed ${seed}: ${why}\n  ${past.slice(-6).join("\n  ")}`);
		};
		if (one !== other) { fail(`EXE is ${one ? "right" : "wrong"}, roblox-ts is ${other ? "right" : "wrong"}\n${sides[one ? 1 : 0].said.slice(-1500)}`); break; }
		if (!one) faults++;
		const [a, b] = sides.map(s => s.files());
		let whole;
		const full = () => {
			if (whole !== undefined) return whole;
			const side = new Side("full", stock, now);
			const done = spawnSync(stock[0], stock.slice(1), { cwd: side.dir, encoding: "utf8" });
			if (done.status !== 0) throw new Error(`a full build is wrong:\n${done.stdout}${done.stderr}`);
			return (whole = side.files());
		};
		if (n === 0) {
			if (!one) throw new Error(`the project is wrong from the start:\n${sides[1].said}`);
			// One wrong identifier has to show.
			const f = [...a.keys()].find(f => /defineMetadata\(\w+, "identifier", ["<]/.test(a.get(f)));
			const spoiled = new Map(a).set(f, a.get(f).replace(/("identifier", )["<][^">]*[">]/, '$1"xx"'));
			if (compare(spoiled, a, false, full)[0].length !== 1) throw new Error("a wrong identifier goes unnoticed");
		}
		if (!one) {
			// Then both have to leave what was there.
			const changed = [["EXE", a, before[0]], ["roblox-ts", b, before[1]]].flatMap(([who, now, was]) => [...new Set([...now.keys(), ...was.keys()])].filter(f => now.get(f) !== was.get(f)).map(f => `${who} changed ${f}`));
			if (changed.length > 0) fail(changed.join("\n  "));
			continue;
		}
		before = [a, b];
		const [wrong, more] = compare(a, b, isLate, full, n, isNew);
		isNew = false;
		late += more;
		if (wrong.length > 0) fail(wrong.map(([f, why]) => `${f}: ${why}`).join("\n  "));
	}
} finally {
	for (const s of sides) s.end();
}
if (bad === 0) fs.rmSync(temp, { recursive: true, force: true });
else console.log(`the projects are in ${temp}`);
console.log(`seed ${seed}, ids ${ids}${watches ? ", watching" : ""}${isPlain ? ", without incremental" : ""}${hasVersions ? ", two versions of t" : ""}: ${past.length} edits, ${faults} of them wrong for both, ${late} times a file that uses a global declaration or is added to was right only here`);
process.exitCode = bad === 0 ? 0 : 1;
