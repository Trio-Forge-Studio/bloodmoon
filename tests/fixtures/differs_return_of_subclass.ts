// A loop goes by the type: `Count` has no `return`, so none is looked for, also where a subclass has one.
class Count {
	protected at = 0;
	next(): IteratorResult<number, undefined> {
		this.at += 1;
		return this.at > 3 ? { done: true, value: undefined } : { done: false, value: this.at };
	}
	[Symbol.iterator]() { return this; }
}
class Closes extends Count {
	closed = false;
	return(): IteratorResult<number, undefined> { this.closed = true; return { done: true, value: undefined }; }
}
function first(from: Count) { for (const n of from) return n; return 0; }
const hidden = new Closes();
print(first(hidden));
print(hidden.closed);
const seen = new Closes();
for (const n of seen) if (n === 2) break;
print(seen.closed);
