// The length of the list that `Promise.all` gives, with `undefined` in the middle.
export async function hole() {
	const list = await Promise.all([1, undefined, Promise.resolve(3)]);
	const again = await Promise.all(list);
	return [list.size(), again.size(), again[2]];
}

export async function holes(a: Promise<number | undefined>, b: Promise<number | undefined>, c: Promise<number>) {
	const list = await Promise.all([a, b, c]);
	return `${list.size()} ${list[0] === undefined} ${list[1] === undefined} ${list[2]}`;
}

export async function mapped(numbers: Array<number>) {
	const even = numbers.map(async n => (n % 2 === 0 ? n : undefined));
	const list = await Promise.all(even);
	return `${list.size()} ${list[1]} ${list[2] === undefined} ${list[3]}`;
}
