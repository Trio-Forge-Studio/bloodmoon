// Every pattern, on everything it can take apart, everywhere a pattern may stand.

const HEAD = "declare function use(...xs: unknown[]): any; declare const c: boolean; declare let n: number; declare const k: string; interface O { a: number; b?: number; o: { a: number; xs: number[] }; xs: number[]; f(): void; \"a b\": number } declare const o: O; declare function get(): O; declare const xs: number[]; declare const ns: number[][]; declare const t2: [number, number[]]; declare const st: Set<number>; declare const m: Map<string, number>; declare const text: string; declare function gen(): Generator<number>; declare function pair(): LuaTuple<[number, number]>; declare function it(): IterableFunction<number>; declare function its(): IterableFunction<LuaTuple<[number, number]>>; declare const e: Enum.KeyCode; class S { static a = 1; a = 2; }";

/** Patterns that make names, and the names. The same with `T` for a target write to what is there. */
const OBJECTS = {
	"one": ["{ a }", "{ a: T }"], "renamed": ["{ a: p }", "{ a: T }"], "two": ["{ a, o: q }", "{ a: T, xs: U }"], "none": ["{}", "{}"], "with a default": ["{ b = 1 }", "{ b: T = 1 }"], "with a step as a default": ["{ b = n++ }", "{ b: T = n++ }"], "renamed with a default": ["{ b: p = 1 }", "{ b: T = 2 }"], "two with defaults": ["{ b = n++, a: q = n++ }", "{ b: T = n++, a: U = n++ }"], "by text": ["{ \"a b\": p }", "{ \"a b\": T }"], "by text that is a name": ["{ \"a\": p }", "{ \"a\": T }"], "computed": ["{ [\"a\"]: p }", "{ [\"a\"]: T }"], "computed with a step": ["{ [`${n++}` as \"a\"]: p }", "{ [`${n++}` as \"a\"]: T }"],
	"with a rest": ["{ a, ...r }", "{ a: T, ...U }"], "only a rest": ["{ ...r }", "{ ...U }"], "a rest after text": ["{ \"a b\": p, ...r }", "{ \"a b\": T, ...U }"], "a rest after a default": ["{ b = 1, ...r }", "{ b: T = 1, ...U }"], "nested": ["{ o: { a } }", "{ o: { a: T } }"], "nested with a default": ["{ o: { a } = { a: 1 } }", "{ o: { a: T } = { a: 1 } }"], "nested array": ["{ xs: [p, q] }", "{ xs: [T, U] }"], "nested array with a rest": ["{ xs: [p, ...r] }", "{ xs: [T, ...U] }"], "nested, empty": ["{ o: {} }", "{ o: {} }"], "nested twice": ["{ o: { xs: [p] }, a: q }", "{ o: { xs: [T] }, a: U }"],
};
const ARRAYS = {
	"one": ["[p]", "[T]"], "two": ["[p, q]", "[T, U]"], "none": ["[]", "[]"], "a hole first": ["[, p]", "[, T]"], "a hole between": ["[p, , q]", "[T, , U]"], "only holes": ["[, ,]", "[, ,]"], "a hole last": ["[p, ,]", "[T, ,]"], "with a default": ["[p = 1]", "[T = 1]"], "with a step as a default": ["[p = n++, q = n++]", "[T = n++, U = n++]"], "a default after a hole": ["[, p = 1]", "[, T = 1]"], "with a rest": ["[p, ...r]", "[T, ...U]"], "only a rest": ["[...r]", "[...U]"], "a rest after a hole": ["[, ...r]", "[, ...U]"], "a rest that is a pattern": ["[p, ...[q]]", "[T, ...[U]]"],
};
const NESTED = { "nested": ["[[p]]", "[[T]]"], "nested twice": ["[[p], [q]]", "[[T], [U]]"], "nested with a default": ["[[p] = [1]]", "[[T] = [1]]"], "nested with a rest": ["[[p, ...r]]", "[[T, ...U]]"], "nested after a hole": ["[, [p]]", "[, [T]]"] };
const FROM_OBJECT = { "a name": "o", "a call": "get()", "a literal": "{ a: n++, xs, o: { a: 1, xs }, f() {}, \"a b\": 1 } as O", "a property": "o.o as O", "a conditional": "c ? o : get()", "an element": "[o][n]", "a value or": "(undefined as O | undefined) ?? get()", "with !": "(o as O | undefined)!", "a name in a step": "(n++, o)", "any": "use()" };
const FROM_ARRAY = { "an array": "xs", "a call": "use() as number[]", "a literal": "[1, n++, 3]", "a literal with a spread": "[...xs, n++]", "an empty literal": "[] as number[]", "a tuple": "t2", "a Set": "st", "text": "text", "a generator": "gen()", "a function that iterates": "it()", "several values": "pair()", "several values kept": "$tuple(1, 2)", "a conditional": "c ? xs : [1]", "a conditional of several values": "c ? pair() : $tuple(1, 2)", "a Map's entry": "[...m][0]", "new Set": "new Set([1, 2])", "any": "use()", "filter": "xs.filter(x => x > 1)", "several values as an array": "[...pair()]" };
const FROM_NESTED = { "an array": "ns", "a literal": "[[1, 2], [n++]]", "a Map": "new Map([[[1], [2]]])", "several values": "$tuple([1], [2])" };

/** `P` is the pattern, `V` the value, `I` an iterable of the value; then the names are used. */
const MAKES = {
	"const": "const P = V;", "let": "let P = V;", "export const": "export const P = V;", "export let": "export let P = V;", "const with others": "const y1 = n++, P = V, y2 = n++; use(y1, y2);", "const in a function": "function g() { const P = V; use(NAMES); } use(g);", "const in a namespace": "namespace N { export const P = V; } use(N);", "let in a namespace": "namespace N { export let P = V; use(NAMES); } use(N);", "const, used in a closure": "const P = V; use(() => [NAMES]);", "let, written to": "let P = V; use(() => { [NAMES] = [NAMES]; });",
	"parameter": "function g(P: typeof value) { use(NAMES); } const value = V; use(g(value));", "parameter with a default": "function g(P = V) { use(NAMES); } use(g);", "parameter of an arrow": "const g = (P = V) => [NAMES]; use(g);", "parameter of a method": "class C { g(P = V) { use(NAMES); } } use(C);", "parameter of a constructor": "class C { constructor(P = V) { use(NAMES); } } use(C);", "parameter after a rest name": "function g(z: number, P = V) { use(z, NAMES); } use(g);", "parameter of a callback": "[V].forEach((P) => use(NAMES));", "parameter of a map": "use([V].map((P, i) => [i, NAMES]));",
	"for of": "for (const P of [V]) { use(NAMES); }", "for of, let": "for (let P of [V]) { use(NAMES, () => [NAMES]); }", "for of a Set": "for (const P of new Set([V])) { use(NAMES); }", "for of a generator": "function* gg() { yield V; } for (const P of gg()) { use(NAMES); }", "for of without a body": "for (const P of [V]);", "for": "for (let P = V; n < 9; n++) { use(NAMES); }", "for, in a closure": "for (let P = V; n < 9; n++) { use(() => [NAMES]); }", "in a case": "switch (n) { case 1: const P = V; use(NAMES); }", "in a case, block": "switch (n) { case 1: { const P = V; use(NAMES); } }", "in a static block": "class C { static { const P = V; use(NAMES); } } use(C);", "in an if": "if (c) { const P = V; use(NAMES); }",
};
/** `P` writes to what is there. */
const WRITES = {
	"statement": "(P = V);", "statement, after a step": "n++; (P = V); use(1);", "value": "use(P = V);", "const": "const w = (P = V); use(w);", "after another value": "use(n, (P = V));", "return": "use(() => { return (P = V); });", "arrow": "use(() => (P = V));", "comma": "use(1), (P = V), use(2);", "in a condition": "if (P = V) use(1);", "after &&": "c && (P = V);", "conditional": "c ? (P = V) : use(1);", "for of": "for (P of [V]) { use(1); }", "for": "for ((P = V); c; ) { use(1); }", "the step of a for": "for (; c; (P = V)) { use(1); }", "void": "void (P = V);", "chained": "const w = (P = (use() as any) = V); use(w);".replace("(use() as any)", "(o as any).z"),
};
const TARGETS = {
	"variables": ["let v1: any, v2: any;", "v1", "v2"], "exported variables": ["export let v1: any; export let v2: any;", "v1", "v2"], "properties": ["declare const y: any;", "y.a", "y.b"], "elements": ["declare const y: any[];", "y[0]", "y[n]"], "elements by a step": ["declare const y: any[];", "y[n++]", "y[n++]"], "properties of calls": ["", "use().a", "use().b"], "with a type": ["let v1: any, v2: any;", "(v1 as any)", "v2!"], "variables that swap": ["let v1: any = 1, v2: any = 2;", "v1", "v2"], "the value itself": ["let v1: any = xs, v2: any;", "v1", "v2"],
};

const namesOf = pattern => {
	const plain = pattern.replaceAll(/`[^`]*` as "a"|"[^"]*"|n\+\+|\{ a: 1 \}/g, "0");
	return [...plain.matchAll(/(?:^|[[{,(]|\.\.\.|:) ?(a|b|p|q|r)(?= ?[\]},=]|$)/g)].map(m => m[1]).filter((x, i, all) => all.indexOf(x) === i);
};

export function* cases() {
	for (const [kind, patterns, values] of [["object", OBJECTS, FROM_OBJECT], ["array", ARRAYS, FROM_ARRAY], ["nested array", NESTED, FROM_NESTED]]) {
		for (const [name, [makes, writes]] of Object.entries(patterns)) for (const [from, value] of Object.entries(values)) {
			const names = namesOf(makes);
			for (const [where, place] of Object.entries(MAKES)) {
				const first = Object.keys(values)[0] === from || ["several values", "a literal", "a Set", "a generator"].includes(from);
				if (!first && !["const", "export let", "parameter with a default", "for of", "const in a namespace"].includes(where)) continue;
				const text = place.replaceAll(/\bNAMES\b|\bP\b|\bV\b/g, m => (m === "P" ? makes : m === "V" ? value : names.length > 0 ? names.join(", ") : "0"));
				const uses = /^(export )?(const|let) P = V;$|others/.test(place) ? ` use(${names.join(", ")});` : "";
				yield [`${kind} ${name}; ${from}; ${where}`, `${HEAD}\n${text}${uses} export {};`];
			}
			for (const [where, place] of Object.entries(WRITES)) for (const [target, [before, t, u]] of Object.entries(TARGETS)) {
				const few = [["statement", "const", "for of"].includes(where), ["variables", "elements by a step"].includes(target), Object.keys(values).slice(0, 3).includes(from) || from === "several values"];
				if (few.filter(x => x).length < 2) continue;
				const pattern = writes.replace("T", () => t).replace("U", () => u);
				yield [`${kind} ${name}; ${from}; written to ${target}, ${where}`, `${HEAD}\n${before} ${place.replaceAll(/\bP\b|\bV\b/g, m => (m === "P" ? pattern : value))} export {};`];
			}
		}
	}
	for (const [name, text] of Object.entries({
		"swap": "let a = 1, b = 2; [a, b] = [b, a]; use(a, b);", "swap of elements": "[xs[0], xs[1]] = [xs[1], xs[0]];", "swap, kept": "let a = 1, b = 2; use([a, b] = [b, a]);", "swap of three": "let a = 1, b = 2, d = 3; [a, b, d] = [d, a, b]; use(a, b, d);", "swap with steps": "let a = 1, b = 2; [a, b] = [n++, a]; use(a, b);", "more names than values": "let a: number, b: number | undefined; [a, b] = [1]; use(a, b);", "more values than names": "let a: number; [a] = [1, n++]; use(a);", "from a spread": "let a: number, b: number; [a, b] = [...xs]; use(a, b);",
		"const from a literal": "const [a, b] = [n++, n++]; use(a, b);", "const from a literal with a hole": "const [a, , b] = [n++, use(), n++]; use(a, b);", "a pattern of an enum": "const { Name, Value } = e; use(Name, Value);", "a pattern of a class": "const { a } = S; use(a);", "a pattern of an instance": "const { a } = new S(); use(a);", "a pattern of a method": "const { size } = xs; use(size);", "a pattern of a catch": "try { use(1); } catch ({ a }: any) { use(a); }",
	})) yield [name, `${HEAD}\n${text} export {};`];
}
