// `c["#x"]` and `C["#x"]` ask for a property that is called so, and never for the private name `#x`.
export {};
// ---
class C { #bar = 1 } const badAlways: C["#bar"] = 3;
class C { #bar = 1; "#foo" = 2; } let a: C["#foo"] = 2; let b: C["#bar" | "#foo"]; let k: keyof C = "#bar"; declare const c: C; c["#bar"]; c["#foo"];
class C { static #bar = 1; #a = 1; m() { this["#a"]; C["#bar"]; const { "#a": q } = this; } } type T = Pick<C, "#a">;
class C { #bar = 1; m(o: C) { "#bar" in o; #bar in o; o["#bar"] = 2; delete o["#bar"]; o["#bar"]?.x; } }
class C { #bar = 1 } class D extends C { "#bar" = "a"; } new D()["#bar"]; let e: D["#bar"];
class C { #bar = 1 } type T = (C | { "#bar": 1 })["#bar"]; declare const v: C | { "#bar": 1 }; v["#bar"];
class C { #bar = 1 } type T = (C & { "#bar": 1 })["#bar"]; declare const v: C & { "#bar": 1 }; const w: 1 = v["#bar"]; // differs: the property beside a private name
class C { #bar = 1 } type Q = C extends { "#bar": number } ? 1 : 2; let q: Q = 1; // differs: a private name counts as the property where types are compared
class C { #a = 1; f<T extends C>(t: T) { const { "#a": q } = t; t["#a"]; let z: T["#a"]; } }
class C { #a = 1; m() { let { "#a": q, ...r } = this; ({ "#a": q } = this); for (const { "#a": z } of [this]) {} } }
const o = { "#a": 1, b: 2 }; const n: string = o; o["#b"]; const { "#c": q } = o; type T = (typeof o)["#a"]; const s: T = "";
interface I { "#a": 1; '#b': 2; } declare const i: Omit<I, never>; const n: string = i; const m: I = { "#a": 1 }; class D implements I { "#a" = 1 as const }
const o: { "#a": 1 } = { b: 1 }; const p: { "#a": 1 } = { "#a": 2 }; const k: { a: 1 } = { "#a": 1, a: 1 };
const o: { "#a": 1; '#b': 2 } = 1; type T = { readonly "#a"?: 1; "#m"(): void; [`#q`]: 3 }; const p: T = 1;
class C { readonly #a = 1; m() { this.#a = 2; } } class D { static readonly #b = 1; m() { D.#b = 2; } }
class A { #x = 1; m() { const o = { #x: 1, "#x": 2 }; const n: string = o; } } // wording: the two are one property
class A { m() { const o = { #x() {}, a: 1 }; const n: string = o; const p = { "#x": 1 }; const q: string = p; } }
