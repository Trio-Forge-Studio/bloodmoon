// Chains of three steps, and two operands around each operator: what comes before what.

const HEAD = "declare function use(...xs: unknown[]): any; declare const c: boolean; declare let n: number; declare let s: string; interface A { a: A; b?: A; (...p: unknown[]): A; m(...p: unknown[]): A; q?(...p: unknown[]): A; [k: number]: A; f: (...p: unknown[]) => A } declare let o: A; declare let q: A | undefined; declare function get(...p: unknown[]): A; declare const u: unknown; declare const xs: number[]; declare function pair(): LuaTuple<[number, number]>;";

const STARTS = ["o", "q", "get(n++)", "(c ? o : q)", "(q ?? o)", "o!"];
const STEPS = [".a", ".b", "[n]", "[n++]", ".m()", ".m(n++)", ".f(n)", "()", "?.a", "?.[n++]", "?.()", "?.(n++)", "?.m(n)", ".q?.(n)", "?.q?.(n++)", "?.f()", "!", ".b!", "[\"a\"]", "?.[\"m\"](n)"];
const PLACES = { "const": "const r = $; use(r);", "statement": "$;", "argument": "use(n, $, n++);", "tested": "if ($) use(1);", "?? after": "use($ ?? n++);", "assigned to": "($).a = o;", "added to": "($).a ??= o;", "deleted": "delete ($).b;", "returned": "use(() => $);", "assigned": "let r; r = $; use(r);" };

const NUMBERS = { "a name": "n", "a step": "n++", "a call": "(use() as number)", "a sum": "(n + 1)", "an element": "xs[n]", "a conditional": "(c ? n : 2)", "a number": "2", "an assignment": "(n = 3)", "one of several values": "pair()[0]", "a size": "xs.size()", "a value or": "((u as number | undefined) ?? n++)" };
const TEXTS = { "text": "s", "text itself": "\"a\"", "a template": "`a${n++}`", "text added to": "(s += \"b\")", "text or a number": "(use() as string | number)" };
const OPERATORS = ["+", "-", "*", "/", "%", "**", "&", "|", "^", "<<", ">>", ">>>", "<", ">", "<=", ">=", "===", "!==", "&&", "||", "??", ","];
const WHERE = { "const": "const r = $; use(r);", "argument": "use(n, $, n++);", "statement": "$;", "tested": "if ($) use(1);", "not": "use(!($));", "minus": "use(-($ as number));", "in a sum": "use(1 + ($ as number) * 2);", "a sum after": "use(n - ($ as number));", "in a template": "use(`${$}b`);", "in a class": "class C { z = $; static y = $; } use(C);" };
const UNARY = ["-X", "+X", "~X", "!X", "!!X", "typeof X", "void X", "- -X", "-(-X)", "~~X", "(-X) ** 2", "!(X && c)", "!(X === 1)", "!(X < 1)", "X as unknown", "X!"];
const LITERALS = ["1_000", "0x1F", "0b101", "0o17", "1e3", "1E-7", ".5", "5.", "0.1", "1e21", "9007199254740993", "0", "-0", "1e400", "\"a\\nb\"", "'it\\'s'", "\"\\u0041\\x41\\0\"", "\"\\u{1F600}\"", "`a\nb`", "`\\``", "\"\\\\\"", "\"a\\\nb\"", "`${1}`", "`${\"a\"}${n}`", "`${`${n++}`}`", "\"\"", "``", "'\"'", "\"\\t\\r\\v\\b\\f\"", "\"é\"", "\"]]\"", "\"--[[\"", "true", "undefined", "1n", "/a/"];

export function* cases() {
	const put = (text, value) => text.replaceAll(/\$(?!\{)/g, () => value);
	for (const start of STARTS) for (const one of STEPS) for (const two of ["", ...STEPS]) for (const three of two === "" ? [""] : ["", ...STEPS]) {
		const chain = `${start}${one}${two}${three}`;
		for (const [where, place] of Object.entries(PLACES)) {
			// The longest only in two places.
			if (three !== "" && !(where === "const" || (where === "statement" && ["o", "q"].includes(start)))) continue;
			yield [`chain ${chain}; ${where}`, `${HEAD}\n${put(place, chain)} export {};`];
		}
		if (two !== "" && three === "") yield [`chain (${start}${one})${two}`, `${HEAD}\nconst r = (${start}${one})${two}; use(r); export {};`];
	}
	const all = Object.entries({ ...NUMBERS, ...TEXTS });
	for (const op of OPERATORS) for (const [a, x] of all) for (const [b, y] of all) {
		if ((a in TEXTS || b in TEXTS) && !["+", "<", "===", "!==", "&&", "||", "??", ","].includes(op)) continue;
		for (const [where, place] of Object.entries(WHERE)) yield [`${a} ${op} ${b}; ${where}`, `${HEAD}\n${put(place, `(${x} ${op} ${y})`)} export {};`];
	}
	for (const one of OPERATORS) for (const two of OPERATORS) for (const text of [`n ${one} n++ ${two} xs[n]`, `n ${one} (n++ ${two} xs[n])`]) yield [text, `${HEAD}\nconst r = (${text}); use(r); export {};`];
	for (const unary of UNARY) for (const [a, x] of all) for (const [where, place] of Object.entries(WHERE)) yield [`${unary} of ${a}; ${where}`, `${HEAD}\n${put(place, `(${unary.replaceAll("X", () => x)})`)} export {};`];
	const more = { "the name of a property": "use({ [$ as never]: 1 });", "the name of an element": "use((o as any)[$ as never]);", "in an enum": "enum F { a = $ as never } use(F);", "case": "switch (u) { case $: use(1); }", "default": "export default $;" };
	for (const value of LITERALS) for (const [where, place] of Object.entries({ ...WHERE, ...more })) yield [`${value.replaceAll("\n", "⏎")}; ${where}`, `${HEAD}\n${put(place, value)} export {};`];
}
