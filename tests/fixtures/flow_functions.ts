// What functions keep of what was known around them, and what calls say.
function closures(s: string | undefined, list: Array<number>) {
	const fixed = s;
	let later: string | undefined = s;
	let settled: string | undefined = s;
	if (fixed === undefined || later === undefined || settled === undefined || s === undefined) return [];
	const a = () => fixed.size();
	const b = () => s.size();
	const c = () => settled;
	const d = () => later;
	const e = list.map((n) => fixed.size() + n);
	later = undefined;
	return [a(), b(), c(), d(), e];
}

function ensure(value: unknown, message?: string): asserts value {
	if (!value) error(message);
}

function ensureString(value: unknown): asserts value is string {
	ensure(value !== undefined);
}

function isText(value: string | number): value is string {
	return value !== 5;
}

function fail(why: string): never {
	error(why);
}

const isThere = (x: string | undefined) => x !== undefined;
const isThree = (x: number) => x === 3;

function asserted(x: string | undefined, y: unknown) {
	ensure(x);
	ensureString(y);
	return x + y;
}

function assertedPart(x: { n?: number }) {
	ensure(x.n !== undefined && x.n > 0);
	return x.n;
}

function guarded(x: string | number) {
	if (isText(x)) return x;
	return x + 1;
}

function implied(x: string | undefined) {
	if (isThere(x)) return x;
	return x;
}

function never(x: string | undefined) {
	if (x === undefined) fail("no x");
	return x;
}

function definite(flag: boolean) {
	let x: number;
	if (flag) {
		x = 1;
	} else {
		x = 2;
	}
	let y!: number;
	const read = () => y;
	y = x;
	return x + y + read();
}

function exhaustive(kind: "a" | "b") {
	let result: number;
	switch (kind) {
		case "a":
			result = 1;
			break;
		case "b":
			result = 2;
			break;
	}
	return result;
}

function returns(kind: "a" | "b"): number {
	switch (kind) {
		case "a":
			return 1;
		case "b":
			return 2;
	}
}

function unreachable(x: string | number) {
	return x;
	x = 1;
	print(x);
}

function where(x: string | undefined, picks: (x: string | undefined) => x is string) {
	return picks(x) ? [x] : [];
}

const texts = where("a", (x) => x !== undefined);
const fixedText = (() => {
	const inner = texts[0];
	return inner === undefined ? "none" : inner;
})();

print(closures("a", [1]), asserted("a", "b"), assertedPart({ n: 1 }), guarded("a"), implied("a"), never("a"));
print(definite(true), exhaustive("a"), returns("b"), unreachable(1), texts, fixedText, isThree(3));
