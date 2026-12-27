interface Chain<T> { next<R = T, Q = never>(f?: (v: T) => R): Chain<R | Q>; both<U = T, V extends T = T>(u?: U, v?: V): [U, V]; }
declare const chain: Chain<string>;
declare function map<S, T>(f: (x: S) => T): (a: S[]) => T[];
declare function wrap<T>(value: T): T[];
// ---
const a: 1 = chain.next();
// ---
const a: 1 = chain.both();
// ---
const a: 1 = chain.next(wrap);
// ---
const a: 1 = map(wrap);
// ---
declare function size<K>(x: string): number; const a: 1 = map(size);
// ---
declare function size<K extends string>(x: K): number; const a: 1 = map(size);
// ---
declare function size<K>(x: string, k: K): number; const a: 1 = map(size);
// ---
const a: 1 = Promise.resolve("a").then(wrap);
// ---
declare function put(what: { a: 1; v: string } | { b: "y"; v: "n" | "d" }): void; put({ b: "y", v: "z" });
// ---
declare class Shown { open(where); protected constructor(where); }
// ---
const f: () => Promise<number> | string = async () => "a";
// ---
const f: () => Generator<number> | string = function* () { yield "a"; };
// ---
type G = Generator<"a" | "b", 1 | 2, 3 | 4>; const f: () => G | undefined = function* () { yield "a"; return 1; }; // wording: TypeScript writes the interface, not its alias
// ---
type G = Generator<"a" | "b", 1 | 2, 3 | 4>; const f: () => G | string = function* () { const x: 5 = yield "a"; return 1; };
// ---
const f: () => Promise<"a" | "b"> | undefined = async () => "a";
// ---
const f: () => Promise<"a" | "b"> | Promise<"c"> = async () => "a";
// ---
const f: () => Promise<{ k: "a" | "b" }> | string = async () => ({ k: "a" });
// ---
const f: () => Promise<(n: number) => void> | string = async () => (n) => n.size();
