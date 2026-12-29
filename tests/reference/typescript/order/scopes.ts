export {};
interface Zed { z: 1 }
interface Bee { b: 1 }
interface Two<A, B> { both(x: B, y: A): void; first(y: A): void; own<T extends A>(x: T, y: B): void }
declare const two: Two<Bee, Zed> | Two<Zed, Bee> | Two<Bee, Bee>;
export const both = two.both, own = two.own, first = two.first;
interface Outer<A> { in<B>(b: B): { a: A; b: B } }
declare const oz: Outer<Zed>, ob: Outer<Bee>;
export const deep = math.random() > 0.5 ? oz.in(undefined as unknown as Bee) : ob.in(undefined as unknown as Zed);
function wrap<T>(x: T) { return (y: T) => x; }
export const made = math.random() > 0.5 ? wrap(undefined as unknown as Zed) : wrap(undefined as unknown as Bee);
class Held<T> { constructor(public x: T) {} get(): T { return this.x; } static of<U>(u: U) { return (v: U) => u; } }
export const got = (undefined as unknown as Held<Zed> | Held<Bee>).get;
type Loop<T> = [T, Loop<T>] | [T];
export declare const loops: Loop<Zed> | Loop<Bee>;
