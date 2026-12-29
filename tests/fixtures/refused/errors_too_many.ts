// Programs with one thing wrong and more that looks wrong and is not.
// ---
function f1<T>(x: T) { if (x && typeof x === "object" && "a" in x) { x.a; } } // wording: the text proposes `is` for "object"
function f1<T>(x: T) { return !!x && "a" in x; }
function f1<T>(x: T) { if (x && "a" in x) { } if (typeof x === "object" && x !== undefined && "a" in x) { } if (x !== undefined && "a" in x) {} }
function f1<T extends object>(x: T, y: T | undefined, z: T & { b: 1 }) { "a" in x; y && "a" in y; "a" in z; }
function f1<T>(table: T, y: NonNullable<T>, u: unknown, d: defined, e: {}, o: object | string) { "a" in table; "a" in y; "a" in u; "a" in d; "a" in e; "a" in o; }
function f1<T extends string | object, U extends { a: 1 } | undefined>(t: T, u: U) { "a" in t; "a" in u; if (typeof t === "object") { "a" in t; } if (u) { "a" in u; } }
function f<A>(value: A) { if (typeof value === "object" && value !== undefined && "prop" in value) { const v = value; const w: number = v.prop; } }
interface I { q: 1 | 2 | 3 } interface J { q: number; r: 1 } class E { r = 2 } interface E extends I {} class F extends E { q!: 1; r = 1; } class G extends E { r!: number }
declare const obj: [number | undefined, string | undefined]; let c0: number | undefined; let c1: string | undefined; ([c0, c1] = obj); let d: number = c0; ([c0 = 1, c1 = "a"] = obj); let e: number = c0; let g: string = c1;
type T70<T extends string> = { x: T }; type T72<T extends number> = { y: T }; type T74<T extends number, U extends string> = { x: T, y: U }; type T75<T> = T extends T74<infer U, infer U> ? T70<U> | T72<U> | T74<U, U> : never; type T76<T> = T extends T74<infer U, infer V> ? T70<V> | T72<U> | T70<U> : never;
class A { static #foo = 1; static #m() {} } class B extends A {} const w: typeof A = class {}; const v: typeof A = B; class C { static #x = 1; static y = 1 } const u: typeof C = class { static y = 2 }; const s: C = new A(); class D { #x = 1 } const t: D = {};
function f<A, B extends A, T, U extends T>(p1: { [P in B as `p_${P & string}`]: U }, p2: { [Q in A & string as `p_${Q & string}`]: T }, q: { [Q in B as `q_${Q & string}`]: T }) { p2 = p1; q = p1; }
function f<A extends string, B extends A, T, U extends T>(x: { [P in A as `p_${P}`]: U }, y: { [Q in B as `p_${Q}`]: T }, z: { [Q in B as `q_${Q}`]: T }, w: { [Q in B as Exclude<Q, "a">]: T }, v: { [Q in A as Exclude<Q, "a">]: U }) { y = x; x = y; z = x; w = v; v = w; y = w; }
interface I { q: number } class E { r = 2 } interface E extends I {} class F extends E { get q() { return 1; } } abstract class G { abstract a: number; b = 1; } class H extends G { get a() { return 1; } get b() { return 2; } } class K extends G { a!: number; b!: number }
type ArgumentType<T extends (x: any) => any> = T extends (a: infer A) => any ? A : any; type T24 = ArgumentType<(x: string, y: string) => number>; type T25 = ArgumentType<Function>; type T26 = ArgumentType<(x: string) => void>;
type A<T extends string> = any; let x: A<number>; let y: A<"a">;
type A<T extends string, U = 1> = any; let x: A<number, 2, 3>; let y: A;
