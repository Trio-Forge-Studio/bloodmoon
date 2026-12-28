let left = 5; class It { next() { left -= 1; return { value: `${left}`, done: left < 0 }; } [Symbol.iterator]() { return this; } } class Foo {} class FooIt { next() { return { value: new Foo(), done: false }; } [Symbol.iterator]() { return this; } }
{
	const [a, b] = new It(); print(a, b);
}
{
	function* g() { yield* new It(); } for (const x of g()) print(x);
}
{
	const m = new Map([["a", new It()]]); print(m);
}
