// What is known of `Partial` from one type that holds it says no less in the next.
interface Foo {
	a: number;
	b: number;
	bar: string;
}
interface Other {
	a: number;
	foo: number;
}

interface Held<T> {
	f: Partial<T>;
}
let held: Held<Foo> = { f: { a: 1, bar: "x" } };
let others: Held<Other> = { f: { a: 2, foo: 3 } };
held = others;
print(held.f.a, held.f.bar);
others = held;
print(others.f.a, others.f.foo);

type Named<T> = { f: Partial<T> };
let named: Named<Foo> = { f: { b: 4 } };
let more: Named<Other> = { f: { a: 5 } };
named = more;
more = named;
print(named.f.a, more.f.a);

interface Takes<T> {
	take: (value: Partial<T>) => void;
}
let takes: Takes<Foo> = { take: value => print(value.a, value.b) };
let taking: Takes<Other> = { take: value => print(value.a, value.foo) };
takes = taking;
taking = takes;
taking.take({ a: 6, foo: 7 });
takes.take({ a: 8 });

class Keeps<T> {
	constructor(public part: Partial<T>) {}
}
let keeps = new Keeps<Foo>({ a: 9 });
let kept = new Keeps<Other>({ a: 10 });
keeps = kept;
kept = keeps;
print(keeps.part.a, kept.part.a);
