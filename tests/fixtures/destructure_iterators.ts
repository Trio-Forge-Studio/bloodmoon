// Iterators written by hand, and types made of the members of a generator.
let calls = 0;
const ended = {
	next: () => {
		calls++;
		return { done: true as const, value: 99 };
	},
	[Symbol.iterator]() {
		return this;
	},
} as unknown as Generator<number, number>;
const [one = 7, , ...none] = ended;
print(one, none.size(), calls);

const bare = {
	next: () => ({ value: calls++ }) as IteratorResult<number>,
	[Symbol.iterator]() {
		return this;
	},
} as unknown as Generator<number>;
const [two, three] = bare;
print(two, three);

export function picked(source: Pick<Generator<number>, keyof Generator<number>>) {
	const [first, ...rest] = source;
	let assigned = 0;
	[, assigned] = source;
	return [first, rest.size(), assigned];
}
let left = 5;
const some = {
	next: () => ({ done: left === 0, value: left === 0 ? -1 : left-- }),
	[Symbol.iterator]() {
		return this;
	},
} as unknown as Generator<number>;
const [of, more, last] = picked(some);
print(of, more, last);
