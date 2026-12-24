// Type arguments after `typeof` a value.
export {};
declare function one<A extends string>(a: A): A;
declare function two<A, B = A>(a: A, b: B): [A, B];
declare const plain: { a: number };
declare class Box<T> { constructor(value: T); value: T }
declare function mixed(a: number): number;
declare function mixed<A>(a: A): A[];
// ---
let x: typeof one<number>;
let x: typeof one<"a", "b">;
let x: typeof plain<number>;
let x: typeof missing<number>;
let x: typeof one<Missing>;
let x: ReturnType<typeof one<"a">> = "b";
let x: ReturnType<typeof two<number>> = [1, "b"];
let x: ReturnType<typeof two<number, string>> = [1, 2];
let x: InstanceType<typeof Box<number>> = new Box("a");
let x: ReturnType<typeof mixed<string>> = 1;
type Made<T extends string> = ReturnType<typeof one<T>>;⏎let x: Made<"a"> = "b";
type Made<T> = ReturnType<typeof one<T>>;
let x: typeof one<"a"> = (a: "b") => a; // wording: the name of the type
declare const x: typeof Box<string>;⏎new x!(1);
