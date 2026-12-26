// rules: @typescript-eslint/prefer-optional-chain
interface Inner { c: { d: number } | undefined; sure: string; f(): number; find(name: string): Inner | undefined; [key: string]: any }
interface Outer { b?: Inner; sure: Inner; f?(): Inner | undefined; call?: (n: number) => void; list?: Array<Inner | undefined>; e?: { g: string } }
declare let a: Outer | undefined;
declare let sure: Outer;
declare let nil: { b: string } | null;
declare let both: { b: { c: string } | null | undefined } | null | undefined;
declare const key: "b";
declare const names: Array<string>;
declare let either: { x: { y: number } } | { x: { y: string } } | undefined;
declare function use(...args: Array<unknown>): void;
declare function make(): Outer | undefined;
function and() {
	use(a && a.b, a && a.b && a.b.c, a && a.b && a.b.c && a.b.c.d, a && a.sure, a && a.sure.sure);
	use(sure.b && sure.b.c, sure.f && sure.f(), sure.call && sure.call(1), sure.list && sure.list[0], sure.list && sure.list[0] && sure.list[0].c);
	use(a && a[key], a && a["b"], a && a["b"] && a["b"].c, a && a["b"] && a.b.c, a && a.b && a["b"].c);
	use(a !== undefined && a.b !== undefined, a !== undefined && a.b !== undefined && a.b.c !== undefined, undefined !== a && undefined !== a.b);
	use(a != undefined && a.b != undefined, both != null && both.b != null && both.b.c != null, null != both && null != both.b);
	use(a && sure.b && sure.b.c, a && a.b && sure.b && sure.b.c, a && a, a && a && a.b, a && a.b && a.b && a.b.c, a && a.b && a);
}
function or() {
	use(!a || !a.b, !a || !a.b || !a.b.c, !sure.b || !sure.b.c, !a || a.b, !a || !a.b || a.b.c);
	use(a === undefined || a.b === undefined, a == undefined || a.b == undefined || a.b.c == undefined, undefined === a || undefined === a.b);
	use(!a || a.b === undefined, a === undefined || !a.b, a === undefined || !a.b || !a.b.c);
	use(both == null || both.b == null, both === null || both === undefined || both.b === null || both.b === undefined);
}
function pairs() {
	use(both !== null && both !== undefined && both.b !== null && both.b !== undefined);
	use(both !== null && both.b, both !== undefined && both.b, a !== undefined && nil && nil.b, nil !== null && nil.b, nil !== null && nil.b !== undefined, nil !== undefined && nil.b);
	use(both !== null && both !== undefined && both.b != null && both.b.c != null, a !== null && a !== undefined);
}
function compared() {
	use(a && a.b === sure.b, a && a.sure === sure.sure, a && a.sure.sure === "x", a && "x" === a.sure.sure, a && a.sure.sure !== "x");
	use(!a || a.sure.sure !== "x", !a || a.sure.sure === "x", a && a.sure.sure === names[0], a && names[0] === a.sure.sure, a && a.sure.sure > "x", a && a.sure.sure === a.sure.sure);
	use(a && a.sure.f() === 1, a && a.b === null, !a || a.b !== null, a && a.sure.sure == "x", !a || a.sure.sure != undefined, a && a.sure.c == undefined);
	use(typeof a !== "undefined" && typeof a.b !== "undefined", typeof sure.b === "undefined" || typeof sure.b.c === "undefined");
	use(typeof names !== "undefined" && names[0], a && a.sure.sure === "undefined", typeof sure.b === "undefined" && sure.b);
}
function empty() {
	use((a || {}).b, (a ?? {}).b, ((a || {})).b, (a || {})["b"], (a || {})?.b, (a || { b: undefined }).b, ((a || {}).b || {}).c, (make() || {}).b, (names[0] || {}).length);
	use((a && a.b || {}).c, (sure.b as Inner | undefined || {}).c, (a || {}), (a ? sure : a || {}).b, (!a || !a.b || {}).c);
}
function places() {
	if (a && a.b) use(1);
	if (!a || !a.b) use(1);
	while (a && a.b && a.b.c) use(1);
	use(a && a.b ? 1 : 2, !(a && a.b), (a && a.b), ((a && a.b)), (a && a.b)?.c, (a && a.b) ?? 1, (a && a.b) || sure);
	use(((a) && (a.b)), (a) && (a).b, (a && (a.b)) && sure.b, sure.b && (a && a.b), a && a.b && (sure.b || sure.b), (a || sure) && a && a.b);
	use(a && a.b || sure.b && sure.b.c, (a && a.b) && (sure.b && sure.b.c), a && (sure.b, a.b), a && !a.b, !a && a, !a || a);
	a && a.f && a.f();
	sure.f && sure.f();
	sure.call && sure.call(1);
	const f = () => a && a.b;
	return a&&a.b;
}
function others(this: Outer) {
	use(this && this.b, this.b && this.b.c, a! && a!.b, a && a!.b, a!.b && a!.b.c, sure.b! && sure.b.c, a && a.b!.c, a?.b && a.b.c, a?.b && a?.b.c, a?.b && a?.b?.c, a && a?.b);
	use((a?.b) && a.b.c, (a?.b)!.c && (a?.b)!.c!.d, (a as Outer) && (a as Outer).b, (sure.b as Inner) && (sure.b as Inner).c, (a, sure).b && (a, sure).b!.c);
	use(sure[`b`] && sure[`b`].c, sure.b && sure["b"].c, sure.list && sure.list[0 + 1] && sure.list[0 + 1]!.c);
	use(either && either.x, either && either.x && either.x.y, a && a.toString, a && a.b && a.b.f && a.b.f(), a && a.b && a.b.f().toFixed, "a" in sure && sure.b);
}
class Hidden {
	#own?: { b: string };
	inside?: Hidden;
	see() { use(this.#own && this.#own.b, this.inside && this.inside.#own, this.inside && this.inside.#own && this.inside.#own.b); }
}
