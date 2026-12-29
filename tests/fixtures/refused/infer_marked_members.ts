// How an interface changes with its parameter when it comes back in what its own members take.
export {};
interface Base { base: string }
interface Derived extends Base { derived: string }
declare const n: never;
// ---
interface S<P> { data(key: (parent: P) => string): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { join(enter: string | ((elem: S<P>) => S<P>)): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { data(key: (parent: P) => string): void; join(enter: string | ((elem: S<P>) => S<P>)): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { data(key: (parent: P) => string): void; join(enter: (elem: S<P>) => S<P>): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { data(key: (parent: P) => string): void; join(enter: string | ((elem: S<P>) => void)): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { data(key: (parent: P) => string): void; join: (enter: string | ((elem: S<P>) => void)) => void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join(enter: string | ((elem: S<P>) => S<P>)): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join(enter: { a(elem: S<P>): S<P> }): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join: { a: (elem: S<P>) => void } } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join: (elem: S<P>) => void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join: (elem: S<P>) => S<P> } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join(elem: S<P>): S<P> } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join: (elem: S<P>[]) => void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join: (elem: S<P[]>) => void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join: (elem: S<P | undefined>) => void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; join: <Q>(elem: S<Q>) => S<P & Q> } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; other?: L<P> } interface L<P> { join: (elem: S<P>) => void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { a: P; other?: L<P> } interface L<P> { join: (elem: L<P>) => S<P> } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
class S<P> { a!: P; join = (elem: S<P>) => {}; } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
class S<P> { a!: P; join(elem: S<P>) {} } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
class S<P> { a!: P; private own!: (elem: S<P>) => void; } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
class S<P> { a!: P; on(cb: (self: this) => void) {} } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
class S<P> { a!: P; cbs = new Array<(elem: S<P>) => void>(); } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
type S<P> = { a: P; join: (elem: S<P>) => void }; declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
type S<P> = { a: P; join(enter: string | ((elem: S<P>) => S<P>)): void }; declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { get(): P; map<Q>(f: (p: P, all: S<P>) => Q): S<Q>; each(f: (p: P, all: S<P>) => void): void } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<P> { get(): P; all: Array<S<P>>; on: Map<string, (s: S<P>) => void> } declare const d: S<Derived>; declare const b: S<Base>; export const b1: S<Base> = d; export const d1: S<Derived> = b;
interface S<G, P> { data(key: (parent: P) => string): S<G, P>; join(enter: string | ((elem: S<G, P>) => S<G, P> | L<G>)): S<G, P>; children(): S<unknown, G> } interface L<G> { selection(): S<G, unknown> } declare const s1: S<unknown, Derived>; export const s2: S<unknown, Base> = s1; declare const t1: L<Derived>; export const t2: L<Base> = t1;
interface S<G, P> { data(key: (parent: P) => string): S<G, P>; join(enter: string | ((elem: S<G, P>) => S<G, P> | L<G>)): S<G, P>; children(): S<unknown, G> } interface L<G> { selection(): S<G, unknown> } declare const t1: L<Derived>; export const t2: L<Base> = t1; declare const s1: S<unknown, Derived>; export const s2: S<unknown, Base> = s1;
