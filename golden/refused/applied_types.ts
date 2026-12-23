type Pair = LuaTuple<[number, number]>;
declare function capture<T>(value: T): T;
declare function bounded<T extends string>(value: T): T;
declare function two<A, B = A>(a: A, b: B): [A, B];
declare function plain(value: string): string;
declare const foo: { bar<T>(arg: T): T; baz: <T>(this: void, arg: T) => T };
declare const mixed: (<T>(x: T) => T) | (<T, U>(x: T, y: U) => T);
declare const many: { (x: string): string; <T>(x: T): T; <T, U>(x: T, y: U): U };
class Box<T> { constructor(public value: T) {} }
interface Shape { side: number }
// ---
const bar = foo.bar<"hello">;
const bar = (foo.bar<"hello">)("hello");
const bar = foo["bar"]<"hello">;
const f = capture<Pair>;
const f = (capture<Pair>);
const C = Box<Pair>;
const f = foo.baz<Pair>;
const f = plain<string>;
const f = capture<string, string>; // wording: how a type is shown
const f = two<string, string, string>; // wording: how a type is shown
const f = bounded<number>;
const f = mixed<string>; // wording: how a type is shown
const f = foo<string>; // wording: how a type is shown
const f: number = capture<string>;
const f = capture<string>; f(1);
const f = two<string>; f("a", 1);
const f = many<string>; f(1);
const f = many<string, number>; f("a", "b");
const f = capture<Missing>;
const f = capture<string>.name; // differs: the place of the second
const t = {} instanceof Box<string>;
const t = {} instanceof (Box<string>);
const C = Box<string>; new C(1);
capture<string> = capture;
capture<string>++; // wording: how a type is shown
const x = capture < 1 > 2; // wording: how a type is shown
const f = capture<>;
const x = plain < capture > capture; // wording: how a type is shown
let a = 1; let b = 2; const x = a < b > +1;
