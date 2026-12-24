// The names that a loop over a map declares in its head may be those of Luau's globals.
const kinds = new Map<string, Array<{ id: number }>>([["a", [{ id: 1 }, { id: 2 }]]]);
const pairs2 = new Map<string, [number, number]>([["p", [3, 4]]]);

export function find(id: number) {
	for (const [type, next] of kinds) {
		const found = next.find(e => e.id === id);
		if (found) return `${type} ${found.id}`;
	}
	return "none";
}

export function sum() {
	let total = 0;
	for (const [error, [a, b]] of pairs2) total += error.size() + a + b;
	return total;
}

print(find(2), find(3), sum());
