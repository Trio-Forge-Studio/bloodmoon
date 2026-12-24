export {};
declare const n: number; declare const s: string; declare const b: boolean; declare const u: unknown; declare const nums: number[]; declare const maybe: number[] | undefined;
declare const o: { a: number; b: string; c?: number; f: boolean; list: number[] }; declare const on: { a: number; in: { x: number; y?: number } } | undefined; declare const k: "a" | "b"; declare const ka: "a" | "c";
// ---
function f(a: unknown): c is number { return true; }
function f(a: string): a is number { return true; }
function f(a: string | number): a is number { return true; }
function f(...a: unknown[]): a is number[] { return true; }
function f({ a }: { a: unknown }): a is number { return true; }
function f([a]: unknown[]): a is number { return true; }
function f({ x: { a } }: { x: { a: unknown } }): a is number { return true; }
function f(a: unknown): a is number { return 1; }
function f(a: unknown): a is number { return "a"; }
function f(a: unknown): a is number { }
function f(a: unknown): asserts a is number { return true; }
function f(a: unknown): asserts a { }
function f(a: string): asserts a is number { }
function f(a: string): asserts c is number { }
function f(a: string): asserts c { }
function f(a: string): this is number { return true; }
const f = (a: string): a is number => true;
const f = (a: unknown): c is number => true;
type F = (a: string) => a is number;
type F = (a: unknown) => c is number;
interface I { m(a: string): a is number }
interface I { m(a: unknown): c is number }
interface I { m(): this is { a: number } }
interface I { new (a: unknown): a is number }
interface I { (a: string): a is number }
declare function f(a: string): a is number;
class C { m(a: string): a is number { return true; } }
class C { m(): this is { a: number } { return true; } }
class C { get a(): this is C { return true; } }
let x: s is number;
type T = s is number;
function f(a: s is number) {}
type F = (a: unknown) => asserts a; const as: F = (a) => {}; as(u);
const as = (a: unknown): asserts a => {}; as(u);
const as = (a: unknown): asserts a is number => {}; as(u); const y: number = u;
const as: (a: unknown) => asserts a = (a) => {}; as(u);
const x = { as(a: unknown): asserts a {} }; x.as(u);
const x: { as(a: unknown): asserts a } = { as(a) {} }; x.as(u);
declare const m: { [k: string]: (a: unknown) => asserts a }; m["a"](u);
declare const m: ((a: unknown) => asserts a)[]; m[0](u);
class C { as(a: unknown): asserts a {} } const x = new C(); x.as(u);
class C { as(a: unknown): asserts a {} } const x: C = new C(); x.as(u);
class C { as(): asserts this {} } const x = new C(); x.as();
class C { as(): asserts this is { a: number } {} } const x: C = new C(); x.as(); const y: number = x.a;
class C { as(a: unknown): asserts a {} m() { this.as(u); } }
function as(a: unknown): asserts a {} const as2 = as; as2(u);
function as(a: unknown): asserts a {} as(typeIs(u, "number")); const y: number = u;
function as(a: unknown): asserts a {} const y = as(u);
function as(a: unknown): asserts a {} (as)(u);
function as(a: unknown): asserts a {} (as as typeof as)(u);
function as(a: unknown): asserts a {} function f(as2: typeof as) { as2(u); }
function as(a: unknown): asserts a {} function f(as2 = as) { as2(u); }
const g: (a: unknown) => a is string = (a: unknown): a is number => true; // wording: why the guards do not agree
const g: (a: unknown) => a is string | number = (a: unknown): a is number => true;
const g: (a: unknown) => a is number = (a: unknown) => true;
const g: (a: unknown) => a is number = a => typeIs(a, "number");
const g: (a: unknown) => a is number = a => typeIs(a, "string"); // wording: why the guards do not agree
const g: (a: unknown) => boolean = (a: unknown): a is number => true;
const g: (a: unknown, c: unknown) => a is number = (a: unknown, c: unknown): c is number => true; // wording: why the guards do not agree
const g: (a: unknown, c: unknown) => a is number = (x: unknown, c: unknown): x is number => true;
const g: (a: unknown) => asserts a is number = (a: unknown): a is number => true;
interface A { m(): this is { a: 1 } } interface B { m(): this is { b: 1 } } declare const a: A; const x: B = a; // wording: why the guards do not agree, and how a type is shown
nums.filter((x): x is string => true);
nums.filter((x): x is 1 => x === 1).push(2);
