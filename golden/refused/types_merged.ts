// ---
interface A<T> { a: T; }
interface A<U> { b: U; }
// ---
interface B<T extends string> { a: T; }
interface B<T extends number> { b: T; }
// ---
class C<T> { a!: T; }
interface C { b: number; }
// ---
interface D<T> { a: T; }
interface D<T, U> { b: U; }
// ---
interface E<T, T> { a: T; }
export {};
