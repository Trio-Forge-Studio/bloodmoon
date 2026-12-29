// What is no object and still is not told apart when it is spread, because its type says otherwise.
const count = (value: object) => {
	let fields = 0;
	for (const [key] of pairs(value as Record<string, unknown>)) fields++;
	return fields;
};

type Blank = {};
export function named(value: Blank) {
	return count({ ...value });
}

// TypeScript gives the whole the type `{ a: number }`, also where `value` is 0.
export function tested(value: {}) {
	return count({ ...(value && { a: 1 }) });
}

export function first(call: () => void) {
	return count({ ...call });
}

// In the middle the function is called.
export function between() {
	let calls = 0;
	const call = () => {
		calls++;
	};
	const made = { a: 1, ...call };
	return [count(made), calls];
}
