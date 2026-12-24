// node oracle/order.mjs FILE.ts...        the unions of each file and where their members come from
// node oracle/order.mjs --compare [-v] [--moments] [FILE.ts...]
//
// TypeScript sorts the members of a union by the moment each type was first made. That order is
// read in `.d.ts` files, in errors and in the guards Flamework writes, so Bloodmoon has to make
// types at the same moments. The second form checks each file with both compilers and says how
// many unions have their members in the same order. For a file where some do not, it names the
// first moment where the two part: most of the others only follow from it. `-v` lists every union
// that differs; `--moments` the literals, enum members, classes and interfaces that are made at another
// moment, in a union or not. Without files it takes the fixtures of golden/ and golden/declarations/.
//
// A folder in place of a file is a project, all of it: roblox-ts compiles it, with nothing written and
// without its transformers, and the comparison counts it as one file.
//
// Each file is a program of its own, checked first, as roblox-ts checks a file before it compiles
// it: once its macros have asked for the methods they stand for. It runs ../bloodmoon.exe, or $BLOODMOON: build it first with `blood build --dev -o bloodmoon.exe`.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import Module, { createRequire } from "node:module";
import { typeWriter } from "./same_type.mjs";

const here = import.meta.dirname;
const golden = path.join(here, "../golden");

const require = createRequire(path.join(here, "node_modules/roblox-ts/package.json"));

/** Stock TypeScript, except that `globalThis.typeMade` hears of each new type and what is being checked. */
function noting() {
	const file = require.resolve("typescript");
	const text = fs.readFileSync(file, "utf8");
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

const args = process.argv.slice(2);
const comparing = args.includes("--compare");
const verbose = args.includes("-v");
const tracing = args.includes("--moments");
const fixtures = dir => fs.readdirSync(dir).filter(f => /\.tsx?$/.test(f) && !f.endsWith(".d.ts")).map(f => path.join(dir, f));
const asked = args.filter(a => !a.startsWith("-"));
const files = asked.length > 0 ? asked.map(f => path.resolve(f)) : [...fixtures(golden), ...fixtures(path.join(golden, "declarations"))];

const config = ts.readConfigFile(path.join(here, "tsconfig.json"), ts.sys.readFile).config;
const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, here);
Object.assign(options, { rootDir: undefined, noEmit: true });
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

function ours(file) {
	const exe = process.env.BLOODMOON ?? path.join(here, "../bloodmoon.exe");
	const run = spawnSync(exe, isFolder(file) ? ["--order", file] : ["--project", here, "--order", file], { encoding: "utf8", maxBuffer: 1 << 29 });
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

let named = 0;
let misplaced = 0;
let all = 0;
let same = 0;
let unmatched = 0;
let clean = 0;
for (const file of files) {
	if (!fs.existsSync(file)) throw new Error(`there is no ${file}`);
	const name = path.relative(process.cwd(), file);
	const want = theirs(file);
	if (!comparing) {
		console.log(`# ${name}`);
		for (const u of want.unions) console.log(`${u.key.replaceAll("\t", " ")}: ${u.members.map(m => m.label).join(" | ")}`);
		for (const m of sequence(want)) console.log(`  ${m.label}  at ${m.place}`);
		continue;
	}
	const have = ours(file);
	if (have.error) {
		console.log(`# ${name}\n  ${have.error.split("\n")[0]}`);
		continue;
	}
	const byKey = new Map(have.unions.map(u => [u.key, u.members.map(m => m.label)]));
	const wrong = [];
	let here = 0;
	for (const u of want.unions) {
		const theirs = u.members.map(m => m.label);
		const mine = byKey.get(u.key);
		if (!mine || [...mine].sort().join("\n") !== [...theirs].sort().join("\n")) {
			unmatched++;
			if (verbose) console.log(`# ${name} ${u.key.replaceAll("\t", " ")}: only TypeScript has ${theirs.join(" | ")}${mine ? `, not ${mine.join(" | ")}` : ""}`);
			continue;
		}
		here++;
		if (mine.join("\n") !== theirs.join("\n")) wrong.push({ key: u.key, theirs, mine });
	}
	all += here;
	same += here - wrong.length;
	const { count, moved } = moments(want, have);
	named += count;
	misplaced += moved.length;
	if (tracing && moved.length > 0) {
		console.log(`# ${name}: ${moved.length} of ${count} types are made at another moment`);
		for (const m of verbose ? moved : moved.slice(0, 5)) console.log(`  ${m.label}: TypeScript at ${m.theirs}, after ${m.after}\n    Bloodmoon at ${m.ours}, after ${m.before}`);
	}
	if (wrong.length === 0) {
		clean++;
		continue;
	}
	console.log(`# ${name}: ${wrong.length} of ${here} unions differ`);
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
		const early = other[i];
		console.log(`  TypeScript makes ${cut(at[i].label)}  at ${at[i].place}`);
		console.log(`         only then ${cut(early.label)}  at ${at.find(m => m.label === early.label).place}`);
		console.log(`  Bloodmoon makes  ${cut(early.label)}  at ${early.place}`);
		console.log(`         only then ${cut(at[i].label)}  at ${other.find(m => m.label === at[i].label).place}`);
	}
	if (verbose) for (const w of wrong) console.log(`  ${w.key.replaceAll("\t", " ")}\n    want ${w.theirs.join(" | ")}\n    have ${w.mine.join(" | ")}`);
}
if (comparing) console.log(`${same} of ${all} unions in order, ${clean} of ${files.length} files; ${unmatched} unions that Bloodmoon has no equal of; ${named - misplaced} of ${named} types in place`);
