// `Promise.all` of lists in which something is no promise, and what it waits for.
const later = <T>(value: T, turns: number): Promise<T> => (turns === 0 ? Promise.resolve(value) : Promise.resolve().then(() => later(value, turns - 1)));

export async function values() {
	const [one, two, three] = await Promise.all([1, "two", true]);
	return `${one + 1} ${two.upper()} ${!three}`;
}

export async function between(a: Promise<number>) {
	const [first, second, third] = await Promise.all(["x", a, { deep: [1, 2] }]);
	return [first, second * 2, third.deep[1]];
}

// The order is that of the list, not that in which they are ready.
export async function slow() {
	return Promise.all([later("a", 3), "b", later("c", 1), later("d", 0)]);
}

export async function absent(a: Promise<number>) {
	const [nothing, found] = await Promise.all([undefined, a]);
	return `${nothing === undefined} ${found}`;
}

export async function nothing() {
	return (await Promise.all([])).size();
}

// The list grows while its promises are waited for: the new one is not of them.
export async function growing() {
	const list: Array<Promise<string>> = [later("a", 2), later("b", 2)];
	const all = Promise.all(list);
	list.push(later("c", 1));
	return all;
}

export async function mapped(names: Array<string>, known: Map<string, number>) {
	return Promise.all(names.map(name => known.get(name) ?? later(name.size(), 1)));
}

export async function failing(why?: string) {
	try {
		await Promise.all([1, why !== undefined ? Promise.reject(why) : 3, later(2, 2)]);
		return "all";
	} catch (e) {
		return `caught ${e}`;
	}
}

export async function inside() {
	const [outer, [left, right]] = await Promise.all([Promise.all([1, later(2, 1)]), [3, 4]]);
	return outer[0] + outer[1] * 10 + left * 100 + right * 1000;
}
