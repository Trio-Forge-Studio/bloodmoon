// Template literal types and texts with their letters changed, from TypeScript's own tests.
// ---
export type A = [boolean[][`${number}`], boolean[][number | `${number}`], boolean[][`a${number}`]];
// ---
let x: Uppercase<Lowercase<string>> = "A"; x = "AA"; x = "a"; export { x };
// ---
declare function n(x: `${number}`): void; n("0b1"); n("0x1"); n("0o1"); n("1e3"); n("0b2"); n("1_0"); n(" 1");
// ---
export function f(x: `foo-${string}`, y: `${string}-bar`) { return x === y; }
// ---
export function f<T extends string>(x: `foo-${T}`, y: `${T}-bar`) { return x === y; }
// ---
export function f(x: `foo-${string}`, y: `baz-${string}`) { return x === y; }
// ---
type A = { type: `${string}_REQUEST` } | { type: `${string}_SUCCESS`; response: string }; export function f(a: A) { if (a.type === "FOO_SUCCESS") { return a.response; } return a.type; }
// ---
export function f(a: `x${string}` | `${string}y` | "z", b: string, c: `x${string}`) { if (a === "xy") { const s: 1 = a; } else { const s: 2 = a; } if (a === "z") { const s: 1 = a; } switch (a) { case "xa": { const s: 1 = a; } } if (b === c) { const s: 1 = b; } }
// ---
type S = `0` | `${number}px` | `${number}rem` | `s${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20}`; type Two = `${S} ${S}`; export const a: Two = "0 s1"; export const b: Two = "1px 2rem"; export type Four = `${S} ${S} ${S} ${S}`;
// ---
type A = { type: `${string}_REQUEST` } | { type: `${string}_SUCCESS`; response: string }; export const a: A = { type: "FOO_REQUEST", response: "x" };
// ---
declare function s<P extends string>(...a: P[]): P; export function f<T extends string>(t: T, u: Uppercase<T>) { s(`1.${t}.3`, `1.${t}.4`); s(`1.${u}.3`, `1.${u}.4`); s(`1.${"2" as string}.3`, `1.${"2" as string}.4`); }
// ---
type G<T extends string | number> = { v: `${T}` }; declare const a: G<number>; export const b: G<string> = a; export const c: G<number> = b;
// ---
let a: "AA" = "AA"; declare const b: `AA${Uppercase<string>}`; a = b; export { a };
// ---
declare let x: Uppercase<string>; declare let y: Uppercase<Lowercase<string>>; y = x; x = y;
// ---
export function f<T extends string, U extends T>(x: Uppercase<T>, y: Uppercase<U>) { x = y; y = x; return y; }
// ---
export function f<T extends string, U extends T>(x: Uppercase<T>, y: Lowercase<U>) { x = y; return y; }
// ---
interface M { a: "A"; b: "B" } declare const f: <T extends "a" | "b">(x: `${T}`) => M[T]; type F = <T extends "a" | "b">(x: `${T}`) => M[`${T}`]; export const g: F = f;
// ---
type D = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"; type Z = `${D}${D}${D}${D}${D}`; export const z: Z = "12345";
// ---
type D = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"; type D5 = [D, D, D, D, D]; type N = [...D5]; type Z<T extends D[]> = T extends [infer A extends D, ...infer R extends D[]] ? `${A}${Z<R>}` : ""; export const z: Z<["1", "2"]> = "13";
