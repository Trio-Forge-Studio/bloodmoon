// Lists that spread others: what is left for `...rest`, their bounds, and what they infer.
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("chat", (s, ...a) => { const y: 0 = s; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("two", (s, ...a) => { const y: 0 = s; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("two", (s, t, ...a) => { const y: 0 = t; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("two", (s, t, u, ...a) => { const y: 0 = t; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("join", (s, ...a) => { const y: 0 = s; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("join", function (s, ...a) { const y: 0 = s; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎declare function ob(k: "chat", f: (...a: Ev["chat"]) => void): void;⏎ob("chat", (s, ...a) => { const y: 0 = s; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎interface Sig<T extends unknown[]> { Connect(f: (...a: T) => void): void }⏎declare const m: { [K in keyof Ev]: Sig<Ev[K]> };⏎m.chat.Connect((s, ...a) => { const y: 0 = s; const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]]; two: [a: 1, b: 2, c: 3] };⏎interface Sig<T extends unknown[]> { Connect(f: (...a: T) => void): void }⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎declare const m: { [K in keyof Ev]: Sig<Ev[K]> };⏎function g<K extends keyof Ev>(k: K) { m[k].Connect((s, ...a) => { const y: 0 = s; const x: 0 = a; }); on(k, (...a) => { const x: 0 = a; }); on(k, (s, ...a) => { const y: 0 = s; const x: 0 = a; }); }
// ---
declare const uu: (f: (...a: [1, 2] | [3, 4, 5]) => void) => void; uu((s, ...a) => { const y: 0 = s; const x: 0 = a; }); uu((s, t, u, ...a) => { const y: 0 = u; const x: 0 = a; });
// ---
declare function wrap<A extends unknown[], R>(f: (...a: A) => R): (...a: A) => R;⏎const w = wrap((s: string, ...a: number[]) => a); const w0: 0 = w;⏎const k: 0 = wrap(<T>(x: T, ...r: T[]) => r);
// ---
function a<T extends [1, 2]>(x: [...T], y: [0, ...T], z: [...T, 3]) { const p: [1, 2] = x; const q: [0, 1, 2] = y; const r: [1, 2, 3] = z; const s: [1] = x; const t: [0, 1, 3] = y; const u: number[] = z; const v: [...number[], 3] = z; const w: T = x; const o: [2, ...unknown[]] = z; }
// ---
function c<T extends unknown[], U extends T>(x: [1, ...T], y: [1, ...U], z: [...T, 1]) { x = y; y = x; x = z; z = x; const p = x[0]; const q = x[1]; const r: 0 = x[1]; const s = z[0]; const n: 0 = x.size(); const [i, ...j] = x; const k: 0 = j; const [l, ...m] = z; const o: 0 = l; const t: 0 = m; }
// ---
type H<T extends unknown[]> = T extends [infer A, ...infer B] ? [A, B] : 0; type L<T extends unknown[]> = T extends [...infer A, infer B] ? [A, B] : 0; type M<T extends unknown[]> = T extends [infer A, ...infer B, infer C] ? [A, B, C] : 0;⏎export const h: [0, 0, 0, 0, 0, 0, 0, 0] = {} as [H<[1, 2?]>, H<[1?]>, H<number[]>, L<[1, ...2[]]>, L<[1, 2, 3?]>, L<[...1[], 2]>, M<[1, ...2[], 3]>, M<[1, 2]>];
// ---
type S1 = [...[a: 1, b?: 2], ...3[]]; type S2 = [...[1, 2?], 3]; type S5 = readonly [...readonly [1, 2]];⏎export const i: 0 = {} as [S1, S2, S5];
// ---
type S1 = [...[a: 1, b?: 2], ...3[]]; type S6 = [...(1[] | [2])]; type S7 = [0, ...([1] | [2, 3])];⏎export const j: 0 = {} as [S6, S7]; export const k: 0 = {} as S7["length"]; export const l: 0 = {} as S1["length"]; export const n: 0 = {} as S1[1]; export const o: 0 = {} as S1[7];
// ---
type Labels = [first: string, second?: number, ...rest: boolean[]]; declare function f(...a: Labels): void; export const p: 0 = f; f("a", "b"); f(); f("a", 1, 2);
// ---
type Labels = [first: string, second?: number, ...rest: boolean[]];⏎declare function g<A extends unknown[]>(f: (...a: A) => void): A; export const q: 0 = g((a: 1, b?: 2, ...c: 3[]) => {}); export const r: 0 = g((...c: Labels) => {}); export const s: 0 = g((x: 0, ...c: Labels) => {}); export const t: 0 = g(() => {});
// ---
const u1 = [1, "a"] as const; export const u: 0 = [...u1, ...u1, 2] as const;
// ---
const u1 = [1, "a"] as const; export const v: [number, string] = [...u1];
// ---
const u1 = [1, "a"] as const; export const w: [string, number] = [...u1];
// ---
declare const nu: number[]; export const x: [number, ...number[]] = [...nu];
// ---
declare const nu: number[]; export const y: [number, ...number[]] = [1, ...nu];
// ---
declare const nu: number[]; export const z: [...number[], string] = [...nu, 1];
// ---
declare const nu: number[]; export const z: [string, number, string] = [...nu, 1, "a"];
// ---
declare const nu: [1, 2]; export const z: [1, 2, "a", 4] = [...nu, "b", 4];
// ---
function tup<T extends unknown[]>(...a: T) { const [h, ...r] = a; const x: 0 = r; const y: 0 = h; const z: 0 = a.size(); const w: [...T, 1] = [...a, 1]; const v: [1, ...T] = [...a, 1]; return [...a, 1] as const; }
// ---
function curry<A extends unknown[], B extends unknown[], R>(f: (...a: [...A, ...B]) => R, ...a: A): (...b: B) => R { return (...b) => f(...a, ...b); }
// ---
function curry<A extends unknown[], B extends unknown[], R>(f: (...a: [...A, ...B]) => R, ...a: A): (...b: B) => R { return (...b) => f(...a, ...b); }⏎export const c1: 0 = curry((a: number, b: string, c: boolean) => a, 1);
// ---
function curry<A extends unknown[], B extends unknown[], R>(f: (...a: [...A, ...B]) => R, ...a: A): (...b: B) => R { return (...b) => f(...a, ...b); }⏎export const c2: 0 = curry((a: number, b: string, c: boolean) => a, 1, "a")(2);
// ---
function curry<A extends unknown[], B extends unknown[], R>(f: (...a: [...A, ...B]) => R, ...a: A): (...b: B) => R { return (...b) => f(...a, ...b); }⏎curry((a: number) => a, "x");
// ---
function zip<T extends readonly unknown[], U extends readonly unknown[]>(t: T, u: U): { [K in keyof T]: [T[K], K extends keyof U ? U[K] : undefined] } { return undefined!; }⏎export const c3: 0 = zip([1, "a"] as const, [true]);
