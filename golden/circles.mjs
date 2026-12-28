// node golden/circles.mjs EXE [--count N] [--seed N] [--jobs N]
// Holds that a build after an edit says of wrong files what a build from nothing says, where files lead back to
// each other. Then what is said can hang on what the checker was asked for first, and the short way of
// `project/reach.blood` has to give up: `check/shared_work.blood` says when. What is newly said once, or given
// up at a limit, and not told there shows here.
// Each program is 2 to 5 files made at random, each of which asks the next one, and one file outside. At first
// `@ts-nocheck` silences all of them, and the program is right. Then one file after the other speaks,
// which makes a row of wrong programs after the same right one, and at the end all are silent again.
// The same seed makes the same programs. The builds that made fewer files than there are went the short way.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { random } from "./random.mjs";

const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : Number(args.splice(at, 2)[1]);
};
const count = option("--count", 60);
const seed = option("--seed", 1);
const jobs = option("--jobs", 3);
const exe = path.resolve(args[0]);
const oracle = path.join(import.meta.dirname, "../oracle");
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-circles-"));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));
/**
 * The text of a file that says nothing yet. roblox-ts refuses a loop over a faulty value where the types let it pass, so
 * that is a comment until the file speaks.
 */
const silent = text => `// @ts-nocheck\n${text.replace(/^for \(const x\d of w0\)/gm, "// $&")}`;

/** What can be gone through although it is wrong, which TypeScript tells at the first place that does it. */
const FAULTY = "{ [Symbol.iterator](): { next(): { done: boolean; value: number }; return: number } }";

/**
 * The files of program `number`: a value, a type, an interface, a class and a function in each, most of which ask the next. In half of
 * the programs files go through the same faulty value too, and in some they read a private member of the next one's class.
 */
function circle(number) {
	const { below, pick } = random(number * 7919);
	const other_way = random(number * 7919 + 1);
	const [loops, peeks] = [other_way.below(2) === 0, other_way.below(4) === 0];
	const size = 2 + below(4);
	const files = [];
	for (let i = 0; i < size; i++) {
		const j = (i + 1) % size;
		const other = below(size);
		const far = below(10) < 3 && other !== i ? other : j;
		const value = pick([
			`v${j}`, `{ a: v${j}, b: ${i} }`, `() => v${j}`, `f${j}()`, `[v${j}, ${i}]`, `new C${j}().p`, `new C${j}()`, `v${j} ?? ${i}`,
			`cond ? v${j} : "${i}"`, `C${j}.s`, `(x: number) => f${j}() && x`, `{ get g() { return v${j}; } }`, `f${j}`, `{ ...v${j} }`,
			`(v${j} as T${far})`, `{ m() { return f${j}(); } }`, `v${far} === undefined`,
		]);
		const type = pick([
			`{ next: T${j}; at: ${i} } | undefined`, `T${j}`, `T${j} | ${i}`, `Partial<T${j}>`, `{ [K in keyof T${j}]: K }`,
			`T${j} extends string ? ${i} : "n"`, `T${j}[]`, `[T${j}, ${i}]`, `typeof v${j}`, `ReturnType<typeof f${j}>`, `I${j}["m"]`,
			`keyof T${j}`, `C${j}["p"]`, `(x: T${j}) => T${far}`, `I${j} & { own${i}: 1 }`, `Map<string, T${j}>`,
			`T${j} extends { next: infer N } ? N : T${far}`,
		]);
		const face = pick([
			`extends I${j} { own${i}: number; m: T${far} }`, `{ m: I${j}; own${i}: string }`, `{ m: I${j}["m"] }`,
			`extends C${j} { q${i}: 1; m: 1 }`, `{ m(): I${j}; [k: string]: unknown }`, `{ m: typeof v${j} }`, `{ m: T${j} }`,
		]);
		const field = pick([
			`p = new C${j}().p;`, `p = v${j};`, `p: T${j} | undefined;`, `p = f${j}();`, "p = 1;", `p = () => new C${j}();`,
			`get p() { return new C${j}().p; }`, "p = this.q();",
		]);
		const fixed = pick([`static s = C${j}.s;`, "static s = 1;", `static s = v${j};`, `static s = () => C${j}.s;`]);
		const method = pick([
			`q() { return new C${j}().q(); }`, `q() { return f${j}(); }`, `q(): T${j} | undefined { return undefined; }`,
			"q() { return this; }", `q() { return v${far}; }`,
		]);
		const func = pick([
			`() { return f${j}(); }`, `(x?: number) { return x ? ${i} : f${j}(); }`, `() { return v${j}; }`,
			`(): T${j} | undefined { return undefined; }`, `() { return { a: f${j}, b: ${i} }; }`, `() { return new C${j}(); }`,
			`(x = v${j}) { return x; }`, `<A>(a?: A) { return [a, f${j}()]; }`, `() { const y = f${j}(); return y; }`,
			`(x: I${j}) { return x.m; }`,
		]);
		const base = below(4) === 0 ? ` extends C${j}` : "";
		const wanted = () => pick(["string", "number", "boolean", `T${j}`, `I${far}`, "never"]);
		const either = () => pick([i, j]);
		// Their order in the file differs too, and how many of the uses there are.
		const makes = [
			`export const v${i}${below(7) === 0 ? `: T${j}` : ""} = ${value};`, `export type T${i} = ${type};`, `export interface I${i} ${face}`,
			`export class C${i}${base} { ${field} ${fixed} ${method} }`, `export function f${i}${func}`,
		].map(line => [below(1000), line]).sort((a, b) => a[0] - b[0]).map(([, line]) => line);
		const uses = [
			`const a${i}: ${wanted()} = v${either()};`, `const b${i}: ${wanted()} = f${either()}();`,
			`declare const t${i}: T${i};\nconst d${i}: ${wanted()} = t${i};`, `const e${i}: ${wanted()} = new C${either()}().${pick(["p", "q"])};`,
			`declare const g${i}: I${i};\nconst h${i}: ${wanted()} = g${i}.m;`,
		].filter(() => below(10) < 6);
		if (loops) {
			if (i === 0) makes.push(`export declare const w0: ${FAULTY};`);
			if (other_way.below(3) > 0) uses.push(`for (const x${i} of w0) print(x${i});`);
		}
		if (peeks) {
			makes.push(`export class P${i} { private k = ${i}; q() { return ${other_way.below(2) ? "this.k" : i}; } }`);
			if (other_way.below(2)) uses.push(`print(new P${j}()["k"]);`);
		}
		const text = ["declare const cond: boolean;", ...makes, ...uses].join("\n");
		const imports = [...new Set([j, far, ...(loops && i > 0 ? [0] : [])])].map(n => {
			const names = ["v", "T", "I", "C", "f", "P", ...(i > 0 ? ["w"] : [])].map(letter => `${letter}${n}`).filter(name => new RegExp(`\\b${name}\\b`).test(text));
			return names.length > 0 ? `import { ${names.join(", ")} } from "./c${n}";\n` : "";
		});
		files.push([`src/c${i}.ts`, `${imports.join("")}${text}\n`]);
	}
	return { files: [...files, ["src/alone.ts", "export const alone = 1;\n"]], peeks };
}

/** What the files under `dir` are, as one text. */
const read = dir => !fs.existsSync(dir) ? "" : fs.readdirSync(dir, { recursive: true }).sort()
	.filter(f => fs.statSync(path.join(dir, f)).isFile()).map(f => `${f}\n${fs.readFileSync(path.join(dir, f), "utf8")}`).join("\n--\n");

const STEP = /^\s*\d+\/\d+ compile /;
const ABOUT = /^(copy include|Building project|compiling as|writing compiled|running transf|nothing has changed)/;
const build = dir => new Promise(resolve => {
	const words = ["--allowCommentDirectives", "--verbose", "--cores", "1"];
	execFile(exe, words, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 28, timeout: 10_000, killSignal: "SIGKILL" }, (why, out, err) => {
		const lines = `${out}${err}`.split("\n");
		const code = why ? why.code ?? why.signal : 0;
		const said = lines.filter(line => !STEP.test(line) && !ABOUT.test(line)).join("\n").trim();
		// Some circles are gone through without end, which takes more and more memory. That is no matter of the edit.
		// `ulimit -v 4000000` before this script's EXE ends them sooner than the time does.
		if (why?.signal || `${err}`.includes("arena_out_of_memory")) endless.add(dir);
		resolve({ code, made: lines.filter(line => STEP.test(line)).length, said: `exit ${code}\n${said}` });
	});
});

/** The first line that two texts do not share, of both. */
function apart(whole, short) {
	const [a, b] = [whole.split("\n"), short.split("\n")];
	const at = a.length > b.length ? a.findIndex((line, n) => line !== b[n]) : b.findIndex((line, n) => line !== a[n]);
	return `line ${at + 1}\n    from nothing:  ${(a[at] ?? "(the end)").slice(0, 400)}\n    after an edit: ${(b[at] ?? "(the end)").slice(0, 400)}`;
}

let [builds, wrong, short, differ, looped] = [0, 0, 0, 0, 0];
/** The programs of which a build was stopped. */
const endless = new Set();

async function hold(number) {
	const dir = path.join(temp, String(number));
	const { files, peeks } = circle(number);
	const lay = (f, text) => fs.writeFileSync(path.join(dir, f), text);
	fs.mkdirSync(path.join(dir, "src"), { recursive: true });
	fs.mkdirSync(path.join(dir, "node_modules/@rbxts"), { recursive: true });
	for (const p of ["types", "compiler-types"]) fs.symlinkSync(fs.realpathSync(path.join(oracle, "node_modules/@rbxts", p)), path.join(dir, "node_modules/@rbxts", p), "junction");
	for (const f of ["tsconfig.json", "default.project.json", "package.json"]) fs.copyFileSync(path.join(oracle, f), path.join(dir, f));
	if (peeks) lay("tsconfig.json", fs.readFileSync(path.join(oracle, "tsconfig.json"), "utf8").replace(/"strict": true/, '"strict": true, "noUnusedLocals": true'));
	for (const [f, text] of files) lay(f, silent(text));
	let first = await build(dir);
	// The comment does not silence what roblox-ts refuses. Those lines go, until there is something right to begin with.
	for (let n = 0; n < 12 && first.code !== 0 && !endless.has(dir); n++) {
		const refused = new Set([...first.said.matchAll(/(src\/\w+\.ts):(\d+):\d+: error/g)].map(m => `${m[1]}:${m[2]}`));
		for (const file of files) {
			// The first line is the comment.
			file[1] = file[1].split("\n").filter((_, at) => !refused.has(`${file[0]}:${at + 2}`)).join("\n");
			lay(file[0], silent(file[1]));
		}
		first = await build(dir);
	}
	if (endless.has(dir)) return fs.rmSync(dir, { recursive: true, force: true });
	if (first.code !== 0) throw new Error(`program ${number} is wrong while it is silent:\n${first.said}`);
	// Two loops that are left are what tells which of them is the first.
	if (files.filter(([, text]) => /^for \(const x\d of w0\)/m.test(text)).length > 1) looped++;

	const cache = path.join(dir, "node_modules/.cache/bloodmoon");
	const out = path.join(dir, "out");
	const kept = [[cache, path.join(dir, "kept-cache")], [out, path.join(dir, "kept-out")]];
	for (const [f, text] of [...files, ["", ""]]) {
		if (f !== "") lay(f, text);
		else for (const [g, t] of files) lay(g, `${silent(t)}\n`);
		const after = await build(dir);
		const left = read(out);
		for (const [from, to] of kept) fs.renameSync(from, to);
		const whole = await build(dir);
		const made = read(out);
		for (const [from, to] of kept) {
			fs.rmSync(from, { recursive: true, force: true });
			fs.renameSync(to, from);
		}
		if (endless.has(dir)) break;
		builds++;
		if (whole.code !== 0) {
			wrong++;
			if (after.made < files.length) short++;
		}
		if (after.said === whole.said && (whole.code !== 0 || left === made)) continue;
		differ++;
		console.log(`program ${number}, ${f === "" ? "when all are silent again" : `once ${f} speaks`}: ${apart(after.said === whole.said ? made : whole.said, after.said === whole.said ? left : after.said)}`);
		console.log(files.map(([g, t]) => `    // ${g}\n${t.replace(/^/gm, "    ")}`).join("\n"));
		break;
	}
	fs.rmSync(dir, { recursive: true, force: true });
}

const started = Date.now();
const numbers = Array.from({ length: count }, (_, n) => seed + n).values();
await Promise.all(Array.from({ length: jobs }, async () => {
	for (const number of numbers) await hold(number);
}));
console.log(`${count} programs from ${seed}, ${builds} builds after an edit, ${wrong} of them wrong and ${short} of these the short way, and ${looped} programs with a faulty loop in two files: ${differ} differ, after ${((Date.now() - started) / 1000).toFixed(0)} s`);
if (endless.size > 0) console.log(`stopped, as they did not end: programs ${[...endless].map(dir => path.basename(dir)).join(", ")}`);
if (short === 0) console.log("none went the short way, so this says nothing");
process.exitCode = differ === 0 && short > 0 ? 0 : 1;
