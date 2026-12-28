// The calls of a method that a class and the interfaces of its name declare.
// ---
class A { f() {} } interface A { f(n: number): void } new A().f("a");
class A { f(): number { return 1; } } interface A { f(n: number): string } const a = new A(); const s: string = a.f(1); const n: number = a.f(); print(s, n);
class A { f(a: string): void; f(a: number): void; f(a: unknown) { print(a); } } interface A { f(a: boolean): void } const a = new A(); a.f("x"); a.f(1); a.f(true); a.f({}); // wording: as TypeScript 7.1 says it
class A { f() {} } interface A { f(n: number): void } class B extends A { f() { super.f(1); } } new B().f(); new B().f(1);
class A<T> { f(t: T) { return t; } } interface A<T> { f(t: T, n: number): T[] } const a = new A<string>(); print(a.f("a").size(), a.f("a", 1)[0]);
class A { static f() {} f() {} } interface A { f(n: number): void } A.f(); new A().f(1); A.f(1);
class A { f() {} } interface A { f?(n: number): void } new A().f(1);
class A { private f() {} } interface A { f(n: number): void } new A().f(1);
abstract class A { abstract f(): void; } interface A { f(n: number): void } class B extends A { f() {} } new B().f();
abstract class A { abstract f(): void; } interface A { f(n: number): void } declare const a: A; a.f(1); a.f();
type Callback = (...a: any[]) => void; class Events { on(name: string, go: Callback) {} } interface Events { on(name: "level", go: (level: number) => void): void } new Events().on("level", (l) => print(l + 1)); new Events().on("x", (l: string) => print(l));
interface Events { on(name: "level", go: (level: number) => void): void } class Events { on(name: string, go: (x: never) => void) {} } new Events().on("level", (l) => print(l + 1));
class A { f() {} } interface A { f(n: number): void } interface A { f(s: string): void } const a = new A(); a.f(); a.f(1); a.f("");
interface A { f(n: number): number } interface A { f(s: string): string } class A { f(x: number | string): any { return x; } } const a = new A(); const x: number = a.f(1); const y: string = a.f("");
class A { f(x: unknown): any {} } interface A { f(n: number): number } interface A { f(n: number): string } const a: 1 = new A().f(1);
interface A { f(n: number): number } class A { f(x: unknown): any {} } interface A { f(n: number): string } const a: 1 = new A().f(1);
interface A { f: (n: number) => number } class A { f(x: unknown): any {} }
class A { f = (x: number) => x } interface A { f(n: number): number }
class A { f(x: unknown): any {} get g() { return 1; } } interface A { f<T>(n: T): T; g: number } const a: 1 = new A().f(2);
class A<T> { on<K extends keyof T>(k: K, go: (v: T[K]) => void) {} } interface A<T> { on(k: "any", go: (v: unknown) => void): void } declare const a: A<{ n: number }>; a.on("n", (v) => v + 1); a.on("any", (v) => print(v)); a.on("z", (v) => {}); // wording: as TypeScript 7.1 says it
class A { f() {} } interface A { f(n: number): void } declare const b: Parameters<A["f"]>; const c: 1 = b; declare const d: A["f"]; d(1); const e: { f(): void } = new A(); const g: { f(n: number): void } = new A(); const h: { f(n: string): void } = new A();
interface I { f(n: number): void; f(s: string): void } class A implements I { f() {} } interface A { f(n: number): void }
class A { f() {} } interface A extends B {} interface B { f(n: number): void } new A().f(1);
class A { f() {} } interface A { f(n: number): void } class B extends A {} interface B { f(s: string): void } new B().f(1); new B().f(""); new B().f();
class A { "f"() {} [Symbol.iterator]() { return undefined!; } } interface A { f(n: number): void; "f"(s: string): void; ["f"](b: boolean): void } const a = new A(); a.f(1); a.f(""); a.f(true);
namespace N { export class A { f() {} } export interface A { f(n: number): void } } new N.A().f(1); namespace N { export interface A { f(s: string): void } }
declare class A { f(): void } interface A { f(n: number): void } declare const a: A; a.f(1); a.f(); a.f("");
abstract class A { abstract f(s: string): void; } interface A { f(n: number): void } class B extends A { f(s: string) {} }
abstract class A { abstract f(s: string): void; } interface A { f(n: number): void } class B extends A { f(s: string | number) {} } new B().f(1);
class A { f() { this.f(1); } } interface A { f(n: number): void }
class A { static s() {} s() {} } interface A { s(n: number): void } A.s(1);
class A { async f() {} *g() {} } interface A { f(n: number): Promise<void>; g(n: 1): Generator<number> } new A().f(1); new A().g(1);
class A { f(this: A) {} } interface A { f(this: void, n: number): void } new A().f(1);
class A { @dec f() {} } interface A { f(n: number): void } declare function dec(a: object, k: string, d: TypedPropertyDescriptor<(n: number) => void>): void;
class A { f?(): void; } interface A { f?(n: number): void } new A().f?.(1);
interface Signals { fire(name: "a", v: number): void; fire(name: "b"): void } class Signals { private list = new Map<string, Callback[]>(); fire(name: string, ...args: unknown[]) { for (const go of this.list.get(name) ?? []) go(...args); } connect(name: string, go: Callback) { this.list.set(name, [go]); } } interface Signals { connect(name: "a", go: (v: number) => void): void; connect(name: "b", go: () => void): void } const s = new Signals(); s.connect("a", (v) => print(v + 1)); s.connect("b", () => print("b")); s.fire("a", 1); s.fire("b"); s.fire("c", 1);
interface A { f: number } class A { f = "a" }
class A { f = "a" } interface A { f: number }
interface A { f(n: number): void } class A { f = 1 } // differs: as TypeScript 7.1 judges it
class A { f(): void {} } interface A { f: number } // differs: as TypeScript 7.1 judges it
class A { f() {} } interface A { f(n: number): void } const { f } = new A(); const k: keyof A = "f"; declare function g<T>(o: { f(x: T): void }): T; const r: 1 = g(new A());
class A { f(x?: string) { return x; } } interface A { f(n: number): void } type R = ReturnType<A["f"]>; const r: 1 = undefined! as R; const p: 1 = undefined! as Parameters<A["f"]>;
class A { f() {} } interface A { f(n: number): void } class C implements A { f() {} } const l: A[] = [new A(), new C()]; l[0].f(1);
interface Named { name(s: string): this } class A { name() { return this; } go() { return 1; } } interface A extends Named { name(s: string): this } const a = new A(); print(a.name("x").go(), a.name().go());
class A { add(other: A) { return other; } } interface A { add(n: number): A } const a = new A(); print(a.add(a).add(1) === a);
class V { constructor(public x: number) {} mul(o: V | number): V { return typeIs(o, "number") ? new V(this.x * o) : new V(this.x * o.x); } } interface V { mul(o: V): V; mul(o: number): V } print(new V(2).mul(3).mul(new V(4)).x);
class E<M extends Record<string, unknown[]>> { fire(k: string, ...a: unknown[]) { print(k, a.size()); } } interface E<M extends Record<string, unknown[]>> { fire<K extends keyof M>(k: K, ...a: M[K]): void } const e = new E<{ a: [number, string]; b: [] }>(); e.fire("a", 1, "x"); e.fire("b");
export default class A { f() {} } export default interface A { f(n: number): void } new A().f(1);
export class A { f() {} } export interface A { f(n: number): void } export namespace A { export const z = 1; } new A().f(A.z);
class A { f() {} } interface A { f(n: number): void } const m = new A(); const g = (x: A) => { x.f(1); x.f(); }; g(m); class C { constructor(readonly a: A) {} run() { this.a.f(2); } } new C(m).run();
class A { f(a: string) { return a; } } interface A { f(a: number): number } const x: number | string = math.random() > 0.5 ? new A().f(1) : new A().f("a"); print(x); declare const u: A | { f(a: number): number }; print(u.f(1));
class A { protected f() {} } interface A { f(n: number): void } new A().f(1);
class A { protected f() { this.f(); } } interface B extends A { f(n: number): void }
class A { f() {} } interface A { readonly g: number; f(n: number): void } declare const a: A; const { g } = a; print(g); a["f"](1);
class A { f() {} } interface A { f(n: number): void } abstract class B extends A { abstract h(): void; f(n?: number) { super.f(); if (n !== undefined) super.f(n); } } class D extends B { h() { this.f(1); } } new D().h();
class A { f() {} } interface A { f(n: number): void } function use<T extends A>(t: T) { t.f(1); t.f(); } use(new A());
interface A { f(n: number): void } class A { f(n: number): void; f(s: string): void; f(x: unknown) { print(x); } } new A().f(1); new A().f("");
class A { f(cb: (n: number) => void) { cb(1); } } interface A { f(cb: (s: string) => void, x: string): void } new A().f((n) => print(n + 1)); new A().f((s) => print(s.size()), "a");
class A { get(): number | undefined { return 1; } } interface A { get(or: number): number } const a = new A(); const n: number = a.get(1); print(n, a.get() ?? 0);
const K = class A { f() {} }; interface A { f(n: number): void } new K().f(); declare const a: A; a.f(1);
function outer() { class A { f() {} } interface A { f(n: number): void } new A().f(1); } outer();
class A { ["f"]() {} } interface A { ["f"](n: number): void } new A().f(1);
declare const s: unique symbol; class A { [s]() {} } interface A { [s](n: number): void } new A()[s](1);
class A { f() {} } interface A { f(n: number): void } interface A { f: string } // differs: as TypeScript 7.1 judges it
class A { f(x: number) { return x; } } interface A { f<T extends string>(x: T): T } const l: "a" = new A().f("a"); print(l, new A().f(1));
class T1 { ["__index"] = 1; f() {} } interface T1 { f(n: number): void } new T1().f(1);
class A { f() { return 1; } } interface A { f(n: number): string } const o = { ...new A() }; print(o); type P = Partial<A>; declare const p: P; p.f?.(1); type Pk = Pick<A, "f">; declare const k: Pk; k.f(1); k.f();
class A { static make(): A { return new A(); } f() {} } interface A { f(n: number): void } A.make().f(1);
class A { f() {} } interface A { f(n: number): void } const arr = [new A()]; for (const a of arr) a.f(1); arr.forEach((a) => a.f(1)); const mm = new Map<string, A>(); mm.get("a")?.f(1);
enum E { A } namespace E { export type T = 1; } namespace E { export type U = 2; } print(E.A);
function f() {} namespace f { export type T = 1; } namespace f { export interface U { a: 1 } } f(); const u: f.U = { a: 1 }; print(u);
function f() {} namespace f { export const a = 1; } namespace f { export const b = 1; }
class C {} namespace C { export const a = 1; } namespace C { export const b = null; }
namespace O { export enum E { A } export enum E { B = 1 } export namespace P { null; } }
export namespace M { export const a = 1; } export enum Q { A } export namespace M { export const b = null; } null;
declare namespace X { const a: number; } namespace X { export const b = 1; } print(X.b);
