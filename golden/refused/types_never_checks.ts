// A condition that asks whether something of a type parameter is `never` may still go either way.
// ---
type E<P> = keyof P extends never ? string : number;⏎export const c1 = <P>(x: number): E<P> => x;
type E<P> = keyof P extends never ? string : number;⏎export const c2 = <P>(x: string): E<P> => x;
type F<P> = P extends never ? string : number;⏎export const c3 = <P>(x: number): F<P> => x;
type G<P> = [P] extends [never] ? string : number;⏎export const c4 = <P>(x: number): G<P> => x;
type H<P> = keyof P extends string ? string : number;⏎export const c5 = <P>(x: number): H<P> => x;
type H<P> = keyof P extends string ? string : number;⏎export const c6 = <P>(x: string): H<P> => x;
type I<P extends object> = keyof P extends never ? string : number;⏎export const c7 = <P extends object>(x: number): I<P> => x;
type J<P> = P[keyof P] extends never ? string : number;⏎export const c8 = <P>(x: number): J<P> => x;
type K<P> = { a: P } extends { a: never } ? string : number;⏎export const c9 = <P>(x: number): K<P> => x;
type L<P> = (keyof P)[] extends never[] ? string : number;⏎export const d1 = <P>(x: number): L<P> => x;
type M<P> = `a${P & string}` extends never ? string : number;⏎export const d2 = <P>(x: number): M<P> => x;
type N<P> = Exclude<P, string> extends never ? string : number;⏎export const d3 = <P>(x: number): N<P> => x;
type O<P> = keyof P extends "a" ? string : number;⏎export const d4 = <P>(x: number): O<P> => x;
type Q<P> = [keyof P] extends [never] ? string : number;⏎export const d5 = <P>(x: number): Q<P> => x;
type A<T> = null extends T | null ? any : never;⏎export function f<T extends string>(x: T | null, y: null) { const a: A<T> = y; const b: A<T> = x; const c: A<T> = 1; const d: 0 = c; }
type C<T> = [null] extends [T | null] ? 1 : 2;⏎export function f<T extends string>() { const c: C<T> = 1; const d: C<T> = 2; }
