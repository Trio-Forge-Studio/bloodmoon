// Members of declared classes, private names and `super`.
// ---
export {}; declare module "bar" { class C { static x = 3; y = 4; fn() {} } let n; export let q; export = n; } declare namespace N { class D { x = 1; static readonly z = 2; readonly w = [1]; } let m; export const k = m; }
export {}; class C { static { let arguments = 1; let eval = 1; } m() { let arguments = 1; } static { function eval() {} } }
export {}; class C { #f = 1; m(x: any) { x.#f; x.#g; x.#g = 1; x?.#h; } }
export {}; class C { declare #a() declare #b: 1; private #c() {} abstract #d(): void; declare #e; }
export {}; class B {} class D extends null { private t: 1; constructor() { this.t; super(); } } class E extends null { t: 1; constructor() { this.t; } } class F extends B { t: 1; constructor() { this.t; super(); } }
export {}; class C { constructor(p: any): p is C {} set a(v: any): v is 1 {} } type F = new (a: any) => a is 1; interface I { new (a: any): a is 1; (a: any): a is 1; m(a: any): a is 1; b: a is 1 }
class P { x() {} static y() {} static z = 1; w = 1 } class Q extends P { a() { super.y(); super.z; super.w; super.v; } static b() { super.x(); super.w; } }
export {}; class C { static { let arguments = 1; let eval = 1; function f(eval: number) {} } m() { let arguments = 1; } }
export {}; async function* test(x: Promise<string>) { class C { [await x] = await x; } }
export {}; async function* test(x: Promise<string>) { class C { [await x] = 1; [yield 1] = 2; } }
export {}; function* test(x: string) { class C { [yield 1] = 2; } }
export {}; class C { #f = 1; m(v: object) { return #f in v; } }
export {}; class C { static #f = 1; static { class D { static { #f in C; } } } }
export {}; const g = { get a() { return 4; }, set a(n: string) { } }; const h = { x = 1, y = 2 }; let z = 1; const i = { z = 2 }; const j = { z = zz };
export {}; const g = { get a() { return 4; }, set a(n: string) { } }; const h = { set b(n: string) {}, get b() { return 1; } }; class C { get a() { return 1; } set a(n: string) {} }
export {}; class C { [Symbol.iterator] = 1; ["a" + ""] = 1; [1 + 1] = 2; static ["b" + "c"]: 1; } function* g() { class C { [yield 1] = yield 2; static [yield 3] = yield 4; } } // differs: a `yield` in the field of a class
