// Tuples in tuples that are compared, by types that are read only then: one of another length is another
// type, and does not count as the same one coming back, which would end the comparison.
// Thirteen make a longer or a deeper one at each step: there only the types around them end it. In the last five
// the bounds of type parameters go through tuples, in a circle or in a row longer than ten.
export {};
// ---
declare function v(): A; const b: B = v(); interface A { v: [A2, 0, 0, 0] } interface A2 { w: [A3, 0, 0] } interface A3 { x: [A4, 0] } interface A4 { y: [1] } interface B { v: [B2, 0, 0, 0] } interface B2 { w: [B3, 0, 0] } interface B3 { x: [B4, 0] } interface B4 { y: [2] }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [A4, 0, 0] } interface A4 { y: [1, 0, 0, 0] } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [B4, 0, 0] } interface B4 { y: [2, 0, 0, 0] }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [1, 0, 0] } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [2, 0, 0] }
declare function v(): A; const b: B = v(); interface A { v: readonly [A2] } interface A2 { w: readonly [A3, 0] } interface A3 { x: readonly [A4, 0, 0] } interface A4 { y: 1 } interface B { v: readonly [B2] } interface B2 { w: readonly [B3, 0] } interface B3 { x: readonly [B4, 0, 0] } interface B4 { y: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3] } interface A3 { x: [A4, 0] } interface A4 { y: 1 } interface B { v: [B2] } interface B2 { w: [B3] } interface B3 { x: [B4, 0] } interface B4 { y: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [A4] } interface A4 { y: 1 } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [B4] } interface B4 { y: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [A4] } interface A4 { y: [A5, 0] } interface A5 { z: 1 } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [B4] } interface B4 { y: [B5, 0] } interface B5 { z: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2, 0] } interface A2 { w: [A3, 0] } interface A3 { x: 1 } interface B { v: [B2, 0] } interface B2 { w: [B3, 0] } interface B3 { x: 2 }
declare function v(): E; const b: F = v(); interface E { v: [E2, E] } interface E2 { w: [E3, E, 0] } interface E3 { x: [1, E2] } interface F { v: [F2, F] } interface F2 { w: [F3, F, 0] } interface F3 { x: [2, F2] }
declare function v(): A<[]>; const b: B<[]> = v(); interface A<L extends unknown[]> { n: A<[...L, 0]> } interface B<L extends unknown[]> { n: B<[...L, 0]> }
declare function v(): A<[0]>; const b: B<[0]> = v(); interface A<L extends unknown[]> { n: [A<[...L, 0]>, ...L] } interface B<L extends unknown[]> { n: [B<[...L, 0]>, ...L] }
declare function v(): A<[0]>; const b: B<[0]> = v(); interface A<L extends unknown[]> { n: [A<[...L, 0]>, ...L]; m: 1 } interface B<L extends unknown[]> { n: [B<[...L, 0]>, ...L]; m: 2 }
declare function v(): A<[0]>; const b: B<[0]> = v(); interface A<L extends unknown[]> { n(x: L): [A<[...L, 0]>, B<[0, ...L]>] } interface B<L extends unknown[]> { n(x: L): [B<[...L, 0]>, A<[0, ...L]>] }
declare function v(): A<[0]>; const b: B<[0]> = v(); interface A<L extends unknown[]> { n: [...L, A<[...L, ...L]>] } interface B<L extends unknown[]> { n: [...L, B<[...L, ...L]>] }
declare function v(): A<[0]>; const b: B<[0]> = v(); interface A<L extends unknown[]> { n: [A<[L]>, L] } interface B<L extends unknown[]> { n: [B<[L]>, L] }
declare function f<T extends unknown[]>(x: B<T>): T; declare function v(): A<[0]>; const b: "b" = f(v()); interface A<L extends unknown[]> { n: [A<[...L, 0]>, ...L] } interface B<L extends unknown[]> { n: [B<[...L, 0]>, ...L] }
declare function g<T extends unknown[], const U extends unknown[]>(x: G<T>, y: U): G<[...T, U]>; interface G<T extends unknown[]> { is: (v: unknown) => v is T; and<U>(u: U): G<[...T, U]> } declare const s: G<[]>; const b: G<[1, 2, 3]> = s.and(1 as const).and(2 as const).and(4 as const);
declare function v(): A<[0]>; const b: B<[0]> = v(); type A<L extends unknown[]> = [L, A<[...L, 1]>] | undefined; type B<L extends unknown[]> = [L, B<[...L, 2]>] | undefined;
declare function v(): A<[0]>; const b: B<[0]> = v(); interface A<L extends unknown[]> { n: W<[...L, A<[...L, 0]>]> } interface B<L extends unknown[]> { n: W<[...L, B<[...L, 0]>]> } type W<T extends unknown[]> = { [K in keyof T]: { is: T[K] } };
declare const a: A<[0], 1>; const b: A<[0], 2> = a; interface A<L extends unknown[], T> { n: [A<[...L, 0], T>, ...L]; l: L }
declare function v(): A<[]>; const b: B<[]> = v(); interface A<L extends unknown[]> { more<T>(x: T): A<[...L, T]>; end(): L } interface B<L extends unknown[]> { more<T>(x: T): B<[...L, T]>; end(): L }
declare function v(): A<[]>; const b: B<[]> = v(); interface A<L extends unknown[]> { more<T>(x: T): A<[...L, T]>; end(f: (...a: L) => 1): L } interface B<L extends unknown[]> { more<T>(x: T): B<[...L, T, 0]>; end(f: (...a: L) => 1): L }
function f<T extends [U, 0], U extends [T]>(x: T): T[0][0][0][0] { const a: [U, 0] = x; const b: [T] = a[0]; return b[0][0][0]; }
function f<T extends [[V], 0][0][0], U extends [T, 0, 0][0], V extends [U, 0][0]>(x: T) { const n: 1 = x; }
function f<T extends [U, 0], U extends [V, 0, 0], V extends [T]>(x: T) { const a: [[[T], 0, 0], 0] = x; const n: 1 = x[0][0][0]; }
function f<T0 extends [T1][0], T1 extends [T2, 0][0], T2 extends [T3, 0, 0][0], T3 extends [T4, 0, 0, 0][0], T4 extends [T5, 0, 0, 0, 0][0], T5 extends [T6, 0, 0, 0, 0, 0][0], T6 extends [T7, 0, 0, 0, 0, 0, 0][0], T7 extends [T8, 0, 0, 0, 0, 0, 0, 0][0], T8 extends [T9, 0, 0, 0, 0, 0, 0, 0, 0][0], T9 extends [T10, 0, 0, 0, 0, 0, 0, 0, 0, 0][0], T10 extends [T11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0], T11 extends [T12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0], T12 extends [T13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][0], T13 extends [1, 2]>(x: T0) { const a: 1 = x[0]; const n: 3 = x[1]; }
function f<T0 extends [T1], T1 extends [T2, 0], T2 extends [T3, 0, 0], T3 extends [T4], T4 extends [T5, 0], T5 extends [T6, 0, 0], T6 extends [T7], T7 extends [T8, 0], T8 extends [T9, 0, 0], T9 extends [T10], T10 extends [T11, 0], T11 extends [T12, 0, 0], T12 extends [T13], T13 extends T0>(x: T0) { const n: 3 = x[0][0][0][0][0][0][0][0][0][0][0][0][0]; }
