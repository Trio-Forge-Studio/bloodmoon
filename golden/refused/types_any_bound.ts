// A type parameter whose bound is `any`, of which nothing is known.
interface O { a: number } declare const o: O; declare const p: any[];
// ---
function f<T extends any>(x: T) { return x.foo; }
function f<T extends any>(x: T) { x(); }
function f<T extends any>(x: T) { return x[0]; }
function f<T extends any>(x: T) { const y: string = x; }
function f<T extends any>(x: T) { const y: unknown = x; const z: {} = x; }
function f<T extends any>(x: T) { for (const y of x) print(y); }
function f<T extends any>(x: T) { if (typeIs(x, "string")) print(x.size()); if (x) print(x); }
function f<T extends any>(x: T): T { return x; } print(f(1) + 1, f("a").size());
function f<T extends any[]>(x: T) { return x[0].foo; }
function f<T extends any[]>(...x: T): T { return x; } print(f(1, "a")[1].size());
function f<T extends any, K extends keyof T>(x: T, k: K) { return x[k]; } print(f({ a: 1 }, "a") + 1);
type A<T extends any> = T extends { a: infer U } ? U : never; const x: A<O> = 1; print(x);
class C<T extends any> { constructor(public v: T) {} get2() { return this.v; } } print(new C(1).get2() + 1);
function f<T extends any>(x: T) { return x instanceof Error; }
function f<T extends any>(x: T) { return x + 1; }
function f<T extends any>(x: T) { return "a" in x; }
function f<T extends any>(x: T) { return { x }; } print(f(1).x + 1);
function f<T extends any>(x: T) { return x === undefined ? 1 : 2; }
function f<T extends any>(x: T) { return x ?? 1; }
function f<T extends Record<string, any>>(x: T) { return x.foo.bar; }
function f<T extends any | undefined>(x: T) { return x.foo; }
function f<T extends { a: any }>(x: T) { return x.a.b.c(); }
type P<T extends any> = keyof T; const x: P<O> = "a"; print(x);
const f = <T extends any,>(x: T) => x; print(f(1) + 1);
interface I<T extends any = string> { v: T } const x: I = { v: "a" }; print(x.v.size());
function f<T extends any, U extends T>(x: U) { return x.foo; }
function f<T extends (...a: any) => any>(x: T) { return x(1, 2).z; } 
function f<T extends any>(x: T[]) { return x[0].foo; }
