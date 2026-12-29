// node tests/scripts/rebuild.mjs EXE [--watch] [--polling] [--cases] [--planned] [--shown] [--steps N] [--seed N] [NAME...]
// A NAME with a slash in it is the folder of another project, whose packages stay as they are.
// Holds that a build which may lean on the last one leaves what a full build does. Two copies of
// each project of tests/fixtures/projects get the same random edits; EXE builds both after each, one of
// them having forgotten the last build. Their files and what is said have to stay the same.
// Of flamework.build, which keeps what is no more, only what both have counts.
// With --watch, one EXE that goes on watching builds the first copy instead. With --cases, the edits
// are the cases of `cases.txt`, one after the other, with the project as it was in between. With --planned,
// they are those of `planned`, which this script once judged wrongly. With --shown, they are those of tests/scripts/shown.mjs alone, in
// series of one kind: `--shown --steps 600 imports` finds more of what goes wrong there than all projects do. With `declaration` in its
// settings, a project makes every file each time, which shows nothing. Such a series goes on after a difference.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { random } from "./random.mjs";
import { another, LIBRARY, SHOWN } from "./shown.mjs";

const here = path.join(import.meta.dirname, "../fixtures/projects");
const oracle = path.join(import.meta.dirname, "../reference/roblox-ts/node_modules");
const library = path.join(import.meta.dirname, "../../packages/library/modules");
const flamework = path.join(import.meta.dirname, "../reference/flamework/node_modules/rbxts-transformer-flamework");
const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : Number(args.splice(at, 2)[1]);
};
const polls = args.includes("--polling");
if (polls) args.splice(args.indexOf("--polling"), 1);
const watches = polls || args.includes("--watch");
if (args.includes("--watch")) args.splice(args.indexOf("--watch"), 1);
const goesByCase = args.includes("--cases");
if (goesByCase) args.splice(args.indexOf("--cases"), 1);
const goesByPlan = args.includes("--planned");
if (goesByPlan) args.splice(args.indexOf("--planned"), 1);
// With --bodies, most edits put another statement into a body that says nothing of what it returns, often in the same file as the last one.
const goesIntoBodies = args.includes("--bodies");
if (goesIntoBodies) args.splice(args.indexOf("--bodies"), 1);
// How often a build found that an edited file shows the types it did, which it says with --verbose.
const counts = args.includes("--count");
if (counts) args.splice(args.indexOf("--count"), 1);
const hits = { same: 0, unknown: {} };
const STEPS = /^(Building project: .*|compiling as .*|copy include files .*|writing compiled files .*|running transformers.*|nothing has changed since the last build|\s*\d+\/\d+ compile .*|what its bodies show is not known: .*|shows the types that it did: .*)$/;
/** Counts what the steps of a build say. */
function count(lines) {
	for (const line of lines) {
		if (line.startsWith("shows the types")) hits.same++;
		const why = /^what its bodies show is not known: .*?: (.*)$/.exec(line)?.[1];
		if (why !== undefined) hits.unknown[why] = (hits.unknown[why] ?? 0) + 1;
	}
}
const withoutSteps = said => said.split("\n").filter(line => !STEPS.test(line)).join("\n");
function runCounted(dir, words) {
	if (!counts || words.includes("--json")) return run(dir, words);
	const said = run(dir, [...words, "--verbose"]);
	count(said.split("\n"));
	return withoutSteps(said);
}
const goesByShown = args.includes("--shown");
if (goesByShown) args.splice(args.indexOf("--shown"), 1);
const steps = option("--steps", 60);
const seed = option("--seed", 1);
const [given, ...only] = args;
if (given === undefined) throw new Error("name the compiler to run");
const exe = path.resolve(given);
const version = goesByShown ? spawnSync(exe, ["--version"], { encoding: "utf8" }).stdout.split(" ")[0] : "";

/**
 * Files that narrow by `isText`, which is a guard without saying so: one that imports it, and one that only imports the file that
 * passes it on. What its body tests shows in how they ask whether `value` is truthy.
 */
const testing = (...tests) => tests.map(test => [`isText tests ${test}`, side => {
	const src = path.join(side, "src");
	fs.rmSync(src, { recursive: true, force: true });
	fs.mkdirSync(src);
	const uses = "(value: string | number) => (isText(value) ? (value ? 1 : 2) : 3);\n";
	const put = (name, text) => fs.writeFileSync(path.join(src, name), text);
	put("tests.ts", `export function isText(value: unknown) {\n\treturn ${test};\n}\nexport const has = (value: unknown) => isText(value);\n`);
	put("near.ts", `import { isText } from "./tests";\nexport const near = ${uses}`);
	put("passes.ts", `export { has as isText } from "./tests";\n`);
	put("far.ts", `import { isText } from "./passes";\nexport const far = ${uses}`);
	put("says.ts", `import { isText } from "./passes";\nexport const says = { isText };\n`);
}]);
const TEXT = 'typeIs(value, "string")';
const NUMBER = 'typeIs(value, "number")';
const NEITHER = 'typeIs(value, "string") && value !== ""';

/** By project: edits, what they do to either copy, and with which words the build after them comes. */
const planned = {
	// A build of nothing writes nothing, but takes the old output away.
	declaration_order: [["remove the only source", side => fs.rmSync(path.join(side, "src/index.ts")), "--noInclude"]],
	// The return type is `boolean` in all of them.
	unwritten_guards: testing(TEXT, NUMBER, NEITHER, TEXT, NEITHER, NUMBER, TEXT),
	// No build writes this file, whatever it says.
	linked_sources: [["add to a declaration beside output", side => fs.appendFileSync(path.join(side, "libs/hidden/out/index.d.ts"), "\n")]],
};
let isOther = false;
/** Declarations that a project or one of its cases comes with where output lies, by path and text: a build reads them. */
let declared = new Set();
/** The paths of these. */
let brought = [];
/** The environment variables that the project asks for. */
let variables = {};
const { below, pick, restart } = random(0);
const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-rebuild-")));
const sides = ["again", "fresh"].map(n => path.join(temp, n));
const slashes = p => p.replaceAll("\\", "/");

/** Every file and folder of a project, but the declarations of Roblox and what builds keep. */
function files(dir) {
	const out = new Map();
	const walk = at => {
		for (const e of fs.readdirSync(path.join(dir, at), { withFileTypes: true })) {
			const name = at === "" ? e.name : `${at}/${e.name}`;
			if (name === "node_modules/.cache" || (isOther && name === "node_modules") || /^node_modules\/@rbxts\/(compiler-)?types$/.test(name)) continue;
			if (e.isSymbolicLink()) continue;
			out.set(name, e.isDirectory() ? "a folder" : fs.readFileSync(path.join(dir, name), "latin1"));
			if (e.isDirectory()) walk(name);
		}
	};
	walk("");
	return out;
}

/** `text` without the time of the build, which rbxts-transform-debug writes and the two builds do not share. */
const untimed = (name, text) => (name.startsWith("debug") ? text?.replace(/\d{4}-\d\d-\d\dT[\d:.]+Z|\b1\d{9}(\d{3})?\b/g, "TIME") : text);
/** What an identifier stands for, by identifier, in each of `sides` as the last build left them. */
const known = [new Map(), new Map()];
function learn(n, side) {
	const text = side.get("flamework.build");
	const build = text === undefined ? {} : JSON.parse(text);
	const all = [...Object.entries(build.identifiers ?? {}), ...Object.entries(build.stringHashes ?? {})];
	// One that an edit put there and that both refuse says nothing of the output that is still there.
	if (all.length > 0) known[n] = new Map(all.map(([name, id]) => [id, name]));
}
const named = (text, all) => text.replace(/"((?:[^"\\]|\\.)*)"/g, (whole, id) => (all.has(id) ? `"= ${all.get(id)}"` : whole));
/**
 * Whether two builds of `f` by Flamework, among the files `a` and `b`, have alike what they have to. One that watches keeps
 * the identifiers it gave, as roblox-ts does, when the settings ask for others. Then the names they stand for count.
 */
function alike(f, a, b) {
	const [x, y] = [a.get(f), b.get(f)];
	if (x === undefined || y === undefined) return x === y;
	if (f === "flamework.build") {
		const [old, all] = [x, y].map(t => JSON.parse(t));
		return ["identifiers", "stringHashes"].every(k => Object.entries(all[k] ?? {}).every(([name, id]) => (watches ? old[k]?.[name] !== undefined : (old[k]?.[name] ?? id) === id)));
	}
	return /\.luau?$/.test(f) && named(x, known[0]) === named(y, known[1]);
}
/**
 * What a build says, without the warning about moved lists. It compares with the output of the build before, which `runClean`
 * takes away, so only one of the two can say it. With `--json` a warning is a message, or a line of one, in a list.
 */
function withoutMoved(said) {
	const isOther = line => !/^warning bloodmoon: .* is given a list whose members have moved\./.test(line);
	if (!said.includes("whose members have moved.")) return said;
	if (!said.startsWith("[{")) return said.split("\n").filter(isOther).join("\n");
	const left = JSON.parse(said).map(one => ({ ...one, message: one.message.split("\n").filter(isOther).join("\n") })).filter(one => one.message !== "");
	return left.length === 0 ? "" : `${JSON.stringify(left)}\n`;
}
const plain = (dir, said) => slashes(withoutMoved(said).replaceAll("\\\\", "/")).replaceAll(new RegExp(slashes(dir), "gi"), "DIR");
const run = (dir, words) => {
	const done = spawnSync(exe, words, { cwd: dir, encoding: "utf8", env: { ...process.env, ...variables } });
	return `${done.status ?? done.signal}\n${plain(dir, `${done.stdout}${done.stderr}`)}`;
};
const pause = ms => new Promise(done => setTimeout(done, ms));

/** A compiler that builds `dir` after each change to it. */
class Watcher {
	builds = 0;
	#said = "";
	constructor(dir, words, log) {
		this.dir = dir;
		this.path = log;
		// One file for both streams keeps their order.
		this.log = fs.openSync(log, "w+");
		this.process = spawn(exe, [...words, ...(counts ? ["--verbose"] : []), "-w", ...(polls ? ["--usePolling"] : [])], { cwd: dir, stdio: ["ignore", this.log, this.log], env: { ...process.env, ...variables } });
	}
	#read() {
		const [, ...parts] = fs.readFileSync(this.path, "utf8").split(/^\[[\d:]+ [AP]M\] /m);
		const last = parts.findLastIndex(p => !p.startsWith("Found "));
		this.builds = parts.filter(p => !p.startsWith("Found ")).length;
		this.isBusy = last === parts.length - 1;
		this.found = Number(/^Found (\d+)/.exec(parts.at(-1))?.[1]);
		this.#said = last < 0 ? "" : parts[last].slice(parts[last].indexOf("\n\n") + 2);
	}
	get isOver() {
		return this.process.exitCode !== null || this.process.signalCode !== null;
	}
	/** How it ended, when it did by itself, and the last it wrote, also where no build said anything. */
	get ending() {
		if (!this.isOver) return undefined;
		return `the program ended by itself, with ${this.process.signalCode ?? this.process.exitCode}. The last it wrote:\n${fs.readFileSync(this.path, "utf8").slice(-2000)}`;
	}
	/** What it says once it has had the time to see a change, and has built. */
	async rest() {
		for (let quiet = 0; quiet < 60 && !this.isOver; quiet++) {
			this.#read();
			if (this.isBusy) quiet = 0;
			await pause(10);
		}
		if (this.isOver) return `ended with ${this.process.signalCode ?? this.process.exitCode}\n${this.#said}`;
		const said = plain(this.dir, this.#said);
		return `${this.found === 0 ? 0 : 1}\n${counts ? withoutSteps(said) : said}`;
	}
	async end() {
		if (counts) count(fs.readFileSync(this.path, "utf8").split(/\r?\n/));
		if (this.isOver) return fs.closeSync(this.log);
		const ended = new Promise(done => this.process.on("exit", done));
		this.process.kill();
		await ended;
		fs.closeSync(this.log);
	}
}

/** What a line `NAME=VALUE` for each says. */
const inLines = text => Object.fromEntries([...text.matchAll(/^(\w+)=(.*)$/gm)].map(m => [m[1], m[2]]));
/** Where a file of a golden project goes: git would leave some of them out by their own names. */
const placed = f => f.replace(/^dot-(?=env$|git\/)/, ".");

/** What TypeScript and roblox-ts write: files of the output that a build has to make again when they are gone. */
const isWritten = f => isMade(f) && /\.(luau|lua|d\.ts|d\.ts\.map)$/.test(f);
/**
 * A full build in `dir` without what earlier ones wrote, so that a file they all lose is missed. What
 * was in a folder that this one writes nothing to comes back, and another full build takes away what has to go.
 */
function runClean(dir, words) {
	const all = files(dir);
	// `noEmit` is for TypeScript alone, whose files stay as they were.
	const keeps = [...all].some(([f, text]) => /^tsconfig[^/]*\.json$/.test(f) && /"noEmit"\s*:\s*true/.test(text));
	const settings = all.get("tsconfig.json") ?? "";
	// A package gets no runtime library. One from when an edit had made it something else stays.
	const kind = words.join(" ").match(/--type[ =](\w+)/)?.[1] ?? settings.match(/"rbxts"\s*:\s*\{[^}]*"type"\s*:\s*"(\w+)"/)?.[1];
	const isPackage = kind ? kind === "package" : /"name"\s*:\s*"@[^"/]+\//.test(all.get("package.json") ?? "");
	const isRuntime = f => /\/(Promise|RuntimeLib)\.luau?$/.test(f);
	// Nor does a build write what an edit put beside that library, or to `out` when its output is elsewhere. What is in `src` it reads.
	const outDir = path.posix.normalize(settings.match(/"outDir"\s*:\s*"([^"]+)"/)?.[1] ?? "out");
	const stays = f => {
		if (declared.has(`${f}\n${all.get(f)}`)) return true;
		if (isRuntime(f)) return isPackage || words.includes("--noInclude");
		return f.startsWith("include/") || (outDir !== "out" && f.startsWith("out/")) || (!outDir.startsWith("src/") && f.startsWith("src/")) || (keeps && /\.d\.ts(\.map)?$/.test(f));
	};
	const before = [...all].filter(([f]) => isWritten(f) && !stays(f));
	for (const [f] of before) fs.rmSync(path.join(dir, f));
	const said = run(dir, words);
	const after = files(dir);
	// Where it wrote something, a file that is missing was lost, or taken away. Where it wrote nothing, it had an error,
	// or its settings lead elsewhere: another output, no files of its own, no reference to that project any more.
	const place = f => f.match(/^.*?(^|\/)(out|include|dist|build|runtime)\//)[0];
	const wrote = new Set([...after.keys()].filter(f => isWritten(f) && !stays(f)).map(place));
	const back = before.filter(([f]) => !after.has(f) && !wrote.has(place(f)));
	for (const [f, text] of back) {
		fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
		fs.writeFileSync(path.join(dir, f), text, "latin1");
	}
	if (back.length > 0 && said.startsWith("0\n")) {
		fs.rmSync(path.join(dir, "node_modules/.cache"), { recursive: true, force: true });
		run(dir, words);
	}
	return said;
}

/** Makes the links that `links.txt` of a project asks for, as `tests/scripts/projects.mjs` does. */
function link(side) {
	const list = path.join(side, "links.txt");
	if (!fs.existsSync(list)) return;
	for (const line of fs.readFileSync(list, "utf8").split("\n").filter(line => line !== "")) {
		const [at, to] = line.split(" ").map(f => path.join(side, f));
		fs.rmSync(at, { recursive: true, force: true });
		fs.mkdirSync(path.dirname(at), { recursive: true });
		fs.symlinkSync(to, at, "junction");
	}
}

let marks = 0;
/** Gives `to` the times of `from`. Node cannot do it to the last digit, which alone would tell them apart. */
function sameTimes(from, to) {
	if (spawnSync("touch", ["-r", from, to]).status === 0) return;
	const { atime, mtime } = fs.statSync(from);
	fs.utimesSync(to, atime, mtime);
}
/** An empty file with the times of one of a project. */
function times(side, f) {
	const mark = path.join(temp, `mark${marks++}`);
	fs.writeFileSync(mark, "");
	sameTimes(path.join(side, f), mark);
	return mark;
}
/** Has `text` take the place of a file at once, as editors save. */
function replace(side, f, text, time) {
	const by = path.join(side, `${f}.tmp`);
	fs.writeFileSync(by, text, "latin1");
	if (time !== undefined) sameTimes(time, by);
	// Windows refuses it while someone reads the file.
	for (let n = 0; ; n++) {
		try {
			return fs.renameSync(by, path.join(side, f));
		} catch (e) {
			if (n === 50) throw e;
			Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10);
		}
	}
}
/** The file that was last changed without changing its length, as it was before. */
let older;
/** What the files held at the last step, and at which step each was last another one. */
let held = new Map();
let changed = new Map();
/** Only a file that stayed the same for a few seconds is ever left unread. */
const AGED = 8;
/**
 * Puts `text` in a file that is as long now, in ways that make it look the same as before: the
 * times it was written then, or a new file under its name.
 */
function disguise(f, text, was) {
	const ways = [
		["", side => fs.writeFileSync(path.join(side, f), text, "latin1")],
		[", with the time of before", side => {
			const time = times(side, f);
			fs.writeFileSync(path.join(side, f), text, "latin1");
			sameTimes(time, path.join(side, f));
		}],
		[", by a rename", side => replace(side, f, text)],
		[", by a rename, with the time of before", side => replace(side, f, text, times(side, f))],
		[", twice", side => {
			fs.writeFileSync(path.join(side, f), was.replace(/[a-z]/g, "x"), "latin1");
			fs.writeFileSync(path.join(side, f), text, "latin1");
		}],
	];
	// In place and with the old time is what shows the least.
	const [how, write] = below(3) === 0 ? ways[1] : pick(ways);
	const kept = new Map();
	older = { f, was, text, kept };
	return [how, side => {
		kept.set(side, times(side, f));
		write(side);
	}];
}

/** Whether a build wrote it. */
const isMade = f => !f.includes("node_modules/") && /(^|\/)(out|include|dist|build|runtime)\//.test(f);

const HELD = "src/held.ts";
/**
 * By how it is made: a file that assigns a variable in a body, which is `body`. What `g` gives hangs on it, and so does the Luau of
 * a file that asks `g`, though that body shows nothing of itself.
 */
const holds = [
	body => `let y: string | number = 1;\n(function (): void { ${body} })();\nconst x = y;\nexport const g = () => x;\n`,
	...[
		body => `export function set(): void { ${body} }\n`,
		body => `export class Box { set(): void { ${body} } }\n`,
		body => `export function set(): void { own(); }\nfunction own() { ${body} }\n`,
	].map(rest => body => `declare function read(): string | number;\nlet y = read();\nexport const g = typeIs(y, "string") ? () => y : () => "";\n${rest(body)}`),
	body => `declare function read(): string | number;\nlet y = read();\nconst isText = typeIs(y, "string");\nconst x = isText ? y : "";\nexport const g = () => x;\nexport function set(): void { ${body} }\n`,
];
const BODIES = ["print(1);", "y = 2;", 'y = "";'];

/** A random change to the project in `dir`: what it is, and what does it to either copy. */
function edit(dir, first, cases, n, isWrong, given) {
	const all = files(dir);
	for (const [f, t] of all) if (held.get(f) !== t && held.size > 0) changed.set(f, n);
	held = all;
	const back = older;
	older = undefined;
	// An older copy comes back with its old time, as `cp -p` puts it.
	if (!goesByCase && back !== undefined && all.get(back.f) === back.text && below(2) === 0) {
		const { f, was, kept } = back;
		if (below(2) === 0) return [`the older ${f}, with its time`, side => replace(side, f, was, kept.get(side))];
		return [`the older text of ${f}, with its time`, side => {
			fs.writeFileSync(path.join(side, f), was, "latin1");
			sameTimes(kept.get(side), path.join(side, f));
		}];
	}
	const texts = [...all].filter(([, t]) => t !== "a folder").map(([f]) => f);
	const out = isMade;
	const own = texts.filter(f => !out(f) && f !== "flamework.build" && !f.startsWith("node_modules/"));
	const code = own.filter(f => /\.tsx?$/.test(f));
	const made = texts.filter(out);
	const put = (f, t) => side => {
		fs.mkdirSync(path.dirname(path.join(side, f)), { recursive: true });
		fs.writeFileSync(path.join(side, f), t, "latin1");
	};
	const gone = f => side => fs.rmSync(path.join(side, f), { recursive: true, force: true });
	const change = f => {
		const text = all.get(f);
		const digits = [...text.matchAll(/\d/g)];
		if (digits.length === 0) return [`add to ${f}`, put(f, `${text}\n`)];
		// As long as before.
		const at = pick(digits).index;
		const [how, write] = disguise(f, `${text.slice(0, at)}${(Number(text[at]) + 1) % 10}${text.slice(at + 1)}`, text);
		return [`a digit of ${f}${how}`, write];
	};
	const declared = texts.filter(f => /^node_modules\/.*\.d\.ts$/.test(f) && !f.includes("transformer"));
	/** Puts something else for one match of `what` in some file, now and then in one of a package. */
	const swap = (title, what, by, isHidden = false) => {
		let places = (declared.length > 0 && below(5) === 0 ? declared : code).flatMap(f => [...all.get(f).matchAll(what)].map(m => [f, m]));
		if (isHidden) {
			const since = ([f]) => changed.get(f) ?? 0;
			const oldest = Math.min(...places.map(since));
			places = places.filter(p => since(p) <= Math.max(oldest, n - AGED));
		}
		if (places.length === 0) return ["nothing", () => {}];
		const [f, m] = pick(places);
		const text = all.get(f);
		const to = by(m[0]);
		if (isHidden) {
			const [how, write] = disguise(f, `${text.slice(0, m.index)}${to}${text.slice(m.index + to.length)}`, text);
			return [`${title} in ${f}: ${m[0]} at ${m.index} is ${to}${how}`, write];
		}
		return [`${title} in ${f}: ${m[0]} at ${m.index} is ${to}`, put(f, `${text.slice(0, m.index)}${to}${text.slice(m.index + m[0].length)}`)];
	};
	/** Puts another body into that file, or that file and one that asks it. */
	const assigns = () => {
		const now = all.get(HELD);
		const made = holds.find(make => BODIES.some(body => make(body) === now));
		if (made !== undefined) {
			const body = pick(BODIES.filter(body => made(body) !== now));
			return [`the body in ${HELD} is ${body}`, put(HELD, made(body))];
		}
		const text = pick(holds)(pick(BODIES));
		return [`write ${HELD}: ${text}`, side => {
			put(HELD, text)(side);
			put("src/asks_held.ts", 'import { g } from "./held";\nexport const it = g() ? 1 : 2;\n')(side);
		}];
	};
	/** Another statement at the start of a body whose type nobody wrote, which leaves that type alone. */
	const within = () => {
		const marked = code.filter(f => /print\("in \d+"\); */.test(all.get(f)));
		if (marked.length > 0 && below(4) !== 0) {
			const f = pick(marked);
			return [`the statement in a body of ${f}`, put(f, all.get(f).replace(/print\("in \d+"\); */, `print("in ${n}");${" ".repeat(below(3) * 14)}`))];
		}
		const start = /(?:\bfunction\b[^(){}\n]*\([^(){}\n]*\)|\([^(){}\n]*\)\s*=>|^\s*(?!if\b|for\b|while\b|switch\b|catch\b|constructor\b)[\w ]+\([^(){}\n]*\))\s*\{/gm;
		const places = code.filter(f => !f.endsWith(".d.ts")).flatMap(f => [...all.get(f).matchAll(start)].map(m => [f, m.index + m[0].length]));
		if (places.length === 0) return ["nothing", () => {}];
		const [f, at] = pick(places);
		return [`a statement in the body at ${at} of ${f}`, put(f, `${all.get(f).slice(0, at)} print("in ${n}");${all.get(f).slice(at)}`)];
	};
	/** Other bodies, or the first of them, where the types that others see come from a body. */
	const shows = isNew => {
		const [title, made] = another(all, pick, isNew);
		return [title, side => made.forEach(([f, t]) => put(f, t)(side))];
	};
	if (goesIntoBodies && n % 6 !== 0) return within();
	if (goesByShown) return shows(!all.has(SHOWN) || below(8) === 0);
	if (!goesByCase && n % 7 !== 0 && (all.has(HELD) || all.has(SHOWN)) && below(2) === 0) return all.has(HELD) && (!all.has(SHOWN) || below(2) === 0) ? assigns() : shows(false);
	const the = one => [`the case ${one.title}`, side => one.files.forEach(([f, t]) => (f === "env.txt" ? (variables = watches ? variables : inLines(t)) : put(f, t)(side)))];
	/** Another variable of the environment, which one that watches never sees. */
	const variable = () => {
		const names = Object.keys(variables);
		if (names.length === 0 || watches) return ["nothing", () => {}];
		const at = pick(names);
		const to = pick(["", "true", `${n}`, `now ${n}`]);
		return [`the variable ${at} is "${to}"`, () => (variables[at] = to)];
	};
	const kinds = [
		variable,
		() => ["nothing", () => {}],
		() => ["nothing", () => {}],
		() => {
			const f = pick(code);
			return [`export from ${f}`, put(f, `${all.get(f)}\nexport const z${n} = ${n};\n`)];
		},
		() => {
			const f = pick(code);
			return [`a type error in ${f}`, put(f, `${all.get(f)}\nexport const z${n}: string = ${n};\n`)];
		},
		() => change(pick(own)),
		() => change(pick(own)),
		() => {
			const f = pick(own);
			return [`touch ${f}`, side => fs.utimesSync(path.join(side, f), n, n)];
		},
		() => {
			const f = pick(code);
			return [`remove ${f}`, gone(f)];
		},
		() => {
			const data = own.filter(f => /^src\/.*\.json$/.test(f));
			if (data.length === 0) return ["nothing", () => {}];
			const f = pick(data);
			return [`break ${f}`, put(f, "{")];
		},
		() => {
			const f = pick(own);
			const to = f.replace(/([^/]*?)(\.[^/]*)$/, `$1${n}$2`);
			return [`rename ${f} to ${to}`, side => fs.renameSync(path.join(side, f), path.join(side, to))];
		},
		() => {
			const f = `src/${pick(["added", "added.server", "shared/added", "deep/er/added"])}${pick(["", n])}${pick([".ts", ".d.ts", ".txt", ".json", ".luau", ".project.json"])}`;
			return [`write ${f}`, put(f, f.endsWith("json") ? `{ "name": "added", "tree": { "$path": "x" } }` : `export const added = ${n};\n`)];
		},
		() => {
			// Another file for what other files ask for, until it goes again.
			const f = pick(code);
			const stem = f.replace(/\/index\.tsx?$|\.tsx?$/, "");
			if (/\/index\.tsx?$/.test(f)) return [`write ${stem}.ts before ${f}`, put(`${stem}.ts`, all.get(f).replaceAll(/\bnumber\b/g, "string").replaceAll('"../', '"../fixtures/'))];
			const text = all.get(f).replaceAll('"../', '"../../').replaceAll('"../fixtures/', '"../');
			return [`${f} is a folder`, side => { gone(f)(side); put(`${stem}/index.ts`, text)(side); }];
		},
		() => {
			// Files the first build would have looked for before those it found.
			const f = pick(["node_modules/added/index.d.ts", "src/node_modules/added/index.d.ts", "package.json", "src/index.d.ts", "tsconfig.base.json"]);
			return [`write ${f}`, put(f, f.endsWith("json") ? `{ "name": "added${n}" }` : `export declare const added: ${n};\n`)];
		},
		() => {
			const f = pick(texts.filter(t => t.startsWith("node_modules/") && !t.includes("transformer")).concat(own));
			return change(f);
		},
		() => {
			if (made.length === 0) return ["nothing", () => {}];
			const f = pick(made);
			return pick([change(f), [`spoil ${f}`, put(f, `${all.get(f)}-- spoiled\n`)], [`remove ${f}`, gone(f)], [`remove ${path.dirname(f)}`, gone(path.dirname(f))]]);
		},
		() => {
			const f = `out/${pick(["old", "deep/old"])}${pick([".luau", ".txt", ".project.json"])}`;
			return [`write ${f}`, put(f, "{}")];
		},
		() => {
			const one = pick(cases);
			return the(one);
		},
		() => {
			const one = pick(cases);
			return the(one);
		},
	];
	// An import that brings no name along: it has a part only in the order of the files, by which some types are sorted.
	const mute = /^(import type \{\} from "[^"]+";|\/\/\/ <reference path="[^"]+" \/>)\n/gm;
	const leads = () => {
		const f = pick(code);
		const to = pick([...code, ...declared].filter(t => t !== f && (!t.startsWith("node_modules/") || /\/index\.d\.ts$/.test(t))).concat(f));
		if (to === f) return ["nothing", () => {}];
		const way = to.startsWith("node_modules/") ? to.slice("node_modules/".length).replace(/\/index\.d\.ts$/, "") : path.posix.relative(path.posix.dirname(f), to.replace(/(\/index)?(\.d)?\.tsx?$/, ""));
		// A file that every file sees something of is led to by a reference, which only counts at the top.
		if (to.endsWith(".d.ts") && !to.startsWith("node_modules/") && below(2) > 0) return [`${f} refers to ${to}`, put(f, `/// <reference path="${path.posix.relative(path.posix.dirname(f), to)}" />\n${all.get(f)}`)];
		const line = `import type {} from "${way === "" ? "." : to.startsWith("node_modules/") || way.startsWith(".") ? way : `../fixtures/${way}`}";\n`;
		// Before the other imports it says most.
		const text = all.get(f);
		return below(3) > 0 ? [`${f} leads to ${to} first`, put(f, line + text)] : [`${f} leads to ${to} last`, put(f, `${text}\n${line}`)];
	};
	const leadsNoMore = () => (code.some(f => all.get(f).match(mute)) ? swap("no such import", mute, () => "") : leads());
	// What other files see of one: a type, a name, or what a function gives.
	const seen = [
		() => swap("another type", /\b(number|string|boolean)\b/g, () => pick(["number", "string", "boolean", "unknown"])),
		() => swap("another type", /\b(number|string|boolean)\b/g, t => `${t} | undefined`),
		// As long as before, so that only what the system notes of the file tells that it changed.
		() => swap("another type", /\b(number|string)\b/g, t => (t === "number" ? "string" : "number"), true),
		() => swap("another digit", /\d/g, t => String((Number(t) + 1) % 10), true),
		() => swap("another letter", /(?<=")[a-zA-Z](?=[\w ]*")/g, t => (t === t.toLowerCase() ? t.toUpperCase() : t.toLowerCase()), true),
		() => swap("no export", /\bexport (?=const|function|class|interface|type|enum|abstract)/g, () => ""),
		() => swap("another export", /(?<=\bexport (const|function|class|interface|type|enum) )\w+/g, t => `${t}${n}`),
		() => swap("no return type", /\)\s*:\s*[\w<>[\]]+(?=\s*(\{|=>))/g, () => ")"),
		() => swap("another optional", /\w+(?=: )/g, t => `${t}?`),
		() => swap("another value", /(?<== )(\d+|"[^"]*"|true|false)(?=;|,)/g, () => pick(["1", '"one"', "true", "undefined", "[1]", "{ a: 1 }"])),
	];
	const one = goesByCase && n % 2 === 1 ? cases[(n - 1) / 2] : undefined;
	if (one !== undefined) return the(one);
	// Back to the project as it was, before all of it is too broken to compile.
	if (goesByCase || n % 7 === 0 || code.length === 0 || (isWrong && below(3) > 0)) {
		return ["everything back", side => {
			variables = { ...given };
			for (const f of own) if (!first.has(f)) gone(f)(side);
			// What is as it was keeps its time, as only a file of some age can be left unread.
			for (const [f, t] of first) if (t !== "a folder" && !isMade(f) && f !== "flamework.build" && all.get(f) !== t) put(f, t)(side);
			for (const f of ["node_modules/added", "src/node_modules"]) gone(f)(side);
			for (const f of texts) if (f.startsWith("node_modules/") && !first.has(f)) gone(f)(side);
		}];
	}
	const which = below(7);
	return pick(which < 2 ? seen : which < 4 ? kinds : which < 5 ? [leads, leads, leadsNoMore] : which < 6 ? [assigns] : [() => shows(true)])();
}

let wrong = 0;
for (const name of only.length > 0 ? only : goesByPlan ? Object.keys(planned) : fs.readdirSync(here)) {
	if (goesByPlan && planned[name] === undefined) throw new Error(`nothing is planned for ${name}`);
	isOther = /[\\/]/.test(name);
	const project = isOther ? path.resolve(name) : path.join(here, name, "project");
	restart(seed);
	older = undefined;
	held = new Map();
	changed = new Map();
	const [again, fresh] = sides;
	const lay = side => {
		fs.rmSync(side, { recursive: true, force: true });
		fs.cpSync(project, side, { recursive: true });
		if (isOther) return;
		if (fs.existsSync(path.join(side, "packages"))) fs.renameSync(path.join(side, "packages"), path.join(side, "node_modules"));
		for (const f of ["git", "env"]) if (fs.existsSync(path.join(side, `dot-${f}`))) fs.renameSync(path.join(side, `dot-${f}`), path.join(side, `.${f}`));
		for (const p of ["types", "compiler-types"]) fs.cpSync(path.join(oracle, "@rbxts", p), path.join(side, "node_modules/@rbxts", p), { recursive: true });
		if (goesByShown) {
			const put = path.join(side, LIBRARY);
			fs.cpSync(library, path.dirname(put), { recursive: true, filter: f => fs.statSync(f).isDirectory() || f.endsWith(".d.ts") });
			fs.writeFileSync(put, JSON.stringify({ name: "bloodmoon", version }));
		}
		// Bloodmoon does the transformer's work itself, but asks for its version.
		if (fs.existsSync(flamework)) fs.cpSync(path.join(flamework, "package.json"), path.join(side, "node_modules/rbxts-transformer-flamework/package.json"));
	};
	lay(again);
	link(again);
	const given = path.join(here, name, "args.txt");
	const usual = fs.existsSync(given) ? fs.readFileSync(given, "utf8").split(/\s+/).filter(a => a !== "") : [];
	const env = path.join(here, name, "env.txt");
	const told = fs.existsSync(env) ? inLines(fs.readFileSync(env, "utf8")) : {};
	variables = { ...told };
	run(again, usual);
	fs.rmSync(fresh, { recursive: true, force: true });
	fs.cpSync(again, fresh, { recursive: true });
	link(fresh);
	const first = files(again);
	const list = path.join(here, name, "cases.txt");
	const cases = !fs.existsSync(list) ? [] : fs.readFileSync(list, "utf8").split(/^=== /m).slice(1).map(one => {
		const [title, ...rest] = one.split(/^--- /m);
		return { title: title.trim(), files: rest.map(f => [placed(f.slice(0, f.indexOf("\n"))), f.slice(f.indexOf("\n") + 1)]).filter(([f]) => f !== "args.txt") };
	});
	const come = [...(isOther ? [] : files(project)), ...cases.flatMap(one => one.files)];
	const cameWith = come.filter(([f]) => isMade(f) && f.endsWith(".d.ts"));
	declared = new Set(cameWith.map(([f, text]) => `${f}\n${text}`));
	brought = [...new Set(cameWith.map(([f]) => f))];
	if (cases.length === 0) cases.push({ title: "none", files: [] });
	const watcher = watches ? new Watcher(again, usual, path.join(temp, "log")) : undefined;
	await watcher?.rest();
	const past = [];
	let stood = 0;
	let good = 0;
	let isWrong = false;
	const build = path.join(again, "flamework.build");
	let left = fs.existsSync(build) ? fs.readFileSync(build) : undefined;
	const plan = goesByPlan ? planned[name] : undefined;
	for (let n = 1; n <= (plan?.length ?? (goesByCase ? 2 * cases.length : steps)); n++) {
		const [what, apply, word] = plan?.[n - 1] ?? edit(again, first, cases, n, isWrong, told);
		const words = watches ? usual : word !== undefined ? [...usual, word] : !goesByPlan && below(8) === 0 ? [...usual, pick(["--json", "--noInclude", "--luau=false"])] : usual;
		past.push(`${what}${words === usual ? "" : ` with ${words.at(-1)}`}`);
		const changed = watches && files(again);
		const texts = () => brought.map(f => (fs.existsSync(path.join(again, f)) ? fs.readFileSync(path.join(again, f), "latin1") : undefined));
		const old = texts();
		sides.forEach(apply);
		// With another text it is still none that a build wrote.
		texts().forEach((text, i) => text !== undefined && text !== old[i] && declared.add(`${brought[i]}\n${text}`));
		// One that watches goes on from this file, as roblox-ts does, and refuses another version of it. A full build
		// does not read it without `incremental`. There it stays as the last one that was right left it, or goes.
		const settings = path.join(again, "tsconfig.json");
		const reads = () => fs.existsSync(settings) && /"incremental": true/.test(fs.readFileSync(settings, "utf8"));
		if (watches && left !== undefined && fs.existsSync(build) && !reads()) fs.writeFileSync(build, left);
		if (watches) {
			// Nobody watches packages, output and `.git`: the next build sees to them.
			const now = files(again);
			const other = [...new Set([...changed.keys(), ...now.keys()])].filter(f => changed.get(f) !== now.get(f));
			const code = [...now.keys()].filter(f => /^src\/.*\.ts$/.test(f) && !f.endsWith(".d.ts") && now.get(f) !== "a folder" && !f.includes("node_modules"));
			if (other.some(f => isMade(`${f}/`) || /node_modules|^flamework.build$|^\.git\//.test(f)) && code.length > 0) {
				past[past.length - 1] += ` and ${code[0]}`;
				for (const side of sides) fs.appendFileSync(path.join(side, code[0]), `// ${n}\n`);
			}
		}
		fs.rmSync(path.join(fresh, "node_modules/.cache"), { recursive: true, force: true });
		const kept = path.join(again, "node_modules/.cache/bloodmoon");
		// A build that ends without notes for the next leaves this file as it began.
		const stamps = () => (fs.existsSync(kept) ? fs.readdirSync(kept).map(f => (fs.readFileSync(path.join(kept, f), "utf8") === "building\n" ? "" : fs.statSync(path.join(kept, f)).mtimeMs)).join() : "");
		const before = stamps();
		const builds = watcher?.builds;
		const said = watches ? [await watcher.rest(), runClean(fresh, words)] : [runCounted(again, words), runClean(fresh, words)];
		const compare = () => {
			const [a, b] = sides.map(files);
			if (name === "flamework") [a, b].forEach((side, n) => learn(n, side));
			return [...new Set([...a.keys(), ...b.keys()])].filter(f => untimed(name, a.get(f)) !== untimed(name, b.get(f)) && !(name === "flamework" && alike(f, a, b)));
		};
		let differs = compare();
		// The machine may be busy with other things.
		for (let i = 0; watches && i < 10 && (said[0] !== said[1] || differs.length > 0); i++) {
			said[0] = await watcher.rest();
			differs = compare();
		}
		if (watches ? builds === watcher.builds : before === stamps() && !/(^|,)(,|$)/.test(before)) stood++;
		isWrong = !said[1].startsWith("0\n");
		if (!isWrong) good++;
		if (!isWrong && fs.existsSync(build)) left = fs.readFileSync(build);
		if (said[0] === said[1] && differs.length === 0) continue;
		wrong++;
		console.log(`${name}, step ${n} of seed ${seed}: ${differs.join(", ")}\n  ${past.slice(-6).join("\n  ")}`);
		if (said[0] !== said[1]) console.log(`leaning on the last build: ${said[0].slice(0, 600)}\nin full: ${said[1].slice(0, 600)}`);
		if (watcher?.ending) console.log(watcher.ending);
		if (!goesByShown || watches) break;
		// A series goes on from the full build, to see what else goes wrong.
		fs.rmSync(again, { recursive: true, force: true });
		fs.cpSync(fresh, again, { recursive: true });
		link(again);
		fs.rmSync(path.join(again, "node_modules/.cache"), { recursive: true, force: true });
		run(again, words);
	}
	await watcher?.end();
	console.log(`${name}: ${past.length} steps, ${good} of them right, ${stood} without a build`);
	// Then only errors were compared, and no Luau.
	if (good === 0) {
		wrong++;
		console.log(`${name}: no step was right, so this says nothing`);
	}
}
if (counts) console.log(`${hits.same} edited files showed the types they did; not known: ${JSON.stringify(hits.unknown)}`);
fs.rmSync(temp, { recursive: true, force: true });
process.exitCode = wrong === 0 ? 0 : 1;
