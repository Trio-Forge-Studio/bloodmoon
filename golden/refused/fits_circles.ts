// Types and constraints that lead back to themselves, as TypeScript's own tests have them.
// ---
class A<T extends T> { foo() { const x: T = undefined!; const a = x.foo(); } } export {};
// ---
class A<T extends T> { foo() { const x: T = undefined!; const b = new x(123); } } export {};
// ---
class A<T extends T> { foo() { const x: T = undefined!; const b = x[1]; } } export {};
// ---
class A<T extends T> { foo() { const x: T = undefined!; const b = x(); } } export {};
// ---
type TupleOf<T, N extends number> = N extends N ? number extends N ? T[] : _TupleOf<T, N, []> : never;⏎type _TupleOf<T, N extends number, R extends unknown[]> = R['length'] extends N ? R : _TupleOf<T, N, [T, ...R]>;⏎type TT5 = TupleOf<number, 1000>; export {};
// ---
type __Awaited<T> = T extends null | undefined ? T : T extends PromiseLike<infer U> ? __Awaited<U> : T;⏎type InfinitePromise<T> = Promise<InfinitePromise<T>>;⏎type P2 = __Awaited<InfinitePromise<number>>;⏎type P3 = Awaited<InfinitePromise<number>>; export {};
// ---
type Grow1<T extends unknown[], N extends number> = T['length'] extends N ? T : Grow1<[number, ...T], N>;⏎type Grow2<T extends unknown[], N extends number> = T['length'] extends N ? T : Grow2<[string, ...T], N>;⏎function f21<T extends number>(x: Grow1<[], T>, y: Grow2<[], T>) { f21(y, x); } export {}; // wording: TypeScript explains it further
// ---
type NTuple<N extends number, Tup extends unknown[] = []> = Tup['length'] extends N ? Tup : NTuple<N, [...Tup, unknown]>;⏎type Add<A extends number, B extends number> = [...NTuple<A>, ...NTuple<B>]['length'];⏎let five: Add<2, 3>; export {};
// ---
type _PrependNextNum<A extends Array<unknown>> = A['length'] extends infer T ? [T, ...A] extends [...infer X] ? X : never : never;⏎type _Enumerate<A extends Array<unknown>, N extends number> = N extends A['length'] ? A : _Enumerate<_PrependNextNum<A>, N> & number;⏎type Enumerate<N extends number> = number extends N ? number : _Enumerate<[], N> extends (infer E)[] ? E : never;⏎function foo2<T extends unknown[]>(value: T): Enumerate<T['length']> { return value.size(); } export {};
// ---
function f<T extends U, U extends T>(x: T) { x.foo; } function g<T extends T | string>(x: T) { x.foo; } function h<A extends B, B extends C, C extends B>(x: A) { x.foo; } export {};
// ---
function f<T extends { a: 1 }>(x: T) { x["b"]; x(); new x(); x.b; }⏎function g<T>(x: T) { x["b"]; x[1]; x.b; }⏎function h<T, U extends T>(x: U) { x["b"]; x(); x.b; }⏎function k<T extends string>(x: T) { x["b"]; x(); x.b; }⏎function l<T extends string | number>(x: T) { x["b"]; x(); x.b; }⏎function m<T>(x: T) { const { a } = x; const { ["b"]: b } = x; }⏎function n<T extends T>(x: T) { x["b"]; x(); x.b; const { a } = x; }⏎type M<T> = T["a"]; function o<T>(x: T) { let a; ({ a } = x); [a] = x; const [b] = x; } export {};
// ---
function f<T>(x: T) { x(); }⏎function g<T>(x: T) { new x(); }⏎function h<T>(x: T) { x[1]; x["a"]; x.foo; }⏎function k<T extends unknown>(x: T) { x(); x[1]; }⏎function l<T extends T>(x: T) { x[1]; x["a"]; x(); } export {};
// ---
type A<T> = T;⏎type B<T> = T extends any[]⏎? never⏎: A<T> extends infer key⏎? key extends keyof T⏎? B<T[key]>⏎: never⏎: never;⏎function foo<T>() {⏎`${a}` as B<T>;⏎} export {};
