export {};
// ---
let a: ;
let a: number[;
let a: [number;
let a: [number string];
let a: [number, , string];
let a: { b: number c: string };
let a: { b: number, c };
let a: { b: };
let a: { b number };
let a: { b: number;
let a: { 1 };
let a: { [k: string]: number;
let a: { [k: string] };
let a: { [k]: number };
let a: { [k in "a"]: number;
let a: { [k in ]: number };
let a: { [k in "a"]: number, b: string };
let a: Array<number;
let a: Array<>;
let a: Array<number, >;
let a: Array<number string>;
let a: (number;
let a: (b: number) = 1; // differs: the message or its place
let a: (b: number) number;
let a: (b: number) => ;
let a: (b number) => void;
let a: () => void | ;
let a: | ;
let a: number | ;
let a: number & ;
let a: number |⏎let b: string;
let a: typeof ;
let a: typeof 1;
let a: keyof ;
let a: number extends string ? 1;
let a: number extends string ? 1 : ;
let a: number extends ? 1 : 2;
let a: new ;
let a: new () void;
let a: A. ;
let a: A.1;
let a: A["b";
let a: A[;
let a: import("a"; // differs: the message or its place
let a: import(a); // differs: the message or its place
let a: `a${number`;
let a: `a${}`;
let a: - ;
let a: -b;
let a: ?number;
let a: number?;
let a: !number;
let a: number!;
let a: *;
let a: [a?: number, b: string];
let a: [a: number, string];
let a: [...a?: number[]];
let a: [a: number?]; // differs: the message or its place
let a: [...a: number[], b: string];
let a: [number?, string];
let a: unique string;
let a: readonly string;
let a: asserts b;
let a: infer U;
type A;
type A = ;
type = 1; // differs: the message or its place
type A = 1 type B = 2;
type A< = 1;
type A<> = 1;
type A<T = 1;
type A<T, > = T;
type A<T U> = T;
type A<T extends> = T;
type A<T = > = T;
type A<1> = 1;
type A 1;
type A = { b: number;⏎let c = 1;
interface { a: number }
interface A a: number }
interface A { a: number b: number }
interface A { a: number = 1 }
interface A { a(): number { return 1; } }
interface A { a: number;
interface A extends { a: number }
interface A extends B, { a: number }
interface A implements B { a: number }
interface A { public a: number }
interface A { ; }
interface A { , }
interface A { a; , b }
interface A { = }
interface A { a() b() }
interface A { (a: number) }
interface A { new }
interface 1 { }
interface string { }
type number = 1;
enum { A }
enum E { A B }
enum E { A, , B }
enum E { A = }
enum E { A = 1; B = 2 }
enum E { 1 }
enum E { "a b" }
enum E { [1] }
enum E { A
enum E A }
enum E { = 1 }
let a = <number;
let a = <number>;
let a = 1 as ;
let a = 1 satisfies ;
function f(this) { return 1; }
function f(a: number, this: number) { return 1; }
function f<T(a: T) { return 1; }
function f<>(a: number) { return 1; }
function f(a): a is { return true; }
function f(a): asserts { return true; }
declare let a: number = 1;
declare function f() { return 1; }
declare 1;
declare;
declare f();
abstract let a; // differs: the message or its place
