interface A { kind: "a"; n: number }
interface B { kind: "b"; s: string }
// ---
{ function f<T extends A | B>(x: T) { if (x.kind === "a") return x.s; } } // differs: TypeScript points at the name of the property
{ function f<T extends A | B>(x: T) { if (x.kind === "a") return x.n; } }
{ function f<T extends A | B>(x: T) { if (x.kind !== "a") return x.n; } } // differs: TypeScript points at the name of the property
{ function f<T extends A | B>(x: T) { return x.n; } } // differs: TypeScript points at the name of the property
{ function f<T extends A | B>(x: T) { if (x.kind === "a") { const a: A = x; const t: T = x; } } }
{ function f<T extends A | B>(x: T) { if (x.kind === "a") { const b: B = x; } } }
{ function f<T extends string | undefined>(x: T) { return x.size(); } } // differs: TS2684 there
{ function f<T extends string | undefined>(x: T) { if (x !== undefined) return x.size(); } }
{ function f<T extends string | undefined>(x: T) { const s: string = x!; } }
{ function f<T extends string | undefined>(x: T) { x = "a"; } }
{ function f<T extends A | B>(x: T, y: T) { if (x.kind === "a") { x = y; return x.n; } } } // differs: TypeScript points at the name of the property
{ function f<T extends A | B>(x: T) { if (x.kind === "a") { const g = () => x.n; } } }
{ function f<T extends A | B>(x: T) { if (x.kind === "a") { const g = () => x.n; } x = x; } } // differs: TypeScript points at the name of the property
{ function f<T extends A | B>(x: T | undefined) { if (x?.kind === "a") return x.n; } }
{ function f<T extends A | B>(x: T): T { if (x.kind === "a") return x; return x; } }
{ function f<T extends A | B>(x: T): A { if (x.kind === "a") return x; return x; } }
{ function f<T extends A | B, K extends keyof T>(x: T, k: K): T[K] { return x[k]; } }
{ function f<T extends A | B>(o: { x: T }) { if (o.x.kind === "a") return o.x.n; } }
{ function f<T extends A | B>(o: { x: T }) { if (o.x.kind === "a") return o.x.s; } } // differs: TypeScript points at the name of the property
{ function f<T extends { a: A | B }>(o: T) { if (o.a.kind === "a") return o.a.n; } }
{ function f<T extends A | B>(x: T) { if ("n" in x) return x.n; return x.s; } }
{ function f<T extends string | number>(x: T) { if (typeIs(x, "string")) { const n: number = x; } } }
{ function f<T extends (() => number) | (() => string)>(x: T) { const s: string = x(); } } // wording: shown without its alias
{ function id<U>(u: U) { return u; } function f<T extends string | number>(x: T): T { return id(x); } }
{ function id<U>(u: U) { return u; } function f<T extends string | number>(x: T) { const s: string = id(x); } }
{ function f<T extends boolean>(x: T) { if (x === true) { const t: true = x; } } }
