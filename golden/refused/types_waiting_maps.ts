// Mapped types whose keys wait for a type parameter: how errors name them, and casts between them.
// ---
declare function from<T extends string | number | symbol, V>(e: readonly (readonly [T, V])[]): { [P in T]: V };⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const a: 1 = from(k.map((x, i) => [x, i] as [K, number]));⏎}
// ---
declare function from<T extends string | number | symbol, V>(e: readonly (readonly [T, V])[]): { [P in T]: V };⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const e: 1 = from<K, number>(kk);⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const g: 1 = q;⏎}
// ---
declare function from<T extends string | number | symbol, V>(e: readonly (readonly [T, V])[]): { [P in T]: V };⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const d = from(k.map((x, i) => [x, i] as [K, number])) as ExcludeMembers<{ [P in keyof T]: P extends K ? number : undefined }, undefined>;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const h: 1 = {} as { readonly [P in K]?: P };⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const i: 1 = {} as { -readonly [P in keyof T]-?: T[P] };⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const j: 1 = {} as { [P in keyof T as `x${P & string}`]: T[P] };⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const l: 1 = {} as { +readonly [P in S]+?: { a: P } };⏎}
// ---
type R<T extends string> = { readonly [P in T]?: P };⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const m: 1 = {} as R<S>;⏎}
// ---
type M<T> = { -readonly [P in keyof T]-?: T[P] };⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const n: 1 = {} as M<T>;⏎}
// ---
type N<T> = { [P in keyof T as `x${P & string}`]: T[P] };⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const o: 1 = {} as N<T>;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const p: 1 = [q];⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const r: 1 = { q };⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const u: 1 = {} as { [P in K]: { [Q in S]: [P, Q] } };⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const v: 1 = {} as { [P in K | "a"]: 1 };⏎} // wording: shown without its alias
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  q.foo;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const w: { [P in K]: 1 } = {};⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const x: { [P in K]: 1 } = q;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const y: { [P in K]: 2 } = q;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, k: K[], kk: [K, number][], s: S[], q: { [P in K]: 1 }) {⏎  const z: { [P in S]: 1 } = q;⏎}
// ---
type EK<T, U> = { [P in keyof T]: T[P] extends U ? never : P }[keyof T];⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as { [P in EK<T, 1>]: number };⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as { [P in keyof T]: number };⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as { [P in S]: number };⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as { [P in keyof T]: string };⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as { [P in K]: string };⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as ExcludeMembers<T, undefined>;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as Pick<T, K>;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as Partial<T>;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as T;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  k as S;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  s as K;⏎} // wording: the lines that say why
// ---
type EK<T, U> = { [P in keyof T]: T[P] extends U ? never : P }[keyof T];⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  k as EK<T, 1>;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  k as keyof T;⏎}
// ---
type EK<T, U> = { [P in keyof T]: T[P] extends U ? never : P }[keyof T];⏎export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  ({} as EK<T, 1>) as K;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  ({} as keyof T) as K;⏎}
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  ({} as ExcludeKeys<T, undefined>) as K;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  ({} as ExcludeKeys<{ [P in keyof T]: 1 }, undefined>) as K;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  ({} as ExcludeKeys<{ [P in keyof T]: P extends K ? number : undefined }, undefined>) as K;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as ExcludeMembers<{ [P in keyof T]: 1 }, undefined>;⏎} // wording: the lines that say why
// ---
export function f<T extends object, K extends keyof T, S extends string>(t: T, q: { [P in K]: number }, k: K, s: S) {⏎  q as ExcludeMembers<{ [P in keyof T]: P extends K ? number : undefined }, undefined>;⏎} // wording: the lines that say why
