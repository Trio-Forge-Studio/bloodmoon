// A union that is spread with something empty in it gives properties that may be missing.

interface Options {
	size?: number;
	name?: string;
}

function choose(big: boolean, named: boolean) {
	const sized = { ...(big ? { size: 1 } : {}) };
	const both = { base: 1, ...(big ? { size: 2 } : {}), ...(named && { name: "a" }) };
	const over = { size: "none", ...(big ? { size: 3 } : {}) };
	print(sized.size, both.base, both.size, both.name, over.size);
	const size: number | string = over.size;
	return size;
}

function keep(options: Options | undefined, big: boolean) {
	const all = { size: 4, ...options, ...(big ? { extra: true } : {}) };
	const some: Options = { ...(big ? { size: 5 } : {}) };
	print(all.size, all.name, all.extra, some.size);
}

function prefix<T extends string>(name: T): `on${T}` {
	return `on${name}`;
}

function nothing<T extends object>(of: T): Partial<T> {
	print(typeOf(of));
	return {};
}

export function run() {
	print(choose(true, false), choose(false, true));
	keep(undefined, true);
	keep({ name: "b" }, false);
	print(prefix("Click"));
	nothing({});
}
