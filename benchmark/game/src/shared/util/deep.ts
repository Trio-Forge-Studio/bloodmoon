export function deepCopy<T>(value: T): T {
	if (!typeIs(value, "table")) return value;
	const copy: Record<string | number, unknown> = {};
	for (const [key, inner] of pairs(value as object)) {
		copy[key as string] = deepCopy(inner);
	}
	return copy as T;
}

export function deepEqual(a: unknown, b: unknown): boolean {
	if (a === b) return true;
	if (!typeIs(a, "table") || !typeIs(b, "table")) return false;
	for (const [key, value] of pairs(a)) {
		if (!deepEqual(value, (b as Record<string, unknown>)[key as string])) return false;
	}
	for (const [key] of pairs(b)) {
		if ((a as Record<string, unknown>)[key as string] === undefined) return false;
	}
	return true;
}

export function deepFreeze<T extends object>(value: T): Readonly<T> {
	for (const [, inner] of pairs(value)) {
		if (typeIs(inner, "table") && !table.isfrozen(inner)) deepFreeze(inner);
	}
	return table.freeze(value);
}

/** Copies `base` with every key of `patch` written over it, one level down. */
export function patch<T extends object>(base: T, changes: Partial<T>): T {
	const copy = table.clone(base);
	for (const [key, value] of pairs(changes)) {
		(copy as Record<string, unknown>)[key as string] = value;
	}
	return copy;
}
