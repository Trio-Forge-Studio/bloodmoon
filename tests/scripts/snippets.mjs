// The programs inside roblox-ts's own tests of its compiler, `tests/compiler/**/*.test.ts`. Those
// tests give text to `compileSource`; running them with a project that only notes it finds every
// program, also those made in a loop. Used by `conformance.mjs`.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

/// `{ name, text }` for each program: its test file and a number, which counts from 1.
export const snippetsOf = (folder, compiler) => {
	const out = path.join(path.dirname(compiler), "out");
	const require = createRequire(path.join(out, "x.js"));
	const ts = require("typescript");
	const found = [];
	const seen = new Set();
	let current;
	const note = text => {
		if (!seen.has(text)) {
			seen.add(text);
			// Global declarations would change what every other file means.
			if (!/\bdeclare global\b/.test(text)) current.push(text);
		}
		return "";
	};
	const project = { compileSource: note, setMapping() {}, vfs: { writeFile() {} } };

	// A value that answers to everything, for `expect(..)` and `jest`.
	const anything = new Proxy(function () {}, { get: (_, key) => (key === Symbol.toPrimitive ? () => "" : anything), apply: () => anything });
	const attempt = (body, ...args) => {
		try {
			// A test that waits has nothing to compile.
			body?.(...args)?.catch?.(() => {});
		} catch {
			// What it says of the empty output does not matter.
		}
	};
	const test = (_, body) => attempt(body);
	test.each = rows => (_, body) => {
		for (const row of rows) attempt(body, ...(Array.isArray(row) ? row : [row]));
	};
	test.skip = () => {};
	const globals = { describe: test, it: test, test, expect: anything, jest: anything, beforeAll: attempt, beforeEach: attempt, afterAll() {}, afterEach() {} };

	const load = file => {
		const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
			compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
		}).outputText;
		const module = { exports: {} };
		const get = name => {
			if (name.endsWith("/createTestProject")) return { createTestProject: () => project, loadTestTypes() {} };
			if (name.startsWith(".")) return load(path.resolve(path.dirname(file), `${name}.ts`));
			return require(/^(Project|Shared|TSTransformer|CLI)\b/.test(name) ? path.join(out, name) : name);
		};
		const names = { module, exports: module.exports, require: get, __dirname: path.dirname(file), __filename: file, ...globals };
		vm.compileFunction(code, Object.keys(names), { filename: file })(...Object.values(names));
		return module.exports;
	};
	for (const f of fs.readdirSync(folder, { recursive: true }).sort()) {
		if (!f.endsWith(".test.ts")) continue;
		const file = path.join(folder, f);
		if (!/\bcompileSource\b/.test(fs.readFileSync(file, "utf8"))) continue;
		current = [];
		load(file);
		const name = f.replace(/\.test\.ts$/, "").replaceAll(path.sep, "-");
		current.forEach((text, i) => found.push({ name, number: i + 1, text }));
	}
	return found;
};
