// An iterator whose `next` has overloads is given what any of them takes, and what its `return`
// gives counts as well.
interface Counter {
	next(skip: number): { value: number; done: boolean };
	next(skip: string): { value: number; done: boolean };
	return(): { value: string; done: true };
	[Symbol.iterator](): Counter;
}
declare function count(last: number): Counter;
function* counted(): Generator<number, void, string> {
	yield* count(3);
}
function* twice(): Generator<number, void, number> {
	yield* count(2);
	yield 10;
	yield* count(1);
}
function* kept() {
	const last = yield* count(1);
	yield "after";
	return last;
}
const first = counted();
const second = twice();
const third = kept();
for (let i = 0; i < 4; i++) {
	const a = first.next("on");
	const b = second.next(i);
	const c = third.next(i > 1 ? "on" : i);
	print(a.done, a.done ? "end" : a.value);
	print(b.done, b.done ? "end" : b.value);
	print(c.done, c.done ? "end" : c.value);
}
