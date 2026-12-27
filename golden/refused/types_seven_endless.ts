// Evaluations that go on forever, whose types TypeScript 7.1 names (TS5114, TS5115), and classes and interfaces whose
// bases need their own keys, which it refuses since. 5.9.3 says TS2589, and takes the second kind.
class Model<A = unknown> { made = 1; held?: A; }
type Without<T, K extends string> = Pick<T, Exclude<keyof T, K>>;
// ---
type Foo<T> = { a: Foo<[T]> }["a"]; type X = Foo<1>;
// ---
type One<T> = { a: Two<[T]> }["a"]; type Two<T> = { b: One<[T]> }["b"]; type X = One<1>;
// ---
type Two<T> = { b: One<[T]> }["b"]; type One<T> = { a: Two<[T]> }["a"]; type X = One<1>;
// ---
type Wide<T> = T extends object ? [Wide<[T]>, 1][1] | Wide<[T]> : never; type X = Wide<[1]>;
// ---
type Tail<T> = T extends unknown[] ? Tail<[...T, 0]> : never; type X = Tail<[]>;
// ---
type Grown<T extends unknown[]> = T["length"] extends 1200 ? T : Grown<[...T, 0]>; type X = Grown<[]>;
// ---
type Text<S extends string> = `x${Text<`${S}y`>}`; type X = Text<"a">;
// ---
namespace inner { export type Deep<T> = T extends [infer H] ? [Deep<[[H]]>][0] : never; } type X = inner.Deep<[1]>;
// ---
type Down<T> = T extends [infer H] ? { [K in "a"]: Down<[[H]]> }["a"] : never; type X = Down<[1]>;
// ---
type Down<T> = T extends [infer H] ? Array<Down<[[H]]>>[number] : never; const x: Down<[1]> = 1;
// ---
class Keyed<T> extends Model<keyof T> {} class Person extends Keyed<Person> { age = 2; }
// ---
class Keyed<T> extends Model<keyof T> {} class Person extends Keyed<Person> { age = 2; } const p = new Person(); const k: 9 = p.held;
// ---
class Keyed<T> extends Model<keyof T> {} class Person extends Keyed<{ a: Person }> { age = 2; } const p = new Person(); const k: 9 = p.held;
// ---
class Partly<T> extends Model<Partial<T>> {} class Item extends Partly<Item> { price = 3; }
// ---
class Values<T> extends Model<T[Exclude<keyof T, "made">]> {} class Pair extends Values<Pair> { left = 5; }
// ---
class Less<T> extends Model<Omit<T, "made">> {} class Pair extends Less<Pair> { left = 5; }
// ---
class Less<T> extends Model<Without<T, "made">> {} class Pair extends Less<Pair> { left = 5; }
// ---
class Picked<T> extends Model<Pick<T, keyof T>> {} class Pair extends Picked<Pair> { left = 5; }
// ---
class Named<T> extends Model<keyof T & string> {} class Pair extends Named<Pair> { left = 5; }
// ---
class Mapped<T> extends Model<{ [K in keyof T]: 1 }> {} class Pair extends Mapped<Pair> { left = 5; }
// ---
class Mapped<T> extends Model<{ [K in keyof T as `x${K & string}`]: 1 }> {} class Pair extends Mapped<Pair> { left = 5; }
// ---
class One<T extends { left: unknown }> extends Model<T["left"]> {} class Pair extends One<Pair> { left = 5; } const x: 9 = new Pair().held;
// ---
class One<T extends { made: unknown }> extends Model<T["made"]> {} class Pair extends One<Pair> { left = 5; }
// ---
class Asks<T> extends Model<T extends { left: number } ? 1 : 2> {} class Pair extends Asks<Pair> { left = 5; } const x: 9 = new Pair().held;
// ---
class Asks<T> extends Model<T extends { made: number } ? 1 : 2> {} class Pair extends Asks<Pair> { left = 5; } const x: 9 = new Pair().held;
// ---
class Own extends Model<keyof Own> { left = 5; } const x: 9 = new Own().held;
// ---
class Two<T> extends Model<keyof T> {} class One<T> extends Two<T> {} class Pair extends One<Pair> { left = 5; }
// ---
class Keyed<T> extends Model<keyof T> {} class A extends Keyed<B> { a = 1; } class B extends Keyed<A> { b = 1; }
// ---
class Keyed<T> extends Model<keyof T> {} class A extends Keyed<A> { a = 1; } class B extends A { b = 1; } new B().held = 9;
// ---
interface Listed<T> extends ReadonlyArray<keyof T> {} interface Row extends Listed<Row> { cell: number; }
// ---
interface Listed<T> { all: T; } interface Of<T> extends Listed<keyof T> {} interface Row extends Of<Row> { cell: number; } declare const r: Row; const x: 9 = r.all;
// ---
interface Listed<T> { all: T; } interface Of<T> extends Listed<keyof T> {} interface Row<U> extends Of<Row<U>> { cell: U; } declare const r: Row<1>; const x: 9 = r.all;
// ---
class Keyed<T> extends Model<keyof T> {} class Person<U> extends Keyed<Person<U>> { age?: U; } const x: 9 = new Person<1>().held;
