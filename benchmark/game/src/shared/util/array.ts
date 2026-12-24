export function groupBy<T extends defined, K>(list: ReadonlyArray<T>, key: (item: T) => K): Map<K, T[]> {
	const groups = new Map<K, T[]>();
	for (const item of list) {
		const k = key(item);
		const group = groups.get(k);
		if (group) group.push(item);
		else groups.set(k, [item]);
	}
	return groups;
}

export function partition<T extends defined, S extends T>(list: ReadonlyArray<T>, test: (item: T) => item is S): [S[], Exclude<T, S>[]];
export function partition<T extends defined>(list: ReadonlyArray<T>, test: (item: T) => boolean): [T[], T[]];
export function partition<T extends defined>(list: ReadonlyArray<T>, test: (item: T) => boolean): [T[], T[]] {
	const yes = new Array<T>();
	const no = new Array<T>();
	for (const item of list) (test(item) ? yes : no).push(item);
	return [yes, no];
}

export function sumBy<T extends defined>(list: ReadonlyArray<T>, value: (item: T) => number): number {
	let total = 0;
	for (const item of list) total += value(item);
	return total;
}

export function maxBy<T extends defined>(list: ReadonlyArray<T>, value: (item: T) => number): T | undefined {
	let best: T | undefined;
	let bestValue = -math.huge;
	for (const item of list) {
		const v = value(item);
		if (v > bestValue) {
			best = item;
			bestValue = v;
		}
	}
	return best;
}

export function chunk<T extends defined>(list: ReadonlyArray<T>, size: number): T[][] {
	const chunks = new Array<T[]>();
	for (let i = 0; i < list.size(); i += size) {
		const part = new Array<T>();
		for (let j = i; j < math.min(i + size, list.size()); j++) part.push(list[j]);
		chunks.push(part);
	}
	return chunks;
}

export function uniqueBy<T extends defined, K>(list: ReadonlyArray<T>, key: (item: T) => K): T[] {
	const seen = new Set<K>();
	return list.filter((item) => {
		const k = key(item);
		if (seen.has(k)) return false;
		seen.add(k);
		return true;
	});
}

export function zip<A extends defined, B extends defined>(a: ReadonlyArray<A>, b: ReadonlyArray<B>): Array<[A, B]> {
	const zipped = new Array<[A, B]>();
	const size = math.min(a.size(), b.size());
	for (let i = 0; i < size; i++) zipped.push([a[i], b[i]]);
	return zipped;
}

export function range(from: number, to: number, step = 1): number[] {
	const list = new Array<number>();
	for (let i = from; step > 0 ? i < to : i > to; i += step) list.push(i);
	return list;
}

export function removeWhere<T extends defined>(list: T[], test: (item: T) => boolean): number {
	let removed = 0;
	for (let i = list.size() - 1; i >= 0; i--) {
		if (test(list[i])) {
			list.remove(i);
			removed++;
		}
	}
	return removed;
}

export function last<T extends defined>(list: ReadonlyArray<T>): T | undefined {
	return list[list.size() - 1];
}
