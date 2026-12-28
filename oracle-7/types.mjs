// node oracle-7/types.mjs CONFIG [FILE.ts...]             what TypeScript 7.1.2 makes of a project
// node oracle-7/types.mjs --compare CONFIG [FILE.ts...]   where that is another than of 5.9.3
//   --with 5|6|7       another compiler than 7.1.2
//   --errors           only the errors
//   --json             with --errors or --each: a line of JSON for each error of a compiled file, `{ file, start, length, code, text }`, its
//                      text over as many lines as TypeScript gives it. Without --each also for sources of packages, which are compiled with them
//   --each             each file a program of its own, only the errors, by 7.1.2: what one says never hangs on another
//   --library-as-is    without the lines of library.mjs, which 6.0.3 and 7.1.2 get otherwise
//
// CONFIG is the project's tsconfig.json, FILE.ts files of it; without any, all it compiles. A line is
// `FILE:LINE:COLUMN NAME: TYPE` for every variable, parameter and name in a pattern, as `typeToString` writes
// it without cutting, and `FILE:LINE:COLUMN error TSCODE: TEXT` for every error. `declarations` stands for the
// errors of `.d.ts` files, of which there are only counts by code. 5.9.3 reads the project as it
// is; what 6.0.3 and 7.1.2 are told is in settings.mjs and library.mjs. Nothing is written, nothing emitted.
//
// `--compare` ends with 1 when a type or an error in a compiled file differs. 5.9.3 and 7.1.2 order the
// members of a union in their own ways: `[order]` marks a type that has the same words in another
// order, and `[text]` an error of the same code in the same place that says something else.
import path from "node:path";
import { createRequire } from "node:module";
import { API } from "typescript-7/sync";
import { serverFS } from "typescript-7/fs";
import { isIterable, iterable } from "./library.mjs";
import { parsed, translated } from "./settings.mjs";

const args = process.argv.slice(2);
const flag = name => args.includes(name) && args.splice(args.indexOf(name), 1).length > 0;
const comparing = flag("--compare");
const each = flag("--each");
const inJson = flag("--json");
const onlyErrors = flag("--errors") || each;
const asIs = flag("--library-as-is");
const at = args.indexOf("--with");
const version = at < 0 ? "7" : args.splice(at, 2)[1];
if (args.length === 0 || !["5", "6", "7"].includes(version) || (each && (comparing || version !== "7")) || (inJson && (comparing || !onlyErrors))) {
	console.error("node oracle-7/types.mjs [--compare] [--with 5|6|7] [--errors] [--each] [--json] [--library-as-is] CONFIG [FILE.ts...]");
	process.exit(2);
}
const slashes = file => file.replaceAll("\\", "/");
const require = createRequire(import.meta.url);
const five = require("typescript-5");
const config = slashes(path.resolve(args[0]));
const dir = path.posix.dirname(config);
const only = args.slice(1).map(f => slashes(path.resolve(f)));
const flat = text => text.replace(/\s+/g, " ");
const NO_TRUNCATION = five.TypeFormatFlags.NoTruncation;

/** Whether `file` is compiled, and asked for. */
const compiled = file => !/\.d\.[cm]?ts$|\.json$/.test(file) && !file.includes("/node_modules/") && (only.length === 0 || only.includes(file));

const libraries = new Map();
/** `{ program, checker }` of TypeScript 5.9.3 or 6.0.3, with the lines of library.mjs or not. */
function opened(ts, { fileNames, options, projectReferences }, lines) {
	const settings = { ...options, incremental: undefined, tsBuildInfoFile: undefined, composite: undefined };
	const host = ts.createCompilerHost(settings, true);
	const { readFile, getSourceFile } = host;
	if (each) {
		// The declarations are read once for all the programs of the same settings.
		const key = JSON.stringify(settings);
		if (!libraries.has(key)) libraries.set(key, new Map());
		const library = libraries.get(key);
		host.getSourceFile = (file, target, ...more) => {
			if (compiled(file)) return getSourceFile.call(host, file, target, ...more);
			if (!library.has(file)) library.set(file, lines && isIterable(file) ? ts.createSourceFile(file, iterable(file), target, true) : getSourceFile.call(host, file, target, ...more));
			return library.get(file);
		};
	} else if (lines) {
		host.readFile = file => (isIterable(file) ? iterable(file) : readFile.call(host, file));
		host.getSourceFile = (file, target, ...more) =>
			isIterable(file) ? ts.createSourceFile(file, iterable(file), target, true) : getSourceFile.call(host, file, target, ...more);
	}
	const program = ts.createProgram({ rootNames: fileNames, options: settings, projectReferences, host });
	return { program, checker: program.getTypeChecker() };
}

/** `[FILE, START, NAME]` of every variable, parameter and name in a pattern, in the order of the text. */
function places(program) {
	const found = [];
	for (const file of program.getSourceFiles().filter(f => compiled(f.fileName))) {
		const visit = node => {
			const named = five.isVariableDeclaration(node) || five.isParameter(node) || five.isBindingElement(node);
			if (named && node.name && five.isIdentifier(node.name) && node.name.text) found.push({ file, node: node.name, start: node.name.getStart(file) });
			five.forEachChild(node, visit);
		};
		visit(file);
	}
	return found;
}

/** What a compiler says: `types`, one for each place, and `errors`. */
const old = (ts, { program, checker }, all, only) => {
	// The errors first: some types are only known, or endless, where TypeScript met them first.
	const errors = only ? [] : [...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics()];
	for (const file of only ? [program.getSourceFile(only)] : program.getSourceFiles()) errors.push(...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file));
	const nodes = new Map();
	const same = ({ file, start }) => {
		if (!nodes.has(file.fileName)) {
			const byStart = new Map();
			const source = program.getSourceFile(file.fileName);
			const visit = node => {
				if (ts.isIdentifier(node)) byStart.set(node.getStart(source), node);
				ts.forEachChild(node, visit);
			};
			visit(source);
			nodes.set(file.fileName, byStart);
		}
		return nodes.get(file.fileName).get(start);
	};
	return {
		types: all.map(p => flat(checker.typeToString(checker.getTypeAtLocation(same(p)), undefined, NO_TRUNCATION))),
		errors: errors.map(d => ({ file: d.file?.fileName, start: d.start, length: d.length, code: d.code, text: ts.flattenDiagnosticMessageText(d.messageText, "\n") })),
	};
};

/** The text of an error of 7 with what explains it, laid out as `flattenDiagnosticMessageText` does. */
const whole = (d, depth = 0) => [`${"  ".repeat(depth)}${d.text}`, ...(d.messageChain ?? []).map(m => whole(m, depth + 1))].join("\n");

/** The settings for 7. When nobody can read those of the project it ends with 3, by which `ofProject` knows this from a stop of 7.1.2. */
const readable = () => {
	try {
		return translated(five, config);
	} catch (error) {
		console.error(`settings: ${flat(error.message)}`);
		process.exit(3);
	}
};
const forSeven = version === "7" ? readable() : undefined;
for (const n of forSeven?.notes ?? []) console.error(`settings: ${n}`);
/** The settings with only these files, or all. */
const having = (json, file) => (file ? JSON.stringify({ ...JSON.parse(json), files: [`./${path.posix.relative(dir, file)}`] }) : json);

function seven(all, file) {
	const json = having(forSeven.json, file);
	// The settings are a file that is only told, beside the project's own.
	const told = path.posix.join(dir, "tsconfig.oracle-7.json");
	const api = new API({
		cwd: dir,
		fs: {
			directoryExists: serverFS.useOS,
			fileExists: f => (slashes(f) === told ? true : serverFS.useOS),
			getAccessibleEntries: serverFS.useOS,
			readFile: f => (slashes(f) === told ? json : !asIs && isIterable(f) ? iterable(f) : serverFS.useOS),
			realpath: serverFS.useOS,
			stat: serverFS.useOS,
			writeFile: serverFS.noop,
			removeFile: serverFS.noop,
		},
	});
	try {
		const project = api.createSnapshot({ openProjects: [told] }).getProjects()[0];
		const { program, checker } = project;
		// Of one file, as roblox-ts asks: the errors of the library are not looked for then.
		const errors = file
			? [...program.getSyntacticDiagnostics(file), ...program.getSemanticDiagnostics(file)]
			: [...program.getProgramDiagnostics(), ...program.getGlobalDiagnostics(), ...program.getSyntacticDiagnostics(), ...program.getSemanticDiagnostics()];
		const types = [];
		for (let i = 0; i < all.length; ) {
			let end = i;
			while (end < all.length && all[end].file === all[i].file) end++;
			for (const t of checker.getTypeAtPosition(all[i].file.fileName, all.slice(i, end).map(p => p.start))) {
				types.push(t ? flat(checker.typeToString(t, undefined, NO_TRUNCATION)) : "no type");
			}
			i = end;
		}
		const said = errors.map(d => ({ file: d.fileName, start: d.pos, length: d.end - d.pos, code: d.code, text: whole(d) }));
		return { types, errors: said.filter(e => !(e.code === 2441 && e.text.includes("'Object'"))) };
	} finally {
		api.close();
	}
}

const own = parsed(five, config);
const before = each ? undefined : opened(five, own, version === "5" && !asIs && !comparing);
const all = onlyErrors ? [] : places(before.program);

/** What 6.0.3 is told and 7 cannot be: what the project says, or 5.9.3 where it says nothing. */
const { esModuleInterop = false, target = 1, downlevelIteration } = own.options;
const its = { esModuleInterop, target: Math.max(target, 1), downlevelIteration };

/**
 * What 7 says, `now`, mended with 6.0.3, which still knows what 7 dropped: what `esModuleInterop` changes when it is off, and a target
 * of ES5, the helpers that are missing, and all of a file that has TS2497, `import * as f` of `export =` a function or class.
 */
function mended(now, file) {
	const right = askSix(its, file);
	const on = its.esModuleInterop && its.target > 1 ? right : askSix({ ...its, esModuleInterop: true, target: Math.max(its.target, 2) }, file);
	const key = e => `${slashes(e.file ?? "")} ${e.start} ${e.code}`;
	const [with_, without] = [on, right].map(a => new Set(a.errors.map(key)));
	const refused = new Set(right.errors.filter(e => e.code === 2497).map(e => slashes(e.file)));
	const theirs = e => e.code === 2354 || e.code === 2343 || refused.has(slashes(e.file ?? ""));
	const kept = now.errors.filter(e => !theirs(e) && (without.has(key(e)) || !with_.has(key(e))));
	return {
		types: now.types.map((t, i) => (on.types[i] === right.types[i] && !refused.has(all[i].file.fileName) ? t : right.types[i])),
		errors: [...kept, ...right.errors.filter(e => theirs(e) || !with_.has(key(e)))],
	};
}

const ask = () => {
	if (version === "7") return mended(seven(all));
	if (version === "5") return old(five, comparing ? opened(five, own, !asIs) : before, all);
	return askSix(its);
};

function askSix(more, file) {
	const six = require("typescript-6");
	const { json, notes } = forSeven ?? translated(five, config);
	if (version === "6") for (const n of notes) console.error(`settings: ${n}`);
	const told = six.parseJsonConfigFileContent(JSON.parse(having(json, file)), six.sys, dir);
	// 6.0.3 orders the members of a union as 7 does when it is told to.
	return old(six, opened(six, { ...told, options: { ...told.options, ...more, ignoreDeprecations: "6.0", stableTypeOrdering: true } }, !asIs), all, file);
}

/** An error of the file `name`, for `--json`. */
const told = (name, { start, length, code, text }) => JSON.stringify({ file: name, start, length, code: `TS${code}`, text });

if (each) {
	for (const file of own.fileNames.map(slashes).filter(compiled)) {
		const name = path.posix.relative(dir, file);
		const source = five.createSourceFile(file, five.sys.readFile(file), 99);
		// 6.0.3 is only asked where `mended` could change something.
		const asked = its.target === 1 || own.options.importHelpers || (!its.esModuleInterop && /\bfrom\s*["']|\bimport\s*["'(]|\brequire\s*\(/.test(source.text));
		try {
			const now = seven([], file);
			const lines = (asked ? mended(now, file) : now).errors.filter(e => e.file && slashes(e.file) === file).map(e => {
				if (inJson) return told(name, e);
				const { line, character } = source.getLineAndCharacterOfPosition(e.start);
				return `${name}:${line + 1}:${character + 1} error TS${e.code}: ${flat(e.text)}`;
			});
			for (const l of new Set(lines)) console.log(l);
		} catch (error) {
			const text = flat(error.message).slice(0, 200);
			console.log(inJson ? JSON.stringify({ file: name, start: 0, length: 0, code: "stopped", text }) : `${name}:1:1 error stopped: ${text}`);
		}
	}
	// Into a pipe, what is written is not gone yet when the process ends.
	await new Promise(done => process.stdout.write("each\n", done));
	process.exit(0);
}

const where = (file, start) => {
	const source = before.program.getSourceFile(file);
	const { line, character } = source.getLineAndCharacterOfPosition(start);
	return `${path.posix.relative(dir, file)}:${line + 1}:${character + 1}`;
};
/** The lines of the errors in compiled files, and the others counted by code. */
const errorsOf = errors => {
	const lines = [];
	const others = new Map();
	for (const e of errors) {
		if (e.file && compiled(slashes(e.file))) lines.push(`${where(slashes(e.file), e.start)} error TS${e.code}: ${flat(e.text)}`);
		else if (!e.file || /\.d\.[cm]?ts$/.test(e.file)) others.set(`TS${e.code}`, (others.get(`TS${e.code}`) ?? 0) + 1);
	}
	return { lines: [...new Set(lines)], others: [...others].sort().map(([code, n]) => `${code} ${n}`).join(", ") || "none" };
};
const place = ({ file, start, node }) => `${where(file.fileName, start)} ${node.text}`;

const now = ask();
const errors = errorsOf(now.errors);
if (inJson) {
	const mine = now.errors.filter(e => e.file && (compiled(slashes(e.file)) || (only.length === 0 && /\/node_modules\/.*(?<!\.d)\.[cm]?tsx?$/.test(slashes(e.file)))));
	for (const l of new Set(mine.map(e => told(path.posix.relative(dir, slashes(e.file)), e)))) console.log(l);
} else if (!comparing) {
	all.forEach((p, i) => console.log(`${place(p)}: ${now.types[i]}`));
	for (const l of errors.lines) console.log(l);
	console.log(`declarations and settings: ${errors.others}`);
} else {
	const was = old(five, before, all);
	const wasErrors = errorsOf(was.errors);
	const words = type => (type.match(/"(?:[^"\\]|\\.)*"|[\w$]+|[^\s\w]/g) ?? []).sort().join(" ");
	let types = 0;
	let orders = 0;
	all.forEach((p, i) => {
		if (was.types[i] === now.types[i]) return;
		const order = words(was.types[i]) === words(now.types[i]);
		if (order) orders++;
		else types++;
		console.log(`${order ? "[order] " : ""}${place(p)}\n  5: ${was.types[i]}\n  ${version}: ${now.types[i]}`);
	});
	const only = (lines, others) => lines.filter(l => !others.includes(l));
	const head = line => line.slice(0, line.indexOf(": "));
	const other5 = only(wasErrors.lines, errors.lines);
	const otherNow = only(errors.lines, wasErrors.lines);
	const only5 = other5.filter(l => !otherNow.some(o => head(o) === head(l)));
	const onlyNow = otherNow.filter(l => !other5.some(o => head(o) === head(l)));
	const texts = other5.filter(l => !only5.includes(l));
	for (const l of texts) {
		const text = line => line.slice(head(line).length + 2);
		console.log(`[text] ${head(l)}\n  5: ${text(l)}\n  ${version}: ${text(otherNow.find(o => head(o) === head(l)))}`);
	}
	for (const l of only5) console.log(`only 5: ${l}`);
	for (const l of onlyNow) console.log(`only ${version}: ${l}`);
	console.log(`declarations and settings: 5 ${wasErrors.others}; ${version} ${errors.others}`);
	console.log(`${all.length} types: ${types} differ, ${orders} only in the order; errors: ${only5.length} only of 5, ${onlyNow.length} only of ${version}, ${texts.length} with another text`);
	process.exitCode = types + only5.length + onlyNow.length > 0 ? 1 : 0;
}
