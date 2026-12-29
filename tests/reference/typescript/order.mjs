// node tests/reference/typescript/order.mjs [--shipped] [--each] [--list] [FILE.ts|FOLDER...]
// Does the 6.0.3 of six.cjs order types as TypeScript 7.1.2 does? It asks both, at every name of the files, for the members of
// a union or the properties of an object, in their order. Without files: the programs of `order/`, made for what is rare.
//   --shipped  6.0.3 with `stableTypeOrdering` alone
//   --each     a program for each file, not one for all
//   --list     only what 7.1.2 says, a line for each name, to hold another compiler to
// Ends with 1 when an order differs. A type that differs otherwise is counted, and does not fail: 7.1.2 decides those too, but they
// are for types.mjs. Needs tests/reference/roblox-ts/setup.mjs (the declarations of @rbxts) and tests/reference/typescript/setup.mjs.
import fs from "node:fs";
import Module, { createRequire } from "node:module";
import path from "node:path";
import { API } from "typescript-7/sync";
import { serverFS } from "typescript-7/fs";
import { isIterable, iterable } from "./library.mjs";

const args = process.argv.slice(2);
const flag = name => args.includes(name) && args.splice(args.indexOf(name), 1).length > 0;
const shipped = flag("--shipped");
const each = flag("--each");
const listing = flag("--list");
const slashes = file => file.replaceAll("\\", "/");
const here = slashes(import.meta.dirname);
const require = createRequire(import.meta.url);
const files = (args.length ? args : [`${here}/order`])
	.flatMap(a => (fs.statSync(a).isDirectory() ? fs.readdirSync(a).filter(f => /(?<!\.d)\.tsx?$/.test(f)).map(f => path.join(a, f)) : [a]))
	.map(f => slashes(path.resolve(f)))
	.sort();

/** 6.0.3, with the changes of six.cjs. */
const six = (() => {
	const file = require.resolve("typescript-6");
	if (shipped) return require(file);
	const made = new Module(file);
	made.filename = file;
	made.paths = Module._nodeModulePaths(path.dirname(file));
	made._compile(require("./six.cjs").asSeven(fs.readFileSync(file, "utf8")), file);
	return made.exports;
})();

// What roblox-ts asks for, in words that 7 takes: see settings.mjs.
const said = {
	allowSyntheticDefaultImports: true, esModuleInterop: true, experimentalDecorators: true, forceConsistentCasingInFileNames: true,
	jsx: "react", jsxFactory: "React.createElement", jsxFragmentFactory: "React.Fragment", module: "commonjs", moduleDetection: "force",
	moduleResolution: "bundler", noEmit: true, noLib: true, resolveJsonModule: true, strict: true, target: "ESNext", types: ["*"],
	typeRoots: [`${here}/../roblox-ts/node_modules/@rbxts`],
};
const { options, errors: wrong } = six.convertCompilerOptionsFromJson(said, here);
if (wrong.length) throw new Error(six.flattenDiagnosticMessageText(wrong[0].messageText, " "));

/** Where every name of a file begins, by one scanner for both. */
const places = file => {
	const source = six.createSourceFile(file, fs.readFileSync(file, "utf8"), 99, true);
	const found = [];
	const visit = node => {
		if (six.isIdentifier(node) && node.end > node.getStart(source)) found.push(node.getStart(source));
		six.forEachChild(node, visit);
	};
	visit(source);
	return { found, line: at => source.getLineAndCharacterOfPosition(at) };
};

const { Union, Object: ObjectType } = six.TypeFlags;
/** `[KIND, PARTS]`: the members of a union, or the names of the properties of an object. The flags are the same in both. */
const parts = (checker, type, members) => {
	if (type.flags & Union) return ["union", members(type).map(t => checker.typeToString(t, undefined, 1 | 8 | 16384 | 1048576))];
	if (type.flags & ObjectType) {
		// Symbols and private names have a number in their names that says nothing.
		const name = p => String(p.escapedName ?? p.name).replace(/@\d+$/, "").replace(/#\d+@/, "#").replace(/^(__|þ|�|\\xFE)@/, "@").replace(/^___/, "__");
		return ["object", checker.getPropertiesOfType(type).map(name)];
	}
	return ["other", []];
};

const kept = new Map();
function askSix(list) {
	const all = { ...options, ignoreDeprecations: "6.0", stableTypeOrdering: true };
	const host = six.createCompilerHost(all, true);
	const read = host.getSourceFile;
	host.getSourceFile = (file, target, ...rest) => {
		if (!file.includes("node_modules")) return read.call(host, file, target, ...rest);
		if (!kept.has(file)) kept.set(file, isIterable(file) ? six.createSourceFile(file, iterable(file), target, true) : read.call(host, file, target, ...rest));
		return kept.get(file);
	};
	const program = six.createProgram(list, all, host);
	const checker = program.getTypeChecker();
	return list.map(file => {
		const source = program.getSourceFile(file);
		program.getSemanticDiagnostics(source);
		return places(file).found.map(at => {
			let node = source;
			for (let next = node; next; next = six.forEachChild(node, c => (c.getStart(source) <= at && at < c.end ? c : undefined))) node = next;
			return parts(checker, checker.getTypeAtLocation(node), t => t.types);
		});
	});
}

const open = () => new API({
	cwd: here,
	fs: {
		directoryExists: serverFS.useOS, fileExists: serverFS.useOS, getAccessibleEntries: serverFS.useOS, realpath: serverFS.useOS, stat: serverFS.useOS,
		readFile: file => (isIterable(file) ? iterable(file) : serverFS.useOS),
		writeFile: serverFS.noop, removeFile: serverFS.noop,
	},
});
let api = open();
function askSeven(list) {
	// `options` has the numbers that the API takes; it knows nothing of the words.
	const program = api.createProgram(list, JSON.parse(JSON.stringify(options)));
	const checker = program.getChecker?.() ?? program.checker ?? program.getProject().checker;
	const all = list.map(file => {
		program.getSemanticDiagnostics(file);
		return checker.getTypeAtPosition(file, places(file).found).map(t => (t ? parts(checker, t, u => u.getTypes()) : ["none", []]));
	});
	program.dispose?.();
	return all;
}

const count = { union: [0, 0, 0], object: [0, 0, 0], other: [0, 0, 0], none: [0, 0, 0] };
let stopped = 0;
for (const list of each ? files.map(f => [f]) : [files]) {
	let seven, ours;
	try {
		seven = askSeven(list);
		ours = listing ? seven : askSix(list);
	} catch (e) {
		// Some of TypeScript's own tests bring a compiler down.
		console.log(`stopped: ${path.basename(list[0])}: ${String(e.message).split("\n")[0].slice(0, 160)}`);
		stopped++;
		try { api.close(); } catch {}
		api = open();
		continue;
	}
	list.forEach((file, f) => {
		const { found, line } = places(file);
		found.forEach((at, i) => {
			const [kind, right] = seven[f][i];
			const [kindOurs, mine] = ours[f][i];
			const where = `${path.basename(file)}:${line(at).line + 1}:${line(at).character + 1}`;
			if (listing) {
				if (right.length > 1) console.log(`${where} ${kind} ${right.join(" ¦ ")}`);
				return;
			}
			const same = kind === kindOurs && right.join("\n") === mine.join("\n");
			const order = !same && kind === kindOurs && [...right].sort().join("\n") === [...mine].sort().join("\n");
			count[kind][same ? 0 : order ? 1 : 2]++;
			if (order) console.log(`${where} ${kind}\n  6: ${mine.join(" ¦ ").slice(0, 300)}\n  7: ${right.join(" ¦ ").slice(0, 300)}`);
		});
	});
}
api.close();
if (!listing) {
	for (const [kind, [same, order, other]] of Object.entries(count)) if (same + order + other) console.log(`${kind}: ${same} the same, ${order} in another order, ${other} another type`);
	if (stopped) console.log(`${stopped} programs stopped`);
	process.exitCode = count.union[1] + count.object[1] + stopped > 0 ? 1 : 0;
}
