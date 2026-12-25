// What stands behind `...` in an assignment says what the value is.

let options: { size: [number, string] };
({ ...options } = { size: [1, "a"] });
print(options.size[1]);

let kind: string;
({ kind, ...options } = { kind: "x", size: [2, "b"] });
print(kind, options.size[0]);

let handlers: { run: (x: number) => number };
({ ...handlers } = { run: (x) => x - 1 });
print(handlers.run(3));

// An array that would grow says nothing in code that never runs.
export function never() {
	const seen = [];
	seen.push(1);
	return seen.size();
	let late = [];
	print(late);
}
print(never());
