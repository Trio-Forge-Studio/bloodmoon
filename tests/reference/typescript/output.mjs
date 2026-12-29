// node tests/reference/typescript/output.mjs [--with 6|7] [NAME...]
// Does types.mjs still say what 5.9.3 says where TypeScript guards the JavaScript it writes, and where `esModuleInterop` counts?
// Small programs, each in a folder of its own; those of the same settings are one project. NAME picks settings.
// Ends with 1 when an error or a type differs. Needs tests/reference/roblox-ts/setup.mjs and tests/reference/typescript/setup.mjs.
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const args = process.argv.slice(2);
const at = args.indexOf("--with");
const version = at < 0 ? "7" : args.splice(at, 2)[1];
const here = import.meta.dirname;

const m = "export type T = { a: number };\nexport const v = 1;\nexport const enum CE { A = 1 }\nexport enum En { X = 5 }\nexport type Instance = { b: number };\nexport default v;\n";
const other = 'export const s = "a";\nexport const n = 2;\n';
const only = { "t.ts": "export type T = 1;\n", "d.d.ts": "export declare const v: 1;\n" };

/** The names that the JavaScript keeps for itself. */
const names = {
	exports: "const exports = 1;\nprint(exports);",
	exports_import: { "main.ts": 'import { v as exports } from "./m";\nprint(exports);', "m.ts": m },
	exports_inner: "function f() { const exports = 1; return exports; }\nprint(f());",
	exports_type: "type exports = number;\nconst a: exports = 1;\nprint(a);",
	exports_class: "class exports {}\nprint(exports);",
	exports_enum: "enum exports { A }\nprint(exports.A);",
	exports_namespace: "namespace exports { export const a = 1; }\nprint(exports.a);",
	exports_pattern: "const { exports } = { exports: 1 };\nprint(exports);",
	require: "const require = 1;\nprint(require);",
	require_function: "function require() {}\nrequire();",
	Object: "const Object = 1;\nprint(Object);",
	Object_import: { "main.ts": 'import Object from "./m";\nprint(Object);', "m.ts": m },
	Object_function: "function Object() {}\nObject();",
	Object_enum: "enum Object { A }\nprint(Object.A);",
	Object_class: "class Object {}\nprint(Object);",
	Object_class_inner: "function f() { class Object {} return Object; }\nprint(f());",
	esModule: "export const __esModule = 1;",
	esModule_own: "const __esModule = 1;\nprint(__esModule);",
	Promise: "const Promise = 1;\nasync function f() {}\nprint(Promise, f);",
	Promise_alone: "const Promise = 1;\nprint(Promise);",
	WeakMap: "class C { #x = 1; m() { return this.#x; } }\nconst WeakMap = 1;\nprint(WeakMap, C);",
	WeakSet: "class C { #x() {} m() { this.#x(); } }\nconst WeakSet = 1;\nprint(WeakSet, C);",
	Reflect: "class B { static x = 1; }\nclass D extends B { static y = super.x; }\nconst Reflect = 1;\nprint(Reflect, D);",
};
/** What the JavaScript of a target cannot do, or does otherwise. */
const target = {
	bigint: "declare const a: bigint;\nprint(1n, a ** a);",
	regexp: "print(/a/s);",
	strict: 'function f(a = 1) { "use strict"; return a; }\nprint(f());',
	field: "class K { b = this.a; constructor(readonly a: number) {} }\nprint(K);",
	root: "class A {}\nclass K extends A { b = 1; constructor(x: boolean) { if (x) { super(); } else { super(); } } }\nprint(K);",
	static: 'class K { static length = 1; static name = "a"; }\nprint(K);',
	block: "function f(a: number, ...b: number[]) { { function g() {} g(); } return b; }\nprint(f(1));",
	loops: "function* g() { yield 1; }\nfor (const a of [1, 2]) print(a, [...g()]);\nprint({ get a() { return 1; } }.a);",
	again: "class A { x: unknown = 1; }\nclass K extends A { x!: number; }\nprint(K);",
};
/** What a project may leave unsaid. */
const unsaid = { side_effect: 'import "./missing";\nprint(1);', json: { "main.ts": 'import j from "./j.json";\nprint(j);', "j.json": '{ "a": 1 }\n' } };
/** Helpers of `tslib`, which is not there. A file asks for it once, so each has a program of its own. */
const helpers = {
	nothing: "export const a = 1;",
	named: { "main.ts": 'import { v } from "./m";\nprint(v);', "m.ts": m },
	default: { "main.ts": 'import v from "./m";\nprint(v);', "m.ts": m },
	star: { "main.ts": 'import * as v from "./m";\nprint(v.v);', "m.ts": m },
	default_as: { "main.ts": 'import { default as v } from "./m";\nprint(v);', "m.ts": m },
	export_star: { "main.ts": 'export * from "./m";', "m.ts": m },
	export_star_as: { "main.ts": 'export * as q from "./m";', "m.ts": m },
	export_default: { "main.ts": 'export { default } from "./m";', "m.ts": m },
	decorator: "function d(_: unknown) {}\n@d class K { constructor(a: number) { print(a); } }\nprint(K);",
	default_then_decorator: { "main.ts": 'import v from "./m";\nfunction d(_: unknown) {}\n@d class K {}\nprint(K, v);', "m.ts": m },
	rest: "const { a, ...b } = { a: 1, c: 2 };\nprint(a, b);",
	async: "async function f() {}\nprint(f);",
	private: "class C { #x = 1; m() { return this.#x; } }\nprint(C);",
};
/** `export =` of all kinds, imported in all ways. */
const interop = {};
const kinds = {
	function: ["declare function f(): number;\nexport = f;\n", "f()"],
	function_space: ["declare function f(): number;\ndeclare namespace f { const q: number; }\nexport = f;\n", "f()"],
	variable: ["declare const f: { (): number; q: number };\nexport = f;\n", "f()"],
	made: ["interface F { new (): F; q: number; }\ndeclare const f: F;\nexport = f;\n", "new f()"],
	class: ["declare class f { a: number; }\nexport = f;\n", "new f()"],
	class_space: ["declare class f { a: number; }\ndeclare namespace f { const q: number; }\nexport = f;\n", "new f()"],
	object: ["declare const f: { q: number };\nexport = f;\n", "f.q"],
	space: ["declare namespace f { const q: number; }\nexport = f;\n", "f.q"],
};
for (const [kind, [text, use]] of Object.entries(kinds)) {
	const ways = {
		star: `import * as f from "./x";\nconst r = ${use};\nprint(r);`,
		star_passed: 'import * as f from "./x";\nconst r = f;\nprint(r);',
		default: `import f from "./x";\nconst r = ${use};\nprint(r);`,
		named: `import { f } from "./x";\nconst r = ${use};\nprint(r);`,
		equals: `import f = require("./x");\nconst r = ${use};\nprint(r);`,
		call: `import("./x").then(f => { const r = ${use}; print(r); });`,
		export_star: 'export * from "./x";',
	};
	for (const [way, main] of Object.entries(ways)) interop[`${kind}_${way}`] = { "main.ts": main, "x.d.ts": text };
}
/** One file alone, only types taken away, or none of it, and a module of another kind than CommonJS. */
const apart = {
	type_again: { "main.ts": 'export { T } from "./m";', "m.ts": m },
	type_default: { "main.ts": 'import { T } from "./m";\nexport default T;', "m.ts": m },
	type_and_value: { "main.ts": 'import { T } from "./m";\nconst T = 1;\nprint(T);\nexport type U = T;', "m.ts": m },
	type_and_global: { "main.ts": 'import { Instance } from "./m";\nexport const p = new Instance("Part");', "m.ts": m },
	const_enum: "declare const enum E { A }\nprint(E.A);",
	const_enum_before: "print(E.A);\nconst enum E { A }",
	enum_text: { "main.ts": 'import { s } from "./k";\nenum E { A = s }\nprint(E.A);', "k.ts": other },
	enum_after: { "main.ts": 'import { n } from "./k";\nenum E { A = n, B }\nprint(E.B);', "k.ts": other },
	export_import: "namespace N { export type Q = number; }\nexport import R = N.Q;",
	namespace: "export namespace N { export const a = 1; }\nprint(N.a);",
	parameter: "class K { constructor(private a: number) { print(this.a); } }\nprint(K);",
	cast: "const a = <number>1;\nprint(a);\nexport = a;",
	import: { "main.ts": 'import { v } from "./d";\nimport { T } from "./t";\nprint(v);\nexport type U = T;', ...only },
	import_require: { "main.ts": 'import d = require("./d");\nprint(d.v);\nimport("./d");', ...only },
};
const modules = {
	meta: "print(import.meta);",
	await: "await undefined;",
	for_await: "for await (const a of [1]) print(a);",
	defer: { "main.ts": 'import defer * as q from "./m";\nprint(q.v);', "m.ts": m },
	attributes: { "main.ts": 'import { v } from "./m" with { a: "b" };\nprint(v);', "m.ts": m },
	second: { "main.ts": 'import("./m", {});', "m.ts": m },
	comma: { "main.ts": 'import("./m",);', "m.ts": m },
	text_name: 'const a = 1;\nexport { a as "b c" };',
	ending: { "main.ts": 'import { v } from "./m.ts";\nprint(v);', "m.ts": m },
};

/** The settings, and the programs that are asked with them. */
const projects = {
	names: [{}, { ...names, ...target, ...modules, ...apart }],
	names_es5: [{ target: "ES5" }, { ...names, ...target }],
	no_target: [{ target: undefined }, { ...names, ...target }],
	unsaid: [{ resolveJsonModule: undefined }, unsaid],
	unsaid_root: [{ rootDir: undefined, rootDirs: ["only"] }, { only: "print(1);" }],
	names_es2015: [{ target: "ES2015" }, { ...names, ...target }],
	names_es2017: [{ target: "ES2017" }, { ...names, ...target }],
	names_es2021: [{ target: "ES2021" }, { ...names, ...target }],
	names_no_emit: [{ noEmit: true }, names],
	interop: [{}, interop],
	interop_said_off: [{ esModuleInterop: false }, interop],
	interop_on: [{ esModuleInterop: true }, { ...interop, ...names }],
	isolated: [{ isolatedModules: true }, apart],
	verbatim: [{ verbatimModuleSyntax: true }, apart],
	erasable: [{ erasableSyntaxOnly: true }, apart],
	helpers: [{ importHelpers: true }, helpers],
	helpers_interop: [{ importHelpers: true, esModuleInterop: true }, helpers],
	helpers_es2015: [{ importHelpers: true, target: "ES2015" }, helpers],
	helpers_old: [{ importHelpers: true, baseUrl: ".", paths: { tslib: ["./old/tslib.d.ts"] } }, { ...helpers, old: { "tslib.d.ts": "export declare const nothing: 1;\n" } }],
};

const root = fs.mkdtempSync(path.join(os.tmpdir(), "oracle-7-output-"));
const run = (name, [settings, programs]) => {
	const dir = path.join(root, name);
	for (const [program, files] of Object.entries(programs)) {
		fs.mkdirSync(path.join(dir, program), { recursive: true });
		for (const [file, text] of Object.entries(typeof files === "string" ? { "main.ts": files } : files)) fs.writeFileSync(path.join(dir, program, file), text);
	}
	const compilerOptions = {
		allowSyntheticDefaultImports: true, downlevelIteration: true, experimentalDecorators: true, forceConsistentCasingInFileNames: true, module: "commonjs",
		moduleDetection: "force", moduleResolution: "Node", noLib: true, outDir: "out", resolveJsonModule: true, rootDir: ".", strict: true, target: "ESNext",
		typeRoots: [path.join(here, "../roblox-ts/node_modules/@rbxts")], ...settings,
	};
	fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify({ compilerOptions, include: ["."], exclude: ["out"] }));
	const command = [path.join(here, "types.mjs"), "--compare", "--with", version, path.join(dir, "tsconfig.json")];
	return new Promise(done => execFile(process.execPath, command, { encoding: "utf8", maxBuffer: 1 << 26 }, (error, stdout, stderr) => done({ code: error ? error.code : 0, stdout, stderr })));
};
try {
	for (const [name, project] of Object.entries(projects)) {
		if (args.length && !args.includes(name)) continue;
		const { code, stdout, stderr } = await run(name, project);
		const lines = stdout.trimEnd().split("\n");
		// The settings themselves may give no error either: TS5011, TS5108 and the like.
		const refused = /; [67] .*\bTS5\d{3}\b/.test(lines.at(-2));
		const same = code === 0 && !refused;
		console.log(`${name}: ${same ? "as 5.9.3" : "NOT as 5.9.3"}; ${refused ? lines.at(-2) : lines.at(-1)}`);
		if (same) continue;
		process.exitCode = 1;
		console.log(lines.length > 2 ? lines.slice(0, -2).join("\n") : stderr);
	}
} finally {
	fs.rmSync(root, { recursive: true, force: true });
}
