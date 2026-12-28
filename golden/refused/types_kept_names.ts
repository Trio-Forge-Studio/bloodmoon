// ---
type Orig = { [k: string]: any; str: any };⏎type R = { [K in keyof Orig as {} extends Record<K, any> ? never : K]: any };⏎const x: keyof R = 0;
type Orig = { [k: string]: any; str: any };⏎type R = { [K in keyof Orig as K extends string ? `on_${K}` : never]: any };⏎const x: keyof R = 0;
type Orig = { [k: string]: any; str: any };⏎type R = { [K in keyof Orig as K]: any };⏎const x: keyof R = true;
type Orig = { [k: number]: any; str: any };⏎type R = { [K in keyof Orig as K]: any };⏎const x: keyof R = true;
type R = { [K in keyof any as K extends string ? "s" : K extends number ? "n" : "o"]: any };⏎const x: keyof R = 0;
type R<T> = { [K in keyof T as K extends string ? "s" : K extends number ? "n" : "o"]: any };⏎const x: keyof R<any> = 0;
type R = { [K in "a" | "b" as K extends "a" ? string : K]: any };⏎const x: keyof R = true;
type R<T> = { [K in keyof T as K extends "size" ? "length" : never]: any };⏎const x: keyof R<string[]> = 0;
type G<T extends 1 | 2> = { v: T } & ({ v: 1; a: string } | { v: 2; b: string });⏎type H<T extends 1 | 2> = { [K in keyof G<T>]: string };⏎const x: H<1> = { v: "", b: "" };
type G<T extends 1 | 2> = { v: T } & ({ v: 1; a: string } | { v: 2; b: string });⏎type H<T extends 1 | 2> = { [K in keyof G<T>]: string };⏎declare let a: H<1>;⏎declare const b: H<2>;⏎a = b;
type T1<B extends { [K in keyof B]: Extract<B[Exclude<keyof B, K>], { val: string }>["wal"] }> = B;
type T1<B extends { [K in keyof B]: Extract<B[K], { val: string }>["val"] }> = B;⏎const x: T1<{ a: 1 }> = 0;
type C<T> = T extends number ? number : never;⏎declare function f<T extends { [K in keyof T]: C<T[K]> }>(): T[keyof T]["foo"];
type V = { val: string };⏎declare function f<T extends { [K in keyof T]: Extract<T[K], V>["val"] extends Extract<T[Exclude<keyof T, K>], V>["val"] ? never : any }>(vals: T): void;⏎declare const a: { val: "a" };⏎f({ main: a, other: a });
type G<K extends { a: N }, N = 1> = K;⏎const x: G<{ a: 2 }> = 0;
type G<K extends { a: N }, N = 1> = K;⏎const x: G<{ a: 1 }> = 0;
interface G<K extends { a: N[] }, M = string, N = M> { k: K }⏎declare const x: G<{ a: number[] }>;⏎declare const y: G<{ a: number[] }, number>;
class G<K extends M, M = K[]> { k?: K }⏎declare const x: G<1>;
class G<K extends { a: N }, N = 1> { k?: K }⏎class H extends G<{ a: 2 }> {}⏎new G<{ a: 3 }>();
type Deep<T, N extends number, D extends 1[] = []> = N extends D["length" & keyof D] ? never : T extends object ? { [K in keyof T]: K | Deep<T[K], N, [1, ...D]> }[keyof T] : never;⏎interface A { b: B } interface B { a: A }⏎type G<T, K extends Deep<T, N>, N extends number = 4> = K;⏎const x: G<A, "b"> = 0;⏎const y: G<A, "c"> = 0;
function f<K extends { a: N }, N = 1>(k?: K): N { throw k; }⏎const x: 0 = f<{ a: 2 }>();
type O = { get [someText + "x"](): string; readonly [otherText + "x"]: 1 };⏎declare const someText: string, otherText: string;
interface O { get [someText + "x"](): string; [otherText + "x"](): 1 }⏎declare const someText: string, otherText: string;
function f<S extends Record<string, string>>(o: Record<keyof S | "knownName", number>, p: S) { o.knowName = 3; p.other = "x"; }
class A { private a = 1; } class B { private a = ""; b = 1; }⏎type X<T extends A> = [T["a"], (T | B)["a"], (T | B)["b"]];⏎type Y<T extends A | B> = T["a"];⏎type Z<T extends A & { c: 1 }> = T["a"];
type G<T> = T extends { a: [infer U] } ? U : { b: T };⏎function f<T>(o: { a: 1 }) { const x: G<T> = o; const y: [T] extends [[infer U]] ? U : { b: number } = o; }
type G<T extends 1 | 2> = { v: T } & ({ v: 1; a: string } | { v: 2; b: string });⏎function f<T extends 1 | 2>(k: keyof G<T>, g: G<T>) { k = "v"; k = "a"; const t: "v" = k; }⏎const x: keyof G<1> = 0;
type G<T> = { v: T } & ({ v: number; a: string } | { v: string; b: string });⏎function f<T>(k: keyof G<T>) { const t: 0 = k; }
type G<T> = { v: T[] } & ({ v: 1[]; a: string } | { v: 2[]; b: string });⏎function f<T>(k: keyof G<T>) { const t: 0 = k; }
type G<T> = { v: T | "x" } & ({ v: 1; a: string } | { v: 2; b: string });⏎function f<T>(k: keyof G<T>) { const t: 0 = k; }
function f<T, U, K extends string>(x: { [key: string]: T }, y: Record<K, U>) { x = y; }
type G<T> = T extends { a: [infer U extends string, infer V] } ? [U, V] : { b: T };⏎function f<T>(o: { a: 1 }) { const x: 0 = undefined! as T extends { a: infer U extends string } ? U : { b: T }; } // wording: as TypeScript 7.1 says it
class J<T = any> { u!: { [K in keyof T]-?: T[K] }; m(): this extends J ? undefined : boolean { throw 1; } }⏎declare const x: J<{ a: 2 }>;⏎const y: 0 = x.m();
class J<T = any> { u!: { [K in keyof T]-?: T[K] }; m!: this extends J ? undefined : boolean; }⏎declare const x: J<{ a: 2 }>;⏎const y: 0 = x.m;
class J<T = any> { u!: { [K in keyof T]-?: T[K] }; m!: () => this extends J ? undefined : boolean; }⏎declare const x: J<{ a: 2 }>;⏎const y: 0 = x.m;
type Is<S> = S extends J ? undefined : boolean;⏎class J<T = any> { u!: { [K in keyof T]-?: T[K] }; m() { return undefined! as Is<this>; } }⏎declare const x: J<{ a: 2 }>;⏎const y: 0 = x.m();
class J<T = any> { m(): this extends J<{ a: 1 }> ? undefined : boolean { throw 1; } u!: { [K in keyof T]-?: T[K] }; }⏎declare const x: J<{ a: 2 }>;⏎const y: 0 = x.m();
class A<T> { u!: { [K in keyof T]-?: T[K] }; }⏎class B<T> extends A<T> { m(): string | (this extends C ? undefined : boolean) { return ""; } }⏎class C<T = any> extends B<T> { c!: string; }⏎const y: 0 = new C<{}>().m();
declare const f: (hdr: string) => `${string}:\t${number}\r\n`;⏎f("x").foo;
function f<T extends 1 | "a">(v: T | 5 | "b") { const x: 0 = v as Exclude<typeof v, T>; const y: 0 = v as Extract<typeof v, T>; const z: 0 = v as Extract<5, T>; const w = v as Exclude<typeof v, T>; w.size(); w > 1; }
function f<T extends 1 | "a", U extends T>(v: Exclude<U, T>, w: Exclude<T, U>, x: Extract<U, T>, y: Extract<T, U>) { v.a; w.a; x.a; y.a; }
