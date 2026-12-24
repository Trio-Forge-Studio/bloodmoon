// Generic functions passed on, and what a call says of its literals.
declare function map<S, T>(f: (x: S) => T): (a: S[]) => T[];
const size = <K,>(x: string, extra?: K) => x.size();
const sizes: number[] = map(size)(["a", "bc"]);

function wrap<T>(value: T): T[] {
	return [value];
}

async function load() {
	const found = Promise.resolve("a").then(wrap);
	const names: string[] = await found;
	const same: string = await found.then().then((list) => list[0]);
	return [names, same] as const;
}

interface Named { named: true; value: string }
interface Kept { kept: "y"; value: "none" | "done" }
declare function put(what: Named | Kept): void;
put({ kept: "y", value: "done" });

type Loader = () => Promise<boolean> | string;
const loader: Loader = async () => load().then((all) => all.size() === 2);

type Steps = () => Generator<(n: number) => string> | undefined;
const steps: Steps = function* () {
	yield (n) => `${n + 1}`;
};

const both: [any] & [1] = [1];

declare class Hidden {
	private open(where);
	private constructor(where);
	get(): number;
}

export { sizes, loader, steps, both, Hidden };
