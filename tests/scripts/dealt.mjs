// node tests/scripts/dealt.mjs EXE [--seed N|new] [--rounds N] [--jobs N] [--only TEXT] [--whole] [--small N] [PROJECT...]
// Holds that what a file becomes, and what is said of a wrong program, does not hang on which files
// were checked before it by the same checker, nor on where its tree stands among those of the others.
// Each round deals the files of each program to two, three or four groups at random, puts their trees
// in an order of its own, and builds it with a core for each group; it must come out as with one core:
// the same files, or the same problems with the same words in the same order. The programs:
// - the fixtures of `tests/fixtures/` as one project, and the tests of roblox-ts as one, with the cases that
//   `conformance.mjs` cuts out of them if it has run here;
// - what does not compile of both, and the cases of `tests/fixtures/refused`: those TypeScript refuses, and
//   those roblox-ts does, apart and 20 to a project, as it says these only of a program without type
//   errors, and only of the first file that has some. It is about a tenth of each, or all with `--whole`,
//   and always all of `mixed_*`, which are about this. What a case says chooses it, so a new one leaves the others in or out;
// - each folder of `dealt/`: a few files each, one of which can change what another becomes. When one has a line `// known: why`,
//   that is not repaired yet, and it fails once it is: then the line goes. With a `prints.txt`, `main.ts` is run in Lune as well,
//   and has to print that: what TypeScript says that the program prints;
// - with `--small N`, N programs of two to four files made at random, from the one of the seed on: `tests/fuzz/rings.mjs` says what is in
//   them. The first few that differ are printed after all that does not matter is cut out of them;
// - each PROJECT.
// The number of a round is all there is to it: `--seed N --rounds 1` deals as round N did. Every other round keeps the parts of
// unions the other way around, as their order must not show either.
// Those of `dealt/` with up to four files are not dealt at random but in every way there is, those of `--small` in a share of these when
// they have four, and both are built with two cores as anybody would. `tests/fuzz/every_deal.mjs` says why that is all.
// `--seed new` begins somewhere else every time. `--only` takes the programs with TEXT in their name.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile, spawnSync } from "node:child_process";
import { interpreted } from "./ours.mjs";
import { refusedCases } from "./refused.mjs";
import { lune } from "./run/lune.mjs";
import { random } from "./random.mjs";
import { every_deal, smaller } from "../fuzz/every_deal.mjs";
import { ring } from "../fuzz/rings.mjs";

const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : args.splice(at, 2)[1];
};
const asked = option("--seed", "1");
const seed = asked === "new" ? crypto.randomInt(1, 1e9) : Number(asked);
const rounds = Number(option("--rounds", "6"));
const jobs = Number(option("--jobs", "2"));
const only = option("--only", "");
const small = Number(option("--small", "0"));
const whole = args.includes("--whole") && args.splice(args.indexOf("--whole"), 1).length > 0;
const [given, ...projects] = args;
if (!given || !(seed > 0) || !(rounds > 0)) throw new Error("name the compiler; a seed and rounds are numbers from 1");
const exe = path.resolve(given);
const golden = path.join(import.meta.dirname, "../fixtures");
const oracle = path.join(golden, "../reference/roblox-ts");
const suite = path.join(oracle, "roblox-ts/tests");
const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-dealt-")));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));
const started = Date.now();
const seconds = () => ((Date.now() - started) / 1000).toFixed(0);

/** The files under `dir` that are not of a package. */
const walk = dir => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
	if (e.name === "node_modules") return [];
	return e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)];
}).sort();
const link = (from, to) => {
	fs.mkdirSync(path.dirname(to), { recursive: true });
	fs.symlinkSync(fs.realpathSync(from), to, "junction");
};

/** Builds the project in `dir` from nothing. */
const build = (dir, words) => new Promise(resolve => {
	for (const d of ["out", "node_modules/.cache/bloodmoon"]) fs.rmSync(path.join(dir, d), { recursive: true, force: true });
	execFile(exe, words, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 28, timeout: 120_000 }, (why, out, err) => {
		const said = `${why ? why.code ?? why.signal : 0}\n${out}${err}`.replaceAll("\\", "/").replaceAll(dir.replaceAll("\\", "/"), "DIR");
		const made = new Map(why ? [] : walk(path.join(dir, "out")).map(f => [path.relative(dir, f), fs.readFileSync(f, "utf8")]));
		resolve({ said, made });
	});
});

/** Where the first line is that two texts do not share, and both sides of it. */
function apart(one, other) {
	const [a, b] = [one.split("\n"), other.split("\n")];
	const i = a.findIndex((line, n) => line !== b[n]);
	const at = i < 0 ? a.length : i;
	// The first line is the exit code. What was said tells more, such as where it crashed.
	if (at === 0) return `exit ${a[0]} on one core, ${b[0]} dealt\n${b.slice(1, 12).join("\n").slice(0, 1200)}`;
	return `line ${at + 1}\n    one core: ${(a[at] ?? "(the end)").slice(0, 300)}\n    dealt:    ${(b[at] ?? "(the end)").slice(0, 300)}`;
}

/** The files that two builds do not share. */
const changed = (one, it) => [...new Set([...one.made.keys(), ...it.made.keys()])].filter(f => one.made.get(f) !== it.made.get(f));
/** The first thing two builds do not share, or "". */
function unlike(one, it) {
	if (it.said !== one.said) return `what is said, ${apart(one.said, it.said)}`;
	const names = changed(one, it);
	return names.length === 0 ? "" : `${names.length} files, ${names.slice(0, 5).join(", ")}: ${apart(one.made.get(names[0]) ?? "", it.made.get(names[0]) ?? "")}`;
}

/** All that two builds do not share, by where it is: a line that only one core says after "-", one that is only said when dealt after "+", a file after "~". */
function all_unlike(one, it) {
	const lacks = (lines, others) => {
		const left = new Map();
		for (const l of others) left.set(l, (left.get(l) ?? 0) + 1);
		return lines.filter(l => {
			const n = left.get(l) ?? 0;
			if (n > 0) left.set(l, n - 1);
			return n === 0;
		});
	};
	const [a, b] = [one.said.split("\n"), it.said.split("\n")];
	const lines = [...lacks(a, b).map(l => `- ${l}`), ...lacks(b, a).map(l => `+ ${l}`)];
	// Both of a pair begin with the same place.
	const place = l => l.slice(2).split(": ")[0];
	lines.sort((x, y) => (place(x) < place(y) ? -1 : place(x) > place(y) ? 1 : 0));
	return [...lines, ...changed(one, it).map(f => `~ ${f}`)];
}

/** An empty project with `words` for the command line. Its files go under `src`. */
function project(name, words, settle) {
	const dir = path.join(temp, name.replace(/\W+/g, "-"));
	fs.mkdirSync(path.join(dir, "src"), { recursive: true });
	settle(dir);
	return { name, dir, words, known: "" };
}
const like_oracle = dir => {
	for (const p of ["types", "compiler-types"]) link(path.join(oracle, "node_modules/@rbxts", p), path.join(dir, "node_modules/@rbxts", p));
	for (const f of ["tsconfig.json", "default.project.json", "package.json"]) fs.copyFileSync(path.join(oracle, f), path.join(dir, f));
};
const like_suite = dir => {
	for (const e of fs.readdirSync(suite, { withFileTypes: true })) {
		if (["src", "out", "include", "node_modules"].includes(e.name)) continue;
		fs.cpSync(path.join(suite, e.name), path.join(dir, e.name), { recursive: true });
	}
	const packages = path.join(suite, "node_modules/@rbxts");
	for (const p of fs.readdirSync(packages)) link(path.join(packages, p), path.join(dir, "node_modules/@rbxts", p));
};

/** Moves the file `f` of a project out of it. */
function set_aside(p, f) {
	fs.mkdirSync(path.dirname(path.join(p.dir, "aside", f)), { recursive: true });
	fs.renameSync(path.join(p.dir, f), path.join(p.dir, "aside", f));
}

/** Moves the files with errors that `code` matches out of a project, until there are none, and answers with their names. */
async function sift(p, code = "") {
	const out = [];
	for (;;) {
		const { said } = await build(p.dir, [...p.words, "--cores", "1"]);
		if (said.startsWith("0\n")) return out;
		const refusals = new RegExp(`^(?:DIR/)?(src/.*?\\.tsx?):\\d+:\\d+(?:: | - )error${code}`, "gm");
		const wrong = [...new Set([...said.matchAll(refusals)].map(m => m[1]))].filter(f => fs.existsSync(path.join(p.dir, f)));
		if (wrong.length === 0 && code) return out;
		if (wrong.length === 0) throw new Error(`${p.name} does not compile, and not for one of its files:\n${said.slice(0, 2000)}`);
		for (const f of wrong) set_aside(p, f);
		out.push(...wrong);
	}
}

/** A right project, and one with the files taken out of it as well, when there are any. */
async function both(p, settle) {
	await sift(p);
	if (!fs.existsSync(path.join(p.dir, "aside"))) return [p];
	const all = project(`${p.name}, with what is refused`, p.words, settle);
	fs.cpSync(path.join(p.dir, "src"), path.join(all.dir, "src"), { recursive: true });
	fs.cpSync(path.join(p.dir, "aside/src"), path.join(all.dir, "src"), { recursive: true });
	fs.rmSync(path.join(p.dir, "aside"), { recursive: true });
	return [p, all];
}

const SUITE_WORDS = ["--allowCommentDirectives", "--optimizedLoops"];
/** What each name makes: some programs. */
const makers = {
	"the fixtures": () => {
		const p = project("the fixtures", [], like_oracle);
		for (const f of fs.readdirSync(golden).filter(f => /(?<!\.d)\.tsx?$/.test(f))) fs.copyFileSync(path.join(golden, f), path.join(p.dir, "src", f));
		return both(p, like_oracle);
	},
	"roblox-ts's tests": () => {
		const p = project("roblox-ts's tests", SUITE_WORDS, like_suite);
		fs.cpSync(path.join(suite, "src"), path.join(p.dir, "src"), { recursive: true });
		// What roblox-ts refuses goes out by name: it stops at the first such file, so a build finds only one.
		const refused = new Set();
		for (const f of fs.readdirSync(path.join(golden, "conformance/cases"))) {
			for (const m of fs.readFileSync(path.join(golden, "conformance/cases", f), "utf8").matchAll(/^-- REFUSED (\d+)/gm)) refused.add(`src/tests/cases/${path.parse(f).name}/${m[1]}`);
		}
		for (const at of walk(path.join(p.dir, "src"))) {
			const f = path.relative(p.dir, at).replaceAll("\\", "/");
			if (f.startsWith("src/diagnostics/") || refused.has(f.replace(/\.tsx?$/, ""))) set_aside(p, f);
		}
		return both(p, like_suite);
	},
	...Object.fromEntries(fs.readdirSync(path.join(golden, "dealt")).map(name => [`dealt/${name}`, () => {
		const p = project(`dealt/${name}`, [], like_oracle);
		const from = path.join(golden, "dealt", name);
		fs.cpSync(from, path.join(p.dir, "src"), { recursive: true });
		p.known = walk(from).map(f => fs.readFileSync(f, "utf8").match(/^\/\/ known: (.+)$/m)?.[1]).find(Boolean) ?? "";
		// Declarations are read by every core.
		const count = walk(from).filter(f => /(?<!\.d)\.tsx?$/.test(f)).length;
		p.deals = (count <= 4 ? every_deal(count) : Array.from({ length: 12 }, (_, n) => `${seed + n}`)).flatMap(deal => [deal, `turned:${deal}`]);
		return [p];
	}])),
	"the refused cases": async () => {
		const typed = [];
		// About 20 cases to each. One keeps its part whatever comes in beside it.
		const parts = Array.from({ length: 60 }, () => []);
		for (const { file, line, text, isLowered } of refusedCases()) {
			const at = crypto.createHash("sha256").update(`${file}\n${text}`).digest().readUInt32BE(0) % parts.length;
			const is_in = whole || at % 10 === 0;
			const made = [`${path.parse(file).name}_${line}${path.extname(file)}`, text];
			if (isLowered) {
				if (is_in) parts[at].push(made);
			} else if (is_in || file.startsWith("mixed_")) typed.push(made);
		}
		const of_these = (name, files) => {
			const p = project(name, [], like_oracle);
			for (const [f, text] of files) fs.writeFileSync(path.join(p.dir, "src", f), text);
			return p;
		};
		const out = parts.filter(files => files.length > 0).map((files, i) => of_these(`the refused cases, of roblox-ts, ${i + 1}`, files));
		// What one file declares for all makes a type error of another here and there.
		for (const p of out) await sift(p, " TS\\d");
		return [of_these("the refused cases, of TypeScript", typed), ...out];
	},
	...Object.fromEntries(projects.map(from => [from, () => {
		const p = project(path.basename(path.resolve(from)), [], () => {});
		for (const e of fs.readdirSync(from)) {
			if (["out", "include", ".git"].includes(e)) continue;
			if (e !== "node_modules") fs.cpSync(path.join(from, e), path.join(p.dir, e), { recursive: true });
			else for (const q of fs.readdirSync(path.join(from, e))) if (!q.startsWith(".")) link(path.join(from, e, q), path.join(p.dir, e, q));
		}
		return [p];
	}])),
};

/** The first way of `deals`, of which "" is that of two cores without one, in which a small program comes out other than on one core, and how; or what is wrong on one core. */
async function first_unlike(p, deals) {
	const one = await build(p.dir, [...p.words, "--cores", "1"]);
	if (is_endless(one)) return { one, is_endless: true };
	if (!one.said.startsWith("0\n") && !/\berror\b/.test(one.said)) return { one, way: "--cores 1", why: `fails\n${one.said.slice(0, 1000)}` };
	for (const deal of deals) {
		const it = await build(p.dir, [...p.words, "--cores", "2", ...(deal ? ["--deal", deal] : [])]);
		const why = unlike(one, it);
		if (why !== "") return { one, it, deal, way: `--cores 2${deal ? ` --deal ${deal}` : ""}`, why };
	}
	return { one };
}
/** Some types lead on without end, which takes more and more memory. That is no matter of the deal. */
const is_endless = it => /^(SIG|null)/.test(it.said) || it.said.includes("arena_out_of_memory");
const lay = (p, files) => {
	fs.rmSync(path.join(p.dir, "src"), { recursive: true, force: true });
	fs.mkdirSync(path.join(p.dir, "src"));
	for (const [f, text] of files) fs.writeFileSync(path.join(p.dir, f), text);
};

/** Holds the small programs made at random. */
async function hold_small() {
	const count = { right: 0, wrong: 0, endless: 0, unlike: 0 };
	// What a difference looks like, without its names: each kind is made smaller and printed once.
	const kinds = new Map();
	const firsts = [];
	const numbers = Array.from({ length: small }, (_, n) => seed + n).values();
	await Promise.all(Array.from({ length: jobs }, async (_, job) => {
		const p = project(`small ${job}`, [], like_oracle);
		for (const number of numbers) {
			const { below } = random(number * 7919 + 1);
			const files = ring(number);
			const deals = every_deal(files.length);
			// All of three files; of four files a share.
			while (deals.length > 14) deals.splice(below(deals.length), 1);
			deals.unshift("");
			deals.push(`turned:${1 + below(1000)}`);
			// The warnings of every other one.
			p.words = below(2) === 0 ? ["--logTruthyChanges"] : [];
			lay(p, files);
			const found = await first_unlike(p, deals);
			if (found.is_endless) {
				count.endless++;
				continue;
			}
			count[found.one.said.startsWith("0\n") ? "right" : "wrong"]++;
			if (!found.why) continue;
			count.unlike++;
			const kind = found.why.replace(/"[^"]*"|\b[a-zA-Z]+\d+\b|\d+|src.*?:/g, "_").slice(0, 160);
			kinds.set(kind, [...(kinds.get(kind) ?? []), number]);
			console.log(`small program ${number}: other with ${found.way}: ${found.why}`);
			if (kinds.get(kind).length === 1 && firsts.length < 9) firsts.push({ number, files, found, words: p.words });
		}
	}));
	different += count.unlike;
	console.log(`small programs ${seed} to ${seed + small - 1}: ${count.right} right, ${count.wrong} wrong, ${count.endless} without end; ${count.unlike} differ, after ${seconds()} s`);
	for (const [kind, numbers] of [...kinds].sort((a, b) => b[1].length - a[1].length)) console.log(`  ${numbers.length} times, as ${numbers.slice(0, 8).join(", ")}: ${kind.replaceAll("\n", " ")}`);
	const codes = found => found.why.match(/error (?:TS |roblox-ts)?\w*/)?.[0] ?? "";
	const exit = found => [found.one, found.it ?? found.one].map(b => b.said.split("\n")[0]).join();
	await run(firsts.map(({ number, files, found, words }) => async () => {
		const p = project(`smaller ${number}`, words, like_oracle);
		// The deal that showed it is enough as long as there are as many files.
		const deals = count => count === files.length ? [found.deal ?? ""] : ["", ...every_deal(count)];
		const left = await smaller(oracle, files, async candidate => {
			lay(p, candidate);
			const now = await first_unlike(p, deals(candidate.length));
			return !!now.why && exit(now) === exit(found) && codes(now) === codes(found);
		}, 250);
		lay(p, left);
		const last = await first_unlike(p, deals(left.length));
		console.log(`small program ${number}, made smaller, ${last.way}: ${last.why}\n${left.map(([f, text]) => `    // ${f}\n${text.trimEnd().replace(/^/gm, "    ")}`).join("\n")}`);
	}));
}

console.log(`seeds ${seed} to ${seed + rounds - 1}`);
let different = 0;
/** Holds that `main.ts` of a folder with a `prints.txt` prints that. */
async function hold_printed(p) {
	const prints = path.join(p.dir, "src/prints.txt");
	if (!fs.existsSync(prints)) return;
	await build(p.dir, [...p.words, "--cores", "1"]);
	const { stdout, stderr, error } = spawnSync(lune(), ["run", path.join(import.meta.dirname, "run/several.luau"), path.join(p.dir, "out")], { encoding: "utf8", timeout: 60_000, env: interpreted });
	const printed = `${stdout ?? ""}${stderr ?? ""}${error ?? ""}`.replaceAll("\r", "");
	if (printed === fs.readFileSync(prints, "utf8").replaceAll("\r", "")) return;
	different++;
	console.log(`${p.name}: does not print what tests/fixtures/${p.name}/prints.txt says, but\n${printed.slice(0, 1200)}`);
}
/** Holds the rounds against one core. */
async function hold(p) {
	if (p.deals) {
		await hold_printed(p);
		const { one, why, way, is_endless: ends_not } = await first_unlike(p, ["", ...p.deals]);
		// What is known is a difference between deals. A build on one core has to end by itself, and to say what is wrong, all the same.
		if (ends_not || way === "--cores 1") {
			different++;
			return console.log(`${p.name}: fails on one core\n${one.said.slice(0, 1000)}`);
		}
		if (!why && !p.known) return console.log(`${p.name}: the same in ${p.deals.length + 1} ways`);
		if (why && p.known) return console.log(`${p.name}: known, ${p.known}`);
		different++;
		return console.log(why ? `${p.name}: other with ${way}: ${why}` : `${p.name}: comes out right now, so take its line "known" out`);
	}
	const one = await build(p.dir, [...p.words, "--cores", "1"]);
	const is_right = one.said.startsWith("0\n");
	const problems = (one.said.match(/\berror\b/g) ?? []).length;
	// A crash is no answer to hold others against.
	if (!is_right && problems === 0) {
		different++;
		console.log(`${p.name}: fails on one core\n${one.said.slice(0, 1000)}`);
		return;
	}
	let bad = 0;
	const shown = new Set();
	for (let n = seed; n < seed + rounds; n++) {
		const cores = 2 + (n % 3);
		const it = await build(p.dir, [...p.words, "--cores", `${cores}`, "--deal", `${n % 2 === 0 ? "turned:" : ""}${n}`]);
		const why = unlike(one, it);
		if (why === "") continue;
		bad++;
		console.log(`${p.name}: other on ${cores} cores with --seed ${n} --rounds 1: ${why}`);
		// The first can hide another cause behind it. What a round before showed is not said again.
		const more = all_unlike(one, it).filter(l => !shown.has(l));
		for (const l of more) shown.add(l);
		if (more.length > 0) console.log(`  all that is other there${bad > 1 ? " and was not before" : ""}, ${more.length} lines and files:`);
		for (const l of more.slice(0, 200)) console.log(`    ${l.slice(0, 300)}`);
		if (more.length > 200) console.log(`    and ${more.length - 200} more`);
	}
	different += bad;
	console.log(`${p.name}: ${walk(path.join(p.dir, "src")).length} files, ${is_right ? `${one.made.size} written` : `${problems} problems`}; ${bad} of ${rounds} rounds differ, after ${seconds()} s`);
}

const work = [];
const run = async list => {
	const next = list[Symbol.iterator]();
	await Promise.all(Array.from({ length: jobs }, async () => { for (const one of next) await one(); }));
};
// The name of a program begins with that of what makes it.
const made = Object.entries(makers).filter(([name]) => name.includes(only) || only.startsWith(name)).map(([, make]) => make);
await run(made.map(make => async () => { work.push(...await make()); }));
await run(work.filter(p => p.name.includes(only)).map(p => () => hold(p)));
if (small > 0) await hold_small();
console.log(`${different} differences in ${seconds()} s, from seed ${seed}`);
process.exitCode = different > 0 ? 1 : 0;
