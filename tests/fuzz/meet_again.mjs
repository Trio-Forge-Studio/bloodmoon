// Building again, for `meet.mjs --again`: a folder with many of the projects of `meet_files.mjs`, and an edit in one
// of them that keeps every name but changes what stands behind it. What comes out over the last build must be what
// a build from nothing gives: the same files and the same words. Only Bloodmoon is asked.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { random } from "./gen.mjs";
import { project } from "./meet_files.mjs";

const binary = path.resolve(process.env.BLOODMOON ?? path.join(import.meta.dirname, "../../bloodmoon.exe"));
const oracle = path.join(import.meta.dirname, "../reference/roblox-ts");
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

function lay(name) {
	const dir = path.join(temp, name);
	fs.mkdirSync(path.join(dir, "node_modules"), { recursive: true });
	for (const file of ["tsconfig.json", "package.json", "default.project.json"]) fs.copyFileSync(path.join(oracle, file), path.join(dir, file));
	fs.cpSync(path.join(oracle, "node_modules/@rbxts"), path.join(dir, "node_modules/@rbxts"), { recursive: true });
	return dir;
}
const put = (dir, files, before = {}) => {
	for (const name in before) if (!(name in files)) fs.rmSync(path.join(dir, "src", name));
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
	for (const part of ["out", "node_modules/.cache"]) fs.rmSync(path.join(dir, part), { recursive: true, force: true });
};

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

async function compare(again, fresh, files, before) {
	put(again, files, before);
	// From nothing: without what the last build left.
	forget(fresh);
	put(fresh, files);
	const [x, y] = await Promise.all([build(again), build(fresh)]);
	if (x.said !== y.said || x.code !== y.code) return { what: "other words", again: x.said || "(nothing)", fresh: y.said || "(nothing)" };
	// What is refused leaves the output as it was.
	if (y.code !== 0) return undefined;
	const [a, b] = [output(again), output(fresh)];
	for (const name of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[name] !== b[name]) return { what: "other output", file: name, again: a[name] ?? "(no file)", fresh: b[name] ?? "(no file)" };
	return { fine: true };
}

/** The folder of `seed`: `many` projects that roblox-ts takes as far as Bloodmoon knows. */
function folder(seed, many) {
	const files = {};
	for (let i = 0; i < many; i++) for (const [name, text] of Object.entries(project(seed * 1000 + i))) files[`p${i}/${name}`] = text;
	return files;
}

/** Goes through `steps` edits. Answers the finds, each with the files before and after. */
export async function edited(seed, steps, many = 14) {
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
		const left = Object.fromEntries(Object.entries(files).filter(([name]) => !wrong.has(/^p(\d+)/.exec(name)[1])));
		put(again, left, files);
		files = left;
	}
	const finds = [];
	const tally = { steps: 0, taken: 0 };
	for (let step = 0; step < steps; step++) {
		const all = Object.values(EDITS).flat();
		let after;
		let about;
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
