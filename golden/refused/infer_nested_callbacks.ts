// What is inferred of a type that comes back in what its callbacks take: TypeScript stops at the
// second one that is newer than the first.
export {};
declare const n: never;
interface Like<T> { then(f: (v: T) => void): void }
interface Prom<T> { then(f: (v: T) => void): void; more: 1 }
interface Held<T> { of: T }
interface Holds<T> { of: T; more: 1 }
interface Gives<T> { get(): T }
interface Gave<T> { get(): T; more: 1 }
// ---
declare function props<K, V>(x: PromiseLike<Map<K, PromiseLike<V> | V>>): Promise<Map<K, V>>; declare const input: Promise<Map<number, Promise<string>>>; const out: Promise<Map<number, string>> = props(input);
declare function f<V>(x: PromiseLike<PromiseLike<V> | V>): V; const x: typeof n = f(null! as Promise<Promise<string>>);
declare function f<V>(x: PromiseLike<V[]>): V; const x: typeof n = f(null! as Promise<Promise<string>[]>);
declare function f<V>(x: PromiseLike<(PromiseLike<V> | V)[]>): V; const x: typeof n = f(null! as Promise<Promise<string>[]>);
declare function f<V>(x: PromiseLike<PromiseLike<V>>): V; const x: typeof n = f(null! as Promise<Promise<string>>); // wording: the `this` of `then` is written out
declare function f<V>(x: PromiseLike<V> | V): V; const x: typeof n = f(null! as Promise<string>);
declare function f<V>(x: { a: PromiseLike<V> | V }): V; const x: typeof n = f(null! as { a: Promise<string> });
declare function f<K, V>(x: PromiseLike<Map<K, PromiseLike<V>>>): V; const x: typeof n = f(null! as Promise<Map<number, Promise<string>>>); // wording: the `this` of `then` is written out
declare function f<V>(x: PromiseLike<[PromiseLike<PromiseLike<V>>]>): V; const x: typeof n = f(null! as Promise<[Promise<Promise<string>>]>);
declare function f<V>(x: Like<Like<V> | V>): V; const x: typeof n = f(null! as Prom<Prom<string>>);
declare function f<V>(x: Like<Like<V>>): V; const x: typeof n = f(null! as Prom<Prom<string>>);
declare function f<V>(x: Like<Like<Like<V>>>): V; const x: typeof n = f(null! as Prom<Prom<Prom<string>>>);
declare function f<V>(x: Held<Held<V> | V>): V; const x: typeof n = f(null! as Holds<Holds<string>>);
declare function f<V>(x: Held<Held<V>>): V; const x: typeof n = f(null! as Holds<Holds<string>>);
declare function f<V>(x: Held<Held<Held<V>>>): V; const x: typeof n = f(null! as Holds<Holds<Holds<string>>>);
declare function f<V>(x: Gives<Gives<V>>): V; const x: typeof n = f(null! as Gave<Gave<string>>);
declare function f<V>(x: Gives<Gives<Gives<V>>>): V; const x: typeof n = f(null! as Gave<Gave<Gave<string>>>);
type In<T> = Holds<Holds<T>>; declare function f<V>(x: Held<Held<V>>): V; declare const late: In<string>; const x: typeof n = f(late);
type In<T> = Prom<Prom<T>>; declare function f<V>(x: Like<Like<V>>): V; declare const late: In<string>; const x: typeof n = f(late);
declare const one: Holds<string>; type Two = Holds<typeof one>; declare function f<V>(x: Held<Held<V>>): V; declare const two: Two; const x: typeof n = f(two);
declare function f<V>(x: Like<Like<V>>): V; const x: typeof n = f(null! as Like<Like<string>>);
declare function f<V>(x: Like<{ a: Like<V> }>): V; const x: typeof n = f(null! as Prom<{ a: Prom<string> }>);
declare function f<V>(x: (g: (h: (v: V) => void) => void) => void): V; const x: typeof n = f((g: (h: (v: string) => void) => void) => {});
declare function f<V>(x: { on(g: (e: { on(g: (e: V) => void): void }) => void): void }): V; const x: typeof n = f({ on(g: (e: { on(g: (e: string) => void): void }) => void) {} });
declare function all<T>(list: Array<PromiseLike<T> | T>): Promise<T[]>; const x: typeof n = all([Promise.resolve(1), Promise.resolve(2)]); const y: typeof n = all([Promise.resolve(Promise.resolve(1))]);
const x: typeof n = Promise.all([Promise.resolve(1), Promise.resolve("a")]); const y: typeof n = Promise.resolve(1).then(v => Promise.resolve([v]));
