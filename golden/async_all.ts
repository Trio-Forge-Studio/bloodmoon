// `Promise.all`, and `await` on what a type parameter stands for.
interface Loader<T> {
	load(): Promise<T>;
	cached: T | Promise<T>;
}

export async function pair(a: Promise<number>, b: Promise<string>) {
	const [count, name] = await Promise.all([a, b]);
	return `${name} ${count + 1}`;
}

// The types take values that are not promises; the runtime library then throws, so this is not run.
export async function mixed(a: Promise<number>) {
	const [first, second, third] = await Promise.all([a, "plain", true]);
	return third ? `${first} ${second}` : second;
}

export async function lengths(names: readonly Promise<string>[]) {
	const found = await Promise.all(names);
	let total = 0;
	for (const name of found) total += name.size();
	return total;
}

export function chained(a: Promise<number>, b: Promise<number>) {
	return Promise.all([a, b]).then(([x, y]) => x * y);
}

export async function together<T extends unknown[]>(...values: T) {
	return Promise.all(values);
}

export async function identity<T>(value: T | Promise<T>) {
	return await value;
}

export async function read<T>(from: Loader<T>): Promise<T> {
	return from.cached;
}

export async function both<T>(from: Loader<T>) {
	const loaded = await from.load();
	const cached = await from.cached;
	return [loaded, cached];
}

export async function named<T extends { name: string }>(value: Promise<T>) {
	return (await value).name.upper();
}

export async function pick<T, K extends keyof T>(from: T, key: K) {
	const value = await from[key];
	return { key, value };
}


export async function use() {
	const all = await together(Promise.resolve(1), Promise.resolve("a"));
	const one = await identity(Promise.resolve(2));
	const picked = await pick({ at: Promise.resolve(3) }, "at");
	const list = await both({ load: async () => "x", cached: "y" });
	return `${one + picked.value} ${all.size()} ${list[0]} ${list.size()}`;
}
