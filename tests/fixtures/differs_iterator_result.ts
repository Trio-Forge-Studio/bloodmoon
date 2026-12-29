// JavaScript asks whether what `return` gives is an object. Behind `Iterator<number>` nothing says that this one gives nothing.
let closed = 0;
const bag = {
	[Symbol.iterator](): Iterator<number> {
		const steps = { next: () => ({ done: false as const, value: 1 }), return() { closed += 1; } };
		return steps;
	},
};
function first() {
	try {
		for (const n of bag) return n;
	} catch {
		return "error";
	}
}
print(first());
print(closed);
