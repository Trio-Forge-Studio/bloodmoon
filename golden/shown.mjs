// Edits for golden/rebuild.mjs that change what a file shows without a type written down: `src/shown.ts` gives something whose type
// comes from a body, `src/passes_shown.ts` hands it on, and the Luau of `src/asks_shown.ts` hangs on it, or an error there does.

export const SHOWN = "src/shown.ts";
const PASSES = "src/passes_shown.ts";
const ASKS = "src/asks_shown.ts";

const passes = 'import { shown } from "./shown";\nexport const passes = () => shown(1);\n';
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
	// What stands in a body of the first comes to stand where another did, and the second hands on either.
	"what another file declares": {
		asks: 'import { passes } from "./passes_shown";\nconst it = passes();\nexport const asked = it(1) ? 1 : 2;\n',
		texts: ["", "print(1); ", `/*${" ".repeat(24)}*/`].flatMap(before =>
			["f", "g"].map(name => [
				`export const shown = () => { ${before}const f = (x: number) => x; const g = (x: number) => x; return { f, g }; };\n`,
				`import { shown } from "./shown";\nexport const passes = () => { print(1); return shown().${name}; };\n`,
			]),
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

const sets = Object.entries(kinds).map(([title, kind]) => ({
	title,
	texts: kind.texts.map(text => {
		const [first, second] = typeof text === "string" ? [text, kind.passes] : text;
		return new Map([
			[SHOWN, first],
			[PASSES, second],
			[ASKS, kind.asks],
		]);
	}),
}));

/** Another text of the kind that `all` has, or one of any kind: what it is, and its files. */
export function another(all, pick, isNew) {
	const stands = text => [...text].every(([f, t]) => all.get(f) === t);
	const now = isNew ? undefined : sets.find(one => one.texts.some(stands));
	const kind = now ?? pick(sets);
	const text = pick(kind.texts.filter(one => !stands(one)));
	const files = [...text].filter(([f, t]) => all.get(f) !== t);
	return [`${kind.title}: ${files.map(([f, t]) => `${f} is ${t}`).join("")}`, files];
}
