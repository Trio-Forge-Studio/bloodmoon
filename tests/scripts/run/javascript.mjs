// Runs a fixture as JavaScript, and says which of its functions a run enters. `../calls.mjs` uses it.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import inspector from "node:inspector";
import { createRequire } from "node:module";
import { give } from "./library.mjs";

const here = import.meta.dirname;
export const ts = createRequire(path.join(here, "../../reference/roblox-ts/node_modules/roblox-ts/package.json"))("typescript");
const prelude = new vm.Script(fs.readFileSync(path.join(here, "prelude.js"), "utf8"), { filename: "prelude.js" });
const HEAD = "__main((exports, module) => {";

const session = new inspector.Session();
session.connect();
const ask = (method, params) => {
	let answer;
	session.post(method, params, (e, result) => {
		if (e) throw e;
		answer = result;
	});
	return answer;
};
ask("Profiler.enable");
ask("Profiler.startPreciseCoverage", { callCount: true, detailed: false });

/** The code of a fixture as `run` makes it, with every function in it that has a body. */
export function read(file) {
	const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
		fileName: path.basename(file),
		compilerOptions: {
			target: ts.ScriptTarget.ES2022,
			module: ts.ModuleKind.CommonJS,
			jsx: ts.JsxEmit.React,
			strict: true,
			experimentalDecorators: true,
		},
	});
	// A file that waits outside of every function has to be `async` itself.
	const waits = node => !ts.isFunctionLike(node) && (ts.isAwaitExpression(node) || (ts.isForOfStatement(node) && node.awaitModifier !== undefined) || ts.forEachChild(node, child => waits(child) || undefined) === true);
	const async = waits(ts.createSourceFile("a.js", outputText, ts.ScriptTarget.ES2022));
	const code = `${async ? HEAD.replace("((", "(async (") : HEAD}${outputText}\n})`;
	const tree = ts.createSourceFile("a.js", code, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
	const functions = [];
	const walk = node => {
		if (ts.isFunctionLike(node) && node.body) functions.push({ start: node.getStart(tree), end: node.end, entered: false });
		ts.forEachChild(node, walk);
	};
	walk(tree);
	// The first holds the file.
	return { code, name: path.basename(file), functions: functions.slice(1) };
}

const isClass = value => /^class\b/.test(Function.prototype.toString.call(value));

/**
 * Runs a fixture once. Answers what it printed, what it exports, and which exported functions threw an
 * error of the language itself; and marks the functions that were entered.
 */
export async function run(fixture, settings) {
	const lines = [];
	const url = `fixture:${fixture.name}`;
	const context = vm.createContext({ __print: line => lines.push(line), __run: JSON.stringify(settings), setTimeout });
	give(context, settings);
	const main = prelude.runInContext(context);
	const broke = new Set();
	const own = new Map();
	let held;
	/** Stands before an exported function while it is called, to see what it throws. */
	const watched = (name, value) => {
		const see = e => {
			if (e?.name === "TypeError") broke.add(name);
			throw e;
		};
		return new Proxy(value, {
			apply(target, self, args) {
				try {
					const result = Reflect.apply(target, self, args);
					return typeof result?.then === "function" && typeof result.catch === "function" ? result.catch(see) : result;
				} catch (e) {
					return see(e);
				}
			},
		});
	};
	context.__main = code =>
		main((exports, module) => {
			held = module;
			const waits = code(exports, module);
			if (module.exports !== exports) return waits;
			for (const [name, value] of Object.entries(exports)) {
				if (typeof value !== "function" || isClass(value)) continue;
				own.set(name, value);
				exports[name] = watched(name, value);
			}
			return waits;
		});
	try {
		await vm.runInContext(fixture.code, context, { filename: url, timeout: 5000 });
	} catch (e) {
		lines.push(`error: ${e.message}`);
	}
	await new Promise(done => setTimeout(done, 5));
	const entered = ask("Profiler.takePreciseCoverage").result
		.filter(script => script.url === url)
		.flatMap(script => script.functions.map(f => f.ranges[0]).filter(range => range.count > 0));
	for (const range of entered) {
		// Two functions may end at one place, `() => () => 1`, and a method begins at its name or at a word before it.
		const [found] = fixture.functions
			.filter(f => f.end === range.endOffset)
			.sort((a, b) => Math.abs(a.start - range.startOffset) - Math.abs(b.start - range.startOffset));
		if (found) found.entered = true;
	}
	for (const [name, value] of own) held.exports[name] = value;
	return { lines, broke, exports: held?.exports ?? {} };
}

/** The names of the exported functions, classes left out, that no run so far has entered. */
export function neverEntered(fixture, exports) {
	const all = typeof exports === "function" ? { "export =": exports } : exports;
	return Object.entries(all ?? {}).filter(([, value]) => {
		if (typeof value !== "function" || isClass(value)) return false;
		const text = Function.prototype.toString.call(value);
		const at = fixture.code.indexOf(text);
		if (at < 0) return false;
		const own = fixture.functions.find(f => Math.abs(f.start - at) <= 1 && f.end === at + text.length);
		return own !== undefined && !own.entered;
	}).map(([name]) => name);
}
