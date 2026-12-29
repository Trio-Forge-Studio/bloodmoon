// Iterators written by hand, and types made of the members of a generator.
let calls = 0;
const ended = {
	next: () => {
		calls++;
		return { done: true as const, value: 99 };
	},
} as Generator<number, number>;
const [one = 7, , ...none] = ended;
print(one, none.size(), calls);

const bare = { next: () => ({ value: calls++ }) as IteratorResult<number> } as Generator<number>;
const [two, three] = bare;
print(two, three);

export function picked(source: Pick<Generator<number>, keyof Generator<number>>) {
	const [first, ...rest] = source;
	let assigned = 0;
	[, assigned] = source;
	return [first, rest.size(), assigned];
}
