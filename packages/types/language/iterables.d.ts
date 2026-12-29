// What a loop, `...` and a generator go over. As today, but for the three type parameters. Not in use yet: no project and no test reads this file.

type IteratorResult<Yields, Returns = void> = IteratorYieldResult<Yields> | IteratorReturnResult<Returns>;
interface IteratorYieldResult<Yields> {
	done: false;
	value: Yields;
}
interface IteratorReturnResult<Returns> {
	done: true;
	value: Returns;
}
interface Iterator<Yields, Returns = void, Next = undefined> {
	next: (...args: [] | [Next]) => IteratorResult<Yields, Returns>;
}
interface AsyncIterator<Yields, Returns = any, Next = undefined> {
	next: (...args: [] | [Next]) => Promise<IteratorResult<Yields, Returns>>;
}
// TypeScript 6 and 7 look for three type parameters on the four below. With one they refuse every loop over a set.
interface Iterable<T, Return = any, Next = any> {
	[Symbol.iterator](): Iterator<T, Return, Next>;
}
interface AsyncIterable<T, Return = any, Next = any> {
	[Symbol.asyncIterator](): AsyncIterator<T, Return, Next>;
}
interface IterableIterator<T, Return = any, Next = any> extends Iterator<T, Return, Next> {
	[Symbol.iterator](): IterableIterator<T, Return, Next>;
}
interface AsyncIterableIterator<T, Return = any, Next = any> extends AsyncIterator<T, Return, Next> {
	[Symbol.asyncIterator](): AsyncIterableIterator<T, Return, Next>;
}
interface Generator<Yields = unknown, Returns = void, Next = unknown> extends Iterator<Yields, Returns, Next> {
	next: (...args: [] | [Next]) => IteratorResult<Yields, Returns>;
	[Symbol.iterator](): Generator<Yields, Returns, Next>;
}
interface AsyncGenerator<Yields = unknown, Returns = any, Next = unknown> extends AsyncIterator<Yields, Returns, Next> {
	next: (...args: [] | [Next]) => Promise<IteratorResult<Yields, Returns>>;
	[Symbol.asyncIterator](): AsyncGenerator<Yields, Returns, Next>;
}
interface IterableFunction<T> extends Iterable<T> {
	(): T;
}
