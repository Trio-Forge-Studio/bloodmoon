// Mapped types, contexts and inference, after TypeScript's own tests.
// ---
type EnvFunction = <T>() => T;⏎type SimpleType = string | Promise<SimpleType>;⏎declare const simple: SimpleType;⏎const env: EnvFunction = () => simple; export {};
// ---
type T1 = 1 | Promise<T1> | T1[];⏎export async function myFunction(param: T1) { const awaited = await param; const x: 5 = awaited; }
// ---
type EffectResult = | (() => EffectResult) | Promise<EffectResult>;⏎export async function handleEffectResult(result: EffectResult) { const x: 5 = await result; }
// ---
namespace N { export default class { x = 1 } } export {};
// ---
type MyMap<T> = {[P in keyof T]: T[keyof T]};⏎function foo<U>(arg: U): MyMap<U> { return arg; }⏎type Opt<T> = {[P in keyof T]?: T[keyof T]};⏎function foo2<U>(arg: U): Opt<U> { return arg; }⏎type Un<T> = {[P in keyof T]: T[P] | undefined};⏎function foo3<U>(arg: U): Un<U> { return arg; }⏎type Same<T> = {[P in keyof T]: P};⏎function foo4<U>(arg: U): Same<U> { return arg; } export {};
// ---
declare function foo<const T extends readonly unknown[]>(x: T): T;⏎declare const p1: ["home"]; declare const id: string;⏎type Path = readonly ["home", string, "doc.pdf"];⏎declare function fx(x: Path): void;⏎declare function fy<T extends Path>(x: T): T;⏎fx([...p1, id, 'doc.pdf']);⏎const y: 1 = fy([...p1, id, 'doc.pdf']);⏎declare const t3: ['x', 'y', 'z'];⏎declare function fx1<T extends [string, string, string, 'a' | 'b']>(x: T): T;⏎const x1: 1 = fx1([...t3, 'a']);⏎declare function fx2(x: readonly [...string[], "a"]): void; fx2([...t3, "a"]); fx2(["q", ...t3, "a"]); export {};
// ---
interface Foo<A> { a: A; b: (x: A) => void; }⏎declare function f<A>(fn: () => Foo<A>): A;⏎const r1: 1 = f(() => ({ a: { BLAH: 33 }, b: x => { } }));⏎const r2: 1 = f(() => { return { a: { BLAH: 33 }, b: x => { } } });⏎const r3: 1 = f(() => ({ a: { BLAH: 33 }, b: (x) => { const y: 2 = x; } }));⏎const r4: 1 = f(() => ({ b: x => { }, a: { BLAH: 33 } }));⏎const r5: 1 = f(() => ({ a: 1, b: x => { } }));⏎declare function g<A>(fn: { m: () => Foo<A> }): A;⏎const r6: 1 = g({ m: () => ({ a: { BLAH: 33 }, b: x => { } }) });⏎declare function h<A>(fn: Foo<A>): A;⏎const r7: 1 = h({ a: { BLAH: 33 }, b: x => { } }); export {};
// ---
interface Foo<A> { a: A; b: (x: A) => void; }⏎declare function f<A>(fn: () => Foo<A>): A;⏎const r1: 1 = f(() => { return ({ a: { BLAH: 33 }, b: x => { } }) });⏎const r2 = f(() => ({ a: { BLAH: 33 }, b: x => { } })); const q2: 1 = r2;⏎const r3 = f(() => ({ a: { BLAH: 33 }, b: (x: any) => { } })); const q3: 1 = r3;⏎const r4 = f(() => { return { a: { BLAH: 33 }, b: x => { } } }); const q4: 1 = r4; export {};
// ---
declare enum E2 { ONE, TWO, THREE }⏎type Bins2 = { [k in E2]?: string; };⏎declare const b2: Bins2; declare const e2: E2;⏎b2[1] = "a"; b2[e2] = "b"; const x: 1 = b2[e2]; const y: 1 = b2[0]; b2[E2.ONE] = "c"; export {};
// ---
const fn2 = ({ headers = {} }) => { };⏎fn2({ headers: { foo: 1 } });⏎const fn3 = ({ headers = { a: 1 } }) => { };⏎fn3({ headers: { a: 1, foo: 1 } });⏎const fn4 = ({ headers = {} as {} }) => { };⏎fn4({ headers: { foo: 1 } }); export {};
// ---
let a = {}; a = { foo: 1 };⏎function f({ h = {} }) {} f({ h: { foo: 1 } });⏎function g(h = {}) {} g({ foo: 1 });⏎function k({ h = {} }) { h = { foo: 1 }; }⏎const { z = {} } = {} as { z?: {} }; const q: 1 = z;⏎const o = { h: {} }; o.h = { foo: 1 }; export {};
// ---
function f({ h = {} }) { const q: 1 = h; } f({ h: { foo: 1 } }); f({ h: [] as number[] }); f({ h: 1 }); export {};
// ---
interface Orange { name: string; } interface Apple { name: string; }⏎function test<T extends Apple | Orange>(item: T): T { return { ...item }; }⏎function test2<T extends Apple | Orange>(item: T): T { const x = { ...item }; return x; }⏎function test3<T extends Apple | { b: 1 }>(item: T) { const x = { ...item }; const y: 1 = x; }⏎function test4<T extends Apple | { b: 1 }>(item: T) { const x = { ...item, k: 1 }; const y: 1 = x; } export {};
// ---
interface S { s?: { [key: string]: S; }; }⏎declare class N<T extends S> { schema: T; }⏎type A1<T extends S> = { [K in keyof T["s"]]: N<T["s"][K]>; };⏎type A2<T extends S> = { [K in keyof T["s"]]: N<NonNullable<T["s"]>[K]>; };⏎type A3<T extends { s: { [key: string]: S; } }> = { [K in keyof T["s"]]: N<T["s"][K]>; };⏎type A4<T extends { [key: string]: S; }> = { [K in keyof T]: N<T[K]>; };⏎type A5<T extends { [key: string]: S; }> = { [K in keyof T]: N<(T & {})[K]>; };⏎type A6<T extends { [key: string]: S; } | undefined> = { [K in keyof T]: N<(T & {})[K]>; };⏎type A7<T extends { [key: string]: S; } | undefined, K extends keyof T> = N<(T & {})[K]>;⏎type A8<T extends { a: 1, b: 2 }, K extends keyof T> = N<T[K]>;⏎type A9<T extends { [key: string]: 1; }, K extends keyof T> = N<T[K]>;⏎function f<T extends { [key: string]: S; } | undefined, K extends keyof T>(x: (T & {})[K], y: T[K]) { const a: S = x; const b: S = y; const c: 1 = x; } export {};
// ---
interface I { x: { a: "a" }; }⏎let c: I = class { static x = { a: "a" }; };⏎c.x = { a: "a" };⏎function f(c: I = class { static x = { a: "a" } }) { }⏎let { c: c3 }: { c: I } = { c: class { static x = { a: "a" } } };⏎let [ c6 ]: [I] = [class { static x = { a: "a" } }];⏎interface J { f: (n: number) => void; m(s: string): void }⏎const j: J = class { static f = (n) => n.foo; static m(s) { s.foo; } };⏎interface K { new (): { a: (n: number) => void } }⏎const k: K = class { a = (n) => n.foo; }; export {};
// ---
type Options<Data> = & Props<Data> & ThisType<Instance<Data>>;⏎interface Props<Data> { data: Data; render(): unknown; }⏎interface Instance<Data> { get<K extends keyof Data>(name: K): unknown; }⏎declare const Moon: { <Data>(options?: Options<Data>): Instance<Data>; };⏎const r2 = Moon({ data: { msg: "" }, render() { const h = (x: unknown) => x; return h(this.get("msg")); } });⏎const r3 = Moon({ data: { msg: "" }, render() { return this.get("msg"); } });⏎r2.get("msg"); r2.get("x"); export {};
// ---
type O<D> = P<D> & ThisType<I<D>>;⏎interface P<D> { data: D; r(): unknown; }⏎interface I<D> { d: D; get<K extends keyof D>(name: K): unknown; }⏎declare function f1<D>(o: O<D>): I<D>;⏎declare function f2<D>(o?: O<D>): I<D>;⏎const a1 = f1({ data: { msg: "" }, r() { return this.d.msg; } });⏎const a2 = f1({ data: { msg: "" }, r() { return this.get("msg"); } });⏎const a3 = f1({ data: { msg: "" }, r() { this.get("msg"); return 1; } });⏎const a4 = f1({ data: { msg: "" }, r() { const x: 1 = this; return 1; } });⏎const a5 = f1({ data: { msg: "" }, r() { const x: 1 = this; return x; } });⏎const a6 = f2({ data: { msg: "" }, r() { const x: 1 = this; return x; } });⏎const a7 = f1({ data: { msg: "" }, r: () => 1 });⏎interface P2<D> { data: D; r: () => void; }⏎declare function f3<D>(o: P2<D> & ThisType<I<D>>): I<D>;⏎const b1 = f3({ data: { msg: "" }, r() { return this.get("msg"); } });⏎const b2 = f3({ data: { msg: "" }, r: function() { return this.get("msg"); } }); export {};
// ---
declare function str<T>(map: { [x: string]: T }): T;⏎enum E1 { A, B }⏎enum E3 { A = 0, B = "B" }⏎const v1 = str(E1);⏎const n1: number = v1;⏎const v3 = str(E3);⏎const n3: number = v3;⏎const t1: { [x: string]: E1 } = E1; export {};
// ---
interface Constructor<T> { new(...args: any[]): T; prototype: T; }⏎class A<U> { a!: U; }⏎class B<V> extends A<V> { b!: V; }⏎const c: Constructor<B<boolean>> = B;⏎const p: number = B.prototype;⏎type K = keyof typeof B;⏎const k: K = 1;⏎export = c;
// ---
type Esc = `a\tb`; const e1: Esc = "a\tb"; const e2: `x\n${number}` = "x\n1"; const e3: 0 = undefined! as `x\n${number}\\`; const e4: 0 = undefined! as Esc; export {};
// ---
type Generic<K extends string = string> = Record<K, number>;⏎export async function broken<K extends string = string>(p: Promise<Generic<K>>, key: K): Promise<void> {⏎const structure = await p; structure[key] = 1; const n: 0 = structure;⏎}⏎export async function part<T extends object>(p: Promise<Partial<T>>, q: Promise<T>) { const x = await p; const n: 0 = x; const y = await q; const m: 0 = y; }⏎class Chain2<T extends { length: number }> {⏎constructor(public value: T) { }⏎next<S extends Callback>(cb: (x: T) => S): Chain2<S & { length: 1 }> {⏎const result = cb(this.value);⏎const z = this.next(x => result).next(x => "abc").next(x => x.length);⏎return undefined!;⏎}⏎}
// ---
declare function isA(x: any): x is "a";⏎declare function isB(x: any): x is "b";⏎function foo<K extends "a" | "b">(x: K) {⏎if (isA(x)) { const q: 1 = x; }⏎if (isA(x) || isB(x)) { const q: 1 = x; }⏎if (!(isA(x) || isB(x))) { return; }⏎const q: 1 = x;⏎}⏎interface O1 { kind: "one"; s: string } interface O2 { kind: "two"; x: number }⏎function h<K extends "one" | "two">(o: (O1 | O2) & { kind: K }) { const k = o.kind; const q: 1 = k; } export {};
