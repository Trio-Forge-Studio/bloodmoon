// Syntax errors that come from the tests of TypeScript's own parser, and what goes with them.
// ---
export {};⏎let l\u0065t = 1;⏎l\u0065t x = 2;⏎v\u0061r y = 2;⏎const z = { \u0069f: 1 };⏎z.if;
export {};⏎const a\u0020b = 1;⏎const \u0031a = 2;⏎const q\u00 = 1; // differs: as TypeScript 7.1 judges it
export {};⏎class A { #\u0061 = 1; m() { return this.#a; } }⏎if (tru\u0065) {}⏎let q: numb\u0065r = "";
export {}; for (let a = 1 in {}) {}
export {}; for (let a = 1, b = 2 in {}) {}
export {}; for (let of in of) { }
export {}; for (let x in x) { }
export {}; for (let of = 0 in of) { }
export {}; let a = ""; for (a = 1 in {}) { }
export {}; let a = ""; let b: any = {}; for (a in b[a] = b[a] || [], b) { }
export {}; for (let [x = "a" in {}] in { "": 0 }) { }
export {}; for (let x = [1 in {}] in {}) {} // differs: an `in` in brackets in the head of a `for`
export {}; let x = false; for (x = "a" in {}; ;) {}
export {}; let x = 1; for ((x in {}); ;) {}⏎for (x in {}) {}
export {}; let v: { [public a] }; let w: { [public a: string]: number }; class A { [private b] } // differs: as TypeScript 7.1 judges it
export {}; class C { [a: boolean] }⏎let f: { [index: any]; };⏎let g: { [index: string] }; let h: { [index: RegExp]: number }; // differs: as TypeScript 7.1 judges it
export {}; function A(): (public B) => C { }
export {}; class C { constructor(C: (public A) => any) { } }
export {}; let f: (private a: number, readonly b: string) => void; let g: (public) => void; let h: (public?: number) => void; let i: new (public a: number) => void;
class A { constructor<>() { } }⏎class B { constructor<T>(a: T) { } }⏎export {};
declare namespace N { export = A; }⏎namespace M { export = 1; }⏎namespace O { export default 1; }⏎declare namespace P { export default foo; }⏎export {}; // differs: as TypeScript 7.1 judges it
class C { set foo(v): number { } get bar(): number { } }⏎export {};
class C { [e](); }⏎export {};
declare const e: any; class C { [e](); }⏎export {};
declare const e: unique symbol; class C { [e](); }⏎export {};
declare const e: string; class C { [e](); [e](a: number); }⏎export {};
enum E { [e] = 1, [f] }⏎export {}; // differs: as TypeScript 7.1 judges it
declare const e: string; enum E { [e] = 1, ["a"] = 2 }⏎export {};
const v = { set [e](v) { } }⏎class C { set [e](v) { } set "a"(v) { } set 1(v) { } set 'b'(v) {} get "x"(); }⏎export {};
let v: { [e: number]: string; [e]: number };⏎export {};
declare const e: string; let v: { [e: number]: string; [e]: number };⏎export {};
Foo<T>();⏎class Foo<T> {}⏎class T {}⏎Foo<T>.Bar<T>();⏎export {};
export {}; const x = module("a"); const y = require("a"); const z = process; const w = Buffer; let v: Buffer; module; $; describe(); Bun; document; Promise2;
export {}; const o: {} = {}; const i: { (): void } = o; let ob: Object = {}; const j: { (): void } = ob; const k: { a: 1 } = ob; const l: string = ob; // differs: as TypeScript 7.1 judges it
export {}; 1 >/**/> 2; 1 > > 2; 1 >> > 2;
abstract class C { abstract x: number; m() { super(0); super<number>(0); } }⏎export {};
class B {} class C extends B { m() { super(0); super<number>(0); } constructor() { super<number>(); } }⏎export {};
declare module "ambient" { interface I { a } let x = 1; x; return; if (x) {} }⏎export {};
export {}; const r = (Foo); class D { private p = new Foo([), 3, 0], a, 0); } // differs: as TypeScript 7.1 judges it
export {}; declare let ob: Object; const k: { a: 1 } = ob; const l: string = ob; const m: { a: 1; b: 1 } = ob; const n: { toString(): number } = ob; const o: number[] = ob; function f(x: { a?: 1 }) { } f(ob); const p: { a: { b: 1 } } = { a: ob }; // differs: as TypeScript 7.1 judges it
declare const e: any; class C { [e: number]: string; [e]: number }⏎export {};
class C { [e: number]: string; [e]: number }⏎export {};
class C { a; a; static a; "b"; b; }⏎interface I { a; a }⏎let o: { c; c };⏎export {}; // differs: as TypeScript 7.1 judges it
"a".match(/a/);⏎const r = /a/g;⏎r.test("a"); if (/a/) {}⏎const n = 1 + /a/;⏎const s: string = /a/;⏎export {};
const r = /a/gg; const s = /a/uv; const t = /a/xz; const u = /a/dgimsuy;⏎export {};
const r = /(a/; const s = /[b/; const t = /a)/; const u = /[z-a]/; const w = /a{2,1}/; const x = /\1/; const y = /(?<a>b)\k<c>/;⏎export {}; // differs: what is wrong in a regular expression
let r = /a/; r = /b/; const f = (x: RegExp) => x; f(/a/); const { source } = /a/; `${/a/}`;⏎export {};
let r = /a/;⏎export const s = r;
const a = [/a/, 1]; for (const x of /a/) {}⏎/a/ as string; !/a/; /a/ && 1; /a/ || 1; /a/ ?? 1; /a/ ? 1 : 2; typeof /a/; -/a/;⏎export {};
