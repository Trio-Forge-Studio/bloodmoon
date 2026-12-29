// node tests/reference/roblox-ts/order.mjs FILE.ts...        the unions of each file and where their members come from
// node tests/reference/roblox-ts/order.mjs --compare [-v] [FILE.ts...]
// node tests/reference/roblox-ts/order.mjs --compare --five [-v] [--moments] [FILE.ts...]
// node tests/reference/roblox-ts/order.mjs --compare [--save RESULT.json] [--against RESULT.json] [--strict] [--jobs N] [FILE.ts...]
//
// TypeScript 7.1.2 sorts the members of a union by what they are. That order is read in `.d.ts` files, in errors and in
// the guards Flamework writes. The second form checks each file with both compilers and says how many unions have their
// members in the same order. `-v` lists every union that differs. 5.9.3 sorted them by the moment each type was first
// made: with `--five`, a file where some differ also gets the first moment where the two part, and `--moments` lists the
// literals, enum members, classes and interfaces that are made at another moment, in a union or not. Without files it takes the fixtures of tests/fixtures/ and tests/fixtures/declarations/.
//
// `--save` also writes what was counted, and `--against` compares it with such a file from before,
// fixture by fixture: worse is one with fewer unions in TypeScript's order, or on which Bloodmoon
// fails and did not before. A fixture that is new, whose text changed, or in which TypeScript itself has other
// unions now (its version moved, or the declarations) is told apart and is never worse; nor is
// a type made at another moment. With either of them several files are checked side by side, as many
// as there are cores and memory for, or `--jobs`. The exit code is 1 when a fixture got worse,
// and 2 when the comparison could not be made. With `--strict` it is 1 too when a union is in another order, or
// Bloodmoon fails on a file, and tests/reference/roblox-ts/known.txt does not say so, or says so of a file that is right.
// A union that Bloodmoon has no equal of is neither right nor wrong there. Only `--against` sees a new one, and not in a
// fixture that is told apart.
//
// The order is that of TypeScript 7.1.2, which does not tell when a type was made: so it is asked of the 6.0.3 of
// tests/reference/typescript/six.cjs, which `tests/reference/typescript/order.mjs` holds to 7.1.2 itself. Run tests/reference/typescript/setup.mjs first. `--five` compares with the
// order of 5.9.3, by the moment each type was made.
//
// A folder in place of a file is a project, all of it: roblox-ts compiles it, with nothing written and
// without its transformers, and the comparison counts it as one file.
//
// Each file is a program of its own, checked first, as roblox-ts checks a file before it compiles
// it: once its macros have asked for the methods they stand for. It runs ../../../bloodmoon.exe, or $BLOODMOON: build it first with `blood build bloodmoon.main --dev -o bloodmoon.exe`.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import Module, { createRequire } from "node:module";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { nameOf, unknown } from "./known.mjs";
import { typeWriter } from "./same_type.mjs";

const here = import.meta.dirname;
const golden = path.join(here, "../../fixtures");
const exe = process.env.BLOODMOON ?? path.join(here, "../../../bloodmoon.exe");

const args = process.argv.slice(2);
/** Takes `name VALUE` out of the arguments. */
function valueOf(name) {
	const i = args.indexOf(name);
	if (i < 0) return undefined;
	const [, value] = args.splice(i, 2);
	if (value === undefined || value.startsWith("-")) throw new Error(`${name} needs a value`);
	return value;
}
const counting = args.includes("--save") || args.includes("--against");
// Without a result there is nothing to say of any fixture, and 1 would say that one got worse.
if (counting && isMainThread)
	process.on("uncaughtException", e => {
		console.error(e);
		process.exit(2);
	});
const saving = valueOf("--save");
const against = valueOf("--against");
const seven = !args.includes("--five");
const jobs = valueOf("--jobs");
if (jobs !== undefined && !(Number(jobs) >= 1)) throw new Error("--jobs needs a number");

const require = createRequire(path.join(here, "node_modules/roblox-ts/package.json"));

/** Stock TypeScript, except that `globalThis.typeMade` hears of each new type and what is being checked. */
function noting() {
	const file = require.resolve("typescript");
	const text = seven ? require(path.join(here, "../typescript/six.cjs")).asSeven(fs.readFileSync(path.join(here, "../typescript/node_modules/typescript-6/lib/typescript.js"), "utf8")) : fs.readFileSync(file, "utf8");
	const made = "typeCount++;\n    result.id = typeCount;";
	if (text.split(made).length !== 2) throw new Error("typescript.js makes types in another way than this script knows");
	const module = new Module(file);
	module.filename = file;
	module.paths = Module._nodeModulePaths(path.dirname(file));
	module._compile(text.replace(made, `${made}\n    globalThis.typeMade?.(result, currentNode);`), file);
	require.cache[file] = module;
	return module.exports;
}
const ts = noting();
const { ProjectGraph } = require(path.join(here, "node_modules/roblox-ts/out/Project/classes/ProjectGraph.js"));
const { compileFiles } = require(path.join(here, "node_modules/roblox-ts/out/Project/functions/compileFiles.js"));
const { getChangedSourceFiles } = require(path.join(here, "node_modules/roblox-ts/out/Project/functions/getChangedSourceFiles.js"));
const { DiagnosticService } = require(path.join(here, "node_modules/roblox-ts/out/TSTransformer/classes/DiagnosticService.js"));
const { MacroManager } = require(path.join(here, "node_modules/roblox-ts/out/TSTransformer/classes/MacroManager.js"));

const comparing = args.includes("--compare");
const verbose = args.includes("-v");
const tracing = args.includes("--moments");
const strict = args.includes("--strict");
const fixtures = dir => fs.readdirSync(dir).filter(f => /\.tsx?$/.test(f) && !f.endsWith(".d.ts")).map(f => path.join(dir, f));
if ((counting || strict) && !comparing) throw new Error("--save, --against and --strict need --compare");
const asked = args.filter(a => !a.startsWith("-"));
const files = asked.length > 0 ? asked.map(f => path.resolve(f)) : [...fixtures(golden), ...fixtures(path.join(golden, "declarations")), ...(seven ? fixtures(path.join(here, "../typescript/order")) : [])];

const config = ts.readConfigFile(path.join(here, "tsconfig.json"), ts.sys.readFile).config;
const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, here);
Object.assign(options, { rootDir: undefined, noEmit: true });
if (seven) Object.assign(options, { stableTypeOrdering: true, ignoreDeprecations: "6.0", types: ["*"] });
const host = ts.createCompilerHost(options);
host.getCurrentDirectory = () => here;
// Every program reads the same library.
const read = new Map();
const getSourceFile = host.getSourceFile;
host.getSourceFile = (name, ...rest) => {
	if (!name.endsWith(".d.ts")) return getSourceFile(name, ...rest);
	if (!read.has(name)) read.set(name, getSourceFile(name, ...rest));
	return read.get(name);
};

const isFolder = file => fs.statSync(file).isDirectory();

/** Compiles the project in `dir` in memory. Gives its program and the files that are compiled, in order. */
function compile(dir) {
	const { data, config, pathTranslator } = new ProjectGraph(path.join(dir, "tsconfig.json"), {}).root;
	delete config.options.plugins;
	const builder = ts.createEmitAndSemanticDiagnosticsBuilderProgram(config.fileNames, config.options, ts.createIncrementalCompilerHost(config.options), undefined, undefined, config.projectReferences);
	const program = builder.getProgram();
	const sources = getChangedSourceFiles(builder);
	const writer = require("fs-extra");
	const write = writer.outputFileSync;
	writer.outputFileSync = () => {};
	// A file roblox-ts refuses does not keep it from the next: what is asked for tells of one file.
	const hasErrors = DiagnosticService.hasErrors;
	let wrong;
	DiagnosticService.hasErrors = () => {
		const first = DiagnosticService.flush().find(d => d.category === ts.DiagnosticCategory.Error);
		wrong ??= first;
		return first !== undefined;
	};
	try {
		const { diagnostics } = compileFiles(program, data, pathTranslator, sources);
		wrong ??= diagnostics.find(d => d.category === ts.DiagnosticCategory.Error);
		if (wrong) console.log(`  roblox-ts refuses ${wrong.file?.fileName}: ${ts.flattenDiagnosticMessageText(wrong.messageText, " ").slice(0, 200)}`);
	} finally {
		writer.outputFileSync = write;
		DiagnosticService.hasErrors = hasErrors;
	}
	return { program, sources };
}

function check(file) {
	const program = ts.createProgram([file], options, host);
	const source = program.getSourceFile(file);
	new MacroManager(program.getTypeChecker());
	ts.getPreEmitDiagnostics(program, source);
	return { program, sources: [source] };
}

/** As Bloodmoon's `--order`: unions as `{ key, members: [{ id, label }] }`, and by type where it was made. */
function theirs(file) {
	const places = new Map();
	const all = [];
	let last = 0;
	globalThis.typeMade = (type, node) => {
		last = type.id;
		places.set(type.id, node);
		all.push(type);
	};
	const whole = isFolder(file);
	const { program, sources } = whole ? compile(file) : check(file);
	globalThis.typeMade = undefined;
	const checker = program.getTypeChecker();
	const sameType = typeWriter(ts, checker);
	const unions = [];
	const at = (own, pos) => {
		const p = own.getLineAndCharacterOfPosition(pos);
		return `${p.line + 1}:${p.character + 1}`;
	};
	const labels = new Map();
	let source;
	const add = (kind, node, type) => {
		if (!type?.isUnion() || type.flags & ts.TypeFlags.Boolean) return;
		if (type.types.some(t => t.id > last)) return;
		for (const t of type.types) if (!labels.has(t.id)) labels.set(t.id, sameType(t));
		unions.push({ key: `${whole ? `${source.fileName}\t` : ""}${kind}\t${at(source, node.getStart(source))}-${at(source, node.end)}`, members: type.types.map(t => ({ id: t.id, label: labels.get(t.id) })) });
	};
	const visit = node => {
		if (ts.isTypeNode(node) && !ts.isExpressionWithTypeArguments(node)) add("written", node, checker.getTypeFromTypeNode(node));
		else if (ts.isFunctionLike(node) && node.body) {
			const signature = checker.getSignatureFromDeclaration(node);
			if (signature) add("returned", node, checker.getReturnTypeOfSignature(signature));
		} else if (ts.isExpressionNode?.(node) ?? ts.isExpression(node)) add("expression", node, checker.getTypeAtLocation(node));
		else if (ts.isIdentifier(node) && ts.isVariableDeclaration(node.parent)) add("expression", node, checker.getTypeAtLocation(node));
		ts.forEachChild(node, visit);
	};
	for (source of sources) visit(source);
	const made = new Map();
	const named = [];
	for (const type of all) {
		const plain = type.flags & (ts.TypeFlags.StringLiteral | ts.TypeFlags.NumberLiteral | ts.TypeFlags.BigIntLiteral);
		if (plain) named.push({ id: type.id, label: `${type.freshType === type ? "fresh " : ""}${sameType(type)}` });
		else if (type.isClassOrInterface() && !type.typeParameters) named.push({ id: type.id, label: type.symbol.name });
	}
	for (const id of [...labels.keys(), ...named.map(t => t.id)]) {
		const node = places.get(id);
		if (!node) {
			made.set(id, "start");
			continue;
		}
		const own = ts.getSourceFileOfNode(node);
		made.set(id, `${own === sources[0] && !whole ? "" : `${own.fileName}:`}${at(own, ts.skipTrivia(own.text, node.pos))} ${node.getText(own).slice(0, 50).replace(/[\n\t\r]/g, " ")}`);
	}
	return { unions, made, named };
}

/** How many milliseconds one file may take before it counts as failed. */
const PATIENCE = 120_000;

function ours(file) {
	const run = spawnSync(exe, isFolder(file) ? ["--order", file] : ["--project", here, seven ? "--sorted" : "--order", file], { encoding: "utf8", maxBuffer: 1 << 29, timeout: counting ? PATIENCE : undefined });
	if (counting && run.error?.code === "ETIMEDOUT") return { error: `Bloodmoon did not end in ${PATIENCE / 1000} seconds` };
	if (counting && run.error) throw run.error;
	if (run.status !== 0) return { error: (run.stderr || String(run.error ?? `exit ${run.status}`)).trim() };
	const unions = [];
	const made = new Map();
	const named = [];
	let within = "";
	for (const line of run.stdout.split("\n")) {
		const [what, ...rest] = line.split("\t");
		if (what === "F") within = `${rest[0]}\t`;
		if (what === "U") unions.push({ key: `${within}${rest[0]}\t${rest[1]}`, members: rest.slice(2).map(m => ({ id: Number(m.slice(0, m.indexOf(" "))), label: m.slice(m.indexOf(" ") + 1) })) });
		if (what === "M") made.set(Number(rest[0]), rest[1]);
		if (what === "T") {
			named.push({ id: Number(rest[0]), label: rest[2] });
			made.set(Number(rest[0]), rest[1]);
		}
	}
	return { unions, made, named };
}

/** The members of all unions in the order they were made, each label once. */
function sequence({ unions, made }) {
	const all = new Map();
	for (const u of unions) for (const m of u.members) if (!all.has(m.id)) all.set(m.id, m.label);
	const seen = new Set();
	const out = [];
	for (const [id, label] of [...all].sort(([x], [y]) => x - y)) {
		if (seen.has(label)) continue;
		seen.add(label);
		out.push({ label, place: made.get(id) });
	}
	return out;
}

/**
 * The names both sides made, and those that have to move for ours to be in TypeScript's order: what
 * is not in the longest run that is in order already.
 */
function moments(want, have) {
	const mine = new Map();
	have.named.forEach((m, i) => mine.has(m.label) || mine.set(m.label, { ...m, i }));
	const seen = new Set();
	const both = want.named.filter(m => mine.has(m.label) && !seen.has(m.label) && seen.add(m.label));
	const at = both.map(m => mine.get(m.label).i);
	const ends = [];
	const before = [];
	at.forEach((x, k) => {
		let lo = 0;
		let hi = ends.length;
		while (lo < hi) {
			const mid = (lo + hi) >> 1;
			if (at[ends[mid]] < x) lo = mid + 1;
			else hi = mid;
		}
		before[k] = lo > 0 ? ends[lo - 1] : -1;
		ends[lo] = k;
	});
	const kept = new Set();
	for (let k = ends.at(-1) ?? -1; k >= 0; k = before[k]) kept.add(k);
	const moved = both.flatMap((m, k) => (kept.has(k) ? [] : [{ label: m.label, theirs: want.made.get(m.id), ours: have.made.get(mine.get(m.label).id), after: both[k - 1]?.label, before: have.named[mine.get(m.label).i - 1]?.label }]));
	return { count: both.length, moved };
}

const hash = text => crypto.createHash("sha256").update(text).digest("hex").slice(0, 16);

/**
 * What there is to say of one file: `moments` and `lines` for whom reads it, and `counted`, with the
 * unions by their place: `apart` has the same members in another order, and of `unmatched` Bloodmoon has no equal.
 */
function compare(file) {
	const name = path.relative(process.cwd(), file);
	const want = theirs(file);
	const counted = {
		text: isFolder(file) ? "" : hash(fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n")),
		typescript: hash(JSON.stringify(want.unions.map(u => [u.key, u.members.map(m => m.label)]))),
		failed: false,
		unions: want.unions.length,
		same: 0,
		apart: [],
		unmatched: [],
		types: 0,
		moved: 0
	};
	const early = [];
	const lines = [];
	const have = ours(file);
	if (have.error) {
		lines.push(`# ${name}\n  ${have.error.split("\n")[0]}`);
		counted.failed = true;
		return { counted, moments: early, lines };
	}
	const byKey = new Map(have.unions.map(u => [u.key, u.members.map(m => m.label)]));
	const wrong = [];
	for (const u of want.unions) {
		const theirs = u.members.map(m => m.label);
		const mine = byKey.get(u.key);
		if (!mine || [...mine].sort().join("\n") !== [...theirs].sort().join("\n")) {
			counted.unmatched.push(u.key.replaceAll("\t", " "));
			if (verbose) early.push(`# ${name} ${u.key.replaceAll("\t", " ")}: only TypeScript has ${theirs.join(" | ")}${mine ? `, not ${mine.join(" | ")}` : ""}`);
			continue;
		}
		if (mine.join("\n") !== theirs.join("\n")) wrong.push({ key: u.key, theirs, mine });
		else counted.same++;
	}
	counted.apart = wrong.map(w => w.key.replaceAll("\t", " "));
	const { count, moved } = moments(want, have);
	counted.types = count;
	counted.moved = moved.length;
	if (tracing && moved.length > 0) {
		early.push(`# ${name}: ${moved.length} of ${count} types are made at another moment`);
		for (const m of verbose ? moved : moved.slice(0, 5)) early.push(`  ${m.label}: TypeScript at ${m.theirs}, after ${m.after}\n    Bloodmoon at ${m.ours}, after ${m.before}`);
	}
	if (wrong.length === 0) return { counted, moments: early, lines };
	lines.push(`# ${name}: ${wrong.length} of ${counted.same + wrong.length} unions differ`);
	const mine = sequence(have);
	const both = sequence(want).filter(m => mine.some(x => x.label === m.label));
	const left = mine.filter(m => both.some(x => x.label === m.label));
	// Only what some union has in the wrong order counts.
	const matters = new Set();
	for (const w of wrong) for (const l of w.theirs) matters.add(l);
	const at = both.filter(m => matters.has(m.label));
	const other = left.filter(m => matters.has(m.label));
	const i = at.findIndex((m, k) => m.label !== other[k].label);
	if (i >= 0) {
		const cut = l => (l.length > 100 ? `${l.slice(0, 100)}…` : l);
		const first = other[i];
		lines.push(`  TypeScript makes ${cut(at[i].label)}  at ${at[i].place}`);
		lines.push(`         only then ${cut(first.label)}  at ${at.find(m => m.label === first.label).place}`);
		lines.push(`  Bloodmoon makes  ${cut(first.label)}  at ${first.place}`);
		lines.push(`         only then ${cut(at[i].label)}  at ${other.find(m => m.label === at[i].label).place}`);
	}
	if (verbose) for (const w of wrong) lines.push(`  ${w.key.replaceAll("\t", " ")}\n    want ${w.theirs.join(" | ")}\n    have ${w.mine.join(" | ")}`);
	return { counted, moments: early, lines };
}

/** `compare` of every file, each given to `done` in the order of `files`. Without --save and --against, one after the other. */
async function compareAll(done) {
	// Each side by side takes a TypeScript with the library read, and a Bloodmoon.
	const room = Math.floor(os.freemem() / 1.5e9);
	const many = Math.min(files.length, Number(jobs ?? (counting ? Math.max(1, Math.min(os.availableParallelism(), room)) : 1)));
	if (many <= 1) {
		for (const file of files) done(file, compare(file));
		return;
	}
	const results = [];
	let next = 0;
	let told = 0;
	await Promise.all(
		Array.from({ length: many }, () => new Promise((resolve, reject) => {
			const worker = new Worker(new URL(import.meta.url), { argv: process.argv.slice(2) });
			const give = () => worker.postMessage(next < files.length ? next++ : undefined);
			worker.on("message", ({ i, result }) => {
				results[i] = result;
				for (; results[told]; told++) done(files[told], results[told]);
				give();
			});
			worker.on("error", reject);
			worker.on("exit", code => (code === 0 ? resolve() : reject(new Error(`a worker ended with ${code}`))));
			give();
		}))
	);
}

const FORMAT = 1;

function readResult(file) {
	const result = JSON.parse(fs.readFileSync(file, "utf8"));
	if (result.format !== FORMAT || !result.files) throw new Error(`${file} is not a result of this script: write it again with --save`);
	return result.files;
}

const writeResult = (file, now) =>
	fs.writeFileSync(file, `{\n"format": ${FORMAT},\n"files": {\n${Object.entries(now).map(([name, c]) => `${JSON.stringify(name)}: ${JSON.stringify(c)}`).join(",\n")}\n}\n}\n`);

/** Prints how `now` stands to `before`, and gives how many files got worse. */
function judge(before, now, details) {
	const worse = [];
	const better = [];
	const unchanged = [];
	const apart = [];
	const numbers = c => (c.failed ? "fails" : `${c.same} of ${c.unions}`);
	let others = 0;
	for (const [name, c] of Object.entries(now)) {
		const b = before[name];
		if (!b || b.text !== c.text || b.typescript !== c.typescript) {
			const why = !b ? "new" : b.text !== c.text ? "its text changed" : "TypeScript has other unions in it";
			apart.push(`  ${name}: ${b ? `${numbers(b)} -> ` : ""}${numbers(c)} (${why})`);
			continue;
		}
		const out = c => new Set([...c.apart, ...c.unmatched]);
		const lost = c.failed || b.failed ? [] : [...out(c)].filter(k => !out(b).has(k));
		const won = c.failed || b.failed ? [] : [...out(b)].filter(k => !out(c).has(k));
		const which = (lost.length > 0 ? `\n    no longer in order: ${lost.join(", ")}` : "") + (won.length > 0 ? `\n    now in order: ${won.join(", ")}` : "");
		const line = `  ${name}: ${numbers(b)} -> ${numbers(c)}`;
		if (b.failed !== c.failed ? c.failed : c.same < b.same) worse.push([line + which, ...(details.get(name) ?? []).map(l => l.replace(/^/gm, "    "))].join("\n"));
		else if (b.failed !== c.failed || c.same > b.same) better.push(line + which);
		else if (lost.length + won.length > 0) {
			others++;
			unchanged.unshift(`${line}, but not the same unions${which}`);
		} else unchanged.push(line);
	}
	const list = (title, lines) => console.log([`${title}: ${lines.length}`, ...lines].join("\n"));
	list("Worse", worse);
	list("Better", better);
	list(`Unchanged${others > 0 ? ` (${others} with other unions in order than before)` : ""}`, unchanged);
	list("Not compared", apart);
	if (asked.length === 0) {
		const gone = Object.keys(before).filter(name => !now[name]);
		if (gone.length > 0) list("No longer there", gone.map(name => `  ${name}`));
	}
	const both = Object.keys(now).filter(name => before[name]);
	const sum = (of, what) => both.reduce((n, name) => n + of[name][what], 0);
	console.log(`For information, types made at another moment in the files both have: ${sum(before, "moved")} -> ${sum(now, "moved")}`);
	console.log(`${worse.length} worse, ${better.length} better, ${unchanged.length} unchanged, ${apart.length} not compared`);
	return worse.length;
}

async function main() {
	if (!comparing) {
		for (const file of files) {
			if (!fs.existsSync(file)) throw new Error(`there is no ${file}`);
			const want = theirs(file);
			console.log(`# ${path.relative(process.cwd(), file)}`);
			for (const u of want.unions) console.log(`${u.key.replaceAll("\t", " ")}: ${u.members.map(m => m.label).join(" | ")}`);
			for (const m of sequence(want)) console.log(`  ${m.label}  at ${m.place}`);
		}
		return;
	}
	const before = against ? readResult(against) : undefined;
	if (counting) {
		// A program that does not run at all says nothing of any fixture.
		const run = spawnSync(exe, ["--version"], { encoding: "utf8", timeout: PATIENCE });
		if (run.status !== 0) throw new Error(`${exe} does not run: ${run.error ?? (run.stderr || `exit ${run.status}`)}`);
	}
	const all = [];
	const now = {};
	const details = new Map();
	for (const file of files) if (!fs.existsSync(file)) throw new Error(`there is no ${file}`);
	await compareAll((file, { counted, moments, lines }) => {
		all.push(counted);
		now[nameOf(file)] = counted;
		details.set(nameOf(file), lines);
		// Against a result, only what got worse is told in full, unless one asks for all of it, or none may be wrong.
		for (const line of before && !verbose && !strict ? moments : [...moments, ...lines]) console.log(line);
	});
	const sum = of => all.reduce((n, c) => n + of(c), 0);
	const same = sum(c => c.same);
	const types = sum(c => c.types);
	const worse = before ? judge(before, now, details) : 0;
	console.log(`${same} of ${same + sum(c => c.apart.length)} unions in order, ${all.filter(c => !c.failed && c.apart.length === 0).length} of ${files.length} files; ${sum(c => c.unmatched.length)} unions that Bloodmoon has no equal of; ${types - sum(c => c.moved)} of ${types} types in place`);
	if (saving) writeResult(saving, now);
	const wrong = new Map(Object.entries(now).filter(([, c]) => c.failed || c.apart.length > 0).map(([name, c]) => [name, c.failed ? "refused" : "order"]));
	const news = strict ? unknown("order", wrong, Object.keys(now), asked.length === 0) : 0;
	if (worse + news > 0) process.exitCode = 1;
}

if (isMainThread) await main();
else
	parentPort.on("message", i => {
		if (i === undefined) parentPort.close();
		else parentPort.postMessage({ i, result: compare(files[i]) });
	});
