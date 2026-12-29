// A default that names what the pattern it is for declares.
interface Entry {
	value: number;
	read: () => number;
	inner?: { deep: number; look: () => number };
}
export function objects(list: ReadonlyMap<number, Entry | undefined>) {
	const reads = new Array<() => number>();
	for (const [key, { value, read } = { value: key, read: (): number => value }] of list) {
		reads.push(read);
		reads.push(() => value);
	}
	return reads.map(read => read());
}
export function nested(list: ReadonlyArray<Partial<Entry>>) {
	const out = new Array<number>();
	for (const { value = 1, inner: { deep, look } = { deep: value, look: (): number => deep + value } } of list) {
		out.push(deep, look());
	}
	return out;
}
export function lists(list: ReadonlyArray<[number, [number, () => number]?]>) {
	const out = new Array<number>();
	for (const [first, [second, read] = [first, (): number => second] as [number, () => number]] of list) {
		out.push(first, second, read());
	}
	return out;
}
export function later(list: ReadonlyArray<{ a?: () => number; b: number }>) {
	const out = new Array<number>();
	for (const { a = (): number => b, b } of list) out.push(a());
	return out;
}
