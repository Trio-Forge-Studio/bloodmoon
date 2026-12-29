// Private and protected members are no keys, and marked keys need an index signature.
// ---
class A { private a = 1; b = 2; get() { return this.a; } } const k: keyof A = "a"; print(k);
// ---
class A { private a = 1; b = 2; get() { return this.a; } } const k: Pick<A, "a"> = undefined!; print(k);
// ---
class A { protected a = 1; b = 2; get() { return this.a; } } const n: A["a"] = 1; print(n);
// ---
class A { private a = 1; b = 2; get() { return this.a; } } declare const i: A; const o: { a: number } = { ...i }; print(o);
// ---
class A { private a = 1; b = 2; get() { return this.a; } } declare const i: Readonly<A>; print(i.a);
// ---
class A { private a = 1; b = 2; get() { return this.a; } } declare const i: A; const o = { ...i }; o.get();
// ---
class A { private a = 1; b = 2; get() { return this.a; } } export function f<T extends A>() { const k: keyof T = "a"; return k; }
// ---
export function f<T>(p: T & null) { const y: {} = p; return y; }
// ---
export function f<T>(p: T & null) { const y: T & {} = p; return y; }
// ---
declare const k: number & { readonly mark: 1 }; const o = { x: 1 }; print(o[k]);
// ---
declare const k: string & { readonly mark: 1 }; const o: Record<number & { readonly mark: 1 }, 1> = {}; print(o[k]);
// ---
type P = { x: { v: string }; y: { v: number } }; declare const h: { [K in keyof P]: (p: P[K]) => void }; export function f<K extends keyof P>(k: K) { h[k](1); }
// ---
type P = { x: { v: string }; y: { v: number } }; declare const h: { [K in keyof P]: (p: P[K]) => void }; export function f<K extends keyof P>(k: K) { const n: number = h[k]; return n; } // wording: TypeScript looks at the bound first
