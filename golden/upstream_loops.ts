// 3124, 3132: the left side of a loop's condition, and closures that hold what its head declares.
declare function num(): number;
declare function run(f: () => void): void;
const LIMIT = 10;
export function sides() {
	for (let i = 0; i * 2 < LIMIT; i++) print(i);
	let j = 0;
	for (let i = 0; j < LIMIT; i++) j += 3;
	for (let i = 0; i + 1 < LIMIT; i++) print(i);
	for (let i = 9; i - 1 >= 0; i--) print(i);
}
export function heads() {
	for (let i = 0, f = () => i; i < 3; i++) print(f());
	for (let f = () => i, i = 0; i < 3; i++) print(f());
	for (let i = num(), j = (() => i)(); i < 3; i++, j++) print(j);
	for (let i = 0, f = () => i, g = () => f; i < 3; i++) run(() => print(i, f, g));
	for (let [a, b] = [0, () => a]; a < 3; a++) print(b());
	for (let { x, y = () => x } = { x: 1 } as { x: number; y?: () => number }; x < 3; x++) print(y());
	for (let i = 0, o = { get: () => i, i: 3 }; i < o.i; i++) print(o.get());
	// Its step changes the variable of the first round, so nothing but the `break` ends it.
	for (let step = () => i++, i = 0; i < 3; step()) {
		print(i);
		if (step() > 0) break;
	}
	for (let i = 0, again = (): number => (i > 1 ? i : again()); i < 3; i++) print(again);
}
