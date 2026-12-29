// Why a type that holds itself does not fit another: what is in it is looked at as if the two fitted.
export {};
// ---
interface A { next: A; x: string } interface B { next: B; x: number } declare const a: A; const b: B = a;
interface A { next: A; x: string } interface B { next: B; x: number } declare const a: A[]; const b: B[] = a;
interface A { next: A; x: string } interface B { next: B } declare const b: B; const a: A = b;
interface A { all: A[]; x: string } interface B { all: B[]; x: number } declare const a: A; const b: B = a;
interface A { all: Map<string, A>; x: string } interface B { all: Map<string, B>; x: number } declare const a: A; const b: B = a;
interface A { all(run: (a: A) => void): void; x: string } interface B { all(run: (b: B) => void): void; x: number } declare const a: A; const b: B = a;
interface A { get(): A; x: string } interface B { get(): B; x: number } declare const a: A; const b: B = a;
interface A { get(): A; set(a: A): void; x: string } interface B { get(): B; set(b: B): void; x: number } declare const a: A; const b: B = a;
interface A { to: { a: A; n: string } } interface B { to: { a: B; n: number } } declare const a: A; const b: B = a;
interface A { next?: A; x: string } interface B { next?: B; x: number } declare const a: A; const b: B = a;
interface A { next: A | string; x: string } interface B { next: B | string; x: number } declare const a: A; const b: B = a;
interface A { next: A & { n: 1 }; x: string } interface B { next: B & { n: 1 }; x: number } declare const a: A; const b: B = a;
interface A { b: AA; x: string } interface AA { a: A } interface B { b: BB; x: number } interface BB { a: B } declare const a: A; const b: B = a;
interface A { b: AA; x: string } interface AA { a: A; y: 1 } interface B { b: BB; x: number } interface BB { a: B; y: 2 } declare const a: A; const b: B = a;
interface A { b: AA } interface AA { a: A; y: 1 } interface B { b: BB } interface BB { a: B; y: 2 } declare const a: A; const b: B = a;
interface A { pair: [A, string] } interface B { pair: [B, number] } declare const a: A; const b: B = a;
interface A { (a: A): A; x: string } interface B { (b: B): B; x: number } declare const a: A; const b: B = a;
interface A { new (a: A): A; x: string } interface B { new (b: B): B; x: number } declare const a: A; const b: B = a;
interface A { [k: string]: A | string; x: string } interface B { [k: string]: B | number; x: number } declare const a: A; const b: B = a;
interface A { [k: number]: A; x: string } interface B { [k: number]: B; x: number } declare const a: A; const b: B = a;
class A { next?: A; x = "" } class B { next?: B; x = 1 } const b: B = new A();
class A { me() { return this; } x = "" } class B { me() { return this; } x = 1 } const b: B = new A();
type A = { next: A; x: string }; type B = { next: B; x: number }; declare const a: A; const b: B = a;
type A = { next: A; x: string } | undefined; type B = { next: B; x: number } | undefined; declare const a: A; const b: B = a;
interface L<T> { next: L<T>; x: T } interface M<T> { next: M<T>; x: T } declare const a: L<string>; const b: M<number> = a;
interface L<T> { next: L<T>; x: T } declare const a: L<string>; const b: L<number> = a;
interface L<T> { next: L<T[]>; x: T } interface M<T> { next: M<T[]>; x: T } declare const a: L<string>; const b: M<number> = a; // wording: as TypeScript 7.1 says it
interface A { next: A; x: string } interface B { next: B; x: number } function f(b: B) {} declare const a: A; f(a);
interface A { next: A; x: string } interface B { next: B; x: number } declare const a: A; const b = a as B;
interface A { next: A; x: string } interface B { next: B; x: number } declare const a: A; const b = { b: a } satisfies { b: B };
interface A { next: A; x: string } interface B { next: B; x: number } declare const a: () => A; const b: () => B = a;
interface A { next: A; x: string } class B implements A { next = new B(); x = 1 }
interface A { next: A; x: string } interface B extends A { next: B; x: "b" } declare const a: A; const b: B = a;
interface A { next: A; x: string } interface B { next: B; x: number } declare const a: A; const b: B | undefined = a; const c: B | string = a;
