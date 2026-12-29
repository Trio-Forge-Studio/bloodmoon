// What a rest parameter makes of a list that is not known yet: `[...T]`, unless `T` is an array
// that can be changed.
declare function list<A extends Array<unknown>>(...items: A): A;
declare function loose<A extends ReadonlyArray<unknown>>(...items: A): A;
declare function numbers<A extends Array<number>>(...items: A): A;
declare function fixed<const A extends ReadonlyArray<unknown>>(...items: A): A;
declare function after<A extends Array<unknown>>(first: string, ...items: A): A;
declare function plain(...items: Array<number>): void;
interface Own extends Array<number> {}
interface OwnFixed extends ReadonlyArray<number> {}
interface Waits<A extends ReadonlyArray<unknown>> {
	Wait(): LuaTuple<Writable<A>>;
}
// ---
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = loose(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = fixed(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = list(1, ...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = list(...t, 1); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = list(...t, ...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = after("a", ...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = $tuple(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: never = $tuple(1, ...t); } }
{ function f<T extends Array<unknown>>(t: T) { const p: never = list(...t); } }
{ function f<T extends Array<unknown>>(t: T) { const p: never = loose(...t); } }
{ function f<T extends Array<unknown>>(t: T) { const p: never = list(1, ...t); } }
{ function f<T extends readonly [number, string]>(t: T) { const p: never = list(...t); } }
{ function f<T extends readonly [number, string]>(t: T) { const p: never = loose(...t); } }
{ function f<T extends [number, string]>(t: T) { const p: never = list(...t); } }
{ function f<T extends Array<number> | [string]>(t: T) { const p: never = list(...t); } }
{ function f<T extends Own>(t: T) { const p: never = list(...t); } }
{ function f<T extends readonly [number, ...Array<string>]>(t: T) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>, U extends T>(t: U) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>, U extends Array<number>>(t: T | U) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: readonly [...T]) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: [number, ...T]) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T & { tag: 1 }) { const p: never = list(...t); } } // wording: as TypeScript 7.1 says it
{ function f<T extends ReadonlyArray<unknown>>(t: Writable<T>) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: Readonly<T>) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: { [K in keyof T]: number }) { const p: never = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: { [K in keyof T]: number }) { const p: never = numbers(...t); } }
{ function f<K extends string>(t: { [P in K]: ReadonlyArray<number> }[K]) { const p: never = list(...t); } } // wording: TypeScript writes the type in its simplest form, after comparing it
{ function f<C>(t: C extends string ? readonly [C] : ReadonlyArray<C>) { const p: never = list(...t); } }
{ function f<F extends (...args: Array<any>) => void>(t: Parameters<F>) { const p: never = list(...t); } }
{ const t = {} as Own; const p: never = list(...t); }
{ const t = {} as OwnFixed; const p: never = list(...t); }
{ const t = {} as ReadonlyArray<number>; const p: never = list(...t); }
{ const t = {} as readonly [1, 2]; const p: never = list(...t); }
{ const t = {} as readonly number[] | readonly [string]; const p: never = list(...t); }
{ const t = {} as number[] | [string]; const p: never = list(...t); }
{ const t = {} as LuaTuple<[number, string]>; const p: never = list(...t); }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { numbers(...t); } }
{ function f<T extends ReadonlyArray<number>>(t: T) { numbers(...t); plain(...t); } }
{ function f<T extends ReadonlyArray<string>>(t: T) { plain(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: T = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: [...T] = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T) { const p: Writable<T> = list(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T, g: (...a: [...T]) => void) { g(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T, g: (...a: T) => void) { g(...t); } }
{ function f<T extends ReadonlyArray<unknown>>(t: T, g: (...a: [number, ...T]) => void) { g(1, ...t); g("a", ...t); g(...t); } }
{ class C<T extends ReadonlyArray<unknown>> implements Waits<T> { constructor(private held: T) {} Wait() { return $tuple(...this.held); } } }
{ class C<T extends ReadonlyArray<unknown>> implements Waits<T> { constructor(private held: T) {} Wait() { return $tuple(1, ...this.held); } } }
