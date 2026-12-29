// Properties that assignments give a function under a constant key: which keys name one, what type each
// property has, and which values ask for the type of their own place.
const key = "o";
const other = "p";
declare const mark: unique symbol;
enum E { A, B = "b", C = "c d" }
declare const maybe: boolean;
declare function same<T>(v: T): T;
declare function plain(v: string): string;
declare function either<T extends number>(v: T): T; declare function either(v: string): string;
// ---
function f() {} f[key] = 1; f[mark] = true; f[E.A] = "a"; f[E.B] = 2; const a: string = f.o; const b: string = f[mark]; const c: number = f[0]; const d: string = f.b;
function f() {} f[key] = 1; f[key] = "a"; f.o = true; const a: never = f.o; function late() { const b: never = f[key]; }
const f = () => 1; f[key] = 1; f.early = "a"; f[mark] = 1; f[E.A] = 1; f[E.C] = 1; const a: string = f; // wording: as TypeScript 7.1 says it
function f() {} f[key] = 1; const a: string = f; // wording: as TypeScript 7.1 says it
function f() {} f[key] = 1; const a: never = "" as keyof typeof f;
let name = "o"; function f() {} f[name] = 1; print(f[name]); // wording: as TypeScript 7.1 says it
declare const text: string; function f() {} f[text] = 1; const g = () => 1; g[text] = 1; // wording: as TypeScript 7.1 says it
declare const two: "x" | "y"; function f() {} f[two] = 1; // wording: as TypeScript 7.1 says it
declare const any: any; function f() {} f[any] = 1; f[nothing] = 1; // wording: as TypeScript 7.1 says it
function f() {} f[(key)] = 1; f["a" + "b"] = 1; f[-1] = 1; f[plain("a")] = 1; print(f.o); // wording: as TypeScript 7.1 says it
const K = { deep: "deep" } as const; function f() {} f[K["deep"]] = 1; print(f.deep); // wording: as TypeScript 7.1 says it
const K = { deep: "deep" }; function f() {} f[K.deep] = 1; print(f.deep); // wording: as TypeScript 7.1 says it
function f() {} f[key] = { a: 1 }; const a: number = f.o; // differs: as TypeScript 7.1 judges it
function f() {} f[key] = [1]; const g = () => 1; g[key] = []; const h = () => 1; h[key] = (n) => n; h[other] = function () {}; // differs: as TypeScript 7.1 judges it
function f() {} f[key] = maybe ? 1 : { a: 1 }; f[other] = undefined ?? [1]; f[E.B] = ([1]); f[mark] = [1] as const; // differs: as TypeScript 7.1 judges it
function f() {} f[key] = same(1); f[other] = new Map([["a", 1]]); f[E.B] = [1].map((n) => n); f[mark] = [1].filter((n) => n > 1); f[E.A] = either("a"); // missed: TypeScript 7.1 takes it
let n = 1; function f() {} f[key] = `a${n}`; // missed: TypeScript 7.1 takes it
function f() {} f.o = 1; f[key] = { a: 1 }; // missed: TypeScript 7.1 takes it
function f() {} f.o = () => 1; f[key] = 2; f[key] = () => "x"; // missed: TypeScript 7.1 takes it
function f() {} f[key] = f[key]; f[other] = f[mark]; f[mark] = f[other];
function f() { return f[key]; } f[key] = f();
const f = () => 1; const k = f(); f[k] = 1;
const f = () => 1; const K = { a: "a", run: f } as const; f[K.a] = 1;
const f = () => 1; const K = { a: "a", b: f(), c: new Map([["a", f]]) } as const; f[K.a] = 1; const a: string = f.a;
const f = () => "a" as const; f.b = "b" as const; f[f.b] = 1;
function f(): "a" { return "a"; } const k = f(); f[k] = 1; // missed: a circle that TypeScript only finds when `k` is the first to ask what `f` holds; the Luau would be right
function f() {} f[key] = 1; f[f.o] = 1; // differs: TypeScript reads the key once, while it does not know `f.o` yet, and says so too
function f() {} f[late] = 1; const late = "x"; print(f.x);
function f() {} print(f[key], f.o); f[key] = 1; f.early = 1; function g() {} print(g.early); g.early = 1; g[key] = 1; const early = "early"; g[early] = 2;
function f() {} f[key] += 1; f[other] ??= 1; [f[E.B]] = [1]; f?.[key] = 1; // wording: as TypeScript 7.1 says it
function f() {} f[key] = void 0; f.b = void 0; f[other] = void 1; // missed: TypeScript 7.1 takes it
function f() {} f?.q = 1;
class C { static m() {} } C[key] = 1; C.m[key] = 1; const o = { m() {} }; o.m[key] = 1; (() => 1)[key] = 1; function g(cb = () => {}) { cb[key] = 1; }
let f = () => 1; f[key] = 1; f.p = 1; f = () => 2; // differs: as TypeScript 7.1 judges it
const f = () => 1; f[key] = 1; const g: typeof f = () => 2; const h: typeof f = {}; const i: { (): number; o: string } = f;
const f = () => 1; f[mark] = 1; const a: typeof f = () => 2; const g = () => 1; g[E.B] = 1; const b: typeof g = () => 2; const h = () => 1; h[key] = 1; h[mark] = 1; h.x = 1; const c: typeof h = () => 2; // wording: as TypeScript 7.1 says it
interface F { (): void; o: { a: number }; p?: (n: number) => number } const f: F = () => {}; f[key] = { a: "a" }; f[other] = (n) => "x"; f[E.B] = 1; // differs: as TypeScript 7.1 judges it
interface F { (): void; o: number; p: number } const f: F = () => {}; f[key] = 1;
function f() {} { const key = "inner"; f[key] = 1; { f[other] = 1; } } function g() { f[E.B] = 1; } print(f.inner);
function outer<T>(v: T) { const f = () => f[key]; f[key] = v; return f; } const a: string = outer(1).o; const b: string = outer(1)();
namespace N { export function f() {} export const k = "k"; f[k] = 1; } N.f[key] = "a"; const a: string = N.f.k; const b: number = N.f.o; // differs: as TypeScript 7.1 judges it
function f() {} namespace f { export let o = 1; } f[key] = "a";
function f() {} namespace f { export const x = 1; } f[key] = "a";
function f() {} f[key] = 1; f[key] = 2; delete f[key]; const { o, [other]: q } = f; const a: string = o; // wording: as TypeScript 7.1 says it
declare const text: string; function f() { return `${f[text]}`; } f[key] = 1; function g() { return `${g.no}`; } g[text] = 1; function h() { return h.no; } h.x = 1; // differs: as TypeScript 7.1 judges it
