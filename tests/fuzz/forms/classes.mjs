// Every form of a class against everything a class may have in it.
// In a form, `H` is what stands after the name and `B` the body.

const HEAD = "declare function use(...xs: unknown[]): any; declare const c: boolean; declare let n: number; declare const d: any; declare function dec(...xs: unknown[]): any; declare const k: unique symbol; interface I { m?(): void } declare const pn: Promise<number>; declare function pair(): LuaTuple<[number, string]>; class Base { z = 1; m(p?: unknown): any { return p; } over = () => n; static s(): any {} static q = 1; constructor(...p: unknown[]) {} } abstract class Bare { abstract m(p?: unknown): any; abstract f: number }";

const FORMS = {
	"statement": "class C H {B} use(C);",
	"statement, used before": "function g() { return new C(); } class C H {B} use(g);",
	"statement, exported": "export class C H {B}",
	"statement, exported and used after": "export class C H {B} use(C, new C());",
	"statement, exported in a list": "class C H {B} export { C, C as D };",
	"statement, exported in a list as default": "class C H {B} export { C as default };",
	"statement, default": "export default class C H {B}",
	"statement, default and used": "export default class C H {B} use(C);",
	"statement, default without a name": "export default class H {B}",
	"statement, in a function": "function g() { class C H {B} return C; } use(g);",
	"statement, in a block": "{ class C H {B} use(C); }",
	"statement, in a loop": "for (const i of $range(1, 3)) { class C H {B} use(C, i); }",
	"statement, in a case": "switch (n) { case 1: class C H {B} use(C); break; case 2: use(1); }",
	"statement, in a case and used in another": "switch (n) { case 1: class C H {B} use(C); break; case 2: use(C); }",
	"statement, in a namespace": "namespace N { class C H {B} use(C); } use(N);",
	"statement, exported by a namespace": "namespace N { export class C H {B} use(C); } use(N.C);",
	"statement, exported by an exported namespace": "export namespace N { export class C H {B} }",
	"statement, with a namespace of its name": "class C H {B} namespace C { export const z2 = 1; } use(C);",
	"statement, generic": "class C<Q = number> H {B; zz?: Q} use(C);",
	"expression, const": "const C = class H {B}; use(C);",
	"expression, let": "let C = class H {B}; use(C); C = undefined!;",
	"expression, named": "const D = class C H {B}; use(D);",
	"expression, named as the const": "const C = class C H {B}; use(C);",
	"expression, exported const": "export const C = class H {B};",
	"expression, exported let": "export let C = class H {B}; C = undefined!;",
	"expression, default": "export default (class H {B});",
	"expression, default and named": "export default (class C H {B});",
	"expression, export =": "export = class H {B};",
	"expression, export = and named": "export = class C H {B};",
	"expression, argument": "use(class H {B});",
	"expression, argument after another": "use(n++, class H {B}, n++);",
	"expression, returned": "function g() { return class H {B}; } use(g);",
	"expression, returned by an arrow": "const g = () => class H {B}; use(g);",
	"expression, assigned": "let g: unknown; g = class H {B}; use(g);",
	"expression, assigned to a property": "const o: { g?: unknown } = {}; o.g = class H {B}; use(o);",
	"expression, property of an object": "use({ C: class H {B} });",
	"expression, in an array": "use([n++, class H {B}]);",
	"expression, in a conditional": "use(c ? class H {B} : undefined);",
	"expression, after ??": "declare const g: undefined | object; use(g ?? class H {B});",
	"expression, as a default": "function g(f: unknown = class H {B}) { use(f); } use(g);",
	"expression, made at once": "use(new (class H {B})());",
	"expression, field": "class O { C = class H {B}; } use(O);",
	"expression, static field": "class O { static C = class H {B}; } use(O);",
	"expression, exported by a namespace": "namespace N { export const C = class H {B}; } use(N.C);",
	"expression, statement": "(class H {B});",
};
const HEADS = { "": "", "with a base": "extends Base", "with a base that is a call": "extends (use() as typeof Base)", "with a base that needs a step": "extends (n++, Base)", "with an abstract base": "extends Bare", "with an interface": "implements I", "with a class as its base": "extends class { y = 1; m(p?: unknown): any {} static s(): any {} }" };

// What stands after `!` needs a base.
const PARTS = {
	"nothing": "", "a field": " a = 1; ", "a field without a value": " a?: number; ", "a declared field": " declare a: number; ", "fields with steps": " a = n++; b = [n++, this.a]; ", "a field by a string": " \"a b\" = 1; ", "a field by a number": " 1 = 1; ", "a field computed": " [k] = 1; ", "a field named as a keyword of Luau": " end = 1; ", "a #private field": " #a = 1; g() { return this.#a++; } ", "a readonly field": " readonly a = 1 as const; ", "a field of undefined": " a = undefined; ", "a field that is a tuple": " a = pair(); ", "a field that is part of a tuple": " a = pair()[1]; ",
	"a static field": " static a = 1; ", "a static field without a value": " static a?: number; ", "static fields with steps": " static a = n++; static b = [n++, this.a]; ", "a static field by a string": " static \"a b\" = 1; ", "a static field by a string that is a name": " static \"ab\" = 1; ", "a static field by a number": " static 1 = 1; ", "a static field computed": " static [k] = 1; ", "a static #private field": " static #a = 1; static g() { return this.#a++; } ", "a static field that is undefined": " static a = undefined; ",
	"a static block": " static { use(1); } ", "a static block with this": " static a = 1; static { this.a = 2; } static b = this.a; ", "two static blocks": " static { const x = 1; use(x); } static { const x = 2; use(x); } ", "a static block with a return in it": " static { const g = () => 1; use(g()); } ", "an empty static block": " static {} ",
	"a constructor": " constructor(p: number) { !super(p); use(p); } ", "an empty constructor": " constructor() { !super(); } ", "a constructor with fields": " a = 1; constructor() { !super(); use(this.a); } ", "a constructor with a property": " constructor(readonly a: number, private b = 1) { !super(a); use(b); } ", "a constructor with a property and fields": " e = this.a; constructor(readonly a: number, public b?: string) { !super(a); use(b); } ", "a constructor with a pattern": " constructor({ t }: { t: number }, [q]: number[]) { !super(t); use(q); } ", "a constructor with a rest": " constructor(...p: number[]) { !super(...p); use(p); } ", "a constructor with a pattern in its rest": " constructor(...[p, q]: number[]) { !super(p); use(q); } ", "a constructor that returns": " constructor() { !super(); if (c) return; use(1); } ", "a constructor with steps before": " a = n++; constructor(p = n++) { !super(p); use(p); } ", "a private constructor": " private constructor() { !super(); } ", "a constructor with overloads": " constructor(p: number); constructor(p: string); constructor(p: unknown) { !super(p); } ", "a constructor with a property that has a default with a step": " a2 = 1; constructor(public a = n++, b = a) { !super(b); } ", "a constructor with comments": "\n// first\nconstructor() {\n// inside\n!super(); // after\n// last\n}\n// end\n",
	"a method": " g() { return this; } ", "a method that calls itself": " g(): void { this.g(); } ", "a method by a string": " \"a b\"() {} ", "a method computed": " [k]() { return 1; } ", "a method with steps in its name": " static x = n++; [\"g\"]() {} ", "a static method": " static g() { return this; } ", "a static method and a method": " static g() {} g2() {} ", "a static method that makes one": " static make() { return new this(); } ", "a method toString": " toString() { return \"C\"; } ", "a static method toString": " static toString() { return \"C\"; } ", "a method toString that is a field": " toString = () => \"C\"; ", "a method with a tuple": " g() { return pair(); } ", "a generator by a symbol": " *[Symbol.iterator]() { yield 1; } ", "an async method": " async g() { return await pn; } ", "a static async method": " static async g() { return await pn; } ", "a static generator": " static *g() { yield 1; } ", "a method declared": " g?(): void; ", "methods with overloads": " g(p: number): void; g(p: string): void; g(p: unknown) { use(p); } ", "a method with this": " g(this: { a: number }) { return this.a; } ", "a method with this: void": " g(this: void, p: number) { return p; } ", "an index signature": " [key: string]: unknown; ", "a semicolon": " ; g() {}; ; ", "an accessor field": " accessor a = 1; ",
	"a class inside": " g() { return class { h = 1; }; } ", "itself inside": " static a: unknown[] = []; g() { use(new this.constructor()); } ".replace("new this.constructor()", "n"), "an arrow with this": " a = 1; g = () => this.a; ", "a function with this in a method": " a = 1; g() { return () => () => this.a; } ", "a static arrow with this": " static a = 1; static g = () => this.a; ",
	"a decorated method": " @d g() {} ", "a decorated method with steps": " @dec(n++) @dec(n++) g() {} ", "a decorated field": " @d a = 1; ", "a decorated field without a value": " @d a?: number; ", "a decorated static field": " @d static a = 1; ", "a decorated static method": " @d static g() {} ", "a decorated parameter": " g(@d p: number, @dec(1) q: number) {} ", "a decorated static parameter": " static g(@d p: number) {} ", "a decorated constructor parameter": " constructor(@d p: number, @dec(n++) readonly q: number) { !super(); } ", "a decorated method by a string": " @d \"a b\"() {} ", "a decorated method computed": " @d [k]() {} ", "a decorated method with a step in its name": " @dec(n++) [k]() {} @d h() {} ", "a decorated async method": " @d async g() {} ", "a decorated generator": " @d *g() {} ", "a decorated #private method": " @d #g() {} h() { this.#g(); } ", "all decorated": " @dec(1) static a = 1; @dec(2) g(@dec(3) p: number) {} @dec(4) b = 2; ",
	"base: super in a method": "^ m(p?: unknown) { return super.m(p); } ", "base: super by an index": "^ m(p?: unknown) { return super[\"m\"](p); } ", "base: super in an arrow": "^ m() { return () => super.m(1); } ", "base: super in a field": "^ a = super.m(1); ", "base: super in a static method": "^ static s() { return super.s(); } ", "base: super static field": "^ static s() { return super.q; } ", "base: super in a static block": "^ static { super.s(); } ", "base: super static in a field": "^ static a = super.s(); ", "base: super as a value": "^ m() { return use(super.m); } ", "base: super in an async method": "^ async m(p?: unknown) { return super.m(p); } ", "base: super in a generator": "^ *m(p?: unknown) { yield super.m(p); } ", "base: super in a constructor": "^ constructor() { super(); super.m(1); } ", "base: super after steps": "^ a = 1; constructor(p: number) { const q = p + 1; use(q); super(q); this.a = q; } ", "base: super in a try": "^ constructor() { super(); try { super.m(); } catch { use(1); } } ", "base: super with a spread": "^ m(...p: unknown[]) { return super.m(...p as [unknown]); } ", "base: super with a tuple": "^ constructor() { super(...pair()); } ", "base: super with steps": "^ m() { return super.m(n++) + n++; } ", "base: super in an object": "^ m() { return { h: () => super.m() }; } ", "base: super optional": "^ m() { return super.m?.(1); } ", "base: no constructor with a property": "^ a = n++; b = this.a; ", "base: an override of a field": "^ over = () => 2; ", "base: an override of a method by a field": "^ m = () => 2; ", "base: a static override": "^ static q = 2; static s() {} ", "base: super in a computed name": "^ [k]() { return super.m(); } ", "base: super(...) as a value": "^ constructor() { use(super()); } ", "base: super in a condition": "^ constructor() { if (c) super(1); else super(2); } ",
	"abstract": "~ abstract g(): void; abstract a: number; h() { this.g(); } ", "abstract with a constructor": "~ constructor(protected a: number) { !super(); } abstract g(): void; ", "abstract static": "~ static g() {} abstract h?: number; ",
};
const DECORATED = { "one decorator": "@d ", "decorators with steps": "@dec(n++) @dec(n++) @d " };

export function* cases() {
	for (const [name, form] of Object.entries(FORMS)) for (const [how, head] of Object.entries(HEADS)) {
		for (const [what, part] of Object.entries(PARTS)) {
			const isAbstract = part.startsWith("~");
			const needs = part.startsWith("^");
			// Every part with the first two heads, and a few with the others.
			if (needs && !(how === "with a base" || (how === "with a class as its base" || how === "with a base that is a call") && /super in a (method|static method|field)$/.test(what))) continue;
			if (!needs && !(how === "" || how === "with a base") && !["nothing", "a field", "a constructor", "a static method", "a method that calls itself", "fields with steps"].includes(what)) continue;
			let body = part.replace(/^[~^]/, "").replaceAll(/!super\([^)]*\);/g, m => (head.startsWith("extends") ? m.slice(1) : ""));
			if (head === "extends Bare") body += " m() {} f = 1; ";
			let text = form.replace("H ", head === "" ? "" : `${head} `).replace("{B", () => `{${body}`);
			if (isAbstract) text = text.replace(/class (?!O )/, "abstract class ");
			yield [`${name}${how && `, ${how}`}; ${what}`, `${HEAD}\n${text}`];
			if (how === "" && ["nothing", "a field", "a method", "a static field", "a decorated method", "itself inside", "a static arrow with this", "all decorated"].includes(what)) for (const [by, dec] of Object.entries(DECORATED)) {
				if (name.startsWith("expression")) continue;
				yield [`${name}; ${what}, ${by}`, `${HEAD}\n${text.replace(/(export (?:default )?)?(abstract )?class /, m => dec + m)}`];
				yield [`${name}; ${what}, ${by} after export`, `${HEAD}\n${text.replace(/(abstract )?class /, m => dec + m)}`];
			}
		}
		// The class by its own name, inside.
		if (/ C H/.test(form) && how === "") for (const [what, body] of Object.entries({
			"its name in a method": " g() { return new C(); } ", "its name in a static field": " static a: unknown = C; ", "its name in a static block": " static { use(C); } ", "its name in a field": " a = C; ", "its name in a static method": " static g() { return C; } ", "its name in an arrow": " a = () => C; ", "its name as a computed name": " static x = 1; g() { return C.x; } ", "its name in a constructor": " constructor() { use(C); } ", "its name in a decorator": " @dec(() => C) g() {} ",
		})) {
			const text = form.replace("H ", "").replace("{B", () => `{${body}`);
			yield [`${name}; ${what}`, `${HEAD}\n${text}`];
			if (!name.startsWith("expression")) yield [`${name}; ${what}, decorated`, `${HEAD}\n${text.replace("class ", "@d class ")}`];
		}
	}
}
