// Every form of a function against its parameters, its body and what it is.
// In a form, `A` is `async `, `S` is `*`, `P` the parameters, `R` the type it returns and `B` its body.

const HEAD = "declare function use(...xs: unknown[]): void; declare const c: boolean; declare let n: number; declare const xs: number[]; declare function pair(): LuaTuple<[number, string]>; interface T { t: number }";

/** Whether it can be a generator goes by an `S` in it, and a form with `E` takes an expression. */
const FORMS = {
	"statement": "A function S f(P)R {B} use(f);",
	"statement, used before": "use(f); A function S f(P)R {B}",
	"statement, exported": "export A function S f(P)R {B}",
	"statement, exported and used before": "use(f); export A function S f(P)R {B}",
	"statement, exported in a list": "A function S f(P)R {B} export { f, f as g };",
	"statement, exported in a list as default": "A function S f(P)R {B} export { f as default };",
	"statement, default": "export default A function S f(P)R {B}",
	"statement, default and used": "use(f); export default A function S f(P)R {B} use(f);",
	"statement, default without a name": "export default A function S (P)R {B}",
	"statement, in a function": "function g() { use(f); A function S f(P)R {B} return f; } use(g);",
	"statement, in a block": "{ A function S f(P)R {B} use(f); }",
	"statement, in an if": "if (c) { A function S f(P)R {B} use(f); }",
	"statement, in a loop": "for (let i = 0; i < 3; i++) { A function S f(P)R {B} use(f, i); }",
	"statement, in a case": "switch (n) { case 1: A function S f(P)R {B} use(f); break; case 2: use(1); }",
	"statement, in a case and used in another": "switch (n) { case 1: A function S f(P)R {B} use(f); break; case 2: use(f); }",
	"statement, in a try": "try { A function S f(P)R {B} use(f); } catch { use(1); }",
	"statement, in a namespace": "namespace N { A function S f(P)R {B} use(f); } use(N);",
	"statement, exported by a namespace": "namespace N { export A function S f(P)R {B} use(f); } use(N.f);",
	"statement, exported by a namespace and used before": "namespace N { use(f); export A function S f(P)R {B} } use(N.f);",
	"statement, exported by an exported namespace": "export namespace N { export A function S f(P)R {B} }",
	"statement, exported by a nested namespace": "namespace N.M { export A function S f(P)R {B} } use(N.M.f);",
	"statement, with a namespace of its name": "A function S f(P)R {B} namespace f { export const z = 1; } use(f);",
	"expression, const": "const f = A function S (P)R {B}; use(f);",
	"expression, let": "let f = A function S (P)R {B}; use(f); f = undefined!;",
	"expression, named": "const g = A function S f(P)R {B}; use(g);",
	"expression, named and used in itself": "const g = A function S f(P)R { use(f); B}; use(g);",
	"expression, exported const": "export const f = A function S (P)R {B};",
	"expression, exported let": "export let f = A function S (P)R {B}; f = undefined!;",
	"expression, const exported in a list": "const f = A function S (P)R {B}; export { f };",
	"expression, let exported in a list": "let f = A function S (P)R {B}; export { f }; f = undefined!;",
	"expression, default": "export default (A function S (P)R {B});",
	"expression, default and named": "export default (A function S f(P)R {B});",
	"expression, export =": "export = A function S (P)R {B};",
	"expression, exported by a namespace": "namespace N { export const f = A function S (P)R {B}; } use(N.f);",
	"expression, let exported by a namespace": "namespace N { export let f = A function S (P)R {B}; f = undefined!; } use(N.f);",
	"expression, argument": "use(A function S (P)R {B});",
	"expression, argument after another": "use(n++, A function S (P)R {B}, n++);",
	"expression, called at once": "(A function S (P)R {B});  use((A function S (P)R {B}));",
	"expression, returned": "function g() { return A function S (P)R {B}; } use(g);",
	"expression, assigned": "let f: unknown; f = A function S (P)R {B}; use(f);",
	"expression, assigned to a property": "const o: { f?: unknown } = {}; o.f = A function S (P)R {B}; use(o);",
	"expression, in an array": "use([A function S (P)R {B}]);",
	"expression, in a conditional": "use(c ? A function S (P)R {B} : undefined);",
	"expression, after ??": "declare const g: undefined | (() => void); use(g ?? (A function S (P)R {B}));",
	"expression, as a default": "function g(f: unknown = A function S (P)R {B}) { use(f); } use(g);",
	"expression, with a type": "use((A function S (P)R {B}) as unknown);",
	"expression, satisfies": "const f = (A function S (P)R {B}) satisfies unknown; use(f);",
	"expression, statement": "(A function S (P)R {B});",
	"arrow, const": "const f = A (P)R => {B}; use(f);",
	"arrow, let": "let f = A (P)R => {B}; use(f); f = undefined!;",
	"arrow, exported const": "export const f = A (P)R => {B};",
	"arrow, default": "export default A (P)R => {B};",
	"arrow, export =": "export = A (P)R => {B};",
	"arrow, argument": "use(A (P)R => {B});",
	"arrow, returned by an arrow": "const g = () => A (P)R => {B}; use(g);",
	"arrow, in a namespace": "namespace N { export const f = A (P)R => {B}; } use(N.f);",
	"arrow, in a method": "class C { m() { return A (P)R => {B}; } } use(C);",
	"arrow, statement": "(A (P)R => {B});",
	"arrow of an expression, const": "const f = A (P)R => E; use(f);",
	"arrow of an expression, exported const": "export const f = A (P)R => E;",
	"arrow of an expression, default": "export default A (P)R => E;",
	"arrow of an expression, argument": "use(A (P)R => E);",
	"arrow of an expression, in a field": "class C { f = A (P)R => E; } use(C);",
	"arrow of an expression in parentheses": "const f = A (P)R => (E); use(f);",
	"method": "class C { A S m(P)R {B} } use(C);",
	"method, exported class": "export class C { A S m(P)R {B} }",
	"method, default class without a name": "export default class { A S m(P)R {B} }",
	"method, of a class expression": "const C = class { A S m(P)R {B} }; use(C);",
	"method, of a named class expression": "const D = class C { A S m(P)R {B} }; use(D);",
	"method, of a class in a namespace": "namespace N { export class C { A S m(P)R {B} } } use(N.C);",
	"method, of a class with a base": "class D { z = 1; } class C extends D { A S m(P)R {B} } use(C);",
	"method, over one of the base": "class D { m(...p: any[]): any {} } class C extends D { override A S m(P)R {B} } use(C);",
	"method, private": "class C { private A S m(P)R {B} } use(C);",
	"method, by a string": "class C { A S \"a b\"(P)R {B} } use(C);",
	"method, by a string that is a name": "class C { A S \"m\"(P)R {B} } use(C);",
	"method, by a number": "class C { A S 1(P)R {B} } use(C);",
	"method, computed": "declare const k: unique symbol; class C { A S [k](P)R {B} } use(C);",
	"method, computed text": "class C { A S [\"m\"](P)R {B} } use(C);",
	"method, named as a keyword of Luau": "class C { A S end(P)R {B} } use(C);",
	"method, named toString": "class C { A S toString(P)R {B} } use(C);",
	"method, #private": "class C { A S #m(P)R {B} z() { use(this); } } use(C);",
	"method, static": "class C { static A S m(P)R {B} } use(C);",
	"method, static of a default class without a name": "export default class { static A S m(P)R {B} }",
	"method, static of a class expression": "const C = class { static A S m(P)R {B} }; use(C);",
	"method, static by a string": "class C { static A S \"a b\"(P)R {B} } use(C);",
	"method, static computed": "declare const k: unique symbol; class C { static A S [k](P)R {B} } use(C);",
	"method, decorated": "declare const d: any; class C { @d A S m(P)R {B} } use(C);",
	"method, static decorated": "declare const d: any; class C { @d static A S m(P)R {B} } use(C);",
	"method of an object": "const o = { A S m(P)R {B} }; use(o);",
	"method of an object, after a property": "const o = { a: n++, A S m(P)R {B}, z: n++ }; use(o);",
	"method of an object, after a spread": "declare const p: { a: number }; const o = { ...p, A S m(P)R {B} }; use(o);",
	"method of an object, before a spread": "declare const p: { a: number }; const o = { A S m(P)R {B}, ...p }; use(o);",
	"method of an object, by a string": "const o = { A S \"a b\"(P)R {B} }; use(o);",
	"method of an object, by a number": "const o = { A S 1(P)R {B} }; use(o);",
	"method of an object, computed": "const o = { A S [\"m\" + n](P)R {B} }; use(o);",
	"method of an object, computed with a step": "const o = { A S [n++](P)R {B} }; use(o);",
	"method of an object, named as a keyword of Luau": "const o = { A S end(P)R {B} }; use(o);",
	"method of an object, default": "export default { A S m(P)R {B} };",
	"method of an object, argument": "use({ A S m(P)R {B} });",
	"method of an object, with a type that has none": "const o: { m: (this: void, ...p: any[]) => any } = { A S m(P)R {B} }; use(o);",
	"property of an object": "const o = { m: A function S (P)R {B} }; use(o);",
	"property of an object, arrow": "const o = { m: A (P)R => {B} }; use(o);",
	"property of an object, with a type that has a method": "const o: { m(...p: any[]): any } = { m: A function S (this: any, P)R {B} }; use(o);",
	"property of an object, arrow with a type that has a method": "const o: { m(...p: any[]): any } = { m: A (P)R => {B} }; use(o);",
	"field": "class C { f = A function S (P)R {B}; } use(C);",
	"field, arrow": "class C { f = A (P)R => {B}; } use(C);",
	"field, static": "class C { static f = A function S (P)R {B}; } use(C);",
	"field, static arrow": "class C { static f = A (P)R => {B}; } use(C);",
	"field, by a string": "class C { \"a b\" = A (P)R => {B}; } use(C);",
	"field, static by a string": "class C { static \"a b\" = A (P)R => {B}; } use(C);",
	"field, #private arrow": "class C { #f = A (P)R => {B}; z() { use(this.#f); } } use(C);",
	"in a static block": "class C { static { A function S f(P)R {B} use(f); } } use(C);",
	"constructor": "class C { constructor(P) {B} } use(C);",
	"constructor, of a class expression": "const C = class { constructor(P) {B} }; use(C);",
	"constructor, default class without a name": "export default class { constructor(P) {B} }",
	"constructor, with fields": "class C { a = 1; b?: number; constructor(P) {B} } use(C);",
	"constructor, with a base": "class D { z = 1; } class C extends D { constructor(P) { super(); B} } use(C);",
	"constructor, with a base and fields": "class D { z = 1; } class C extends D { a = 1; constructor(P) { use(1); super(); B} } use(C);",
};

const PARAMS = {
	"no parameters": "", "one": "p: number", "two": "p: number, q: string", "optional": "p?: number", "default": "p = 1", "default with a step": "p = n++", "two defaults": "p = n++, q = p + 1", "default of undefined": "p: number | undefined = undefined",
	"object pattern": "{ t }: T", "object pattern with a name": "{ t: p }: T", "object pattern with a default": "{ t = 1 }: { t?: number }", "object pattern with a default for all": "{ t }: T = { t: 1 }", "object pattern with a rest": "{ t, ...o }: { t: number; u: string }", "empty object pattern": "{}: T",
	"array pattern": "[p, q]: number[]", "array pattern with a hole": "[, q]: number[]", "array pattern with a default": "[p = 1]: number[] = []", "array pattern with a rest": "[p, ...q]: number[]", "array pattern of a Set": "[p, q]: Set<number>", "empty array pattern": "[]: number[]", "nested pattern": "{ t: [p, { t }] }: { t: [number, T] }",
	"two patterns": "{ t }: T, [p]: number[]", "pattern after a default": "q = 1, { t }: T = { t: q }",
	"rest": "...p: number[]", "one and rest": "q: string, ...p: number[]", "rest of a pattern": "...[p, q]: number[]", "rest of a pattern of a tuple": "...[p, q]: [number, string?]", "rest of an object pattern": "...{ length }: number[]", "rest of a tuple": "...p: [number, string]", "rest of a tuple with a rest": "...p: [number, ...string[]]", "default and rest": "q = 1, ...p: number[]", "pattern and rest": "{ t }: T, ...p: number[]",
	"this": "this: T", "this and one": "this: T, p: number", "this and default": "this: T, p = 1", "this and rest": "this: T, ...p: number[]", "this: void": "this: void, p: number", "this: void and rest": "this: void, ...p: number[]",
	"named as a keyword of Luau": "end: number, nil = 1", "unused names": "_: number, _1: string", "a property": "readonly p: number", "a property with a default": "public p = 1, private q = p", "written to": "p: number, z = (p = 2)",
};
const BODIES = {
	"empty": "", "a statement": " use(n); ", "a value": " return n; ", "two returns": " if (c) return 1; return 2; ", "return of nothing": " if (c) return; use(1); ", "return of undefined": " return undefined; ", "a value with a step": " return n++; ",
	"a tuple": " return $tuple(1, \"a\"); ", "a tuple passed on": " return pair(); ", "a tuple in a conditional": " return c ? pair() : $tuple(2, \"b\"); ", "a tuple after ??": " return undefined! ?? pair(); ", "a tuple in parentheses": " return (pair()); ", "a tuple kept": " const t = pair(); return t; ", "a tuple in part": " return pair()[1]; ", "a tuple as a list": " return [...pair()]; ",
	"return of a call": " return use(1); ", "return in a loop": " for (const x of xs) { if (x > 1) return x; } return 0; ", "return in a try": " try { return 1; } catch (e) { return 2; } ", "return of a tuple in a try": " try { return pair(); } catch { return $tuple(1, \"a\"); } ", "return in a finally": " try { use(1); } finally { if (c) return 1; } return 2; ", "return of nothing in a try": " try { return; } catch { use(1); } ", "return in a loop in a try": " for (const x of xs) { try { if (x > 1) return x; continue; } finally { use(1); } } return 0; ",
	"return in a switch": " switch (n) { case 1: return 1; default: return 2; } ", "a function inside": " const g = () => n; return g; ", "code after a return": " return 1; use(2); ", "throw": " throw \"no\"; ", "a block": " { return 1; } ", "comments": "\n// before\nuse(1); // after\n// last\n",
	"arguments of the parameter": " return p; ", "a void type": [": void", " use(1); "], "a type": [": number", " return 1; "], "a tuple by type": [": LuaTuple<[number, string]>", " return [1, \"a\"] as unknown as LuaTuple<[number, string]>; "], "asserts": [": asserts p", " if (p === undefined) throw 1; "], "a predicate": [": p is number", " return typeIs(p, \"number\"); "],
};
const ASYNC = { "await": " return await pn; ", "await of nothing kept": " await pn; ", "await in a step": " use(n++, await pn); ", "await in a try": " try { return await pn; } catch { return 0; } ", "return of a promise": " return pn; ", "for of with await": " for (const x of xs) await Promise.delay(x); ", "await in a condition": " if (await pn) return 1; return 2; " };
const YIELDS = { "yield": " yield 1; ", "yield of nothing": " yield; ", "yield and return": " yield 1; return 2; ", "yield kept": " const v: unknown = yield 1; use(v); ", "yield *": " yield* xs; ", "yield * and return": " return yield* xs; ", "yield in a loop": " for (const x of xs) yield x; ", "yield in a try": " try { yield 1; } finally { use(1); } ", "yield of a tuple": " yield pair(); ", "return in a loop of yields": " while (true) { if (c) return 1; yield 2; } ", "return of a tuple in a generator": " return pair(); " };
const EXPRESSIONS = { "a name": "n", "a step": "n++", "nothing": "use(1)", "undefined": "undefined", "a tuple": "$tuple(1, \"a\")", "a tuple passed on": "pair()", "a tuple in a conditional": "c ? pair() : $tuple(2, \"b\")", "an object": "({ n })", "an assignment": "(n = 2)", "a comma": "(use(1), n)", "a push": "xs.push(1)", "a conditional": "c ? n++ : 0", "a void": "void use(1)", "a number compared": "n > 1 && c", "a value or": "n || 1", "a function": "() => n", "an array": "[n++, n]", "a call optional": "(undefined as undefined | (() => number))?.()", "a tuple cast": "pair() as unknown" };

const KINDS = { "": ["", ""], "async": ["async ", ""], "generator": ["", "*"], "async generator": ["async ", "*"] };

export function fill(form, [a, s], params, body, value = "n") {
	const [type, code] = Array.isArray(body) ? body : ["", body];
	// `this` comes first, and twice is once.
	let text = form.replaceAll("this: any, P", params.startsWith("this") ? "P" : params === "" ? "this: any" : "this: any, P");
	return text.replace(/\b(A) |\bS ?(?=[\w"[#(])|\(P\)|\bP\)|\)R\b|\bR\b|\{( use\(f\);)? ?B\}|super\(\); B\}|=> \(E\)|=> E\b/g, m => {
		if (m === "A ") return a;
		if (/^S/.test(m)) return s;
		if (m === "(P)") return `(${params})`;
		if (m === "P)") return `${params})`;
		if (m === ")R") return `)${type}`;
		if (m === "R") return type;
		if (m.endsWith("B}")) return `${m.slice(0, -2)}${code}}`;
		if (m === "=> (E)") return `=> (${value})`;
		return `=> ${value}`;
	});
}

export function* cases() {
	const head = `${HEAD} declare const pn: Promise<number>;`;
	for (const [name, form] of Object.entries(FORMS)) {
		const isBuilt = name.startsWith("constructor");
		const isArrow = /\)R =>/.test(form);
		const hasValue = /=> \(?E\b/.test(form);
		const put = (kind, params, body, value) => `${head}\n${fill(form, KINDS[kind], params, body, value)}`;
		for (const kind in KINDS) {
			if (kind.endsWith("generator") && (isArrow || !/\bS /.test(form))) continue;
			if (kind !== "" && isBuilt) continue;
			const about = kind === "" ? name : `${name}, ${kind}`;
			for (const [what, params] of Object.entries(PARAMS)) {
				if (kind === "async generator" && what !== "one") continue;
				if (what.startsWith("a property") !== false && !isBuilt) continue;
				if (what.startsWith("this") && isArrow) continue;
				yield [`${about}; ${what}`, put(kind, params, " use(n); ", "n")];
			}
			if (kind === "async generator") continue;
			if (hasValue) {
				for (const [what, value] of Object.entries(EXPRESSIONS)) yield [`${about}; of ${what}`, put(kind, "", "", value)];
				if (kind === "async") yield [`${about}; of await`, put(kind, "", "", "await pn")];
				continue;
			}
			for (const [what, body] of Object.entries(BODIES)) {
				if (isBuilt && /return|value|tuple|type|asserts|predicate|function inside/.test(`${what}`) && !/nothing/.test(what)) continue;
				if (kind !== "" && /type|asserts|predicate/.test(what)) continue;
				yield [`${about}; ${what}`, put(kind, "p: unknown", body)];
			}
			for (const [what, body] of Object.entries(kind === "async" ? ASYNC : kind === "generator" ? YIELDS : {})) yield [`${about}; ${what}`, put(kind, "", body)];
		}
		// A parameter that needs statements before what waits, and before a tuple.
		if (!hasValue && !isBuilt) for (const kind of ["", "async", "generator"]) {
			if (kind === "generator" && (isArrow || !/\bS /.test(form))) continue;
			yield [`${name}${kind && `, ${kind}`}; pattern, default and rest, with a tuple`, put(kind, "{ t }: T = { t: n++ }, ...[q, r]: number[]", " return $tuple(t, q, r); ")];
		}
	}
	// Overloads, declarations and what has no body.
	for (const [name, text] of Object.entries({
		"overloads, statement": "function f(p: number): number; function f(p: string): string; function f(p: unknown) { return p as never; } use(f);",
		"overloads, exported": "export function f(p: number): number; export function f(p: string): string; export function f(p: unknown) { return p as never; }",
		"overloads, exported and async": "export function f(p: number): Promise<number>; export function f(p: string): Promise<string>; export async function f(p: unknown) { return p as never; }",
		"overloads, default": "export default function f(p: number): number; export default function f(p: string): string; export default function f(p: unknown) { return p as never; }",
		"overloads, default without a name": "export default function (p: number): number; export default function (p: string): string; export default function (p: unknown) { return p as never; }",
		"overloads, in a namespace": "namespace N { export function f(p: number): number; export function f(p: string): string; export function f(p: unknown) { return p as never; } } use(N);",
		"overloads, method": "class C { m(p: number): number; m(p: string): string; m(p: unknown) { return p as never; } } use(C);",
		"overloads, static method": "class C { static m(p: number): number; static m(p: string): string; static m(p: unknown) { return p as never; } } use(C);",
		"overloads, generator method": "class C { m(p: number): Generator<number>; m(p: string): Generator<string>; *m(p: unknown): Generator<any> { yield p; } } use(C);",
		"overloads, constructor": "class C { constructor(p: number); constructor(p: string); constructor(p: unknown) { use(p); } } use(C);",
		"declared only": "declare function f(p: number): number; use(f(1));",
		"declared only, exported": "export declare function f(p: number): number; use(1);",
		"declared only, default": "export default function f(p: number): number; use(1);",
		"generic": "export default function <const T>(p: T): T { return p; }",
		"calls itself": "export default function f(p: number): number { return p > 0 ? f(p - 1) : 0; }",
		"calls itself, async": "export default async function f(p: number): Promise<number> { return p > 0 ? await f(p - 1) : 0; }",
		"written to": "function f() { return 1; } f = () => 2; use(f);",
	})) yield [name, `${head}\n${text}`];
	for (const [name, text] of Object.entries({
		"getter": "get a() {B}", "getter and setter": "get a(): unknown {B} set a(v: unknown) { use(v); }", "setter": "set a(v: unknown) {B}", "static getter": "static get a() {B}",
	})) for (const [where, whole] of Object.entries({ "class": "class C { X } use(C);", "class expression": "use(class { X });", "default class": "export default class { X }", "object": "use({ X });" }))
		yield [`${name}, ${where}`, `${head}\n${whole.replace("X", text.replace("{B}", "{ return undefined; }"))}`];
}
