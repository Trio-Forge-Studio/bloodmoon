// Conditional aliases given arrays of the type being declared, keys known by what they extend, and
// functions asked to be overloads whose type parameters differ.
export {};
type ActionOf<T extends string, P> = P extends void ? { type: T } : { type: T; payload: P };
type Held<P> = P extends undefined ? 1 : { held: P };
type K = "foo" | "bar";
interface O { foo: 1; bar: 2 }
// ---
type A = ActionOf<"add", number> | ActionOf<"batch", A[]>; declare const a: A; if (a.type === "batch") { const n: number = a.payload; }
type A = Held<A[]> | Held<string>; declare const a: A; const n: number = a.held;
type A = Held<[A, A]> | 5; declare const a: A; const n: string = a;
type A = Held<Map<string, A>>; declare const a: A; const n: number = a.held; // wording: as TypeScript 7.1 says it
type A = Held<A>;
type Boxed<P> = P extends { x: 1 } ? 1 : { held: P }; type A = Boxed<{ x: A }>;
export function f<S extends { [K in keyof S]: string }>(styles: S, arg: keyof S) { if (typeIs(arg, "string")) { const n: number = arg; return styles[arg]; } }
export function f<S extends { [K in keyof S]: string }>(styles: S, arg: string) { const k: keyof S = arg; return styles[arg]; }
export function f<S extends string, Key extends K>(p: [S & Key]) { const q: [K] = p; const r: ["foo"] = p; }
export function f<S extends string, Key extends K>(p: [S & Key]) { const q: [K | 5] = p; const r: ["foo" | "baz"] = p; }
type Of<S extends string, Key extends keyof O> = Key extends `f${S}` ? O[Key] : never; const n: Of<"oo", "foo" | "bar"> = 2;
type Of<S extends string, Key extends string> = Key extends `f${S}` ? O[Key] : never;
let f: { (x: string, y: number): string; <T, U>(x: T, y: U): T } = (x, y) => x;
let f: { <T, U>(x: T, y: U): T; (x: string, y: number): string } = (x, y) => x;
let f: { <T>(x: T): T; <U>(x: U): U } = (x) => { const n: number = x; return x; };
let f: { <T extends string>(x: T): T; <U extends number>(x: U): U } = (x) => x;
let f: { <T extends string>(x: T): T; <U extends string>(x: U): U } = (x) => { const n: number = x; return x; };
let f: { (x: string): string; (x: number): number } = (x) => { const n: boolean = x; return x as never; };
let f: { (x: string): string; <T>(x: T, y: T): T } = (x, y) => x;
let f: { (x: string): string; <T>(x: T, y: T): T } = (x) => x;
