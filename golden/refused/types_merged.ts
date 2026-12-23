// Interfaces and classes of one name must have the same type parameters.
// ---
interface A<T> { a: T; } interface A<U> { b: U; }
interface B<T extends string> { a: T; } interface B<T extends number> { b: T; }
class C<T> { a!: T; } interface C { b: number; }
interface D<T> { a: T; } interface D<T, U> { b: U; }
interface E<T = string> { a: T; } interface E<T = number> { b: T; }
interface F<T, T> { a: T; }
interface G<T extends { a: number }> { a: T; } interface G<T extends { a: number }> { b: T; }
interface H<T> { a: T; } interface H<T, U = string> { b: U; } declare const h: H<number>; const u: string = h.b;
