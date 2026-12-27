// A generator as the default export that has no name.
export default function* (from: number): Generator<number, string> {
	yield from;
	yield from + 1;
	return "end";
}
