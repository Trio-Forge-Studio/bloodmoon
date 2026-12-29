// The Luau asks `rawget` whether the `next` of an iterator is a method, so a variable of that name goes by another one.
const rawget = "mine";
const bag = {
	[Symbol.iterator]() {
		let at = 0;
		const steps = {
			next: () => {
				at++;
				return at > 2 ? { done: true as const, value: undefined } : { done: false as const, value: at };
			},
		};
		return steps;
	},
};
function* each(from: Iterable<number>) {
	yield* from;
}
const given = each(bag);
print(rawget, given.next().value, given.next().value, given.next().done);
