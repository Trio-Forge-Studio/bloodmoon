// Statements, names and members that stand where they cannot, or that stand there twice.
// ---
declare const e: any; interface I { [e]: number } declare let i: I; const a: 1 = i["a"]; const b: 1 = i[0]; const c: 1 = i;⏎export {};
interface I { [e]: number } declare let i: I; const a: 1 = i["a"]; const b: 1 = i[0]; const c: 1 = i;⏎export {};
declare const e: any; class I { [e] = 5 } declare let i: I; const a: 1 = i["a"]; const b: 1 = i[0]; const c: 1 = i;⏎export {};
declare const e: any; const i = { [e]: 5 }; const a: 1 = i["a"]; const b: 1 = i[0]; const c: 1 = i;⏎export {}; // wording: the key as it is written
declare namespace N { export { a }; import x = A.B; if (1) { let y = 2; 3; } }⏎export {};
declare namespace N { function f(): void; { } { 1; } }⏎declare global { 1; return; }⏎declare function f() { 1; { 2; } }⏎declare class C { m() { 1; if (x) { 3; } } }⏎export {};
declare namespace N { for (;;) {} } declare namespace O { ; } declare namespace P { while (1) {} } declare namespace Q { a: 1; } declare namespace R { throw 1; } declare namespace S { try {} finally {} } declare namespace T { switch (1) {} } declare namespace U { do {} while (1) } declare namespace V { for (const x of []) {} } declare namespace W { break; }⏎export {};
declare namespace N.M { 1; }⏎declare namespace N { namespace O { 1; } const x = 1, y = "a"; }⏎export {};
import a = process; import b = module; import c = Buffer.x; import d = foo; import e = Promise2;⏎export {};
export {};⏎<<<<<<< HEAD⏎const a = 1;⏎=======⏎const a = 2;⏎>>>>>>> other⏎a;
export {};⏎class C {⏎<<<<<<< HEAD⏎  v = 1;⏎||||||| base⏎  v = 3;⏎=======⏎  v = 2;⏎>>>>>>> Branch - a⏎}
export {}; const x = -01; const y = 08.5; const z = 088e4; const w = 2n2; const v = 0_8.8e5; const u = 1nx; const t = 1.5nx; const s = 0x1nx; const r = 1e3n; const q = 1 - 07;
export {};⏎#!/usr/bin/env node⏎1; // differs: as TypeScript 7.1 judges it
export {}; interface I { get foo() { return 0 } set foo(v: any) { } #foo: string; #bar(): string; } let t: { get a(): number { return 1; } };
export {}; let x: this is string; class C { a: this is C; get b(): this is C { return true; } c(x: this is C) {} } function f(): this is string { return true; } let y: () => this is C;
export {}; interface A { a: 1 } class B {} interface C extends B() { } interface D extends A?.b { } class E implements B(1) { } class F implements B?.c, A { a: 1 = 1 } // differs: `A?.b` is read as a value
export {}; let ara: Array.<number> = [1, 2]; let b: Map.<string, number>; let c: string.<number>; // differs: `string` is read as the type
export {}; type A = [...string?]; type B = [first: string, rest: ...string[]?]; type C = [a?: ...number[]]; type D = [string?]; type E = [a: string?];
export {}; const { ...a: b } = { c: 1 }; function f({ x, ...y: z }: { x: 1, w: 2 }) { return z; }
export {}; const a = 1; const x = { a! }; const y = { b!: 1 }; const z = { c!() {} }; const w = { d? () {} };
export {}; const x = 1;⏎export declare export = x;
const x = 1;⏎declare export = x;
const x = 1;⏎export export = x;
export {}; async function f() { with ({}) { 1; } }
export {}; const p = "a"; import(p,); import(...["a"]); import(...[1]); import(); // differs: as TypeScript 7.1 judges it
import { type "<A>" as b } from "./nothing"; export { type b as "<B>" };
abstract class A { async abstract f(): Promise<void>; abstract async g(): Promise<void>; }⏎export {};
export {}; { import a = require("./x"); import b = N.M; } namespace N { import c = require("./x"); import * as d from "./y"; import "./z"; export * from "./w"; export { q } from "./v"; export namespace M { export const a = 1; } } // differs: as TypeScript 7.1 judges it
export const __esModule = 1; export function f() { const __esModule = 1; return __esModule; }
export {}; const a = { foo(x: 1) {}, foo(x: 2) {}, "b": 1, get b() { return 1; }, c: 1, get 'c'() { return 1; }, d() {}, d: 1 }; // differs: as TypeScript 7.1 judges it
export {}; declare let n: null; declare let s: string; declare let u: { a: 1 } | undefined; declare let v: string | { a: 1 }; for (const k in n) {} for (const k in s) {} for (const k in u) {} for (const k in v) {} for (const k in 1) {} function g<T, U extends string>(t: T, w: U) { for (const k in t) {} for (const k in w) {} }
declare type⏎T1 = null;⏎type⏎T2 = 1;⏎export {};
export {}; for (async in { a: 1 }) {}
export {}; function* f() { <number>yield 0; -yield 1; }
namespace N { export default function f() {} export default class {} }⏎namespace public {} namespace M.private {}⏎export {}; // differs: default exports in a namespace are not compared
export {}; const a = { d() {}, d: 1 }; const b = { d: 1, d() {} }; const c = { d() {}, get d() { return 1; } }; const e = { get d() { return 1; }, d() {} }; // differs: as TypeScript 7.1 judges it
export {}; const a = { d: 1, d: 2, get d() { return 1; }, d: 3 }; const b = { d() {}, "d": 1, e: 1, e: 2 }; const c = { d: 1, get d() { return 1; }, e: 1, e: 2 }; // differs: as TypeScript 7.1 judges it
export {}; const a = { d() {}, d: 1 }; const n: string = a.d; const b = { d() {}, d: 1, d: 2 }; // differs: as TypeScript 7.1 judges it
export {}; const p = "a"; import(); // differs: as TypeScript 7.1 judges it
export {}; import(...["a"]);
export {}; import(...[1]);
export {}; declare const k: string; const i = { [k]: 5 }; const c: 1 = i; const j = { [k]: 5, a: 1 }; const d: 1 = j; const f: { [x: string]: number } = i; const g: 1 = f; // wording: the key as it is written
export {}; declare const k: string; declare const o: { k: string; n: number }; const i = { [o.k]: 5, [o.n]: "" }; const c: 1 = i; const j = { [k + ""]: 5 }; const d: 1 = j; class C { [k] = 1 } const e: 1 = new C();  // wording: the keys as they are written
export {}; type B = [rest: ...string[]?]; type C = [rest?: string[]?]; type D = [...rest: string[]?];
export {}; namespace N { import "./z"; import {} from "./z"; } { import "./z"; }
export {}; interface I { #bar(): string; #baz() } class C { #bar(): string; } let t: { #a: 1, #b(): 2, #c<T>(x: 1): 3 };
export {}; interface I { get a() { return 1; } b: 1; set a(v) {}, c: 1 }
export {}; interface I { get a(): 1 b: 1 }
class A {} export {}; type S = "a"; interface I { [k: S]; [k: string]; [k: boolean] } class C { [k: S]; [k: string]; static [k: boolean] } // differs: as TypeScript 7.1 judges it
export {}; declare global { export { globalThis as global } }
export {}; declare global { export { print, missing } } // differs: names that are not of this module
export {}; declare global { interface Zork {} export { Zork }; export default 1; } // differs: what `export default` gives there
export {}; declare global { const zz: 1; export = zz; }
export {}; namespace N { export { globalThis } } // differs: names that are not of this module
export { globalThis };
