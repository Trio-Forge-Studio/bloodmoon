// The methods of a type inside its own declaration are as they are written, and are compared with their
// type parameters. From outside, and once type arguments are put in, they are compared without them.
type R = Record<string, unknown>;
type Back<T> = (params: T) => void;
type Calls<A> = { [K in keyof A]?: (params: A[K]) => void };
// ---
export class A<T extends R> {⏎private calls: { [K in keyof T]?: Back<T[K]> } = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>> { return this; }⏎plain<K extends string, P>(name: K, from: A<T>): A<T & Record<K, P>> { return from; }⏎} // wording: the arguments of `Back` do not speak for it here
export class A<T extends R> {⏎private calls: Calls<T> = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>> { return this; }⏎}
export class A<T extends R> {⏎private calls: Calls<T> = {};⏎plain<K extends string, P>(name: K, from: A<T>): A<T & Record<K, P>> { return from; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>> { return this; }⏎more<K extends string, P>(name: K): A<T & Record<K, P>> { return this; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>> { throw 1; }⏎other<K extends string, P>(from: A<T>) { const x: A<T & Record<K, P>> = from; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>> { throw 1; }⏎}⏎export function f<T extends R, K extends string, P>(from: A<T>): A<T & Record<K, P>> { return from; }
interface A<T extends R> {⏎calls: Calls<T>;⏎add<K extends string, P>(name: K): A<T & Record<K, P>>;⏎more<K extends string, P>(name: K): A<T & Record<K, P>>;⏎}⏎export function f<T extends R, K extends string, P>(from: A<T>): A<T & Record<K, P>> { return from; }
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add!: <K extends string, P>(name: K) => A<T & Record<K, P>>;⏎other<K extends string, P>(from: A<T>) { const x: A<T & Record<K, P>> = from; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K, me?: this): A<T & Record<K, P>> { throw 1; }⏎other<K extends string, P>(from: A<T>) { const x: A<T & Record<K, P>> = from; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K, me?: this): A<T & Record<K, P>> { throw 1; }⏎other<K extends string, P>() { const x: A<T & Record<K, P>> = this; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>> { throw 1; }⏎other<K extends string, P>(from: A<T & Record<K, P>>) { const x: A<T> = from; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>>;⏎add<K extends string, P>(name: K, more: P): A<T & Record<K, P>>;⏎add(): never { throw 1; }⏎other<K extends string, P>(from: A<T>) { const x: A<T & Record<K, P>> = from; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string>(name: K): A<T & Record<K, string>> { throw 1; }⏎other<K extends string>(from: A<T>) { const x: A<T & Record<K, string>> = from; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<K extends string, P>(name: K): A<T & Record<K, P>> { throw 1; }⏎other(from: A<T>) { const x: A<T & { a: number }> = from; return x; }⏎}
type Get<T> = { get: <K extends keyof T>(name: K) => T[K] };⏎export class A<T> {⏎held!: Get<T>;⏎get<K extends keyof T>(name: K): T[K] { throw 1; }⏎other(from: A<T>) { const x: Get<T> = from; const y: A<T & { a: 1 }> = from; return [x, y]; }⏎}
interface A<T> {⏎<K extends string, P>(name: K): A<T & Record<K, P>>;⏎calls: Calls<T>;⏎}⏎export function f<T, K extends string, P>(from: A<T>): A<T & Record<K, P>> { return from; }
export class A<T> {⏎held!: T;⏎map<U>(f: (value: T) => U): A<U> { throw 1; }⏎and<U>(value: U): A<T & U> { throw 1; }⏎other(from: A<T & { a: 1 }>) { const x: A<T> = from; return x; }⏎}
export class A<T> {⏎use!: (value: T) => void;⏎map<U>(f: (value: U) => T): A<U> { throw 1; }⏎and<U>(value: U): A<T & U> { throw 1; }⏎other<U>(from: A<T>) { const x: A<T & U> = from; return x; }⏎}
export class A<T extends R> {⏎calls: Calls<T> = {};⏎add<P, K extends keyof P & string>(name: K, from: P): A<T & Record<K, P>> { throw 1; }⏎other<K extends string, P>(from: A<T>) { const x: A<T & Record<K, P>> = from; return x; }⏎}
export class A<T extends R> {⏎held!: T;⏎add<P, K extends keyof P>(name: K, from: P): A<T & P> { throw 1; }⏎other<P extends R>(from: A<T & P>) { const x: A<T> = from; return x; }⏎}
export class A<T> {⏎held!: T;⏎with<U extends T>(value: U): A<U> { throw 1; }⏎other<U>(from: A<T & U>) { const x: A<T> = from; return x; }⏎}
export class A<T> {⏎use!: (value: T) => void;⏎and<U>(): A<T & U> { throw 1; }⏎other<X>(from: A<T>) { const x: A<T & X> = from; return x; }⏎}
export class A<T> {⏎held!: T;⏎and<U>(): A<T & U> { throw 1; }⏎other<X>(from: A<T & X>) { const x: A<T> = from; return x; }⏎}
type G<T> = { use: (value: T) => void; calls: Calls<T>; and<K extends string, P>(name: K): G<T & Record<K, P>> };⏎export function f<T, K extends string, P>(from: G<T>): G<T & Record<K, P>> { return from; }
