declare const o: unknown;
// ---
class X { private a = 1; c = 2; } const k: keyof X = "a";
class X { private a = 1; c: X["a"] = 2; } const k: keyof X = "a";
class X { private a = 1; c: number = 2; } type T3 = keyof X; const k: T3 = "a";
type T2 = X["a"]; class X { private a = 1; c: number = 2; } const k: keyof X = "a";
class X { private a = 1; protected b = 2; c = 1; } const k: { [K in keyof X]: 1 } = { a: 1, b: 1, c: 1 }; const p: Pick<X, "a"> = {}; const q: Omit<X, "c"> = { a: 1 }; // wording: the type written for a mapped property
class X { private a = 1; } const k: keyof X = "a"; const j: X[keyof X] = 1; const i: Partial<X> = { a: 1 };
class X { [this.x] = 1; x = 1; } class Y { [this]() {} static [(() => this)()]() {} static [this.name]() {} } class Z { a = { [this.b]: 1 }; b = "x"; } // differs: what `this` is in a name is not looked at
class X { m() { class I { [this.k] = 1; } } k = "a"; } // differs: what `this` is in a name is not looked at
class X { private a = 1; b = 2; } type G<T> = { [K in keyof T]: T[K] }; const g: G<X> = { b: 1 }; const h: Pick<X, "b"> = new X(); function f<T extends X>(t: T, k: keyof T) { return t[k]; } f(new X(), "a"); const r: Readonly<X> = { b: 1 }; const q: Record<keyof X, 1> = { b: 1 }; const n: Required<X> = new X();
declare class L { protected a: number; b: number; } declare function pick<T, K extends keyof T>(t: T, k: K): T[K]; pick(new L(), "a"); const z: number = pick(new L(), "b"); const s = { ...new L() }; s.a;
declare const p: Partial<Part>; const c1: Partial<WritableInstanceProperties<Part>> = { Name: "a", Anchored: true };
export default class A {} export default class Q {}
export default class {} export default class {}
export default class A {} export default 1;
export default 1; export default class A {}
export default 1; export default 2;
export default function f() {} export default class Q {} // differs: 2323 and what comes with it
export default function () {} export default 1;
const a = 1; export default a; export default class Q {} // differs: 2323 and what comes with it
export default interface I {} export default class Q {} export default class R {}
const a = 1; export { a as default }; export default class Q {} // differs: 2323 and what comes with it
export default class A {} export default class B {} export default class C {}
class X { private a = 1; #b = 2; c = 3; m() {} f = () => 1; } const s = { ...new X() }; s.a; s.c; s.m; s.f; const { c, ...r } = new X(); r.a; r.f; r.m;
