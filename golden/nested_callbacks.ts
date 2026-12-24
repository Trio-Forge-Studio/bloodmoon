// Functions inside each other, each tried with several signatures.
declare function pick<T>(f: (x: number) => T): T;
declare function pick(f: (x: string) => string): string;
declare function run<T>(f: (x: number) => T): T;

export const deep = pick(x0 => pick(x1 => pick(x2 => pick(x3 => pick(x4 => x0 + x1 + x2 + x3 + x4)))));
export const generic = run(x0 => run(x1 => run(x2 => run(x3 => run(x4 => x0 + x1 + x2 + x3 + x4)))));
export const rows = pick(x => {
	const inner = [x, run(y => {
		const both = [x + y, pick(z => x + y + z)];
		return both[0] + both[1];
	})];
	return inner.map(z => inner.map(w => z + w + x));
});
