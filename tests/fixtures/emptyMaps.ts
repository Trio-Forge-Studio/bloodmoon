// `{}` for a mapped type that waits for its keys, when each member is optional.

export function mapAll<K extends string, V, T>(
	object: { readonly [Key in K]: V | undefined },
	change: (value: V, key: K) => T | undefined,
): { readonly [key in K]?: T } {
	const result: { [key in K]?: T } = {};
	for (const [key, value] of object as unknown as Map<K, V>) {
		result[key] = change(value, key);
	}
	return result;
}

export function sums<T extends object>(value: T) {
	const seen: Partial<T> = {};
	const marks: { [K in keyof T]?: boolean } = {};
	for (const [key] of pairs(value as Record<string, unknown>)) {
		marks[key as keyof T] = seen[key as keyof T] === undefined;
	}
	return marks;
}
