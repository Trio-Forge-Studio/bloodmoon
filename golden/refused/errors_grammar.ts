// Grammar that TypeScript checks once it has read a file: `using`, `accessor`, `unique symbol`, `this += 1`.
// ---
export {}; for (using a of [null]) { print(a); }
export {}; for (using of of []) {}
export {}; for (using of []) {}
export {}; for (using c in {}) {} for (await using d in {}) {}
export {}; async function f() { for (await using b of [null]) {} } for (await using b of [null]) {} class C { static { for (await using b of [null]) {} } } function g() { for (await using b of [null]) {} }
export {}; async function f() { for await (using c of [null]) {} for await (await using c of [null]) {} }
export {}; declare using a: null; declare await using b: null, c: null; declare using { d }: { d: 1 };
export {}; declare namespace N { export using c: null; await using d: null; using { e }: { e: 1 }; }
export {}; using a; using b, c; using { d }; await using e; export using g; if (1) using h;
export {}; const using = 1; using; using⏎let i = 1; for (using of [2]) {} for (using = 1; ; ) {}
export {}; declare const list: string[]; for (using a of list) { a = ""; }
export {}; type T = { model: 1; [p in P]: void }; interface I { [p in P]: 1; a: 2 } class C { [p in P]: 1 = 1; [p in Q]() {} } type U = { [p in P](): 1; [(p in P)]: 1 };
export {}; declare const x: Promise<string>; async function f() { class C { [await x] = await x; static [await x] = await x; [await x]() {} } } function* g() { class C { [yield 1] = yield 2; static [yield 3] = yield 4; } } // differs: a class in a generator
export {}; async function f() { enum E { a = await 1, b = yield 1 } } function* g() { enum E { a = yield 1 } } enum F { a = await 1 }
export {}; class C { static { let arguments = 1; let eval = 1; const x = arguments; } m() { let arguments = 1; function eval() {} } f(eval: 1, arguments: 2) {} } let arguments = 1;
declare module `M1` { 1; }⏎declare module `M${2}` { let x: 1; }⏎export {};
export {}; class A { m() { this **= 1; this *= 2; this += 1; this = 1; this ||= 1; this -= "a"; } }
export {}; class A extends await<string> {} class B extends yield<string> {} class C extends await {} // differs: `await` where a class is extended
export {}; import<T> const a = import<string, number>; const b = import<string>("./x"); const c = import; // differs: names in the type arguments of `import`
export {}; declare global { export { globalThis as global } export default 1; export = 2; } // differs: names that are not of this module
export {}; let v: yield; let w: await; let u: static; type X<yield> = yield; function f(this: yield) {} async function g() { let x: await; }
export {}; class C { @dec accessor a = 1; accessor b?: 1; accessor ["c"] = 1; static accessor d; declare accessor e; readonly accessor f = 1; accessor() {} accessor⏎g = 1; } accessor export { }; accessor const h = 1; // differs: a property named `accessor`
export {}; declare const {}: unique symbol; declare let { a }: { a: 1 }, b: unique symbol, c: unique symbol; declare function f<T = unique symbol>(): void; class C { readonly a: unique symbol; static b: unique symbol; static readonly c: unique symbol; } type U = unique symbol; type V = unique string;
export {}; let r = [1][-01]; let s = -(01); let t = - 01; let u = +01; -08; -0b2;
export {}; class C { #a = 1; static f(o: C) { delete o.#a; delete o?.#a; o?.#a; o?.x.#a; } public #b = 1; private static #c() {} declare #d: 1; readonly #e = 1; abstract #f; #constructor = 1; #constructor() {} } exports.#nope = 1;
export {}; const foo = { a!, b?, c!: 1, d?: 2, e?() {}, f!() {} }; declare let a: 1, b: 1;
export {}; class C { get isFile(): this is string { return true; } x: this is string; m(y: this is string): this is string { return true; } set p(z: this is string) {} } let x: this is string; type T = this is string; function f(): this is string { return true; }
