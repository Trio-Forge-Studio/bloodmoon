// An error in a default of an array pattern leaves the iterator open.
let closed = false;
class Holes {
	next(): IteratorResult<number | undefined, undefined> { return { done: false, value: undefined }; }
	return(): IteratorResult<number | undefined, undefined> { closed = true; return { done: true, value: undefined }; }
	[Symbol.iterator]() { return this; }
}
const fail = (): number => { throw "no default"; };
const [ok] = pcall(() => { const [a = fail()] = new Holes(); print(a); });
print(ok);
print(closed);
