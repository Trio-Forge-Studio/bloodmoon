// node tests/scripts/broken.mjs EXE [--seed N|new] [--rounds N] [--files N] [--projects N] [--only TEXT] [--from DIR] [--typed] [--memory MB] [--seconds N] [--whole]
// Looks for broken programs on which the compiler EXE dies. It always has to end by itself, with an answer.
// Each round breaks programs at random, in one to four places, as `breaks.mjs` says:
// - `--files` of the fixtures of `tests/fixtures/` and the cases of `tests/fixtures/refused`, 60 if nothing is said. One start
//   compiles them all, each on its own, with `--batch`;
// - `--projects` of `tests/fixtures/projects`, 2 if nothing is said, or one of its cases, or a program of thirty fixtures and
//   cases, which writes declarations as often as not. A file may go too. Each is built on one to three cores,
//   broken again, and built once more over the same output.
// With `--from`, the files broken are those of a folder of any TypeScript, such as the tests of TypeScript itself
// that `typescript.mjs` fetches.
// With `--typed`, they are broken only as someone breaks them who types: a character gone, half a line.
// A find is only an end that is no answer, more than `--seconds` (60), or more than `--memory` (4000), which Windows
// does not limit. What the errors say is not looked at.
//
// Of a program that does not end it asks stock roblox-ts too, with as much time and ten seconds more.
//
// Each find is cut down, the first of its place alone: the others there are only counted, or with
// `--whole` cut down too. Give it a program of `blood build --dev`: that one says where it stopped.
// The number of a round is all there is to it: `--seed N --rounds 1` does again what round N did.
// `--seed new` begins somewhere else every time. `--only` takes the programs with TEXT in their name.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { broken, smaller } from "./breaks.mjs";
import { casesOf, lay, projects } from "./laid.mjs";
import { random } from "./random.mjs";
import { refusedCases } from "./refused.mjs";

// The trees of what it breaks are garbage at once. Left to itself, node lets half a gigabyte of them lie, and
// it only takes a limit when it starts.
if (process.execArgv.length === 0 && process.execve !== undefined && process.platform !== "win32") {
	process.execve(process.execPath, [process.execPath, "--no-warnings", "--max-semi-space-size=8", "--max-old-space-size=300", ...process.argv.slice(1)], process.env);
}
const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : args.splice(at, 2)[1];
};
const asked = option("--seed", "1");
const seed = asked === "new" ? crypto.randomInt(1, 1e9) : Number(asked);
const rounds = Number(option("--rounds", "10"));
const many = Number(option("--files", "60"));
const few = Number(option("--projects", "2"));
const only = option("--only", "");
const from = option("--from", undefined);
const memory = Number(option("--memory", "4000"));
const seconds = Number(option("--seconds", "60"));
const isTyped = args.includes("--typed") && args.splice(args.indexOf("--typed"), 1).length > 0;
const whole = args.includes("--whole") && args.splice(args.indexOf("--whole"), 1).length > 0;
if (args.length !== 1 || ![seed, rounds, memory, seconds].every(n => n > 0) || !(many >= 0 && few >= 0)) throw new Error("name the compiler; what follows an option is a number");
const exe = path.resolve(args[0]);
const golden = path.join(import.meta.dirname, "../fixtures");
const oracle = path.join(golden, "../reference/roblox-ts");
const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-broken-")));
/** The compiler, while it runs. */
let child;
process.on("exit", () => {
	child?.kill("SIGKILL");
	fs.rmSync(temp, { recursive: true, force: true });
});
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => process.exit(1));

/** The compiler with a limit on its memory. Linux passes a crash on to a program that takes a second each time, but for a limit of 1 on its dump. */
const limited = {
	win32: [exe],
	linux: ["prlimit", "--core=1", `--as=${memory * 2 ** 20}`, exe],
}[process.platform] ?? ["/bin/sh", "-c", `ulimit -c 0; ulimit -v ${memory * 1024}; exec "$0" "$@"`, exe];

let starts = 0;
/** Runs the compiler, and says why its end is no answer, if it is none: where it stopped, if it says so. */
async function fault(words, cwd, isAnswer, env = {}, limit = seconds) {
	starts++;
	child = spawn(limited[0], [...limited.slice(1), ...words], { cwd, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, ...env } });
	const said = ["", ""];
	[child.stdout, child.stderr].forEach((s, i) => s.setEncoding("utf8").on("data", d => (said[i] += d)));
	let isLate = false;
	let dead;
	const late = setTimeout(() => {
		isLate = true;
		// It answers with where it is.
		child.kill("SIGSEGV");
		dead = setTimeout(() => child?.kill("SIGKILL"), 5000);
	}, limit * 1000);
	const status = await new Promise((done, fail) => child.on("error", fail).on("close", (code, signal) => done(code ?? signal)));
	clearTimeout(late);
	clearTimeout(dead);
	child = undefined;
	const frames = [...said[1].matchAll(/^ *#\d+ (?!0x)(\S+)/gm)].map(m => m[1]);
	// What it is doing just then is chance. What a part of the compiler was at is not.
	if (isLate) return `no end${frames.length > 0 ? ` in ${frames.slice(0, frames.findIndex(f => /_project\.|_bloodmoon\.|_check\.check\b/.test(f))).slice(-6).join(" < ")}` : ""}`;
	const all = said.join("");
	const told = /^.*\bblood (trap|failure|crash).*$/m.exec(said[1])?.[0];
	if (told === undefined && isAnswer(status, all)) return undefined;
	if (told === undefined) return `end ${status}${all.trim() === "" ? " without a word" : `: ${all.trim().split("\n").at(-1).slice(0, 200)}`}`;
	// Where the stack runs out is chance. What went round until then is not.
	const isDeep = /overflow\)/.test(told) && frames.length > 30;
	const where = isDeep ? [...new Set(frames.slice(-30))].sort() : frames.slice(0, 3);
	return `${told.replace(/ addr=0x\w+/, "").replace(/: index \d+ out of bounds for len \d+/, "")}${where.length > 0 ? ` in ${where.join(isDeep ? ", " : " < ")}` : ""}`;
}

/** Compiles each of `texts` on its own in one start. */
async function batch(texts, limit) {
	const dir = path.join(temp, "batch");
	fs.rmSync(dir, { recursive: true, force: true });
	fs.mkdirSync(dir);
	texts.forEach((t, i) => fs.writeFileSync(path.join(dir, `${i}.ts`), t));
	return fault(["--batch", dir, "--project", oracle], temp, status => status === 0 && fs.existsSync(path.join(dir, `${texts.length - 1}.out`)), {}, limit);
}
/** Those of `texts` that go wrong alone: `[index, why]`. */
async function culprits(texts, isEnough = () => false, limit = seconds, until = Infinity) {
	const out = [];
	const search = async (from, to, isKnown) => {
		if (Date.now() > until) return false;
		const why = isKnown && to - from > 1 ? "known" : await batch(texts.slice(from, to), limit);
		if (why === undefined) return false;
		if (to - from === 1) {
			out.push([from, why]);
			return true;
		}
		const half = (from + to) >> 1;
		const isFirst = await search(from, half, false);
		if (isFirst && isEnough(out.at(-1)[1])) return true;
		// What is not in the first half has to be in the other one.
		return (await search(half, to, !isFirst)) || isFirst;
	};
	const isAny = await search(0, texts.length, false);
	return isAny && out.length === 0 ? [[-1, "only together"]] : out;
}

/** A few seconds tell a small program that never ends from the others. */
const SOON = 4;
/** Cutting one find down ends after so many milliseconds, with what it has. */
const PATIENCE = 20_000;
/** The smallest text that still stops at `why`, trying many in one start. */
async function reduce(text, why) {
	const until = Date.now() + PATIENCE;
	while (Date.now() < until) {
		const next = smaller(text);
		let found;
		for (let at = 0; at < next.length && found === undefined; at += 150) {
			const some = next.slice(at, at + 150).map(make => make());
			const hit = (await culprits(some, w => w === why, SOON, until)).find(([, w]) => w === why);
			if (hit) found = some[hit[0]];
		}
		if (found === undefined) return text;
		text = found;
	}
	return text;
}

/** What to say of how stock roblox-ts takes a text on which this compiler does not end. */
async function stock(text) {
	const file = path.join(temp, "stock.ts");
	fs.writeFileSync(file, text);
	child = spawn(process.execPath, ["--require", path.join(oracle, "../reference/typescript/stock.cjs"), path.join(oracle, "diagnose.mjs"), file], { stdio: ["ignore", "ignore", "ignore"] });
	const late = setTimeout(() => child.kill("SIGKILL"), (seconds + 10) * 1000);
	const began = Date.now();
	const status = await new Promise((done, fail) => child.on("error", fail).on("close", done));
	clearTimeout(late);
	child = undefined;
	if (status === null) return "  roblox-ts does not end either\n";
	return `  roblox-ts ${status === 0 ? "ends" : "fails"} after ${((Date.now() - began) / 1000).toFixed(1)} s\n`;
}

const slashes = p => p.replaceAll("\\", "/");
/** The sources of the project in `dir`, by path. */
function sources(dir) {
	const out = new Map();
	const walk = at => {
		for (const e of fs.readdirSync(path.join(dir, at), { withFileTypes: true })) {
			const name = path.posix.join(at, e.name);
			if (e.isDirectory() && !["node_modules", "out", "include", ".git"].includes(e.name)) walk(name);
			else if (e.isFile() && /\.tsx?$/.test(name)) out.set(name, fs.readFileSync(path.join(dir, name), "utf8"));
		}
	};
	walk("");
	return out;
}
const own = path.join(temp, "own");
fs.mkdirSync(own);
const site = path.join(temp, "project");
fs.mkdirSync(site);
/** Lays a program anew: one of `tests/fixtures/projects`, or files in a project like that of `tests/reference/roblox-ts/`. */
function settle(program) {
	if (program.name !== undefined) return lay(site, own, program.name, program.extra, true);
	for (const f of fs.readdirSync(site)) fs.rmSync(path.join(site, f), { recursive: true, force: true });
	fs.mkdirSync(path.join(site, "node_modules/@rbxts"), { recursive: true });
	for (const p of ["types", "compiler-types"]) fs.symlinkSync(fs.realpathSync(path.join(oracle, "node_modules/@rbxts", p)), path.join(site, "node_modules/@rbxts", p), "junction");
	for (const f of ["tsconfig.json", "default.project.json", "package.json"]) fs.copyFileSync(path.join(oracle, f), path.join(site, f));
	if (program.declares) put("tsconfig.json", fs.readFileSync(path.join(oracle, "tsconfig.json"), "utf8").replace('"strict": true', '"strict": true,\n\t\t"declaration": true'));
	for (const [f, text] of program.files) put(f, text);
	return { args: [], env: "" };
}
const put = (f, text) => {
	const at = path.join(site, f);
	if (text === null) return fs.rmSync(at, { force: true });
	fs.mkdirSync(path.dirname(at), { recursive: true });
	fs.writeFileSync(at, text);
};
/** Builds a program after each of `steps`, which are lists of `[file, text or null]`. Says why a build went wrong. */
async function play(program, steps, limit) {
	const { args: words, env } = settle(program);
	const variables = Object.fromEntries([...env.matchAll(/^(\w+)=(.*)$/gm)].map(m => [m[1], m[2]]));
	for (const [n, step] of steps.entries()) {
		for (const [f, text] of step.files) put(f, text);
		const why = await fault([...words, "--cores", `${step.cores}`], site, (status, said) => status === 0 || (status === 1 && said.trim() !== ""), variables, limit);
		if (why !== undefined) return [why, n];
	}
	return [undefined, -1];
}
/** A smaller program and fewer steps that still stop at `why`: `[files, steps]`, all sources being in the first step. */
async function reduceProject(program, steps, why) {
	settle(program);
	const all = sources(site);
	const until = Date.now() + PATIENCE;
	// Such a find hangs on more than the program, such as the time each core takes.
	if ((await play(program, steps))[0] !== why) return undefined;
	const holds = async tried => Date.now() < until && (await play(program, tried, SOON))[0] === why;
	const now = steps.map(s => ({ cores: s.cores, files: new Map(s.files) }));
	const flat = list => list.map(s => ({ cores: s.cores, files: [...s.files] }));
	const attempt = async change => {
		const next = now.map(s => ({ cores: s.cores, files: new Map(s.files) }));
		if (change(next) === false || !(await holds(flat(next)))) return false;
		now.splice(0, now.length, ...next);
		return true;
	};
	for (const [f, text] of all) if (!now[0].files.has(f)) now[0].files.set(f, text);
	if (now.length > 1) await attempt(next => void next.splice(0, 2, { cores: next[1].cores, files: new Map([...next[0].files, ...next[1].files]) }));
	for (let i = 0; i < now.length; i++) await attempt(next => next[i].cores !== 1 && void (next[i].cores = 1));
	for (let i = 0; i < now.length; i++) {
		// Many at once first, as most have nothing to do with it.
		for (let size = now[i].files.size >> 1 || 1; size >= 1; size >>= 1) {
			const names = [...now[i].files.keys()].filter(f => now[i].files.get(f) !== null);
			for (let at = 0; at < names.length; at += size) {
				await attempt(next => names.slice(at, at + size).forEach(f => (i === 0 ? next[i].files.set(f, null) : next[i].files.delete(f))));
			}
		}
	}
	for (let isBetter = true; isBetter && Date.now() < until; ) {
		isBetter = false;
		for (let i = 0; i < now.length; i++) {
			for (const [f, text] of [...now[i].files]) {
				if (text === null) continue;
				for (const make of smaller(text, f.endsWith("x"))) {
					if (Date.now() >= until) break;
					const t = make();
					if (await attempt(next => void next[i].files.set(f, t))) {
						isBetter = true;
						break;
					}
				}
			}
		}
	}
	return flat(now);
}

const fixtures = fs.readdirSync(from ?? golden, { recursive: from !== undefined }).filter(f => /(?<!\.d)\.tsx?$/.test(f) && slashes(f).includes(only)).map(f => ({ name: slashes(f), isTsx: f.endsWith("x"), get text() { return fs.readFileSync(path.join(from ?? golden, f), "utf8"); } }));
const cases = from !== undefined ? [] : refusedCases().map(c => ({ name: `${c.file}: ${c.line}`, isTsx: c.file.endsWith("x"), get text() { return c.text; } })).filter(c => c.name.includes(only));
const [plain, plainCases] = [fixtures, cases].map(list => list.filter(f => !f.isTsx));
const known = from !== undefined ? [] : projects().filter(p => p.includes(only));
const shown = text => text.trimEnd().split("\n").map(line => `    ${line}`).join("\n");

/** By place: how many finds there were. */
const finds = new Map();
let programs = 0;
async function note(why, where, small) {
	const n = (finds.get(why) ?? 0) + 1;
	finds.set(why, n);
	if (n > 1 && !whole) return;
	console.log(`${why}\n  ${where}`);
	console.log(`${await small()}\n`);
}

const isSmall = plain.length + plainCases.length > 0;
console.log(`seeds ${seed} to ${seed + rounds - 1}`);
for (let round = seed; round < seed + rounds; round++) {
	const chance = random(round);
	const { below, pick } = chance;
	const texts = [];
	for (let i = 0; i < many && isSmall; i++) {
		// The cases are many and small, the fixtures few and large.
		const from = pick((plain.length > 0 && below(6) === 0) || plainCases.length === 0 ? plain : plainCases);
		texts.push([...broken(chance, from.text, false, () => pick(plainCases.length > 0 ? plainCases : plain).text, isTyped), from.name]);
	}
	programs += texts.length;
	if (texts.length > 0) {
		for (const [i, why] of await culprits(texts.map(([t]) => t))) {
			if (i < 0) await note(why, `seed ${round}, all files`, () => "");
			else await note(why, `seed ${round}, ${texts[i][2]} with ${texts[i][1]}`, async () => {
				const small = await reduce(texts[i][0], why);
				return `${why.startsWith("no end") ? await stock(small) : ""}${shown(small)}`;
			});
		}
	}
	for (let i = 0; i < few && known.length + fixtures.length > 0; i++) {
		const isMade = known.length === 0 || (fixtures.length > 0 && below(3) > 0);
		const name = isMade ? undefined : pick(known);
		const its = isMade ? [] : casesOf(name).filter(([title]) => !title.endsWith(process.platform === "win32" ? ", on Linux" : ", on Windows"));
		const [title, extra] = its.length > 0 && below(3) > 0 ? pick(its) : ["", []];
		const program = isMade ? { declares: below(2) === 0, files: Array.from({ length: 30 }, (_, n) => [n, pick(cases.length > 0 && below(3) > 0 ? cases : fixtures)]).map(([n, f]) => [`src/f${n}.${f.isTsx ? "tsx" : "ts"}`, f.text]) } : { name, extra };
		settle(program);
		const now = sources(site);
		if (now.size === 0) continue;
		const steps = [];
		const said = [];
		for (let n = 0; n < 2; n++) {
			const files = new Map();
			for (let k = 1 + below(isMade ? 12 : 3); k > 0; k--) {
				const f = pick([...now.keys()]);
				if (now.get(f) === null) continue;
				const [text, what] = below(8) === 0 ? [null, "gone"] : broken(chance, now.get(f), f.endsWith("x"), () => now.get(pick([...now.keys()])) ?? "", isTyped);
				now.set(f, text);
				files.set(f, text);
				said.push(`${n + 1}. ${f}: ${what}`);
			}
			steps.push({ cores: 1 + below(3), files: [...files] });
		}
		programs += steps.length;
		const [why, at] = await play(program, steps);
		if (why === undefined) continue;
		await note(why, `seed ${round}, project ${name ?? (program.declares ? "of fixtures, with declarations" : "of fixtures")}${title && ` with the case "${title}"`}, build ${at + 1} with ${said.join("; ")}`, async () => {
			const small = await reduceProject(program, steps.slice(0, at + 1), why);
			if (small === undefined) return "  but not when it is built again";
			return small.map((s, n) => `  build ${n + 1}, --cores ${s.cores}\n${s.files.filter(([, t]) => t !== null || n > 0).map(([f, t]) => `    --- ${f}${t === null ? " is gone" : `\n${shown(t)}`}`).join("\n")}`).join("\n");
		});
	}
}
for (const [why, n] of [...finds].sort((a, b) => b[1] - a[1])) console.log(`${n} times: ${why}`);
console.log(`${programs} broken programs in ${starts} starts and ${process.uptime().toFixed(0)} s, seeds ${seed} to ${seed + rounds - 1}: ${[...finds.values()].reduce((a, b) => a + b, 0)} finds in ${finds.size} places`);
process.exitCode = finds.size > 0 ? 1 : 0;
