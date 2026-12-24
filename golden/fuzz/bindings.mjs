// Programs that cross every place that can bind a name with every place that may copy its value
// to a local first (`uses.mjs`). Each is one binding and a use or two of it, so that a difference
// is small as it is found. What varies between two programs of a pair is the type, whether the
// name is written to and by whom, whether a closure sees it, and what stands around it.
import { PRELUDE, random } from "./gen.mjs";
import { USES } from "./uses.mjs";

/** Each type: how it is written, and another value of it. */
const TYPES = {
	num: ["number", "fn()"], str: ["string", "fs()"], bool: ["boolean", "fb()"], either: ["number | string", "fu()"],
	maybeNum: ["number | undefined", "mn()"], maybeStr: ["string | undefined", "ms()"], obj: ["O", "fo()"], maybeObj: ["O | undefined", "mo()"],
	arr: ["number[]", "fa()"], maybeArr: ["number[] | undefined", "ma()"], strs: ["string[]", "fz()"], objs: ["O[]", "fos()"],
	fun: ["(x: number) => number", "fo().f"], maybeFun: ["((x: number) => number) | undefined", "fo().g"],
	map: ["Map<string, number>", "fmap()"], set: ["Set<number>", "fset()"], inst: ["Instance", "got<Instance>()"], maybeInst: ["Instance | undefined", "got<Instance | undefined>()"],
	lit: ["\"a\" | \"b\"", "got<\"a\" | \"b\">()"], kind: ["E", "en()"], made: ["K", "fk()"],
};
const ALL = Object.keys(TYPES);
const MAYBE = ALL.filter(t => t.startsWith("maybe"));
const SOLID = ALL.filter(t => !t.startsWith("maybe"));

/** The patterns that bind `v`: `[pattern, type of the whole]`. */
const PATTERNS = {
	"{ v }": (v, t) => [`{ ${v} }`, `{ ${v}: ${t} }`],
	"{ k: v }": (v, t) => [`{ k: ${v} }`, `{ k: ${t} }`],
	"{ 'k': v }": (v, t) => [`{ "k-k": ${v} }`, `{ "k-k": ${t} }`],
	"{ [k]: v }": (v, t) => [`{ [fs()]: ${v} }`, `Record<string, ${t}>`],
	"{ v = d }": (v, t, init) => [`{ ${v} = ${init} }`, `{ ${v}?: ${t} }`],
	"{ k: v = d }": (v, t, init) => [`{ k: ${v} = ${init} }`, `{ k?: ${t} }`],
	"{ a, v }": (v, t) => [`{ aa, ${v} }`, `{ aa: number, ${v}: ${t} }`],
	"{ a: { v } }": (v, t) => [`{ aa: { ${v} } }`, `{ aa: { ${v}: ${t} } }`],
	"{ a: { v } = d }": (v, t) => [`{ aa: { ${v} } = got<{ ${v}: ${t} }>() }`, `{ aa?: { ${v}: ${t} } }`],
	"{ a: [v] }": (v, t) => [`{ aa: [${v}] }`, `{ aa: [${t}] }`],
	"[v]": (v, t) => [`[${v}]`, `[${t}]`],
	"[v] of a list": (v, t) => [`[${v}]`, `(${t})[]`],
	"[, v]": (v, t) => [`[, ${v}]`, `[number, ${t}]`],
	"[a, v]": (v, t) => [`[aa, ${v}]`, `[number, ${t}]`],
	"[v = d]": (v, t, init) => [`[${v} = ${init}]`, `[(${t})?]`],
	"[[v]]": (v, t) => [`[[${v}]]`, `[[${t}]]`],
	"[{ v }]": (v, t) => [`[{ ${v} }]`, `[{ ${v}: ${t} }]`],
	"[{ v = d }]": (v, t, init) => [`[{ ${v} = ${init} }]`, `[{ ${v}?: ${t} }]`],
};
/** Those that take the rest, whose type is always one of these. */
const RESTS = {
	"[...v]": ["arr", v => [`[...${v}]`, "number[]"]],
	"[a, ...v]": ["arr", v => [`[aa, ...${v}]`, "number[]"]],
	"{ a, ...v }": ["obj", v => [`{ aa, ...${v} }`, "O & { aa: number }"]],
};

/**
 * Every place that binds a name. `make(v, t, init, body)` writes it with what goes after it.
 * `make` also gets the kind of type last. `types` are those it can have, `fixed` says that nothing can write to it, `top` that it only
 * stands in a file, `inner` that the uses are in a function, and `by` how the uses call it.
 */
const BINDERS = {};
const bind = (name, make, more = {}) => { BINDERS[name] = { make, types: ALL, ...more }; };

const FUNCTIONS = {
	"function": (p, body) => `function f(${p}) {\n${body}\n}`,
	"const arrow": (p, body) => `const f = (${p}) => {\n${body}\n};`,
	"let arrow": (p, body) => `let f = (${p}) => {\n${body}\n};`,
	"argument": (p, body) => `use((${p}) => {\n${body}\n});`,
	"export function": (p, body) => `export function f(${p}) {\n${body}\n}`,
	"const function": (p, body) => `const f = function (${p}) {\n${body}\n};`,
	"method": (p, body) => `class C {\nm(${p}) {\n${body}\n}\n}`,
	"static method": (p, body) => `class C {\nstatic m(${p}) {\n${body}\n}\n}`,
	"constructor": (p, body) => `class C {\nconstructor(${p}) {\n${body}\n}\n}`,
	"field arrow": (p, body) => `class C {\nf = (${p}) => {\n${body}\n};\n}`,
	"object method": (p, body) => `use({ m(${p}) {\n${body}\n} });`,
	"async": (p, body) => `async function f(${p}) {\n${body}\n}`,
	"generator": (p, body) => `function* f(${p}) {\nyield 1;\n${body}\n}`,
	"class in let": (p, body) => `let c = class {\nm(${p}) {\n${body}\n}\n};`,
};
const inner = { inner: true };
Object.entries(FUNCTIONS).forEach(([kind, write], i) => {
	const more = { inner: kind !== "constructor", top: kind.startsWith("export") };
	bind(`${kind} (v)`, (v, t, init, body) => write(`${v}: ${t}`, body), more);
	bind(`${kind} (v = d)`, (v, t, init, body) => write(`${v}: ${t} = ${init}`, body), more);
	bind(`${kind} (v?)`, (v, t, init, body) => write(`${v}?: ${t}`, body), { ...more, types: MAYBE });
	// Bloodmoon refuses the rest parameters of a generator, which roblox-ts makes Luau of that does not load.
	if (kind !== "generator") bind(`${kind} (...v)`, (v, t, init, body) => write(`...${v}: ${t}`, body), { ...more, types: ["arr", "strs", "objs"] });
	if (!/arrow|argument|constructor/.test(kind)) bind(`${kind} (this, v)`, (v, t, init, body) => write(`this: void, ${v}: ${t}`, body), more);
	if (kind === "constructor") bind("constructor (private v)", (v, t, init, body) => write(`private ${v}: ${t}`, body));
	// Every pattern in a few kinds of functions, and a few in every kind.
	Object.entries(PATTERNS).forEach(([name, shape], j) => {
		if (i > 3 && (i + j) % 4 > 0) return;
		const typed = (v, t, init) => shape(v, t, init).join(": ");
		bind(`${kind} (${name})`, (v, t, init, body) => write(typed(v, t, init), body), more);
		if (j % 3 === i % 3) bind(`${kind} (${name} = d)`, (v, t, init, body) => write(`${typed(v, t, init)} = got<${shape(v, t, init)[1]}>()`, body), more);
	});
	for (const [name, [type, shape]] of Object.entries(RESTS)) {
		bind(`${kind} (${name})`, (v, t, init, body) => write(shape(v).join(": "), body), { ...more, types: [type] });
	}
});

for (const word of ["const", "let", "export const", "export let"]) {
	const more = { fixed: word.endsWith("const"), top: word.startsWith("export") };
	bind(`${word} v`, (v, t, init, body) => `${word} ${v}: ${t} = ${init};\n${body}`, more);
	bind(`${word} v, its own type`, (v, t, init, body) => `${word} ${v} = ${init};\n${body}`, more);
	bind(`${word} a, v`, (v, t, init, body) => `${word} aa = 1, ${v}: ${t} = ${init};\n${body}`, more);
	const shapes = [...Object.entries(PATTERNS).map(([name, shape]) => [name, ALL, shape]), ...Object.entries(RESTS).map(([name, [type, shape]]) => [name, [type], shape])];
	for (const [name, types, shape] of shapes) {
		bind(`${word} ${name}`, (v, t, init, body) => {
			const [pattern, whole] = shape(v, t, init);
			return `${word} ${pattern} = got<${whole}>();\n${body}`;
		}, { ...more, types });
	}
}
bind("const [v] = [d]", (v, t, init, body) => `const [${v}] = [${init}];\n${body}`, { fixed: true });
bind("let [v, w] = [d, e]", (v, t, init, body) => `let [${v}, ww] = [${init}, fn()];\n${body}`);
bind("const [v] = LuaTuple", (v, t, init, body) => `const [${v}] = ft();\n${body}`, { fixed: true, types: ["num"] });
bind("const v = 3", (v, t, init, body) => `const ${v} = 3;\n${body}`, { fixed: true, types: ["num"] });
bind("let v = 3", (v, t, init, body) => `let ${v} = 3;\n${body}`, { types: ["num"] });
bind("const v = 'a'", (v, t, init, body) => `const ${v} = "a";\n${body}`, { fixed: true, types: ["str"] });
bind("let v, given later", (v, t, init, body) => `let ${v}: ${t};\n${v} = ${init};\n${body}`);
bind("let v, given by a pattern", (v, t, init, body) => `let ${v}: ${t};\n[${v}] = got<[${t}]>();\n${body}`);
bind("let v, given by an object pattern", (v, t, init, body) => `let ${v}: ${t};\n({ k: ${v} } = got<{ k: ${t} }>());\n${body}`);
bind("let v without a type", (v, t, init, body) => `let ${v};\n${v} = ${init};\n${body}`);
bind("declare const v", (v, t, init, body) => `declare const ${v}: ${t};\n${body}`, { fixed: true, top: true });
bind("declare let v", (v, t, init, body) => `declare let ${v}: ${t};\n${body}`, { top: true });
bind("exported by a list", (v, t, init, body) => `const ${v}: ${t} = ${init};\n${body}\nexport { ${v} };`, { fixed: true, top: true });
bind("let exported by a list", (v, t, init, body) => `let ${v}: ${t} = ${init};\n${body}\nexport { ${v} as w };`, { top: true });
bind("exported default", (v, t, init, body) => `const ${v}: ${t} = ${init};\n${body}\nexport default ${v};`, { fixed: true, top: true });

for (const word of ["const", "let"]) {
	const loop = (name, write, types = ALL) =>
		bind(`for (${word} ${name})`, (v, t, init, body) => `for (${word} ${write(v, t, init)}) {\n${body}\n}`, { fixed: word === "const", types });
	loop("v of a list", (v, t) => `${v} of got<(${t})[]>()`);
	loop("v of a set", (v, t) => `${v} of got<Set<${t}>>()`, SOLID);
	loop("v of a map", v => `[aa, ${v}] of got<Map<string, number>>()`, ["num"]);
	loop("key of a map", v => `[${v}] of got<Map<string, number>>()`, ["str"]);
	loop("v of pairs", (v, t) => `[aa, ${v}] of pairs(got<Record<string, ${t}>>())`, SOLID);
	loop("v of ipairs", (v, t) => `[aa, ${v}] of ipairs(got<(${t})[]>())`, SOLID);
	loop("v of $range", v => `${v} of $range(1, fn())`, ["num"]);
	loop("v of a string", v => `${v} of fs()`, ["str"]);
	loop("v of a generator", (v, t) => `${v} of got<Generator<${t}>>()`);
	loop("v of an iterable function", (v, t) => `${v} of got<IterableFunction<${t}>>()`, ["num", "obj", "str"]);
	loop("[v] of an iterable function", v => `[aa, ${v}] of got<IterableFunction<LuaTuple<[number, string]>>>()`, ["str"]);
	for (const [name, shape] of Object.entries(PATTERNS)) {
		loop(`${name} of a list`, (v, t, init) => {
			const [pattern, whole] = shape(v, t, init);
			return `${pattern} of got<(${whole})[]>()`;
		});
	}
	loop("{ k: v } of a set", (v, t) => `{ k: ${v} } of got<Set<{ k: ${t} }>>()`);
	loop("map value { v }", (v, t) => `[aa, { ${v} }] of got<Map<string, { ${v}: ${t} }>>()`);
	loop("[...v] of a list", v => `[...${v}] of got<number[][]>()`, ["arr"]);
}
bind("for (v of a list)", (v, t, init, body) => `let ${v}: ${t};\nfor (${v} of got<(${t})[]>()) {\n${body}\n}`);
bind("for (let v = 0; ;)", (v, t, init, body) => `for (let ${v} = 0; ${v} < fn(); ${v}++) {\n${body}\n}`, { types: ["num"] });
bind("for (let v = 0; v < 9;)", (v, t, init, body) => `for (let ${v} = 0; ${v} < 9; ${v}++) {\n${body}\n}`, { types: ["num"] });
bind("for (let v = d; ;)", (v, t, init, body) => `for (let ${v}: ${t} = ${init}; fb(); ${v} = ${init}) {\n${body}\n}`);
bind("for (let v = d; ;) without a step", (v, t, init, body) => `for (let ${v}: ${t} = ${init}; ;) {\n${body}\nif (fb()) break;\n}`);
bind("for (const v = d; ;)", (v, t, init, body) => `for (const ${v}: ${t} = ${init}; fb();) {\n${body}\n}`, { fixed: true });
bind("for (let { v } = d; ;)", (v, t, init, body) => `for (let { ${v} } = got<{ ${v}: ${t} }>(); fb();) {\n${body}\n}`);
bind("catch (v)", (v, t, init, body) => `try {\nfn();\n} catch (${v}) {\n${body}\n}`, { cast: true });

const fun = { fixed: true, types: ["fun"] };
bind("function v", (v, t, init, body) => `function ${v}(x: number): number {\nreturn x;\n}\n${body}`, fun);
bind("function v, later", (v, t, init, body) => `${body}\nfunction ${v}(x: number): number {\nreturn x;\n}`, fun);
bind("function v, inside", (v, t, init, body) => `function ${v}(y: number): number {\n${body}\nreturn y;\n}`, fun);
bind("function expression v", (v, t, init, body) => `use(function ${v}(y: number): number {\n${body}\nreturn y;\n});`, fun);
bind("export function v", (v, t, init, body) => `export function ${v}(x: number): number {\nreturn x;\n}\n${body}`, { ...fun, top: true });
bind("export default function v", (v, t, init, body) => `export default function ${v}(x: number): number {\nreturn x;\n}\n${body}`, { ...fun, top: true });
bind("declare function v", (v, t, init, body) => `declare function ${v}(x: number): number;\n${body}`, { ...fun, top: true });
for (const word of ["", "const ", "declare ", "export ", "export const "]) {
	bind(`${word}enum v`, (v, t, init, body) => `${word}enum ${v} { A, B = 5, C }\n${body}`, { fixed: true, top: /d|x/.test(word), types: ["enum"] });
}
const MEMBERS = "n = 1;\nstatic st = 1;\nstatic sm(x: number) {\nreturn x;\n}\nm(x: number) {\nreturn x;\n}";
const klass = { fixed: true, types: ["class"] };
bind("class v", (v, t, init, body) => `class ${v} {\n${MEMBERS}\n}\n${body}`, klass);
bind("class v, inside", (v, t, init, body) => `class ${v} {\n${MEMBERS}\nown() {\n${body}\n}\n}`, { ...klass, ...inner });
bind("class expression v", (v, t, init, body) => `use(class ${v} {\n${MEMBERS}\nown() {\n${body}\n}\n});`, { ...klass, ...inner });
bind("export class v", (v, t, init, body) => `export class ${v} {\n${MEMBERS}\n}\n${body}`, { ...klass, top: true });
bind("export default class v", (v, t, init, body) => `export default class ${v} {\n${MEMBERS}\n}\n${body}`, { ...klass, top: true });
bind("const v = class", (v, t, init, body) => `const ${v} = class {\n${MEMBERS}\n};\n${body}`, klass);
bind("let v = class", (v, t, init, body) => `let ${v} = class {\n${MEMBERS}\n};\n${body}`, klass);

const top = { top: true };
bind("namespace v", (v, t, init, body) => `namespace ${v} {\nexport const st = 1;\nexport let n = 1;\nexport function sm(x: number) {\nreturn x;\n}\n}\n${body}`, { ...top, fixed: true, types: ["space"] });
bind("in a namespace", (v, t, init, body) => `namespace Space {\nlet ${v}: ${t} = ${init};\n${body}\n}`, top);
bind("exported const of a namespace", (v, t, init, body) => `namespace Space {\nexport const ${v}: ${t} = ${init};\n${body}\n}`, { ...top, fixed: true });
bind("exported let of a namespace", (v, t, init, body) => `namespace Space {\nexport let ${v}: ${t} = ${init};\n${body}\n}`, top);
bind("exported pattern of a namespace", (v, t, init, body) => `namespace Space {\nexport let { ${v} } = got<{ ${v}: ${t} }>();\n${body}\n}`, top);
bind("Space.v", (v, t, init, body) => `namespace Space {\nexport let ${v}: ${t} = ${init};\n}\n${body}`, { ...top, by: v => `Space.${v}` });
bind("Space.v, const", (v, t, init, body) => `namespace Space {\nexport const ${v}: ${t} = ${init};\n}\n${body}`, { ...top, fixed: true, by: v => `Space.${v}` });

const field = { ...inner, by: v => `this.${v}` };
bind("field", (v, t, init, body) => `class C {\n${v}: ${t} = ${init};\nown() {\n${body}\n}\n}`, field);
bind("private readonly field", (v, t, init, body) => `class C {\nprivate readonly ${v}: ${t} = ${init};\nown() {\n${body}\n}\n}`, { ...field, fixed: true });
bind("field in the constructor", (v, t, init, body) => `class C {\n${v}: ${t};\nconstructor() {\nthis.${v} = ${init};\n${body}\n}\n}`, { by: field.by });
bind("static field", (v, t, init, body) => `class C {\nstatic ${v}: ${t} = ${init};\n}\n${body}`, { by: v => `C.${v}` });

// An enum of another file is another type.
const SENT = ALL.filter(t => t !== "kind");
const imported = (name, make, more = {}) => bind(name, make, { types: SENT, top: true, fixed: true, ...more });
for (const word of ["let", "const"]) {
	const sent = type => `${type}_${word}`;
	for (const from of ["shared", "again"]) {
		imported(`import { ${word} as v } from ${from}`, (v, t, init, body, type) => `import { ${sent(type)} as ${v} } from "./${from}";\n${body}`);
		imported(`import { ${word} } from ${from}`, (v, t, init, body, type) => `import { ${sent(type)} } from "./${from}";\n${body}`, { by: (v, type) => sent(type) });
		imported(`import * as v from ${from}, ${word}`, (v, t, init, body) => `import * as ${v} from "./${from}";\n${body}`, { by: (v, type) => `${v}.${sent(type)}` });
	}
	imported(`import v = shared.${word}`, (v, t, init, body, type) => `import all = require("./shared");\nimport ${v} = all.${sent(type)};\n${body}`);
}
imported("import v", (v, t, init, body) => `import ${v} from "./shared";\n${body}`, { types: ["num"] });
imported("import v, a function", (v, t, init, body) => `import ${v} from "./again";\n${body}`, { types: ["fun"] });
imported("import { function as v }", (v, t, init, body) => `import { plain as ${v} } from "./shared";\n${body}`, { types: ["fun"] });
imported("import { enum as v }", (v, t, init, body) => `import { Kind as ${v} } from "./shared";\n${body}`, { types: ["enum"] });
imported("import { class as v }", (v, t, init, body) => `import { Made as ${v} } from "./shared";\n${body}`, { types: ["class"] });
imported("import { namespace as v }", (v, t, init, body) => `import { Space as ${v} } from "./again";\n${body}`, { types: ["space"] });

const GOT = "declare function got<T>(...xs: unknown[]): T;\n";
/** The other files of the project, whose names the programs import. */
export const modules = {
	"shared.ts": `${PRELUDE}${GOT}${SENT.map(t => `export let ${t}_let: ${TYPES[t][0]} = ${TYPES[t][1]};\nexport const ${t}_const: ${TYPES[t][0]} = ${TYPES[t][1]};\n`).join("")}
export function plain(x: number): number {\nreturn x;\n}
export enum Kind { A, B = 5, C }
export class Made {\n${MEMBERS}\n}
export default num_const;\n`,
	"elements.d.ts": `declare namespace JSX {\ninterface Element { made: true }\ninterface ElementChildrenAttribute { children: unknown }\n}\n`,
	"again.ts": `export * from "./shared";
export namespace Space {\nexport const st = 1;\nexport let n = 1;\nexport function sm(x: number) {\nreturn x;\n}\n}
export default function (x: number): number {\nreturn x;\n}\n`,
};
const ELEMENTS = `declare const React: { createElement: (tag: unknown, props?: object, ...children: unknown[]) => { made: true }; Fragment: string };
declare function Box(props: { a?: unknown; b?: unknown; children?: unknown }): { made: true };\n`;

/** Whether `use` fits a name of `b`. */
const fits = (b, use) => !(b.fixed && /\bW\b/.test(use.text));

/** Every binder with every use some type of it has: `[binder, use, types]`. */
const PAIRS = [];
for (const [name, b] of Object.entries(BINDERS)) {
	const own = new Map();
	for (const type of b.types) {
		for (const use of USES[type]) {
			if (!fits(b, use)) continue;
			if (!own.has(use.text)) own.set(use.text, [name, use, []]);
			own.get(use.text)[2].push(type);
		}
	}
	PAIRS.push(...own.values());
}
export const pairs = PAIRS.length;
export const binders = Object.keys(BINDERS).length;

/** What the uses may need before the binding. */
const NEEDS = {
	x: "let x = fn();", xs: "const xs = fa();", ob: "const ob = fo();", ob2: "const ob2 = got<Record<string | number, unknown>>();", obs: "const obs = fos();", zs: "const zs = fz();",
	mb1: "const mb1 = mo();", mxs: "const mxs = ma();", words: "const words = fmap();", nums: "const nums = fset();", vec: "const vec = new Vector3(1, 2, 3);",
};
const NUMBERS = ["x++", "x++", "fn()", "1", "x", "(x = 2)", "ob.n", "(x > 1 ? fn() : 2)", "(mn() ?? 3)", "-x", "ob.n++", "xs[0]", "xs.pop()!", "x * 2", "(fb() && fb() ? 1 : 2)", "fn(x++)"];
const STRINGS = ["fs()", "\"k\"", "`${x++}`", "\"a\" + x", "(ms() ?? \"d\")", "ob.s!", "tostring(x++)", "zs[0]"];
const THINGS = ["x++", "fn()", "1", "x", "(x = 2)", "ob.n", "(mn() ?? 3)", "[x++]", "ob.o?.n", "() => x", "true", "undefined", "(ms() || x)", "{ a: x++ }"];
const NAMES = ["v", "v", "v", "size", "_exp", "_result", "_arg0", "_v", "_condition", "_value", "q1", "_original"];

/** What stands around the whole. The names inside a `let` change for roblox-ts, however deep. */
const AROUND = {
	"nothing": body => body,
	"a function": body => `function around() {\n${body}\n}`,
	"a const arrow": body => `const around = () => {\n${body}\n};`,
	"a let arrow": body => `let around = () => {\n${body}\n};`,
	"a let of an object": body => `let around = { m() {\n${body}\n} };`,
	"a const in a let": body => `let around = () => {\nconst inner = () => {\n${body}\n};\nreturn inner;\n};`,
	"a method": body => `class Around {\nm() {\n${body}\n}\n}`,
	"a field": body => `class Around {\nf = () => {\n${body}\n};\n}`,
	"a parameter": body => `function around(cb = () => {\n${body}\n}) {\nreturn cb;\n}`,
	"a namespace": body => `namespace Around {\n${body}\n}`,
	"a block": body => `{\n${body}\n}`,
	"a loop": body => `for (const each of fa()) {\nuse(each);\n${body}\n}`,
	"a for": body => `for (let each = 0; each < 3; each++) {\n${body}\n}`,
	"a case": body => `switch (fn()) {\ncase 1: {\n${body}\n}\n}`,
	"a try": body => `try {\n${body}\n} finally {\nfn();\n}`,
};
const OPEN = ["nothing", "a namespace", "a block", "a loop", "a for", "a case", "a try"];
/** Where the uses stand below the name. */
const BELOW = {
	"an arrow": body => `const below = () => {\n${body}\n};\nuse(below);`,
	"a let arrow": body => `let below = () => {\n${body}\n};\nuse(below);`,
	"a function": body => `function below() {\n${body}\n}`,
	"an argument": body => `use(() => {\n${body}\n});`,
	"a loop": body => `while (fb()) {\n${body}\n}`,
	"an if": body => `if (fb()) {\n${body}\n}`,
};
/** What else is done to the name: what comes before the uses and what after. */
const FATES = {
	"only read": () => ["", ""],
	"read in a closure": v => [`use(() => ${v});`, ""],
	"read in a closure after": v => ["", `use(() => ${v});`],
	"written before": (v, d) => [`${v} = ${d};`, ""],
	"written after": (v, d) => ["", `${v} = ${d};`],
	"written on one way": (v, d) => ["", `if (fb()) ${v} = ${d};`],
	"written in a closure": (v, d) => [`use(() => {\n${v} = ${d};\n});`, ""],
	"written in a closure after": (v, d) => ["", `use(() => {\n${v} = ${d};\n});`],
	"written by a pattern": (v, d) => ["", `[${v}] = [${d}];`],
};
/** How the name is written where it is read, now and then. */
const WORN = [v => `(${v})`, v => `${v}!`, (v, t) => `(${v} as ${t})`, (v, t) => `(${v} satisfies ${t})`];

/** The program of pair `at`, with everything else drawn by `seed`: `{ text, about }`. */
export function binding(at, seed) {
	const rand = random(seed);
	const pick = list => list[Math.floor(rand() * list.length)];
	const [name, use, types] = PAIRS[at % PAIRS.length];
	const b = BINDERS[name];
	const type = pick(types);
	const [written, init] = TYPES[type] ?? [];
	const v = pick(NAMES);
	const by = b.by ? b.by(v, type) : v;
	const around = b.top ? "nothing" : pick(Object.keys(AROUND));
	const below = rand() < 0.6 ? undefined : pick(Object.keys(BELOW));
	const returns = b.inner || !OPEN.includes(around) || (below !== undefined && !/loop|if/.test(below));

	const read = () => (b.cast ? `(${by} as ${written})` : written && rand() < 0.12 ? pick(WORN)(by, written) : by);
	const fill = ({ text, statement }) => {
		const put = { V: read, W: () => by, D: () => init, N: () => pick(NUMBERS), S: () => pick(STRINGS), P: () => pick(THINGS) };
		const filled = text.replace(/\b[VWDNSP]\b/g, word => put[word]());
		if (statement) return filled;
		const alone = filled.startsWith("{") ? `(${filled})` : filled;
		const ways = [
			() => `use(${filled});`, () => `use(${filled});`, () => `const got1 = ${filled};\nuse(got1);`, () => `use(${pick(THINGS)}, ${filled});`, () => `use(${filled}, ${pick(THINGS)});`,
			() => (/^["`{]/.test(filled) ? `use(${filled});` : `${filled};`), () => `if (${alone}) use(1);`, () => `use(() => ${alone});`,
		];
		if (returns) ways.push(() => `return ${filled};`);
		return pick(ways)();
	};
	const parts = [fill(use)];
	const left = /^(return|throw|error)\b/m.test(parts[0]);
	// Now and then a second use beside it.
	if (!left && rand() < 0.35) parts.push(`{\n${fill(pick(USES[type].filter(other => fits(b, other))))}\n}`);
	const fate = written === undefined ? "only read" : pick(Object.keys(FATES).filter(f => !((b.fixed || b.cast) && f.startsWith("written"))));
	const [before, after] = FATES[fate](by, init);
	const uses = below === undefined ? parts.join("\n") : BELOW[below](parts.join("\n"));
	const all = AROUND[around](b.make(v, written, init, [before, uses, left && below === undefined ? "" : after].filter(Boolean).join("\n"), type));

	const has = word => new RegExp(`(?<![.\\w])${word}\\b`).test(all);
	const needed = Object.keys(NEEDS).filter(has).map(word => NEEDS[word]).join("\n");
	// What is imported comes first, and of what all programs share only what this one uses.
	const imports = /^(import .*\n)+/.exec(all)?.[0] ?? "";
	const shared = `${PRELUDE}${GOT}${all.includes("<Box") || all.includes("<>") ? ELEMENTS : ""}`.split("\n").filter(line => {
		const own = /^(?:declare )?(?:function|interface|enum) (\w+)/.exec(line)?.[1];
		return own === undefined || own === "O" || has(own) || new RegExp(`\\b${own}\\b`).test(needed);
	}).join("\n");
	return {
		text: `${imports}${shared}${needed}\n${all.slice(imports.length)}\nexport {};\n`,
		about: `${name} | ${use.text.replaceAll("\n", " ")} | ${type}, ${fate}, in ${around}${below ? `, below ${below}` : ""}`,
	};
}
