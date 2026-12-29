// What a decorator is given tells the call that makes it what its type parameters are.
type Made<F> = (t: object, key: string, d: TypedPropertyDescriptor<F>) => void;
declare function Bench<A extends unknown[] = unknown[]>(f?: (n: string, ...args: A) => string): Made<(this: unknown, ...args: A) => unknown>;
declare function Link<I extends unknown[] = unknown[], O = void>(x: number): Made<(this: unknown, ...input: I) => O>;
declare function Cls<T extends object>(f?: (x: T) => void): (ctor: new () => T) => void;
declare function Pm<K>(f?: (k: K) => void): (ctor: object, key: K, index: number) => void;
declare function Field<K>(f?: (k: K) => void): (ctor: object, key: K) => void;
// ---
class A { @Bench((n, p) => { const q: string = p; return n; }) c(p: Player, z: number) {} }
@Cls((x) => { const y: number = x; }) class A { a = 1; }
class A { g(@Pm((k) => { const q: number = k; }) x: number) {} }
class A { @Field((k) => { const q: number = k; }) x = 1; }
class A { @Bench((n, ...rest) => { const q: string = rest; return n; }) h<D extends object>(p: Player, force?: D) { return p; } }
class A { @Link(1) async b(p: Player): Promise<void> {} @Bench((n, p, q) => `${n}${p.Name}${q}`) @Link(2) d(p: Player, z: number) {} e: string = 1; }
