declare function print(...args: unknown[]): void;
interface I { n: number; }
class Base { n = 1; m() { return this.n; } }
class Lim<T extends I> { constructor(public i: T) {} }
class Def<A, B = A, C extends I = I> { a?: A; b?: B; c?: C; }
declare function str<T extends string>(x: T): T;
declare function none<T extends string>(): T;
declare function none2<T>(): T;
declare function dflt<T = number>(x?: T): T;
declare function two<A extends I, B extends A>(a: A, b: B): B;
declare function key<T extends string = "x">(t?: T): T;
declare function many<T extends I[]>(...t: T): T;
// ---
new Lim(1);
new Lim({ n: 1, z: 1 }).i.z;
new Lim({ z: 1 });
new Lim<number>(1);
let a1: Lim<number>;
let a2: Lim<Base>;
class A3 extends Lim<number> {}
class A4 implements Lim<string> { i = "a"; }
type A5 = Lim<string>;
const a6 = new Def<string>(); a6.b = 1;
const a7 = new Def<string>(); a7.b = "a"; a7.c = { n: 1 };
new Def<string, number, string>();
new Def<string, number, I, I>();
let a8: Def;
let a9: Def<string, number, I, I>;
new Lim<Base, Base>(new Base());
str(1);
str("a").size();
const b1: "a" = str("a");
none().size();
const b2: number = none();
none2().x;
const b3: number = none2();
dflt().x;
const b4: number = dflt();
const b5: string = dflt("a");
two({ n: 1 }, { n: 1, q: 2 }).q;
two({ n: 1, q: 1 }, { n: 1 }); // differs: as TypeScript 7.1 judges it
two(1, 2);
key().size();
key(1);
const b6: "x" = key();
many({ n: 1 }, { n: 2 });
many(1);
str<number>(1);
str<"a">("b");
str<"a", "b">("a");
none2<string, number>();
print<number>(1);
