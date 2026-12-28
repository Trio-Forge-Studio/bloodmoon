// Properties that assignments give a function: which assignments count, what type each has, and
// what is read too early.
// ---
function f(a: number) { return a; } f.a = 1; f.a = () => 2; f.b = () => 1; f.b = 2; f.c = () => 1; f.c = () => "x"; const u: never = f.a; const v: never = f.b; // differs: as TypeScript 7.1 judges it
function f() {} f.d = []; f.d.push(1); f.h = (x) => x; f.i = undefined; f.i = 3; f.g = f.g || 1; const u: never = f.i; // differs: as TypeScript 7.1 judges it
function f() {} f.k += 1; f["j"] = 1; f[0] = 2; type K = keyof typeof f; const k: never = "" as K; // wording: as TypeScript 7.1 says it
function f() {} f.a = 1; if (f.a) f.l = "x"; else f.l = 2; const u: never = f; const v: never = f.l; function late() { f.m = 1; return f.l; } // wording: as TypeScript 7.1 says it
function f() {} print(f.n); f.n = 1; print(f.n); function read() { return f.n; } { f.o = 1; { f.p = 2; } }
let g = () => 1; g.a = 1; const h = () => 1; { h.a = 1; { h.b = 1; } } const u: never = h; { const q = () => 1; { q.a = 1; } q.b = 2; const v: never = q; }
const paren = (() => 1); paren.a = 1; const as = (() => 1) as () => number; as.a = 1; const obj = { m() {} }; obj.m.x = 1;
interface T { (): void; tag: string; opt?: number } const t: T = () => {}; t.tag = "a"; t.opt = 2; t.no = 3; const t2: T = () => {}; t2.opt = 1; const t3: T = () => {}; t3.tag = 1; const t4: () => void = () => {}; t4.a = 1; // differs: as TypeScript 7.1 judges it
early.x = 1; const early = () => 1; hoist.x = 1; function hoist() {} const u: never = hoist; // differs: as TypeScript 7.1 judges it
function outer() { function inner() {} inner.z = 1; const r: never = inner; return inner; } const z: never = outer(); const n: { (): void; z: number; y: number } = outer();
declare function amb(): void; amb.x = 1; function ov(a: string): string; function ov(a: number): number; function ov(a: any) { return a; } ov.x = 1; const u: never = ov; function gen<T>(a: T) { return a; } gen.x = 1; const v: never = gen; // wording: as TypeScript 7.1 says it
function self1() { return self1.count; } self1.count = 0; const u: never = self1(); function self2() { return self2.count + 1; } self2.count = self2(); const c1 = () => c1.n; c1.n = 1; const c2 = () => c2.n; c2.n = c2(); // differs: as TypeScript 7.1 judges it
const fe = () => {}; fe.a = 1; class C { x = (fe.b = 1); static { fe.d = 1; } m() { fe.e = 1; } } function pass(cb: (() => void) & { a: string }) {} pass(fe);
const rd = () => 1; rd.a = 1 as const; rd.b = { x: 1 as const, y: "s" }; rd.c = "a" as "a" | "b"; const u: never = rd; const nn = () => 1; nn.a = null!; nn.b = undefined; nn.c = [1, "a"]; nn.d = nn.e = 2; const v: never = nn;
function go() {} go.to = (x: number) => x; go.to = (x: string) => x; const u: never = go.to; const own = () => 1; own.f = function () { return this.g; }; own.g = 1; const v: never = own; // differs: as TypeScript 7.1 judges it
const FC = (p: { a: number }) => p.a; FC.label = "FC"; declare let either: typeof FC | { (p: { a: number }): number; label: number }; const w: never = either.label; const { label, ...others } = FC; const x: never = label; const y: never = { ...FC }.label;
function gen<T>(v: T) { const inner = () => v; inner.held = v; inner.list = [v]; return inner; } const g = gen("a"); const a: string = g.held; const b: string[] = g.list; const c: number = g.held;
