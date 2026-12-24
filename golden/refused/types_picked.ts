// What generic keys pick from lists and objects, and what is left without `undefined`.
// ---
declare const x: [1] | []; const y: 0 = x[0];
// ---
type U = [1] | []; type V = U[0]; type W = [1][1];
// ---
declare const e: { a: [1] | []; b: [2, 3] };⏎function f<K extends keyof typeof e>(k: K) { const z: 0 = e[k][0]; const w: 0 = e[k][1]; }
// ---
function g<T extends [1] | [], U extends [1, 2?] | [3, ...string[]]>(t: T, u: U) { const z: 0 = t[0]; const w: 0 = u[1]; const v: 0 = u[2]; }
// ---
interface Ev { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]] }⏎function h<K extends keyof Ev>(e: Ev, k: K) { let x: Ev[K][number] = 1; x = "a"; x = true; let y: Ev[K][0] = "a"; y = 1; y = true; let z: Ev[K][1] = 1; z = "a"; let l: Ev[K]["length"] = 1; l = 9; e[k][0] = "a"; e[k][number] = 1; }
// ---
interface R { a: { [k: string]: number }; b: { [k: string]: string } } interface S { a: { [k: number]: number }; b: { [k: number]: string } }⏎function i<K extends keyof R>(r: R, s: S, k: K) { let x: R[K][string] = 1; let y: S[K][number] = 1; y = "a"; y = true; r[k].x = 1; r[k]["y"] = "a"; s[k][1] = 1; s[k][1] = "a"; s[k][2] = true; }
// ---
function a<T>(x: T | undefined, d: NonNullable<T>) { const p: 0 = x!; const q: 0 = x ?? d; const r: 0 = d; if (x) { const s: 0 = x; } const t: 0 = x || d; }
// ---
function b<T extends string | undefined>(x: T, y?: T) { const p: 0 = x!; const q: 0 = x ?? 1; if (x !== undefined) { const s: 0 = x; } if (y) { const s: 0 = y; } const t: 0 = y || 1; }
// ---
function c<T, K extends keyof T>(x: T, k: K, o: { [P in K]?: T[P] }, y: Partial<T>) { const p: 0 = x[k]!; const q: 0 = o[k]!; const r: 0 = y[k]!; const w = x[k] ?? 1; const z: 0 = w; }
// ---
declare function nn<T>(x: T): NonNullable<T>; declare function nm<T>(x: T): T & {};⏎function d<T, U extends { a: 1 } | undefined>(x: T, y: U) { const p: 0 = nn(x); const q: 0 = nm(x); const r: 0 = nn(y); const s: 0 = nm(y); const t: 0 = y!; const u: 0 = y!.a; const v: NonNullable<T> = x; const w: NonNullable<U> = y!; }
// ---
type N1<T> = NonNullable<T[keyof T]>; type N2<T> = { [K in keyof T]: NonNullable<T[K]> };⏎export const e1: 0 = {} as N1<{ a?: 1; b?: string }>; export const e2: 0 = {} as N2<{ a?: 1; b?: string }>;
// ---
type N1<T> = NonNullable<T[keyof T]>; type N2<T> = { [K in keyof T]: NonNullable<T[K]> };⏎function e<T>(x: N1<T>, y: N2<T>, k: keyof T) { const p: 0 = x; const q: 0 = y; const r: 0 = y[k]; }
// ---
type Action<K extends string, P = undefined> = P extends undefined ? { type: K } : { type: K; payload: P };⏎type ActionsOf<M extends Record<string, unknown>> = { [K in keyof M & string]: Action<K, M[K]> }[keyof M & string];⏎type A = ActionsOf<{ add: number; reset: undefined; name: string | undefined }>;⏎declare const act: A;⏎export const a1: 0 = act;⏎export function reduce(s: number, x: A) { switch (x.type) { case "add": return s + x.payload; case "reset": return 0; case "name": const q: 0 = x; return 1; } }
// ---
declare function createStore<S, H extends Record<string, (state: S, ...args: never[]) => S>>(s: S, h: H): { dispatch: { [K in keyof H]: H[K] extends (s: S, ...a: infer A) => S ? (...a: A) => void : never }; get(): S };⏎const store = createStore({ n: 1 }, { inc: (s: { n: number }, by: number) => ({ n: s.n + by }), clear: (s: { n: number }) => s });⏎store.dispatch.inc("x"); store.dispatch.clear(1); store.dispatch.inc();⏎export const a2: 0 = store.dispatch;
// ---
function pick<T extends object, K extends keyof T>(t: T, ...ks: K[]): Pick<T, K> { const o: Pick<T, K> = {}; for (const k of ks) { o[k] = t[k]; o[k] = 1; } return o; }
// ---
function rec<K extends string, V>(ks: readonly K[], v: V): Record<K, V> { const r = {} as Record<K, V>; for (const k of ks) { r[k] = v; r[k] = 1; } const q: Record<string, V> = r; const w: { a: V } = r; return r; }
// ---
function keys<T extends object>(t: T) { for (const [k, v] of pairs(t)) { const a: 0 = k; const b: 0 = v; } }
// ---
function idx<T, K extends keyof T, J extends keyof T[K]>(t: T, k: K, j: J) { const x: T[K][J] = t[k][j]; const y: 0 = t[k][j]; const z: T[K] = t[j]; }
// ---
function def<T>(x: T | undefined, d: NonNullable<T>): NonNullable<T> { const y: 0 = x ?? d; return x ?? d; }
// ---
function def2<T extends {} | undefined>(x: T) { if (x !== undefined) { const q: 0 = x; return x; } const r: 0 = x; return x; }
// ---
function keyed<T extends Record<K, string>, K extends keyof T>(t: T, k: K) { const s: string = t[k]; const n: number = t[k]; }
