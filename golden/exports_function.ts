print(named(1));
export default function named(n: number): number {
	return n > 0 ? named(n - 1) : other();
}
export function other() { return 3; }
