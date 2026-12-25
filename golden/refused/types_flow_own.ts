export {};
class A1 { a = 1; }
class B1 { b = 1; }
class G1<T> { g!: T; }
interface Deep { a?: { b: unknown; c?: { d: 1 } }; u: unknown; }
interface Nothing {}
declare const wants: { constructor: unknown };
// ---
function f<T>(v: T) { if (typeIs(v, "table") && "a" in v) { return v.a; } return undefined; }
function f<T>(v: T) { if (typeIs(v, "table") && "a" in v && "b" in v) { return v.b; } return undefined; }
function f<T extends object | undefined>(v: T) { return !!v && "a" in v; }
function f<T extends object | undefined>(v: T) { return v !== undefined && "a" in v; }
function f<T>(v: T & object) { return "a" in v; }
function f<T extends Nothing>(v: T & object) { return "a" in v; }
function f<T extends Nothing | undefined>(v: T & {}) { return "a" in v; }
function f<T>(v: T & {}) { return "a" in v; }
function f<T extends string | object>(v: T & {}) { return "a" in v; }
function f<T>(v: T) { if (typeIs(v, "table") || typeIs(v, "string")) { return "a" in v; } return undefined; }
interface S1 { constructor: Callback; s: 1 } interface S2 { constructor: Callback; t: 1 } function f(v: S1 | S2) { if (v.constructor === A1) return v.s; return 0; }
function f(v: (A1 | B1) & { constructor: unknown }) { if (v.constructor === A1) { return v.a; } return 0; }
function f(v: A1 | B1) { if (v["constructor"] === A1) { return v.a; } return 0; }
function f(v: A1 | B1) { if (A1 === v["constructor"]) { return v.b; } return 0; }
function f(v: A1 | B1) { if (v["constructor"] !== A1) { return v.a; } return 0; }
function f(v: A1 | B1) { if (v["constructor"] !== A1) { return 0; } return v.a; }
function f(v: any) { if (v.constructor === A1) { return v.b; } return 0; }
function f(v: any) { if (v.constructor === G1) { return v.b; } return 0; }
function f(v: G1<number> | B1) { if (v["constructor"] === G1) { return v.b; } return 0; }
function f(v: A1 | string) { if (v["constructor"] === A1) { return v.b; } return 0; }
function f(v: A1 | B1, c: () => A1) { if (v["constructor"] === c) { return v.b; } return 0; }
function f(v: A1 | B1, c: new () => A1) { if (v["constructor"] === c) { return v.b; } return 0; }
function f(v: A1 | B1, c: { a: 1 }) { if (v["constructor"] === c) { return v.b; } return 0; }
function f(v: A1 | B1, c: any) { if (v["constructor"] === c) { return v.b; } return 0; }
function f(v: A1 | B1, c: typeof A1 | typeof B1) { if (v["constructor"] === c) { return v.b; } return 0; }
function f(v: A1 | B1) { switch (v["constructor"]) { case A1: return v.a; } return 0; }
class Q { get a() { if (math.random() > 0.5) { return 0; } } set a(v: number) {} }
class Q { set a(v: number) {} get a() { if (math.random() > 0.5) { return 0; } } }
class Q { get a() { if (math.random() > 0.5) { return 0; } } set a(v: number | undefined) {} }
class Q { get a() { if (math.random() > 0.5) { return 0; } } set a(v: any) {} }
class Q { get a() { if (math.random() > 0.5) { return 0; } } set a(v) {} }
class Q { get a() { if (math.random() > 0.5) { return 0; } } set a(v: never) {} }
class Q { get a() {} set a(v: number) {} }
class Q { get a() {} set a(v: never) {} }
class Q { get a() { while (true) {} } set a(v: number) {} }
class Q { static get a() { if (math.random() > 0.5) { return 0; } } set a(v: number) {} }
class Q { get a() { return "x"; } set a(v: number) {} }
const q = { get a() { if (math.random() > 0.5) { return 0; } }, set a(v: number) {} };
function f(l: number | string, m: number): number { if (l == m) { return l; } return 0; }
function f(l: number | string): number { if (l == +l) { return l; } return 0; }
function f(l: number | string): number { if (l == 1) { return l; } return 0; }
function f(l: boolean | A1, m: string): A1 { if (l == m) { return l; } return new A1(); }
function f(l: 1 | "a" | boolean, m: number): 1 { if (l == m) { return l; } return 1; }
function f(x: unknown) { switch (typeof x) { case "symbol": const s: symbol = x; return s; } return undefined; }
function f(x: unknown) { if (typeof x === "symbol") { const s: symbol = x; return s; } return undefined; }
function f(x: {} | undefined) { if (typeof x === "symbol") { const s: string = x; return s; } return undefined; }
function f(x: string | A1) { if (typeof x === "symbol") { const s: number = x; return s; } return undefined; }
function f(d: Deep) { type C = typeof d.a.b; return undefined! as C; }
function f(d: Deep) { if (d.a) { type C = typeof d.a.c.d; return undefined! as C; } return 0; }
function f(d: Deep) { type C = typeof d.u.b; return undefined! as C; }
function f(d: unknown) { type C = typeof d.a; return undefined! as C; }
function f(d: Deep | undefined) { type C = typeof d.a; return undefined! as C; }
function f(d: Deep) { return d.a.b; }
class Z { a?: { b: 1 }; f() { type C = typeof this.a.b; return undefined! as C; } }
declare const p: (x: unknown) => x is { a: 1; b: { c: 2 } }; const n: number = p;
declare const p: (x: unknown) => asserts x is { a: 1 }; const n: number = p;
declare const p: { f(): (x: unknown) => x is { a: 1 } | { b: 1 } }; const n: number = p.f();
class M { m(): this is { a: 1 } { return true; } } class N extends M { m() {} }
