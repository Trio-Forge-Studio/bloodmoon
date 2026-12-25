// ---
let a: any[[]];
let a: any[null];
let a: any[undefined];
let a: any[{ x: 1 }];
let a: any[() => void];
let a: any[unknown];
let a: any["a" | true];
let a: any[string | object];
let a: any[bigint];
let a: any[void];
let a: any[never] = 1; print(a);
type Of<K> = any[K]; let a: Of<1>;
class A { x = "A"; y = 0; }⏎class B { x = "B"; z = true; }⏎type Only<X extends { x: string }> = Pick<X, "x">;⏎declare let a: Only<A>;⏎declare let b: Only<B>;⏎b = a;
class A { x = "A"; y = 0; }⏎class B { x = "B"; z = true; }⏎type Only<X extends { x: string }> = Pick<X, "x">;⏎type Same = Only<A> extends Only<B> ? true : false;⏎const a: Same = true;
interface A { x: string; y: number }⏎interface B { x: string; z: boolean }⏎type All<X> = { readonly [K in keyof X]: X[K] };⏎declare let a: All<A>;⏎declare let b: All<B>;⏎b = a;
