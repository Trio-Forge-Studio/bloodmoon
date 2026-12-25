// How a type is named that is declared inside of a generic function or class: with the type
// arguments of what is around it, where those are not its own type parameters.
function box<T, V>(held: T, v: V) {
	interface In { held: T }
	interface Own<U> { held: T; other: U }
	class Kept { constructor(public readonly held: T) {} }
	return { a: {} as In, b: {} as Own<string>, c: new Kept(held), k: Kept };
}
const r = box(1, "x");
class Keeper<W> {
	get<T>(held: T) { interface In { held: T; w: W } return {} as In; }
	go(w: W) { interface In { w: W } return {} as In; }
	arrow = <T>(held: T) => { interface In { held: T; w: W } return {} as In; };
}
class Same<W> { go(w: W) { interface In { w: W } return {} as In; } }
function deep<T>(t: T) { return <U>(u: U) => { interface In { t: T; u: U } return {} as In; }; }
class Holder { get<T>(t: T) { interface In { t: T } return {} as In; } static make<T>(t: T) { interface In { t: T } return {} as In; } "odd name"<T>(t: T) { interface In { t: T } return {} as In; } }
namespace Space { export function go<T>(t: T) { interface In { t: T } return {} as In; } export class K<T> { go(t: T) { interface In { t: T } return {} as In; } } function hid<T>(t: T) { interface In { t: T } return {} as In; } export const hidden = hid(1); }
const o = { go<T>(t: T) { interface In { t: T } return {} as In; }, f: function named<T>(t: T) { interface In { t: T } return {} as In; }, g: <T>(t: T) => { interface In { t: T } return {} as In; } };
const made = <T>(t: T) => { interface In { t: T } return {} as In; };
const Unnamed = class <T> { go(t: T) { interface In { t: T } return {} as In; } };
function two<T>(t: T) { function inner<U>(u: U) { class In<V> { t!: T; u!: U; v!: V } return new In<boolean>(); } return inner(t); }
function plain<T>(t: T) { interface In { t: T } return [{} as In, { x: {} as In }] as const; }
function outer2<T>(t: T) { type A = { t: T; next: A | undefined }; interface G<X = string> { t: T; x: X } return { a: {} as A, g: {} as G, h: {} as G<number> }; }
// ---
{ const a: never = r.a; }
{ const b: never = r.b; }
{ const c: never = r.c; }
{ const d: never = new r.k(1); }
{ const e: never = new Keeper<string>().get(1); }
{ const f: never = new Keeper<string>().go(""); }
{ const g: never = new Keeper<string>().arrow(1); }
{ const h: never = deep(1)(""); }
{ const i: never = (function <T>(t: T) { interface In { t: T } return {} as In; })(1); }
{ const j: never = ((t) => t)(box(1, 2)).a; }
{ const a: never = new Holder().get(1); }
{ const b: never = Holder.make(1); }
{ const c: never = new Holder()["odd name"](1); }
{ const d: never = Space.go(1); }
{ const e: never = new Space.K<number>().go(1); }
{ const f: never = Space.hidden; }
{ const g: never = o.go(1); }
{ const h: never = o.f(1); }
{ const i: never = o.g(1); }
{ const j: never = made(1); }
{ const k: never = new Unnamed<number>().go(1); }
{ const l: never = two(""); }
{ const m: never = plain(1); }
{ const n: string = plain(1)[0]; }
{ const p: string = plain({ a: 1, b: "x" })[0].t; }
{ const q: never = outer2(1).a; }
{ const r: never = outer2(1).g; }
{ const s: never = outer2(1).h; }
{ function f<T>(t: T) { interface In { t: T } const x: never = {} as In; } }
{ function f<T>(t: T) { interface In<U> { t: T; u: U } const x: never = {} as In<string>; } }
{ function f<T>(t: T) { class In { constructor(readonly t: T) {} } const x: never = new In(t); } }
{ function f<T, V>(t: T, v: V): unknown { interface In { t: T; v: V } const x: never = {} as In; const y: In = f(v, t); return y; } }
{ class C<W> { go(w: W) { interface In { w: W } return {} as In; } or(o: C<number>, w: W) { const x: never = o.go(1); const y: never = this.go(w); } } }
{ function f<T>(t: T) { interface In { t: T } interface Out extends In { more: 1 } const x: { t: number; other: 1 } = {} as Out; } }
{ function f<T>(t: T) { interface In { t: T } return {} as In; } let x = f(1); x = f(""); }
{ function f<T>(t: T) { interface In { t: T } return {} as In; } f(1).nothing; }
{ let g; g = <T>(t: T) => { interface In { t: T } return {} as In; }; const x: never = g(1); }
{ const [g = <T>(t: T) => { interface In { t: T } return {} as In; }] = []; const x: never = g(1); }
{ const x: never = (class <T> { go(t: T) { interface In { t: T } return {} as In; } }).prototype; const y: never = new (class <T> { go(t: T) { interface In { t: T } return {} as In; } })<number>().go(1); }
{ function f<T>(t: T) { type In = { t: T }; return {} as In; } const x: never = f(1); }
{ function f<T>(t: T) { enum In { A } return In.A; } const x: never = f(1); }
{ function f(t: number) { interface In { t: number } return {} as In; } const x: never = f(1); }
{ function f<T>(t: T) { type In<U> = { t: T; u: U }; const y: never = {} as In<T>; return {} as In<string>; } const x: never = f(1); }
{ function f<T>(t: T) { type List = { t: T; next?: List }; return {} as List; } const x: never = f(1); const y: { next: string } = f(1); }
{ function f<T>(t: T) { type Many = T | Array<Many>; return {} as Many; } const x: never = f(1); }
{ function f<T>(t: T) { type Two = T | undefined; return {} as Two; } const x: never = f({ a: 1 }); }
{ function f<T>(t: T) { type Fn = (x: T) => T; return {} as Fn; } const x: never = f(1); }
{ function f<T>(t: T) { type M = [T, T]; return {} as M; } const x: never = f(1); }
{ function f<T>(t: T) { type G<U> = U | Array<G<T>>; return {} as G<string>; } const x: never = f(1); }
{ function f<T>(t: T) { type P = { [K in keyof T]: 1 }; return {} as P; } const x: never = f({ a: 1 }); }
{ class C<W> { go() { type L = W | { w: W }; return {} as L; } } const x: never = new C<{ q: 1 }>().go(); }
