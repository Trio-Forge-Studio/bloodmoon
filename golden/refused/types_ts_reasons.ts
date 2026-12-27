// Why types that wait do not fit, from TypeScript's own tests.
// ---
export function f<T extends string | undefined>(x: T, y: NonNullable<T>) { x = y; y = x; }
// ---
export function f<T>(x: Partial<T>[keyof T], y: NonNullable<Partial<T>[keyof T]>) { x = y; y = x; }
// ---
export function f<T extends { x: string | undefined }>(x: T["x"], y: NonNullable<T["x"]>) { x = y; y = x; }
// ---
type Fn<T> = { [K in keyof T]: T[K] extends Callback ? K : never }[keyof T]; type Non<T> = { [K in keyof T]: T[K] extends Callback ? never : K }[keyof T]; export function f<T>(x: keyof T, y: Fn<T>, z: Non<T>) { x = y; x = z; y = x; y = z; z = x; z = y; }
// ---
type Fn<T> = { [K in keyof T]: T[K] extends Callback ? K : never }[keyof T]; type Non<T> = { [K in keyof T]: T[K] extends Callback ? never : K }[keyof T]; export function f<T>(x: T, y: Pick<T, Fn<T>>, z: Pick<T, Non<T>>) { x = y; y = x; y = z; z = y; }
// ---
type A<T> = T extends string ? true : 42; type B<T> = T extends string ? boolean : number; export const f = <U>(v: B<U>): A<U> => v; export const g = <U>(v: A<U>): B<U> => v;
// ---
interface C<T> { foo: T extends string ? T : number } export function f<A, B extends A>(a: C<A>, b: C<B>) { a = b; b = a; }
// ---
interface C<T> { foo: T extends string ? keyof T : number } export function f<A, B extends A>(a: C<A>, b: C<B>) { a = b; b = a; }
// ---
interface C<T> { foo: T extends string ? { a: keyof T } : T } export function f<A, B extends A>(a: C<A>, b: C<B>) { a = b; b = a; } // wording: `keyof T` inside an object is written out where a condition says more of `T`
// ---
interface Foo { foo: string } interface Bar { bar: string } declare function z(x: { foo: string; bat: string }): void; export function f<T>(y: Extract<T, Foo & Bar>) { z(y); } // wording: as TypeScript 7.1 says it
// ---
export function f<T, U extends T, K extends keyof T, J extends K>(tk: T[K], uk: U[K], tj: T[J], uj: U[J]) { tk = uk; uk = tk; tj = uj; uj = tj; tk = tj; tj = tk; tk = uj; uj = tk; }
// ---
type A<T extends (x: any) => any> = T extends (a: infer P) => any ? P : any; export type B = [A<(x: string, y: string) => number>, A<Function>, A<string>, A<(x: 1) => void>];
// ---
type X<T extends string> = any; type Z<T extends string, U> = any; export type A = [X<number>, Z<number>, Z<number, 1>, X<"a">];
// ---
type Y<T extends string> = Y<T> | 1; export type A = Y<number>;
// ---
type C5<T> = C5<T>; type D5<T> = E5<T>; type E5<T> = D5<T>[]; export type A = [C5<1>, D5<1>, E5<1>];
// ---
type Id<T> = T; type Fn = Id<(x: number) => void>; type Ob = Id<{ a: 1 }>; type Un = Id<"a" | "b">; export const f: Fn = 1; export const o: Ob = 1; export const u: Un = 1;
// ---
export {}; export type A = {}; type A = {};
// ---
export interface I { a: 1 } interface I { b: 1 }
// ---
export function f(x: string | number) { const a: never = x; return a; }
// ---
export function f<T extends string | number>(x: T, k: keyof T) { const a: never = x; const b: never = k; return [a, b]; }
