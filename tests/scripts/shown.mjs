// Edits for tests/scripts/rebuild.mjs that change what a file shows without a type written down: `src/shown.ts` gives something whose type
// comes from a body, `src/passes_shown.ts` hands it on, and the Luau of `src/asks_shown.ts` hangs on it, or an error there does.

export const SHOWN = "src/shown.ts";
const PASSES = "src/passes_shown.ts";
const ASKS = "src/asks_shown.ts";
/** A project has the library when it has this file. */
export const LIBRARY = "node_modules/bloodmoon/package.json";

const passes = 'import { shown } from "./shown";\nexport const passes = () => shown(1);\n';
// No function of the first file hands these on, whose type would tell another file what changed.
const hands = 'import { shown } from "./shown";\nexport const passes = () => shown;\n';
const untyped = text => text.replaceAll("): void {", ") {").replaceAll("): void =>", ") =>");
const asks = 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it ? 1 : 2;\n';
const bodies = (from, all) => all.map(body => from.replace("BODY", () => body));

/** Of each kind: the texts of the first file, or of the first and the second, and the others as they stay. */
const kinds = {
	"what comes back": {
		passes,
		asks,
		texts: bodies("export function shown(n: number) { BODY }\n", [
			"return n;",
			"const twice = n * 2; return twice;",
			"const other = n * 2; print(other); return other;",
			'if (n > 1) return "more"; return n;',
			'if (n > 1) return "more"; return "less";',
			'return "less" as const;',
			"if (n > 1) return undefined; return n;",
			"return n > 1;",
			"return { n };",
			'throw "never";',
		]),
	},
	// The first is refused where it is given, and the others are not.
	"a method that asks for its object": {
		passes: 'import { Shown } from "./shown";\nexport const passes = new Shown();\n',
		asks: 'import { passes } from "./passes_shown";\nexport const asked: { run: () => number } = passes;\n',
		texts: bodies("export class Shown {\n\tn = 1;\n\trun(): number { BODY }\n}\n", ["return this.n;", "return 2;", "print(2); return 2;", "return new Shown().n;"]),
	},
	"an object": {
		passes,
		asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it.first ? 1 : it.other ? 2 : 3;\nit.first = it.first;\n',
		texts: bodies("export function shown(n: number) { BODY }\n", [
			'return { first: n, other: "" };',
			'return { other: "", first: n };',
			'const first = n + 1; return { first, other: "" };',
			'return { first: 1, other: "" } as const;',
			'const it: { readonly first: number; other: string } = { first: n, other: "" }; return it;',
			'const it: { first: number; other?: string } = { first: n }; return it;',
			'const it: { first?: number; other: string } = { other: "" }; return it;',
			'return { first: "", other: n };',
			"return { first: n };",
			'return { first: n, other: "", more: () => n };',
		]),
	},
	"a key": {
		passes,
		asks: 'import { passes } from "./passes_shown";\nconst it: { [key: number]: number | string } = passes();\nexport const asked = it[1] ? 1 : 2;\nexport const of = passes()[1] ? 1 : 2;\n',
		texts: bodies("export function shown(n: number) { BODY }\n", [
			"const k = 1; return { [k]: n };",
			'const k = "1"; return { [k]: n };',
			'const k = 1; return { [k]: "" };',
			'const k = "one"; return { [k]: n };',
			"return [n, n];",
			'return [n, ""] as const;',
		]),
	},
	"what is left of unknown": {
		passes,
		asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nconst all: Record<string, string> = it;\nexport const asked = all;\n',
		texts: bodies("export function shown(x: unknown) { BODY }\n", ["return x as {};", 'if (x) return x; throw "";', "return x as Record<string, string>;", "return x as object;", "return x;"]),
	},
	overloads: {
		passes,
		asks,
		texts: [
			["(x: number): number", "(x: string): string"],
			["(x: string): string", "(x: number): number"],
			["(x: number | string): string", "(x: number): number"],
			["(x: number): number", "(x: number | string): string"],
			["(x: number): number"],
			["(x: string): string"],
		].map(all => `${all.map(one => `export function shown${one};\n`).join("")}export function shown(x: unknown) { return x as never; }\n`),
	},
	"a guard": {
		passes: 'import { shown } from "./shown";\nexport const passes = (x: string | number) => (shown(x) ? x : 0);\n',
		asks: 'import { passes } from "./passes_shown";\nconst it = passes("");\nexport const asked = it ? 1 : 2;\n',
		texts: bodies("export const shown = (x: string | number) => BODY;\n", [
			'typeIs(x, "string")',
			'!typeIs(x, "number")',
			'typeIs(x, "string") && x !== ""',
			'typeIs(x, "number")',
			"x === 1",
			"true",
		]),
	},
	"what a call finds": {
		passes: 'import { shown } from "./shown";\nexport const check: ReturnType<typeof shown> = shown();\n',
		asks: 'import { check } from "./passes_shown";\ndeclare const x: string | number;\ncheck(x);\nexport const asked = x ? 1 : 2;\n',
		texts: bodies("export function shown() { return undefined! as BODY; }\n", [
			"(x: unknown) => void",
			"(x: unknown) => asserts x is string",
			"(x: unknown) => asserts x is number",
			"(x: unknown) => asserts x",
			"(x: unknown) => x is string",
		]),
	},
	"what a call keeps": {
		passes: 'import { shown } from "./shown";\nexport const same = shown();\n',
		asks: 'import { same } from "./passes_shown";\nconst it = same(["a", 1]);\nexport const asked = it[0] ? 1 : 2;\nexport const first: "a" = it[0];\n',
		texts: bodies("export function shown() { return undefined! as BODY; }\n", ["<T>(x: T) => T", "<const T>(x: T) => T", "<T extends unknown[]>(x: T) => T", "<const T extends readonly unknown[]>(x: T) => T", "<U>(x: U) => U"]),
	},
	"one name for two": {
		passes,
		asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it.v ? 1 : 2;\n',
		texts: bodies("namespace A { export interface X { v: string } }\nnamespace B { export interface X { v: number } }\nenum C { v = 1 }\nexport function shown(n: number) { BODY }\n", [
			"return undefined! as A.X;",
			"return undefined! as B.X;",
			"return undefined! as { v: string };",
			"return undefined! as { v: C };",
			"interface X { v: boolean } return undefined! as X;",
		]),
	},
	"values of an enum": {
		passes,
		asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it ? 1 : 2;\nconst given = (x: 1 | "one") => x;\ngiven(it);\n',
		texts: bodies('enum A { none, one }\nenum B { none = "", one = "one" }\nexport function shown(n: number) { BODY }\n', ["return undefined! as A.none;", "return undefined! as A.one;", "return A.one;", "return B.one;", "return undefined! as B.one;", "return 1 as const;", 'return "one" as const;']),
	},
	"a class": {
		passes,
		asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it.get() ? 1 : it.held ? 2 : 3;\n',
		texts: [
			"held = 1; get() { return this.held; }",
			"held = 1; get() { const now = this.held; return now; }",
			'held = ""; get() { return this.held; }',
			'held = 1; get() { return ""; }',
			"private held = 1; get() { return this.held; }",
			"held; constructor() { this.held = 1; } get() { return this; }",
			"held?: number; get() { return this.held; }",
		].map(members => `class Box { ${members} }\nexport function shown(n: number) { return new Box(); }\n`),
	},
	// After an edit of the first, `y` stands where `x` stood, at its top or in a body, and the second may hand on that one.
	...Object.fromEntries(
		[
			["at the top", (pad, [x, y]) => `const padding = "${pad}";\nexport ${x}export ${y}`, name => name],
			["in a body", (pad, [x, y]) => `export const shown = () => { const padding = "${pad}"; ${x}${y}return { x, y }; };\n`, name => `shown().${name}`],
		].map(([where, first, gives]) => {
			const lines = ["const x: { v: number } = { v: 0 };\n", 'const y: { v: string } = { v: "" };\n'];
			const moved = lines[0].length + (where === "at the top" ? "export ".length : 0);
			return [
				`what moves in another file, ${where}`,
				{
					asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it.v ? 1 : 2;\n',
					texts: ["", "x".repeat(moved)].flatMap(pad =>
						["", "print(1); "].flatMap(before =>
							["x", "y"].map(name => [first(pad, lines), `import { ${where === "at the top" ? "x, y" : "shown"} } from "./shown";\nexport function passes() { ${before}return ${gives(name)}; }\n`]),
						),
					),
				},
			];
		}),
	),
	// A setter in a body, and what of it a spread keeps.
	"a setter that a spread copies": {
		passes,
		asks: 'import { passes } from "./passes_shown";\npasses().p = "";\n',
		texts: ["number", "number | string", "number | string | boolean"].flatMap(type =>
			["", "print(1); "].flatMap(before => [
				`export function shown(n: number) { ${before}return { ...({ p: 0 } as { get p(): number; set p(v: ${type}); }) }; }\n`,
				`export function shown(n: number) { ${before}return { p: 0 } as { get p(): number; set p(v: ${type}); }; }\n`,
			]),
		),
	},
	// One of several interfaces with one name comes to stand where another one stood.
	"what moves in another file, in an interface": {
		asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it.v ? 1 : 2;\n',
		texts: ["", "x".repeat("export interface I { x: { v: number } }\n".length)].flatMap(pad =>
			["", "print(1); "].flatMap(before =>
				["x", "y"].map(name => [
					`const padding = "${pad}";\nexport interface I { x: { v: number } }\nexport interface I { y: { v: string } }\nexport const shown: I = { x: { v: 0 }, y: { v: "" } };\n`,
					`import { shown } from "./shown";\nexport function passes() { ${before}return shown.${name}; }\n`,
				]),
			),
		),
	},
	// Which of the two is typed first tells which of them a circle leaves without a type.
	"two that call each other": {
		passes,
		asks,
		texts: [false, true].flatMap(isFirst =>
			["return n;", "return other(n - 1);", 'return n > 1 ? other(n - 1) : "";', "if (n > 1) other(n - 1); return n;", "const it = other(n); return it;"].flatMap(body =>
				["return shown(n - 1);", "shown(n - 1); return n;", 'return n > 1 ? shown(n - 1) : "";'].map(last => {
					const shown = `export function shown(n: number) { ${body} }\n`;
					const other = `function other(n: number) { ${last} }\n`;
					return isFirst ? other + shown : shown + other;
				}),
			),
		),
	},
	// What the first hands on comes from the second, and the third sees it through that one again.
	"a circle": {
		asks,
		texts: ["return n;", 'return "";', "const it = n; return it;"].flatMap(other =>
			["return other(n);", "return [other(n)];", "const it = other(n); return it;", 'return "";'].map(body => [
				`import { other } from "./passes_shown";\nexport function shown(n: number) { ${body} }\n`,
				`import { shown } from "./shown";\nexport const other = (n: number) => { ${other} };\nexport const passes = () => shown(1);\n`,
			]),
		),
	},
};

// What nothing names changes what is known of what the first file shows, or does not, wherever it stands.
/** By what is shown: what has a part in its type, and what has none. */
const EFFECTS = {
	"box.v": ["true", "delete box.v", "(true || delete box.v)", "(box.v = undefined)"],
	y: ["true", '(y = "")', "(y = 2)", "y++", '([y] = [""])', '({ v: y } = { v: "" })', '((): number => { y = ""; return 1; })()', "delete box.v"],
	"list[0]": ["true", 'list.push("")', 'list.unshift("")', "list.push(2)", '(y = "")'],
	z: ["true", "(isText(z), 1)", "isText(z)", "(z, 1)"],
};
const PLACES = [
	it => `const ignored = ${it};`,
	it => `const ignored = [1, ${it}];`,
	it => `const ignored = { [\`\${${it}}\`]: 1 };`,
	it => `const { a = ${it} } = {} as { a?: unknown };`,
	it => `class Own { static a = ${it}; }`,
	it => `class Own { static { print(${it}); } }`,
	it => `const own = (): unknown => ${it};`,
	it => `function own(): void { print(${it}); }`,
];
const effects = Object.entries(EFFECTS).map(([value, all]) => ({
	title: `an effect in what nobody uses, before ${value}`,
	passes: hands,
	asks,
	texts: ["", ...PLACES.flatMap(place => all.map(place))].map(
		line =>
			`declare const z: string | number;\nfunction isText(x: unknown): asserts x is string {}\nconst box: { v?: number } = { v: 0 };\nlet y: string | number = 1;\nconst list = [];\nlist.push(1);\n${line}\nexport const shown = ${value};\n`,
	),
}));

// A body assigns a variable of its own, or the one around it that has the same name.
const DECLARED = ["", "let x = 0;", "let [x] = [0];", "{ let x = 0; print(x); }", "for (let x of [1]) print(x);", "const own = (x: number): void => print(x); own(1);", "const own = (z: number): void => { let x = z; print(x); }; own(1);"];
const WRITTEN = ["x = 1;", "[x] = [1];", "({ x } = { x: 1 });", "for (x of [1]) print(1);", "x += 1;", "print(x);"];
const names = [true, false].flatMap(isWritten => [
	body => `export function set(): void { ${body} }`,
	body => `function set(): void { ${body} }`,
	body => `export class Box { set(): void { ${body} } }`,
	body => `export const box = { set: (): void => { ${body} } };`,
	body => `export function set(x: number): void { const own = (): void => { ${body} }; own(); }`,
].map((from, n) => ({
	title: `a name inside and outside, way ${n}${isWritten ? "" : ", without a type"}`,
	passes: hands,
	asks: `${asks}export const known: number = it;\n`,
	texts: DECLARED.flatMap(own => WRITTEN.flatMap(write => [`${own} ${write}`, `{ ${own} ${write} }`, `{ ${own} } ${write}`])).map(
		body => `let x = 1 as number | undefined;\nconst ok = x !== undefined;\nconst y = ok ? x : 0;\nexport const shown = y;\n${isWritten ? from(body) : untyped(from(body))}\n`,
	),
})));

// Another function assigns something with the name of the variable all the time, and hides from who goes by names that this one is assigned.
const MASKS = [
	["function mask(x: number): void {", "x = 1; }"],
	["function mask(): void { let x = 0;", "x = 1; }"],
	["function mask(): void { let { x } = { x: 0 };", "x = 1; }"],
	["function mask(): void { for (let x of [1]) {", "x = 1; } }"],
	["function mask(): void { try { print(0); } catch (x) {", "x = 1; } }"],
	["function mask(): void { const own = (x: number): void => {", "x = 1; }; own(1); }"],
];
const SETS = ["", "print(x);", "x = 1;", "[x] = [1];", "for (x of [1]) print(1);", "let x = 0; x = 1;"];
const masked = [true, false].flatMap(isWritten => [
	["let x = 1 as number | undefined;\nconst ok = x !== undefined;\nconst y = ok ? x : 0;", "export const known: number = it;\n"],
	['let x = "" as string | number;\nconst ok = typeIs(x, "string");\nset();\nconst y = ok ? x : "";', ""],
].flatMap(([tests, known], n) =>
	MASKS.map(([start, end], m) => ({
		title: `a name that another function assigns, way ${n}.${m}${isWritten ? "" : ", without a type"}`,
		passes: hands,
		asks: `${asks}${known}`,
		texts: [`${start} ${end}`, `${start} ${end.replace("x = 1;", "print(x);")}`].flatMap(mask =>
			SETS.flatMap(body => [`export function set(): void { ${body} }\nexport ${mask}`, `export ${mask}\nexport function set(): void { ${body} }`, `export function set(): void { own(); }\nfunction own(): void { ${body} }\n${mask}`]).map(
				all => `${tests}\nexport const shown = y;\n${isWritten ? all : untyped(all)}\n`,
			),
		),
	})),
));

// What a body gives tells more of a variable with a written type, and only what is made of that one shows it: no function gives it on.
const between = [
	["what a variable begins with", "const x: number | string | boolean = own();\nconst y = x;"],
	["what a list begins with", "const x: number | string | boolean = [0].map(own)[0];\nconst y = x;"],
	["a guard with a type from a body", "declare function is<T>(x: unknown, it: () => T): x is T;\ndeclare const x: number | string | boolean;\nconst ok = is(x, own);\nconst y = ok ? x : undefined;"],
	["the type of a value", "const x = own();\ndeclare const y: typeof x;"],
	["a value in a namespace", "namespace N { export const x = own(); }\nconst y = N.x;"],
	["a class it extends", "declare function base<T>(it: T): new () => { it: T };\nclass Box extends base(own()) {}\nconst y = new Box().it;"],
	["what a function returns that is written", "const y = ((): ReturnType<typeof own> => own())();"],
].map(([title, line]) => ({
	title: `between two statements, ${title}`,
	passes: hands,
	asks,
	texts: ["return 1;", "return 0;", 'return "";', "return true;"].flatMap(body =>
		["", "print(1); "].flatMap(before => {
			const block = `{ ${before}${body} }`;
			const within = line.replace(/\bown\(\)/, `(() => ${block})()`).replace(/(?<!typeof )\bown\b/, `() => ${block}`);
			const all = [`function own() ${block}\n${line}`, `const own = () => ${block};\n${line}`, ...(/\bown\b/.test(within) ? [] : [within])];
			return all.map(one => `${one}\nexport const shown = y;\n`);
		}),
	),
}));

// What a file takes of Bloodmoon's own library is written beside the runtime library, also when nothing made that file anew.
const library = {
	title: "what a file takes from the library",
	library: true,
	texts: ["return n;", "print(1); return n;", "print(2); return n;", "const it = n; return it;", 'return "";'].flatMap(body =>
		["", "dice.integer(1, 6);\n", "dice.shuffle([1, 2]);\n"].flatMap(line =>
			[passes, `import { stream } from "bloodmoon/maths/random";\n${passes}export const drawn = stream(1).integer(1, 2);\n`].map(second => [
				`export function shown(n: number) { ${body} }\n`,
				second,
				`import { stream } from "bloodmoon/maths/random";\n${asks}export const dice = stream(asked);\n${line}`,
			]),
		),
	),
};

// What the type of a method hangs on is asked of its declaration too, and which of two unions of such methods come first tells it.
const LAST =
	"type All<U> = (U extends unknown ? (x: U) => void : never) extends (x: infer I) => void ? I : never;\ntype Last<U> = All<U extends unknown ? () => U : never> extends () => infer L ? L : never;\n";
const makers = [
	["an arrow", "shown", it => `export const shown = <T, U>() ${it}`],
	["an arrow that another one returns", "shown()", it => `export const shown = () => <T, U>() ${it}`],
	["an arrow of an object", "shown.of", it => `export const shown = { of: <T, U>() ${it} };`],
	["a field that is an arrow", "new shown().of", it => `export class shown { of = <T, U>() ${it}; }`],
].map(([title, made, from]) => ({
	title: `a method that ${title} makes`,
	passes: "export {};\n",
	asks: `import { shown } from "./shown";\n${LAST}const b = ${made}<boolean, string>();\nconst a = ${made}<string, number>();\nconst it = undefined! as ReturnType<Last<typeof a.m | typeof b.m>>;\nexport const asked = it ? 1 : 2;\n`,
	texts: ["=> ({ m(v: U): U { return v; } })", "=> { return ({ m(v: U): U { return v; } }); }", "=> { return { m(v: U): U { return v; } }; }", "=> { print(1); return ({ m(v: U): U { return v; } }); }", "=> ({ m(v: U) { return v; } })", "=> { return ({ m(v: U) { return v; } }); }"].map(
		it => `${from(it)}\n`,
	),
}));

// A type that is written out names one of the body around it.
const inner = [
	["what an arrow returns", "return <T>(): Drop<H<T>> => 1;", "shown()<true>()"],
	["what a method returns", "return { m<T>(): Drop<H<T>> { return 1; } };", "shown().m<true>()"],
].map(([title, body, asked]) => ({
	title: `a type of the body in ${title}`,
	passes: "export {};\n",
	asks: `import { shown } from "./shown";\nexport const asked = ${asked} ? 1 : 2;\n`,
	texts: ["number", "T extends true ? LuaTuple<[number]> : number", "T extends true ? string : number", "LuaTuple<[number]>"].flatMap(type =>
		["", "print(1); "].map(before => `type Drop<X> = number;\nexport function shown() { type H<T> = ${type}; ${before}${body} }\n`),
	),
}));

// The first try takes the file for one that shows the same, and sees what this one shows by a test that another file's function ends.
const again = [
	{
		title: "a face of a try that was given up",
		passes: "export {};\ndeclare global {\n\tlet level: number | string;\n}\n",
		asks: 'import { shown } from "./shown";\nexport function reset() { shown(() => { level = 0; }); }\nexport const asked: ReturnType<typeof shown> = 1;\n',
		texts: ["it", '""', "0"].flatMap(gives =>
			[0, 1, 2].map(n => `export function shown(change: () => void) {\n\tconst ok = typeIs(level, "string");\n\tchange();\n\tconst it = ok ? level : "";\n\tprint(${n});\n\treturn ${gives};\n}\n`),
		),
	},
];

// A function assigns a variable that another file has for all of them. In the second kind it hands that to a function of this other file,
// which is made anew alone.
const FOR_ALL = "declare global {\n\tlet level: number | string;\n}\n";
const forAll = ["", ": void"].flatMap(type => [
	{
		title: `a variable for all files, assigned in one${type}`,
		passes: `${FOR_ALL}export {};\n`,
		asks: 'import { shown } from "./shown";\nconst ok = typeIs(level, "string");\nshown();\nconst it = ok ? level : "";\nexport const asked = it ? 1 : 2;\n',
		texts: ["", "print(level);", "level = 0;", 'level = "";', "[level] = [0];", "for (level of [0]) print(1);"].map(body => `export function shown()${type} { ${body} }\n`),
	},
	{
		title: `a variable for all files, assigned by what another gets${type}`,
		asks: "",
		texts: ["print(level);", "level = 0;"].flatMap(body =>
			[0, 1, 2].map(n => [
				`import { passes } from "./passes_shown";\nexport function shown()${type} { passes(() => { ${body} }); }\n`,
				`${FOR_ALL}export function passes(change: () => void)${type} {\n\tconst ok = typeIs(level, "string");\n\tchange();\n\tconst it = ok ? level : "";\n\tif (it) print(${n});\n}\n`,
			]),
		),
	},
]);

// A body stands wherever one can, gives one type or another, and the third file asks whether what comes of it holds.
const HELPERS =
	"declare function give<T>(it: () => T): T;\ndeclare function keep<T>(it: T): T;\ndeclare function base<T>(it: () => T): new () => { m(): T };\ndeclare function curried<S>(): <T>(it: () => T) => { m: T; of: S };\ndeclare function calls(it: () => unknown): number;\n";
const HOLDERS = [
	["export default function () { BODY }", "shown()"],
	["export default function shown() { BODY }", "shown()"],
	["export function shown() { BODY }", "shown()"],
	["export const shown = () => { BODY };", "shown()"],
	["export const shown = function () { BODY };", "shown()"],
	["export const shown = <T>(it: T) => { BODY };", "shown(1)"],
	["export function shown() { return () => { BODY }; }", "shown()()"],
	["function own() { BODY }\nexport { own as shown };", "shown()"],
	["function own() { BODY }\nexport const shown = own();", "shown"],
	["function own() { BODY }\nexport type Given = ReturnType<typeof own>;\nexport const shown = undefined! as { it: Given };", "shown.it"],
	["export const { shown } = { shown: () => { BODY } };", "shown()"],
	["export const [, shown] = [1, () => { BODY }] as const;", "shown()"],
	["export const shown = { m() { BODY } };", "shown.m()"],
	["export const shown = { of: [{ m: () => { BODY } }] };", "shown.of[0].m()"],
	["export const shown = { m: give(() => { BODY }) };", "shown.m"],
	["export const shown = give(() => { BODY });", "shown"],
	["export const shown = give(() => () => { BODY })();", "shown"],
	["export const shown = calls(() => { BODY });", "shown"],
	["export const shown = curried<string>()(() => { BODY });", "shown.m"],
	["export const shown: () => unknown = () => { BODY };", "shown()"],
	["export const shown = (() => { BODY }) as () => 0 | \"\";", "shown()"],
	["export const shown = (() => { BODY }) satisfies () => unknown;", "shown()"],
	["export const shown = os.clock() > 1 ? () => { BODY } : () => 1;", "shown()"],
	["export class shown { m() { BODY } }", "new shown().m()"],
	["export class shown { static m() { BODY } }", "shown.m()"],
	["export class shown { m = () => { BODY }; }", "new shown().m()"],
	["export class shown { m = give(() => { BODY }); }", "new shown().m"],
	["export class shown { private m() { BODY } of() { return this.m(); } }", "new shown().of()"],
	["export class shown extends base(() => { BODY }) {}", "new shown().m()"],
	["class Own { m() { BODY } }\nexport class shown extends Own {}", "new shown().m()"],
	["class Own { m() { BODY } }\nexport const shown = new Own();", "shown.m()"],
	["class Own<T> { m() { BODY } of?: T; }\nexport const shown = new Own<string>();", "shown.m()"],
	["export default class { m() { BODY } }", "new shown().m()"],
	["export const shown = class { m() { BODY } };", "new shown().m()"],
	["export const shown = class { static m() { BODY } };", "shown.m()"],
	["export const shown = class extends base(() => { BODY }) {};", "new shown().m()"],
	["export const shown = keep(class { m() { BODY } });", "new shown().m()"],
	["export const shown = new (class { m() { BODY } })();", "shown.m()"],
	["export const shown = new (class { m() { BODY } })().m();", "shown"],
	["export const shown = give(() => class { m() { BODY } });", "new shown().m()"],
	["export const shown = keep({ m: keep(() => { BODY }) });", "shown.m()"],
	["export namespace shown { export function m() { BODY } }", "shown.m()"],
	["export function shown(n: string): string;\nexport function shown(n: number): number;\nexport function shown(n: unknown): never { return n as never; }\nexport const own = () => { BODY };", "shown(1)"],
];
const TYPED = ["return 0;", "return 1;", "print(1); return 0;", 'return "";', 'print(1); return "";', "return undefined as number | undefined;", 'return undefined! as "" | 0;', "return {};", "const own = 0; return own;"];
const places = HOLDERS.map(([holder, asked]) => ({
	title: `another type of ${holder.replaceAll("\n", " ")}`,
	passes: "export {};\n",
	asks: `import ${/^export default/m.test(holder) ? "shown" : "{ shown }"} from "./shown";\nexport const asked = ${asked} ? 1 : 2;\n`,
	texts: TYPED.map(body => `${HELPERS}${holder.replace("BODY", () => body)}\n`),
}));

// A body hands something on, and another file asks more of it than its type: which object declares a property, whether it was
// typed under a type, and what is added to a function.
const asked = [
	{
		title: "which object declares a property",
		passes: "export {};\n",
		asks: 'import { shown } from "./shown";\nconst x = shown();\nconst { a, ...y } = x;\ntype Chain<T, U, V> = { [K in keyof T as "v"]: U extends object ? Chain<U, V, undefined> : number };\ninterface Endless<T> { v: Endless<T[]> }\ndeclare const chain: Chain<typeof x, typeof y, typeof y>;\ndeclare function pick(x: Endless<string>): string;\ndeclare function pick(x: unknown): number;\nconst result = pick(chain);\nexport const known = result ? 1 : 2;\n',
		texts: ["{ a: 1, b: 2 }", "{ a: 0, b: 2 }", "{ a: 0, ...{ b: 2 } }", "{ a: 1, ...{ b: 2 } }", "{ a: 0 }, b: 2"].map(all => `export function shown() { return { ...${all} }; }\n`),
	},
	{
		title: "a type that a body holds its object against",
		passes: "export {};\n",
		asks: 'import { shown } from "./shown";\nconst x: { run: (n: number) => number } = shown();\nexport const known = x.run(1) ? 1 : 2;\n',
		texts: ["n + 1", "n"].flatMap(gives => [" satisfies { run(n: number): number }", ""].map(held => `export function shown() { const it = ({ run(n: number) { return ${gives}; } })${held}; return it; }\n`)),
	},
	{
		title: "a property that a body adds to a function",
		passes: "export {};\n",
		asks: 'import { shown } from "./shown";\nconst o = shown();\nif (!typeIs(o.x, "function")) print(o.x());\nexport const known = 1;\n',
		texts: ["print(0);", "print(1);", "h.x = undefined as never;"].map(body => `export function shown() {\n\tconst h = () => 0;\n\th.x = () => 1;\n\t${body}\n\treturn h;\n}\n`),
	},
];

// Private members that only other files read, one of them or both.
const MEMBERS = [
	["private p = 1;", 'held["p"]'],
	["private static s = 1;", 'Held["s"]'],
	["private get g() { return 1; }", 'held?.["g"]'],
	["private m() { return 1; }", 'held["m"]()'],
	["constructor(private q = 1) {}", "held[key]"],
];
const some = [[], [0], [1], [0, 1]];
const privates = MEMBERS.flatMap((one, n) => MEMBERS.slice(n + 1).map(other => [one, other])).flatMap(two =>
	[it => `export class Held { ${it} }\n`, it => `export const Held = class { ${it} };\n`].map((from, way) => {
		const reads = (which, more) => `import { Held } from "./shown";\n${more}const held = new Held();\nconst key = "q";\nexport const read = [key, held, ${which.map(n => two[n][1]).join(", ")}];\n`;
		return {
			title: `private members, ${two.map(([it]) => it).join(" ")}${way === 0 ? "" : " of an expression"}`,
			needs: true,
			texts: [1, 2].flatMap(n =>
				some.flatMap(first => some.map(second => [from(`${two.map(([it]) => it).join(" ")} own(): void { print(${n}); }`), reads(first, ""), reads(second, 'import {} from "./passes_shown";\n')])),
			),
		};
	}),
);

const filesOf = kind => ({
	title: kind.title,
	needs: kind.needs === true,
	library: kind.library === true,
	texts: kind.texts.map(text => {
		const [first, second, third] = typeof text === "string" ? [text, kind.passes] : text;
		return new Map([
			[SHOWN, first],
			[PASSES, second],
			[ASKS, third ?? kind.asks],
		]);
	}),
});
/** The kinds, by family. One with several kinds comes up to four times as often. */
const families = [...Object.entries(kinds).map(([title, kind]) => [{ title, ...kind }]), effects, names, masked, forAll, between, makers, inner, again, asked, [library], places, privates].map(all => all.map(filesOf));

/**
 * Another text of the kind that `all` has, or one of any kind: what it is, and its files. What private members hang on is asked
 * where the settings have `noUnusedLocals`, and then half of the time.
 */
export function another(all, pick, isNew) {
	const stands = text => [...text].every(([f, t]) => all.get(f) === t);
	const now = isNew ? undefined : families.flat().find(one => one.texts.some(stands));
	const isAsked = /"noUnusedLocals"\s*:\s*true/.test(all.get("tsconfig.json") ?? "");
	const often = families.filter(one => !one[0].needs && (!one[0].library || all.has(LIBRARY))).flatMap(one => Array(Math.min(one.length, 4)).fill(one));
	const kind = now ?? pick(pick(isAsked ? often.concat(Array(often.length).fill(families.at(-1))) : often));
	const text = pick(kind.texts.filter(one => !stands(one)));
	const files = [...text].filter(([f, t]) => all.get(f) !== t);
	return [`${kind.title}: ${files.map(([f, t]) => `${f} is ${t}`).join("")}`, files];
}
