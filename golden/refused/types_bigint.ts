// `bigint`, and the names of types where a class or an interface has to be.
declare const a: bigint; declare const c: bigint; declare const n: number; declare const s: string; declare const u: string | bigint; declare const nb: number | bigint; declare const anyV: any; declare const unk: unknown; declare const opt: bigint | undefined; declare const b: boolean;
declare function take(x: bigint): void; declare function gen<T extends bigint>(x: T): T; declare function id<T>(x: T): T; declare function lit<T extends 1n | 2n | "a">(x: T): T; enum E { A = 1 }
// ---
let x = a; x = 1;
const x: bigint = 1;
const x: number = a;
const x: string = a;
const x: bigint = "a";
const x: bigint = undefined;
const x: object = a;
const x: never = a;
take(1);
take("a");
take(u);
take(undefined);
gen(1);
type A = 1n; const x: A = a;
type A = 0b11n; const x: 3n = undefined! as A; const y: 4n = undefined! as A;
type A = 0o17n; const x: 14n = undefined! as A;
const x = 1n;
const x: bigint = 1n;
const x: number = 1n;
let x = 1n;
take(1n);
const x: 2n = 1n;
const x: number = -1n;
const x = -1n; const y: 1n = x;
const x = +1n;
const x = +a;
const x = -a;
if (opt === undefined) take(opt);
const x: number = a + c;
const x = a >>> c; take(x);
const x: number = a - c;
const x = a + 1;
const x = a - 1;
const x = 1 - a;
const x = 1 + a;
const x = a * n;
const x = n ** a;
const x = a | 1;
const x = nb + 1;
const x = nb - 1;
const x = nb - nb;
const x = nb + nb;
const x = nb * a;
const x = a + anyV;
const x = a - anyV;
const x = a + b;
const x = a + unk;
const x = a + {};
const x = u + a;
const x = a + E.A; // wording: names the enum
const x: `${bigint}` = "1.5";
const x: `${bigint}` = "a";
const x: `${bigint}` = "";
const x: `a${bigint}` = "a1x";
const x: `${1n}` = "1n";
type A<T> = T extends `${infer N extends bigint}` ? N : never; const x: 13n = undefined! as A<"12">;
let x = a; x += 1;
let x = a; x -= 1;
print(a < c);
print(a < n);
print(a < s);
print(a < b);
print(a === n);
print(a !== n);
print(a === s);
print(nb < a);
print(a === 1n);
if (typeof a === "bigint") print(1);
if (typeof u === "bigint") take(u); else u.size();
if (typeof u === "string") take(u); else take(u);
if (typeof u === "string") u.size(); else take(u);
if (typeof nb === "number") nb + 1; else take(nb);
if (typeof unk === "bigint") take(unk);
if (typeIs(unk, "bigint")) take(unk);
switch (a) { case 1: print(1); }
a.toString();
a.valueOf();
a.toLocaleString();
a.foo;
a["foo"];
a[0];
a();
new a();
a.size();
for (const x of a) print(x);
const o = { ...a };
const o = [...a];
const { x } = a;
const [x] = a;
const { toString } = a;
const o = { [a]: 1 };
const o = [1]; o[a];
const o: Record<string, number> = {}; o[a];
const o: Record<bigint, number> = {};
interface I { [k: bigint]: number }
type M = { [K in bigint]: number };
type K = keyof bigint; const k: K = "toString";
type K = keyof bigint; const k: K = "foo";
type T = bigint["toString"]; declare const t: T; t(); // wording: names `bigint`
type X = Exclude<string | bigint | 1n, bigint>; const x: X = a;
type X = bigint & string; const x: X = undefined!; x.foo;
type X = bigint & { _brand: 1 }; const x: X = a;
type X = 1n & 2n; const x: X = a;
type X = bigint | 1n; const x: X = a; const y: number = x;
type X = string | bigint | number; const x: X = b;
const x: 1n | 2n | string = b;
const x: -1n = 1;
const x: { a: bigint } = { a: 1 };
const x: bigint[] = [1];
const x = [a, c]; x.push(1);
const x = [a, 1]; const y: string = x;
const m = new Map<bigint, string>(); m.set(1, "x");
const m = new Set<bigint>([a]); m.has(1);
function f(x: bigint = 1) { return x; }
function f(): bigint {}
function f(): bigint { return 1; }
class C { x: bigint; }
class C { x: bigint = 1; }
class bigint {}
interface bigint {}
type bigint = 1;
enum bigint { A }
type A<bigint> = bigint;
type A<T extends bigint> = T; const x: A<string> = undefined!;
const x = a as number;
const x = 1 as bigint;
const x = n as bigint;
const x = 1n as const;
const x = a satisfies number;
math.floor(a);
const x: BigInt = a;
const x: BigInt = undefined!;
BigInt(1);
let x: bigint; take(x);
let x = b ? a : 1; x = c; x = "a";
function f<T extends bigint | number>(x: T) { return x + x; }
function f<T extends bigint>(x: T) { return x - x; } take(f(a));
function f<T extends bigint>(x: T): T { return a; }
const x: symbol = a;
const x: bigint = undefined! as symbol;
const x: true = a;
const x: E = a;
enum F { A = 1n }
enum F { A = "a".size(), B = a }
type T = { 1n: string };
const x = { 1n: 1 };
delete a;
const x: Array<1n> = [a];
const x: Partial<{ a: bigint }> = {}; take(x.a);
a?.toString();
const x = 1; const y: 1 = -x;
const x = 1; const y: -1 = -x;
const x: 1 = +1;
const x: 1 = -(1);
const x: -1 = -(1);
const x = 1n; const y: number = -x;
const x: number = [1n, 2n];
const x: number = { a: 1n };
const x: number = gen(1n);
const x: number = id(1n);
const x: number = lit(1n);
lit(3n);
const x: number = b ? 1n : "a"; // wording: looks at another member first
const x: number = b ? 1n : 2n;
let x = 1n; const y: string = x;
const x = 1n; const y: string = x;
const x = [1n] as const; const y: string = x;
const x: string = 1n + 2n;
const x: string = 1n + 1;
1n - 1;
1n < 1;
1n === 2n;
1n === 1n;
a === 2n; const x: number = a;
1n === 1;
if (a === 1n) { const x: string = a; }
if (a !== 1n) { const x: string = a; }
if (u === 1n) { const x: number = u; }
if (u === 1n) { print(1); } else { const x: number = u; }
declare const l: 1n | 2n; if (l === 1n) { const x: string = l; } else { const y: string = l; }
declare const l: 1n | 2n; switch (l) { case 1n: { const x: string = l; break; } case 2n: { const y: string = l; break; } default: { const z: string = l; } }
declare const l: { k: 1n; a: string } | { k: 2n; b: number }; if (l.k === 1n) { const q: number = l.a; } else { const q: string = l.b; }
declare const l: 0n | 1n; if (l) { const x: string = l; } else { const y: string = l; }
if (a) { const x: string = a; } else { const y: string = a; }
if (opt) { const x: string = opt; } else { const y: string = opt; }
const x: string = a && 1; // wording: looks at another member first
const x: string = a || 1;
const x: number = a && "x"; // wording: looks at another member first
const x: string = !0n;
const x: string = !1n;
1n && print(1);
if (1n) print(1);
while (0n) {}
const x: number = `${1n}`;
const x: `${bigint}` = "01";
const x: `${bigint}` = "1n";
const x: `${bigint}` = "-";
const x: `${bigint}` = "1_0";
const x: `${bigint}` = " 1";
const x: `${number}` = undefined! as `${bigint}`;
const x: `${bigint}` = undefined! as `${number}`;
const x: `${bigint | boolean}` = "q";
const x: `${-1n}` = "-2";
type A<T> = T extends `a${infer N extends bigint}` ? N : never; const x: string = undefined! as A<"a12">;
type A<T> = T extends `a${infer N extends 1n | 2n}` ? N : never; const x: string = undefined! as A<"a2">;
type A<T> = T extends `a${infer N extends bigint | number}` ? N : never; const x: string = undefined! as A<"a3">;
type A<T> = T extends `a${infer N extends bigint | string}` ? N : never; const x: number = undefined! as A<"a3">;
type A<T> = T extends `a${infer N extends bigint}` ? N : never; const x: string = undefined! as A<"a0x3">;
type A<T> = T extends [infer N extends bigint] ? N : never; const x: string = undefined! as A<[2n]>;
const x: number = undefined! as bigint | boolean | string | number | undefined;
const x: number = undefined! as symbol | bigint | boolean;
const x: number = undefined! as 1n | true;
const x: number = undefined! as 1n | true | "a" | 2;
const x: number = undefined! as bigint | void;
const x: number = undefined! as { a: bigint } | bigint;
const x: number = undefined! as (bigint | object);
const x: 1n | true = 1;
const x: number = undefined! as bigint & { a: 1 };
const x: number = undefined! as 0xffffffffffffffffffffn;
const x: number = undefined! as -0n;
const x: number = undefined! as [bigint, 1n?];
const x: number = undefined! as { [K in "a"]: bigint };
const x: number = undefined! as (x: bigint) => 1n;
type X = keyof { [K in 1n]: 1 };
type X = Record<1n, 1>;
type X = { a: 1 }[1n];
type X = [1][0n];
type X = [1][bigint];
const x = [1][0n];
const x = [1][a];
const x = "abc"[a];
const o = { a: 1 }; o[1n];
const o = { [1n]: 1 };
const o = { a: 1 }; a in o;
1n in {};
a in {};
a instanceof Error;
interface X extends bigint {}
class X implements bigint {}
class X extends bigint {}
const x = bigint;
new bigint();
a++;
let x = a; const y: string = x++;
let x = a; const y: string = -x;
let x = a; const y: string = ~x;
let x = nb; const y: string = -x;
let x = nb; const y: string = x++;
let x = nb; x -= 1;
let x = nb; x += a;
let x = opt; x++;
let x = opt; x -= a;
-opt;
+opt;
+nb;
+u;
opt + a;
a + opt;
opt < a;
u - a;
u + 1;
a >>> c;
1n >>> 2n;
a + undefined;
a - undefined;
a < undefined!;
const x: string = anyV - a;
const x: string = anyV + a;
const x: string = anyV * 1;
const x: string = anyV + 1;
const x: string = 1 + anyV;
const x: string = anyV - anyV;
const x: string = anyV + anyV;
const x: string = anyV + "a"; const y: number = anyV + "a";
function f<T extends bigint>(x: T) { const y: string = x - x; }
function f<T extends bigint>(x: T) { const y: string = x + x; }
function f<T extends bigint>(x: T) { const y: string = -x; }
function f<T extends bigint>(x: T) { const y: string = x - a; }
function f<T extends bigint>(x: T) { x < 1; x < a; }
function f<T extends bigint>(x: T) { x + "a"; x + 1; }
function f<T extends bigint | string>(x: T) { x + x; }
function f<T extends bigint>(x: T) { if (x) { const y: string = x; } }
function f<T extends bigint>(x: T) { x.foo; }
function f<T extends bigint>(x: T) { +x; }
function f<T extends bigint | number>(x: T) { let y = x; y++; x < 1; x - x; }
function f(x: 1n | "a") { return x; } const y: number = f("a"); // wording: looks at another member first
function f(x = 1n) { return x; } const y: string = f();
function f() { return 1n; } const y: string = f();
const f = () => b ? 1n : 2n; const y: string = f();
const x: () => bigint = () => 1;
const x: () => 1n = () => 1n;
const x: { a: 1n } = { a: 2n };
class C { readonly a = 1n; b = 1n; static c = 2n; } const x: string = new C().a; const y: string = new C().b; const z: string = C.c;
const { a: q = 1n } = {} as { a?: bigint }; const y: string = q;
const { a: q = 1n } = {} as { a?: string }; const y: number = q;
const x: 1n[] = [1n, 2n];
const x = new Map([[1n, 2n]]); const y: string = x;
declare const g: { (x: bigint): string; (x: number): number }; const y: number = g(a); const z: string = g(1); g("a");
declare function o(x: bigint): string; declare function o(x: number): number; o("a");
const x: PropertyKey = a;
const x: Instance = a;
const x: string[] = a;
const x: () => void = a;
const x: {} = 1n;
const x: { toString(): string } = a;
type X<T> = T extends number ? "n" : T extends bigint ? "b" : "o"; const x: number = undefined! as X<1n | 2 | string>;
type P<T> = { [K in keyof T]: T[K] }; const x: number = undefined! as P<bigint>;
type X = keyof 1n; const x: X = 1;
typeof a === "bigint" ? take(a) : print(a);
if (typeof unk === "bigint") { const x: string = unk; }
if (typeof anyV === "bigint") { const x: string = anyV; }
if (typeof u !== "bigint") { const x: number = u; }
if (typeof a !== "bigint") { const x: number = a; }
declare const o: object; if (typeof o === "bigint") { const x: number = o; }
declare const o: {}; if (typeof o === "bigint") { const x: number = o; }
function f<T>(x: T) { if (typeof x === "bigint") { const y: number = x; } }
switch (typeof u) { case "bigint": { const x: number = u; break; } case "string": { const x: number = u; } }
1n;
(1n);
1n.toString();
1n + 1n;
-1n;
!1n;
~1n;
[1n];
print({ a: 1n });
1n, 2n;
take(-1n);
const x = 1n as bigint;
const x = -1n as const;
const x = 1 as 1n;
const x = 1n as 2n;
const x = <1n>1n;
const x = 1n!;
const x = 1n satisfies number;
`a${1n}`;
throw 1n;
print(...[1n]);
for (const x of [1n]) print(x);
export default 1n;
export const x = 1n;
const x = 1.5n;
const x = 1e3n;
const x = 0x1fn; const y: string = x;
const x = 1_000n; const y: 1001n = x;
declare const x = 1n; const y: string = x;
declare const x = -1n; const y: string = x;
declare const x: { 1n: string };
const enum F { A = 1n }
const enum F { A = -1n }
enum F { A = 1n, B }
declare enum F { A = 1n }
abstract class C { abstract a: bigint; } class D extends C { a = 1; }
interface I { a: bigint } interface J extends I { a: 1n } interface K extends I { a: number }
interface I { a: bigint } interface I { a: 1n }
const [q] = [1n]; const y: string = q;
const x: bigint | string = b ? a : 1;
type T = bigint extends infer U ? U : never; const x: string = undefined! as T;
const x: ReadonlyMap<bigint, 1n> = new Map([[1, 1]]);
class X implements any {}
interface X extends any {}
class X extends any {}
const x = any;
class X implements unknown {}
interface X extends unknown {}
class X extends unknown {}
const x = unknown;
class X implements never {}
interface X extends never {}
class X extends never {}
const x = never;
class X implements undefined {}
interface X extends undefined {}
class X extends undefined {}
class X implements void {}
interface X extends void {}
class X extends void {}
const x = void;
class X implements string {}
interface X extends string {}
class X extends string {}
class X implements number {}
interface X extends number {}
class X extends number {}
const x = number;
class X implements boolean {}
interface X extends boolean {}
class X extends boolean {}
const x = boolean;
class X implements object {}
interface X extends object {}
class X extends object {}
const x = object;
class X implements symbol {}
interface X extends symbol {}
class X extends symbol {}
const x = symbol;
class C { x = 1; m() { +this.x; } }
const x = 1; const y: 1 = +x;
type A = -1; const x: A = -1; const y: 1 = x;
declare const l: -1 | 1; if (l === -1) { const x: string = l; }
declare const l: -1 | 1; switch (l) { case -1: { const x: string = l; } }
const x: -1 | 1 = -1; const y: string = -x;
const x = [-1, -2] as const; const y: string = x;
function f<T extends number>(x: T): T { return x; } const y: string = f(-1);
const x = +1; const y: string = x;
let x = +1; const y: string = x;
const x: number = +"1";
