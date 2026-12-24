// Type arguments that defaults do not make up for.
export {};
declare function some<A, B extends boolean = true>(a: A, b?: B): void;
declare function most<A, B extends string = "b", C = A>(a: A): C;
declare function either<A>(a: A): void;
declare function either<A, B, C = A>(a: A): void;
declare function bound<A extends unknown[]>(a?: A): void;
declare function bound<M extends "a" | "b", A extends unknown[] = []>(a?: A): void;
declare class Box<A, B = A> { constructor(a: A, b: B); }
// ---
some<number, true, 3>(1);
some<number, string>(1);
most<number, "a", 1, 2>(1);
const x: string = most<number>(1);
either<1, 2, 3, 4>(1);
bound<"c">();
bound<"a">(1);
bound<"a", [1]>([2]);
new Box<number>(1, "a");
new Box<number, string, 1>(1, "a");
class Mine extends Box<number, string, 1> {}
class Mine extends Box {}
type Two<A, B = A> = [A, B];⏎let two: Two<1, 2, 3>;
type Two<A, B = A> = [A, B];⏎let none: Two;
interface Held<A, B = A> { a: A; b: B }⏎let held: Held<1, 2, 3>;
interface Held<A, B = A> { a: A; b: B }⏎let none: Held;
