export {};
declare const n: number; declare const s: string; declare const b: boolean; declare const u: unknown; declare const nums: number[]; declare const maybe: number[] | undefined;
declare const o: { a: number; b: string; c?: number; f: boolean; list: number[] }; declare const on: { a: number; in: { x: number; y?: number } } | undefined; declare const k: "a" | "b"; declare const ka: "a" | "c";
// ---
function f(...a: number[],) {}
const f = (...a: number[],) => 1;
const [a, ...c,] = nums;
const { a, ...c, } = o;
let c: number[]; [...c,] = nums;
type F = (...a: number[],) => void;
declare namespace N { declare const x: number; }
declare global { declare const zz: number; }
let async: number; for (async of nums) { }
let async: number[] = []; for (async = []; ; ) { break; }
if (b) const x = 1;
if (b) let x = 1;
if (b) function f() {}
if (b) class C {} // missed: TypeScript 7.1 refuses it
if (b) enum E { A }
if (b) interface I {}
if (b) type T = 1;
while (b) const x = 1;
for (;;) let x = 1;
function f() { "use strict"; }
function f(a = 1) { "use strict"; }
function f({ a }: { a: number }) { "use strict"; }
function* g(): Generator<number>; function* g(): Generator<number> { }
declare function f(a = 1): void;
declare function f({ a }: { a: number }): void;
declare function f({ a } = o): void;
type F = (a = 1) => void;
type F = { m(a = 1): void };
abstract class C { abstract m(a = 1): void; }
let c: number[]; [...c] = nums;
let c: number[]; [...c /* , */] = nums;
let c: { a: number }; ({ ...c } = o);
let c: { a: number }; ({ ...c, } = o);
if (b) class C { a = 1; } // missed: TypeScript 7.1 refuses it
if (b) class C {} else class D {} // missed: TypeScript 7.1 refuses it
while (b) class D {} // missed: TypeScript 7.1 refuses it
for (const x of nums) class D {} // missed: TypeScript 7.1 refuses it
if (b) function f() { return 1; }
if (b) function f() { return g(); } else function g() { return 1; }
if (b) if (b) class C {} // missed: TypeScript 7.1 refuses it
do class C {} while (b); // missed: TypeScript 7.1 refuses it
if (b) class C {} print(C); // missed: TypeScript 7.1 refuses it
if (b) namespace N { export const x = 1; }
if (b) var x = 1;
if (b) export const x = 1;
if (b) declare const x: number;
if (b) type T = number; let y: T = 1;
for (async of nums) {}
async function f() { let async = 1; for (async of nums) {} }
let async = 1; for (async.toString of nums) {}
function f(a = 1) { "use strict"; print(1); }
function f(a: number) { "use strict"; print(1); }
function f(a = 1) { "a"; "use strict"; }
function f(a = 1) { print(1); "use strict"; }
const f = (a = 1) => { "use strict"; };
const f = (...a: number[]) => { "use strict"; };
class C { m(a = 1) { "use strict"; } }
const x = { m({ a }: { a: number }) { "use strict"; } };
declare function f(...a: number[],): void;
declare class C { m(...a: number[],): void; m2(a?: number): void; }
declare class C { m(a = 1): void; }
interface I { m(a = 1): void }
interface I { m({ a = 1 }: { a?: number }): void }
interface I { new (a = 1): void }
type F = new (a = 1) => object;
type F = ([a = 1]: number[]) => void;
class C { constructor(a = 1); constructor(a: number) {} }
class C { m(a = 1): void; m(a: number) {} }
abstract class C { abstract m({ a = 1 }: { a?: number }): void; }
class C { *m(): Generator<number>; *m(): Generator<number> { } }
declare function* f(): Generator<number>;
interface I { *m(): void }
declare namespace N { function f(): void; const x: number; class C { a: number; } }
declare namespace N { export declare function f(): void; }
declare namespace N { declare class C {} }
declare namespace N { declare interface C {} }
declare namespace N { declare type C = 1; }
declare namespace N { declare enum E { A } }
declare namespace N { declare namespace M { } }
namespace N { declare const x: number; export const y = 1; }
declare namespace N { namespace M { declare const x: number; } }
declare global { interface Foo { a: number } } const f: Foo = { a: 1 };
declare global { declare function lonely(): void; }
let x: const = 1;
let x: const[] = [1];
let x = nums as const[];
let x = <const>[1, 2]; x.push(3);
type A = Array<const>;
