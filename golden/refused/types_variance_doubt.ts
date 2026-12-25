// ---
class A { x = "A"; y = 0; }⏎class B { x = "B"; z = true; }⏎type Only<X extends { x: string }> = Pick<X, "x">;⏎declare let a: Only<A>;⏎declare let b: Only<B>;⏎b = a;
class A { x = "A"; y = 0; }⏎class B { x = "B"; z = true; }⏎type Only<X extends { x: string }> = Pick<X, "x">;⏎type Same = Only<A> extends Only<B> ? true : false;⏎const a: Same = true;
interface A { x: string; y: number }⏎interface B { x: string; z: boolean }⏎type All<X> = { readonly [K in keyof X]: X[K] };⏎declare let a: All<A>;⏎declare let b: All<B>;⏎b = a;
type Has = { x: 1 };⏎type A1 = Required<Has & { a?: 1 }>;⏎type B1 = Required<Has & { b?: 1 }>;⏎declare let a: A1;⏎declare let b: B1;⏎a = b;
declare let a: Required<{ a?: 1; x: 1 }>;⏎declare let b: Required<{ b?: 1; x: 1 }>;⏎a = b;
declare let a: Required<{ a?: 1; x: 1 }>;⏎declare let b: Required<{ b?: 1; x: 1 }>;⏎b = a;
interface Foo<T> { a: Required<T> }⏎declare let a: Foo<{ a?: 1; x: 1 }>;⏎declare let b: Foo<{ b?: 1; x: 1 }>;⏎a = b;
interface Foo<T> { a: Required<T> }⏎interface Bar<T> { b: Required<T>; c: Foo<T> }⏎declare let a: Bar<{ a?: 1; x: 1 }>;⏎declare let b: Bar<{ a?: 1; x: 2 }>;⏎a = b;
interface Foo<T> { a: Partial<T> }⏎interface Bar<T> { b: Partial<T>; c: Foo<T> }⏎declare let a: Bar<{ a: 1; x: 1 }>;⏎declare let b: Bar<{ a: 1; x: 2 }>;⏎a = b;
interface Foo<T> { a: Partial<T> }⏎interface Bar<T> { b: Partial<T>; c: Foo<T> }⏎declare let a: Bar<{ a: 1; x: 1 }>;⏎declare let b: Bar<{ a: 1; y: 2 }>;⏎a = b;⏎b = a;
interface Foo<T> { a: Required<T> }⏎declare let a: Foo<{ a?: 1; x: 1 }>;⏎declare let b: Foo<{ a: 1; x: 1 }>;⏎a = b;⏎b = a;
