// The default of a name in a pattern that is assigned, `({ a = b } = from)`, where `a` or `b` is exported and changes. roblox-ts
// takes the `b` for the `a` there, or for a global.
export let a = 1;
export let b = 2;
let c = 3;

interface From {
	a?: number;
	b?: number;
	c?: number;
	big?: number;
	at?: From;
}
const none = (): From => ({});

({ a = c } = none());
print(a);
({ c = b } = none());
print(c);
({ a = c, b = a, c = b } = none());
print(a, b, c);
b = 5;
({ a = b } = none());
print(a, b);
({ a = b } = { a: 6 } as From);
print(a, b);
({ a = b, b = 7 } = none());
print(a, b);

// Deeper, in a list, and in the head of a loop.
({ at: { a = c, c = b } = {} } = none());
print(a, c);
({ at: { at: { b = c } = {} } = {}, c = a } = { at: { a: 1 } } as From);
print(b, c);
[a = c, c = b] = [] as (number | undefined)[] as [number?, number?];
print(a, c);
[{ a = b }, b = a] = [none()] as [From, number?];
print(a, b);
for ({ a = b, c = a } of [none(), { a: 8 } as From, { c: 9 } as From]) print(a, c);

// What works something out, and what is no variable of Luau.
let calls = 0;
const following = () => ++calls;
({ a = following() } = none());
({ a = following() } = { a: 10 } as From);
print(a, calls);
let big = 0;
({ big = NaN } = none());
print(big === big);
({ big = Infinity } = none());
print(big > 1e300);
let maybe: number | undefined = 4;
({ a: maybe = undefined } = none());
print(maybe);
{
	let a: number | undefined = 1;
	({ a = undefined } = none());
	print(a);
	({ a = b } = none());
	print(a);
}

// The name of a namespace's own.
namespace Held {
	export let a = 11;
	export let d = 12;
	export function read(from: { a?: number; d?: number }) {
		({ a = d } = from);
		({ d = b } = from);
		return [a, d].join(",");
	}
}
print(Held.read({}), Held.read({ a: 13, d: 14 }));

export function read(from: From) {
	let own = 15;
	({ a = own, b = own, c: own = b } = from);
	return [a, b, own].join(",");
}
print(read({}), read({ a: 1, c: 2 }));
