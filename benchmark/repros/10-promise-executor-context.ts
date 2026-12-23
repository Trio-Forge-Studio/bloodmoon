// `new Promise(...)` takes its type argument from the return type it must match.
export function later(value: number): Promise<number> {
	return new Promise((resolve) => resolve(value));
}
