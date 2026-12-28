// Labels, accessors, index signatures and other forms, whose rules TypeScript checks after parsing.
declare const s: string; declare const nums: number[]; declare const map: Map<string, number>; declare const tup: [number, string]; declare const an: any; declare const n: number; declare const x: { readonly a: number }; class Base { static St = 1; x = 1; } enum E { A } declare const o: { a: number };
// ---
s.siz;
nums.includ(1);
map.gett("a");
nunms;
prnt("a");
o["c"];
nums["a"];
nums[s];
E["C"];
E[s];
map["a"];
tup[-1];
let q: (typeof tup)[-1];
type G<T = string, U = number> = [T, U]; let q: G<1, 2, 3>;
let q: Base.x;
let q: number.a;
an<number>();
{ const n = 1; delete n; }
delete x.a;
enum E1 { A = 1, A = 2 }
function f() { lbl: for (;;) { break other; } }
function f() { lbl: lbl: for (;;) { break lbl; } }
lbl: { continue lbl; }
for (;;) { (() => { break; })(); }
break;
lbl: const z = 1; // wording: as TypeScript 7.1 says it
class A1 { get x(a: number) { return 1; } }
class A1 { set x() {} }
class A1 { set x(a = 1) {} }
class A1 { set x(...a: number[]) {} }
class A1 { set x(a?: number) {} }
class A1 { set x(a: number): void {} }
class A1 { get x<T>() { return 1; } }
class A1 { get x() {} }
class A1 { set x(a: number) { return 1; } }
abstract class A1 { abstract get x(): number; set x(a: number) {} }
abstract class A1 { abstract get x() { return 1; } }
function f() { for await (const q of nums) {} }
for await (const q of nums) {}
interface I1 { [...a: string[]]: number; }
interface I1 { [a?: string]: number; }
interface I1 { [a = 1]: number; }
interface I1 { [a: boolean]: number; }
interface I1 { [a: string]; } // differs: as TypeScript 7.1 judges it
interface I1 { [a, b]: number; }
interface I1 { [a: string, b: string]: number; }
interface I1 { [public a: string]: number; }
interface I1 { [a: "x"]: number; }
interface I1 { []: number; }
new f0?.();
o?.a`x`;
({ [n, s]: 1 });
with (o) { a; }
type T1 = [a: ...number[]];
class A2 { get x(): number { if (n > 1) return 1; } }
class A2 { get x(): number {} }
class A2 { get x() { return; } }
({ get x() {} });
({ set x(a: number) { return 1; } });
({ get x(a: number) { return 1; } });
class A2 { private get x() { return 1; } set x(v: number) {} }
class A2 { get x(): number; }
class A2 { set x(this: A2, a: number) {} }
interface A2 { get x(a: number): number; set y(); }
declare class A2 { get x(): number; set x(v: number); }
type T2 = [a: number?];
type T2 = [a?: number, b?: ...string[]];
interface I2 { [a: string,]: number; }
interface I2 { [a]: number; }
class I2 { [a, b]: number; }
class I2 { static [...a]: number; }
type I2 = { [a: string | number]: number };
type I2<T extends string> = { [a: T]: number };
type I2 = { [a: string | "x"]: number };
type I2 = { [a: `x${string}`]: number };
type I2 = { [a: any]: number };
type I2 = { [readonly a: string]: number };
lbl: for (;;) { break lbl; }
a: b: for (;;) { continue a; }
lbl: { break lbl; }
lbl: { const f = () => { break lbl; }; f(); }
break lbl;
continue lbl;
lbl: function f() {} // wording: as TypeScript 7.1 says it
lbl: { lbl: { print(1); } }
lbl: { const f = () => { lbl: for (;;) { break lbl; } }; f(); }
class A3 { static { break; } }
lbl: { class A3 { static { break lbl; } } }
new Base?.x();
new Base.St?.();
map?.get`x`;
map!.get`x`;
tup[2];
tup["-1"];
let q: Map<number>;
let q: Array<number, string>;
class G1<T, U = T> { x!: T; y!: U; } let q: G1; let r: G1<1, 2, 3>;
new an<number>();
an<number>;
let q: string.length;
let q: any.x.y;
let q: Nope.x;
async function f() { for await (const q of nums) {} }
with (nope) { a; }
class K1 { [n, s]: number; }
class K1 { [n, s]() {} } // differs: as TypeScript 7.1 judges it
({ set x(a) {} });
({ set x() {} });
({ get x(): number {} });
interface A4 { get [n](): number; [`a`]: number; [-1]: number; [("b")]: number; }
class A4 { ["a" + "b"]: number = 1; [-1] = 1; ["c"] = 2; [("d")] = 1; }
type A5 = { set x(a) };
type H1<T> = T[]; let q: H1; let r: H1<1, 2>;
interface H2<T, U = T> { a: T; b: U } let q: H2; let r: H2<1, 2, 3>;
nope<number>();
new nope<number>();
nope.x<number>;
({ get x() { return 1; }, set x(a) {} });
type A6 = { get x(): number; set x(a) };
class A7 { static { for await (const q of nums) {} } }
class A8 { get x() { return 1; } set x(a) {} }
class A9 { get x() { return 1; } static set x(a) {} }
interface A9 { get x(): number; set x(a); }
