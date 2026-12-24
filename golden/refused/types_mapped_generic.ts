type Same<S> = { [K in keyof S]: S[K] };
type Boxed<S> = { [K in keyof S]: { value: S[K] } };
type Named<S> = { [K in keyof S as K extends string ? `get${Capitalize<K>}` : never]: () => S[K] };
interface P { a: number; b?: string; readonly c: boolean }
// ---
function f<S extends P>(v: Same<S>) { return v.d; } // wording: the names of mapped types
function f<S extends P>(v: Readonly<S>) { v.a = 1; }
function f<S extends P>(v: Readonly<S>) { const w: S = v; return w; }
function f<S extends P>(v: S) { const w: Readonly<S> = v; return w; }
function f<S extends P>(v: Same<S>) { const w: P = v; return w; }
function f<S extends P>(v: Boxed<S>) { const w: P = v; return w; } // wording: the names of mapped types
function f<S extends P>(v: P) { const w: Same<S> = v; return w; } // wording: the names of mapped types
function f<S extends P>() { const w: Same<S> = { a: 1, c: true }; return w; } // wording: the names of mapped types
function f<S extends P>() { const w: Partial<S> = { a: 1 }; return w; } // wording: the names of mapped types
function f<S extends P>() { const w: Partial<S> = {}; return w; }
function f<S extends P>(v: Partial<S>) { return v.a + 1; }
function f<S extends P>(v: Partial<S>) { const w: Partial<P> = v; return w; }
function f<S extends P>(v: Same<S>) { v.c = true; }
function f<S extends P>(v: Same<S>) { v.a = 1; }
function f<S extends P>(v: { -readonly [K in keyof S]: S[K] }) { v.c = false; }
function f<S extends P>(v: { -readonly [K in keyof S]: S[K] }) { v.c = v.c; }
function f<S extends P>(v: Omit<S, "a">) { return v.a; } // wording: the names of mapped types
function f<S extends P>(v: Omit<S, "a">) { return v.c === true; }
function f<S extends P>(v: Pick<S, "a">) { return v.b; } // wording: the names of mapped types
function f<K extends keyof P>(v: Pick<P, K>) { return v.a; } // wording: the names of mapped types
function f<K extends string>(v: Record<K, number>) { return v.a; } // wording: the names of mapped types
function f<K extends string>(v: Record<K | "a", number>) { return v.a + v.b; } // wording: the names of mapped types
function f<S>(v: Same<S>) { return v.a; } // wording: the names of mapped types
function f<S extends object>(v: Same<S>) { return v.a; } // wording: the names of mapped types
function f<S extends P>(v: Named<S>) { return v.getA(); }
function f<S extends P>(v: Named<S>) { return v.a; } // wording: the names of mapped types
function f<S extends P>(v: Required<S>) { const n: string = v.b; return n; }
function f<S extends P>(v: Same<S>) { const { a, d } = v; return a; } // wording: the names of mapped types
function f<S extends P | { a: string }>(v: Same<S>) { return v.a * 2; }
function f<S extends Record<string, number>>(v: Same<S>) { return v.foo * v["bar"]; }
function f<S extends Record<string, number>>(v: Same<S>) { const s: string = v.foo; return s; } // wording: what the bound does not fit
function f<S extends number[]>(v: Same<S>) { const s: string = v[0]; return s; }
class A<S extends P> { constructor(readonly s: Readonly<S>) {} go() { return this.s.a + this.s.e; } } // wording: the names of mapped types
