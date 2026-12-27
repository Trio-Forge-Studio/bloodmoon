// Building again, for `meet.mjs --again`: a folder with many of the projects of `meet_files.mjs`, and an edit in one
// of them that keeps every name but changes what stands behind it. What comes out over the last build must be what
// a build from nothing gives: the same files and the same words. Only Bloodmoon is asked. Files also move, appear before
// others of their name, and go. With Flamework, the members of a union may stand in another order, as with roblox-ts.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { random } from "./gen.mjs";
import { JSX, project, route } from "./meet_files.mjs";
import { met } from "./meet_flamework.mjs";
import { compilerOptions } from "../../oracle-flamework/options.mjs";
import { settled } from "../unions.mjs";

const binary = path.resolve(process.env.BLOODMOON ?? path.join(import.meta.dirname, "../../bloodmoon.exe"));
const oracle = path.join(import.meta.dirname, "../../oracle");
const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-again-")));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));

/** The same exports made in another way, each a list of `[what it finds, what it puts there]`. */
const EDITS = {
	counter: [[/export let (count\d+)/, "export const $1: number"], [/export const (count\d+): number/, "export let $1"], [/^count\d+ \+= 1;$/m, ""], [/(count\d+) = \d+/, "$1 = 77"]],
	bump: [[/export function (bump\d+)\(by = 1\) \{(.*)\}$/m, "export const $1 = (by = 1) => {$2};"], [/export const (bump\d+) = \(by = 1\) => \{(.*)\};$/m, "export function $1(by = 1) {$2}"]],
	klass: [[/ go\(x: number\) \{ return ([^}]*); \}/, " go = (x: number) => $1;"], [/static create\(\) \{ return new (Base\d+)\(\); \}/, "static create = () => new $1();"], [/static made = 0/, "static made = 5"], [/(?<=class Base\d+ \{ )/, "extra = 1; "]],
	fixed: [[/export const enum (Fixed\d+)/, "export enum $1"], [/export enum (Fixed\d+)/, "export const enum $1"], [/(?<=enum Fixed\d+ \{ A, B = )\d+/, "9"], [/C = "c", D/, "C = \"other\", D"]],
	list: [[/export enum (List\d+)/, "export const enum $1"], [/(?<=enum List\d+ \{ A, B = )\d+/, "8"], [/(?<=enum List\d+ \{ )A, /, "Z, A, "]],
	space: [[/export let w = 2/, "export let w = 6"], [/export const v = \d+/, "export let v = 9"], [/export function f\(x: number\) \{ return ([^}]*); \}/, "export const f = (x: number) => $1;"], [/export const z = 3/, "export let z = 3"]],
	object: [[/ m\(x: number\) \{ return this\.n \+ x; \}/, " m: (x: number) => x"], [/ m: \(x: number\) => x/, " m(x: number) { return this.n + x; }"], [/ f: \(x: number\) => x/, " f(x: number) { return x; }"], [/export const (thing\d+) =/, "export let $1 ="]],
	tuple: [[/return \$tuple\(x, "s"\)/, "return [x, \"s\"] as [number, string]"], [/return \[x, "s"\] as \[number, string\]/, "return $tuple(x, \"s\")"], [/export function (pair\d+)\(x: number\) \{ return ([^}]*); \}/, "export const $1 = (x: number) => $2;"]],
	parts: [[/export const \{ a: (first\d+)/, "export let { a: $1"]],
	generator: [[/export function\* (steps\d+)\(n = 2\) \{.*\}$/m, "export function $1(n = 2) { return [n]; }"], [/export function (steps\d+)\(n = 2\) \{ return \[n\]; \}/, "export function* $1(n = 2) { yield n; }"], [/export function\* (steps\d+)\(n = 2\) \{.*\}$/m, "export function $1(n = 2) { return new Set([n]); }"]],
	later: [[/export async function (later\d+)\(\) \{ return (\d+); \}/, "export const $1 = () => Promise.resolve($2);"]],
	arrow: [[/export const (arrow\d+) = \(x: number, \.\.\.more: number\[\]\) => (.*);$/m, "export function $1(x: number, ...more: number[]) { return $2; }"], [/export const (arrow\d+)/, "export let $1"]],
	served: [
		[/ run\(x: number\): number;/, " run: (x: number) => number;"], [/ run: \(x: number\) => number;/, " run(x: number): number;"], [/ n: number; items:/, " n: string; items:"], [/ n: string; items:/, " n: boolean; items:"], [/ n: number; items:/, " n: number | undefined; items:"], [/ items: number\[\];/, " items: Set<number>;"], [/ items: Set<number>;/, " items: string;"],
		[/ items: number\[\];/, " items: Map<string, number>;"], [/ items: number\[\];/, " items: Generator<number>;"], [/ o\?: number;/, " o?: string;"], [/ o\?: number;/, " o?: { a: 1 };"], [/ two\(\): number \}/, " two(): LuaTuple<[number, string]> }"], [/ two\(\): LuaTuple<\[number, string\]> \}/, " two(): number }"], [/export const (get\d+) = \(\) => (served\d+);/, "export function $1() { return $2; }"],
		[/ held: T\) \{\} give\(\) \{ return this\.held; \}/, " held: T) {} give = () => this.held;"], [/<T = (Inner\d+)>/, "<T extends $1 = $1>"], [/export const (via\d+) = (t\d+);/, "export { $2 as $1 };"],
	],
	type: [[/export interface (Shape\d+) \{ s: number \}/, "export class $1 { s = 1; }"], [/export interface (Shape\d+) \{ s: number \}/, "export type $1 = { s: number };"]],
	others: [[/^export \* from .*$/m, ""], [/^export \* as (\w+) from (.*)$/m, "import * as $1 from $2\nexport { $1 };"], [/^import \{ type /m, "import { "], [/^import "/m, "// import \""], [/^export default (?=function|async function|class)/m, "export default ("], [/"a": 1/, "\"a\": 5"], [/"b": "s"/, "\"b\": 3"], [/declare let opt: Rec \| undefined/, "let opt: Rec | undefined"], [/^use\(/m, "print("]],
};

/**
 * Two interfaces that fit each other, one with a method and one with a function, in one list. Which of them is met first
 * decides how the list is called, and an edit of `early.ts` can change that. The build after it leaves the old call:
 * a known fault (#632), told apart from the others.
 */
const FIT = {
	"service.ts": "export interface Service { onInit(): void }\n",
	"screen.ts": "export interface Screen { onInit: () => void }\n",
	"start.ts": "import { Screen } from \"./screen\";\nimport { Service } from \"./service\";\nexport function start(service: Service, screen: Screen) {\n\tfor (const each of [service, screen]) each.onInit();\n\t(1 > 2 ? screen : service).onInit();\n}\n",
	"early.ts": "import { Screen } from \"./screen\";\nexport const early = (x: Screen) => x.onInit();\n",
};
const FIT_EDITS = [[/import \{ Screen \} from "\.\/screen";(\nexport const early = \(x: )Screen/, "import { Service } from \"./service\";$1Service"], [/import \{ Service \} from "\.\/service";(\nexport const early = \(x: )Service/, "import { Screen } from \"./screen\";$1Screen"]];
/** Whether two texts differ only in how something is called, and what a list with both kinds is. */
const isKnown = (x, y) => /\/fit\/start\.luau$/.test(x) && y[0].replace(/:onInit/g, ".onInit") === y[1].replace(/:onInit/g, ".onInit");

/** What Flamework reads of a type or a decorator, made in another way. */
const FLAMEWORK_EDITS = [
	[/count: number;/, "count: string;"], [/count: string;/, "count: number | undefined;"], [/part\?: Part;/, "part?: Model;"], [/tags: Set<string>;/, "tags: string[];"], [/inner: \{ deep: boolean \}/, "inner: { deep: number; more?: Item }"], [/x: number \} \|/, "x: Vector3 } |"], [/kind: "b"; y: string/, "kind: \"c\"; y: string"], [/value: T; more\?: T\[\]/, "value: T[]; more?: T"], [/enum Fixed \{ A, B = 4/, "enum Fixed { A, B = 7"], [/enum Listed \{ A, B = 4/, "enum Listed { A, B = 5, C = 6"],
	[/@Service\(\)\nexport class Shop/, "@Service({ loadOrder: 5 })\nexport class Shop"], [/constructor\(readonly shop: Shop\) \{\}/, "constructor(readonly shop: Shop, readonly other: Shop) {}"], [/export class Shop implements OnStart/, "export class Shop implements OnStart, OnInit"], [/onStart\(\) \{\}\n/, "onStart() {}\n\tonInit() {}\n"], [/sell\(x: number\) \{ return \(this\.price \+= x\); \}/, "sell = (x: number) => (this.price += x);"],
	[/export interface Item \{/, "export interface Item { added: CFrame;"], [/export const isItem = Flamework\.createGuard<Item>\(\)/, "export const isItem = Flamework.createGuard<Item | string>()"], [/^@Controller\(\)$/m, "@Service()"], [/tag: "T"/, "tag: \"U\""], [/defaults: \{ n: 1 \}/, "defaults: { n: 3 }"], [/n: number; o\?: string \}/, "n: number; o?: string; z?: boolean }"], [/hit\(x: number, y\?: Item\)/, "hit(x: string, y?: Kind)"],
];

/** Every import of `text`, a file at `from`, as it is when that stands at `to`. `moves` are files that have other places too. */
function rerouted(files, text, from, to, moves = {}) {
	return text.replace(/(?<=(?:from|import) ")\.[^"]*(?=")/g, path_ => {
		const at = path.posix.join(path.posix.dirname(from), path_);
		const target = [at, `${at}.ts`, `${at}.tsx`, `${at}/index.ts`, `${at}/index.tsx`].find(name => name in files);
		return target === undefined ? path_ : route(to, moves[target] ?? target);
	});
}
/** `files` with the one at `from` at `to`, and all imports of it. */
function moved(files, from, to) {
	const top = from.split("/")[0];
	return Object.fromEntries(Object.entries(files).map(([name, text]) => {
		const place = name === from ? to : name;
		return [place, name.startsWith(`${top}/`) && /\.tsx?$/.test(name) ? rerouted(files, text, name, place, { [from]: to }) : text];
	}));
}
/** Edits of what files there are: each gives all files after it and what it did, or nothing. */
const PLACES = [
	(files, name) => (/\/index\.ts$/.test(name) ? [moved(files, name, name.replace(/\/index\.ts$/, ".ts")), "is no folder"] : undefined),
	(files, name) => (/\/index\.tsx?$/.test(name) || /\.server\./.test(name) ? undefined : [moved(files, name, name.replace(/\.tsx?$/, m => `/index${m}`)), "is a folder"]),
	(files, name, n) => [moved(files, name, name.replace(/(\w+)(\.tsx?)$/, `$1${n}$2`)), "has another name"],
	(files, name) => (/\.ts$/.test(name) ? [moved(files, name, name.replace(/\.ts$/, ".tsx")), "is a .tsx"] : undefined),
	(files, name) => (/main\.tsx?$/.test(name) ? [moved(files, name, name.replace("main.", "main.server.")), "is a script"] : undefined),
	(files, name) => (/main\.server\.tsx?$/.test(name) ? [moved(files, name, name.replace(".server", "")), "is a module"] : undefined),
	// One more of the name, which is found before it.
	(files, name) => {
		const to = name.replace(/\/index\.ts$/, ".ts");
		return to === name || to in files ? undefined : [{ ...files, [to]: rerouted(files, files[name], name, to).replace(/ = \d+;/, " = 55;").replace(/^export function (bump\d+)\(by = 1\) \{(.*)\}$/m, "export const $1 = (by = 1) => {$2};").replace(/ m\(x: number\) \{ return this\.n \+ x; \}/, " m: (x: number) => x") }, "has another before it"];
	},
	// And such a one goes again.
	(files, name) => {
		if (!/^[^/]+\/deep\.ts$/.test(name) || !(name.replace(".ts", "/index.ts") in files)) return undefined;
		const { [name]: _, ...rest } = files;
		return [rest, "is gone, and the folder is found"];
	},
	(files, name) => {
		if (!/main/.test(name) || /\.server/.test(name)) return undefined;
		const { [name]: _, ...rest } = files;
		return [rest, "is gone"];
	},
	// Gone although others want it: both must say so.
	(files, name) => {
		const { [name]: _, ...rest } = files;
		return [rest, "is gone from under others"];
	},
	(files, name, n) => [{ ...files, [`${name.split("/")[0]}/added${n}.ts`]: `export * from "${route(`${name.split("/")[0]}/added.ts`, name)}";\nexport const added${n} = ${n};\n` }, "is passed on by a new file"],
	(files, name, n) => [{ ...files, [`${name.split("/")[0]}/said${n}.d.ts`]: `declare const said${n}: number;\ndeclare function num(): number;\n` }, "has declarations for all beside it"],
	(files, name, n) => [{ ...files, [`${name.split("/")[0]}/plain${n}.${n % 2 ? "txt" : "luau"}`]: `return ${n}\n` }, "has a file beside it that is copied"],
];

function lay(name) {
	const dir = path.join(temp, name);
	fs.mkdirSync(path.join(dir, "node_modules"), { recursive: true });
	if (isFlamework) {
		const from = path.join(import.meta.dirname, "../../oracle-flamework");
		for (const file of ["package.json", "default.project.json"]) fs.copyFileSync(path.join(from, file), path.join(dir, file));
		for (const scope of ["@rbxts", "@flamework", "rbxts-transformer-flamework"]) fs.cpSync(path.join(from, "node_modules", scope), path.join(dir, "node_modules", scope), { recursive: true });
		fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify({ compilerOptions: { ...compilerOptions, plugins: [{ transform: "rbxts-transformer-flamework", salt: "bloodmoon" }] }, include: ["src"] }));
		return dir;
	}
	for (const file of ["tsconfig.json", "package.json", "default.project.json"]) fs.copyFileSync(path.join(oracle, file), path.join(dir, file));
	fs.cpSync(path.join(oracle, "node_modules/@rbxts"), path.join(dir, "node_modules/@rbxts"), { recursive: true });
	return dir;
}
const put = (dir, files, before = {}) => {
	for (const name in before) if (!(name in files)) fs.rmSync(path.join(dir, "src", name));
	// A folder without files is none.
	for (const name in before) for (let at = path.dirname(path.join(dir, "src", name)); at !== path.join(dir, "src") && fs.existsSync(at) && fs.readdirSync(at).length === 0; at = path.dirname(at)) fs.rmdirSync(at);
	for (const [name, text] of Object.entries(files)) {
		if (before[name] === text) continue;
		fs.mkdirSync(path.dirname(path.join(dir, "src", name)), { recursive: true });
		fs.writeFileSync(path.join(dir, "src", name), text);
	}
};
const build = dir => new Promise(done => {
	let said = "";
	const child = spawn(binary, ["--project", dir, "--noInclude"], { stdio: ["ignore", "pipe", "pipe"] });
	child.stdout.on("data", x => (said += x));
	child.stderr.on("data", x => (said += x));
	child.on("close", code => done({ code, said: said.replaceAll("\\", "/").replaceAll(dir.replaceAll("\\", "/"), "DIR") }));
});
function output(dir) {
	const out = {};
	const top = path.join(dir, "out");
	if (fs.existsSync(top)) for (const e of fs.readdirSync(top, { recursive: true, withFileTypes: true })) if (e.isFile()) out[path.relative(top, path.join(e.parentPath, e.name)).replaceAll("\\", "/")] = fs.readFileSync(path.join(e.parentPath, e.name), "utf8");
	return out;
}
const forget = dir => {
	for (const part of ["out", "node_modules/.cache", "flamework.build"]) fs.rmSync(path.join(dir, part), { recursive: true, force: true });
};

/** Whether the projects use Flamework, for all of a run. */
let isFlamework = false;
let sides;
/** Two empty folders: one that is built again and again, and one that is always built from nothing. */
function empty() {
	sides ??= [lay("again"), lay("fresh")];
	for (const dir of sides) {
		forget(dir);
		fs.rmSync(path.join(dir, "src"), { recursive: true, force: true });
	}
	return sides;
}

/** Leaves out what a find does not need: whole projects first, then files. */
export async function smaller({ before, after, found }) {
	const shows = async (x, y) => {
		const [again, fresh] = empty();
		put(again, x);
		await build(again);
		const now = await compare(again, fresh, y, x);
		return now?.what === found.what && now.file === found.file ? now : undefined;
	};
	let [x, y, last] = [before, after, await shows(before, after)];
	// It took the steps before as well.
	if (!last) return undefined;
	const drop = async names => {
		const out = files => Object.fromEntries(Object.entries(files).filter(([name]) => !names.includes(name)));
		const now = names.length < Object.keys(y).length && (await shows(out(x), out(y)));
		if (now) [x, y, last] = [out(x), out(y), now];
	};
	const folders = [...new Set(Object.keys(y).map(name => name.split("/")[0]))];
	for (let size = folders.length >> 1; size > 0; size >>= 1) for (let i = 0; i < folders.length; i += size) await drop(Object.keys(y).filter(name => folders.slice(i, i + size).includes(name.split("/")[0])));
	for (const name of Object.keys(y)) await drop([name]);
	return { before: x, after: y, found: last };
}

/** Text of the output as far as it counts. */
const level = text => (isFlamework && text !== undefined ? settled(text) : text);
async function compare(again, fresh, files, before) {
	put(again, files, before);
	// From nothing: without what the last build left.
	forget(fresh);
	fs.rmSync(path.join(fresh, "src"), { recursive: true, force: true });
	put(fresh, files);
	const [x, y] = await Promise.all([build(again), build(fresh)]);
	if (x.said !== y.said || x.code !== y.code) return { what: "other words", again: x.said || "(nothing)", fresh: y.said || "(nothing)" };
	// What is refused leaves the output as it was.
	if (y.code !== 0) return undefined;
	const [a, b] = [output(again), output(fresh)];
	for (const name of new Set([...Object.keys(a), ...Object.keys(b)])) if (level(a[name]) !== level(b[name])) return { known: a[name] !== undefined && b[name] !== undefined && isKnown(`/${name}`, [a[name], b[name]]), what: "other output", file: name, again: a[name] ?? "(no file)", fresh: b[name] ?? "(no file)" };
	return { fine: true };
}

/** The folder of `seed`: `many` projects. */
function folder(seed, many) {
	const files = isFlamework ? {} : { ...JSX, ...Object.fromEntries(Object.entries(FIT).map(([name, text]) => [`fit/${name}`, text])) };
	for (let i = 0; i < many; i++) {
		const made = isFlamework ? Object.fromEntries(Object.entries(met(seed * 1000 + i)).map(([name, text]) => [`${name}.ts`, text])) : project(seed * 1000 + i);
		for (const [name, text] of Object.entries(made)) files[`p${i}/${name}`] = text;
	}
	return files;
}

/** Goes through `steps` edits. Answers the finds, each with the files before and after. */
export async function edited(seed, steps, { many = 14, flamework = false } = {}) {
	isFlamework = flamework;
	const next = random(seed * 17 + 3);
	const pick = list => list[Math.floor(next() * list.length)];
	const [again, fresh] = empty();
	let files = folder(seed, many);
	put(again, files);
	// Projects that are refused would stop all others.
	for (let round = 0; round < 12; round++) {
		const { code, said } = await build(again);
		if (code === 0) break;
		const wrong = new Set([...said.matchAll(/\bp(\d+)\/[\w./]*:\d+:\d+/g)].map(([, i]) => i));
		if (wrong.size === 0) throw new Error(`seed ${seed}: ${said.slice(0, 500)}`);
		const left = Object.fromEntries(Object.entries(files).filter(([name]) => !wrong.has(/^p(\d+)\//.exec(name)?.[1])));
		put(again, left, files);
		files = left;
	}
	const finds = [];
	const tally = { steps: 0, taken: 0 };
	for (let step = 0; step < steps; step++) {
		const all = isFlamework ? [...FLAMEWORK_EDITS, ...FLAMEWORK_EDITS, ...EDITS.others] : [...Object.values(EDITS).flat(), ...FIT_EDITS];
		let after;
		let about;
		if (next() < 0.35) {
			const name = pick(Object.keys(files).filter(f => /^p\d+\/.*(?<!\.d)\.tsx?$/.test(f)));
			const made = pick(PLACES)(files, name, step + 1);
			if (made) [after, about] = [made[0], `${name} ${made[1]}`];
		}
		for (let i = 0; i < 200 && after === undefined; i++) {
			const [what, by] = pick(all);
			const name = pick(Object.keys(files));
			const text = files[name].replace(what, by);
			if (text === files[name]) continue;
			after = { ...files, [name]: text };
			about = `${name}: ${what} by ${JSON.stringify(by)}`;
		}
		if (after === undefined) break;
		const found = await compare(again, fresh, after, files);
		tally.steps++;
		if (found?.fine) tally.taken++;
		else if (found) finds.push({ seed, step, about, found, before: files, after });
		if (found?.fine) files = after;
		else {
			// Back, as an editor would.
			put(again, files, after);
			put(fresh, files);
			await build(again);
		}
	}
	return { finds, tally };
}
