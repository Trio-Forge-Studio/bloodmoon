// Plain blocks
try {
	print("a");
} catch {
	print("b");
}
try {
	print("a");
} catch (e) {
	print(e);
	e = 1;
	print(e);
} finally {
	print("done");
}
function fails() {
	try {
		error("x");
	} finally {
		print("cleanup");
	}
}
try {
	fails();
} catch (e) {
	print("failed");
}
try {
	// only a comment
} catch {
	// nothing to do
}
try {
} catch (err: unknown) {
}
// Values that cross the blocks
let count = 0;
try {
	count++;
	const inner = count + 1;
	print(inner);
	throw "oops";
} catch (e) {
	if (typeIs(e, "string")) print(e.size(), e);
	else throw e;
}
// Return
export function parse(s: string): number | undefined {
	try {
		const n = tonumber(s);
		if (n === undefined) throw "not a number";
		return n;
	} catch (e) {
		return undefined;
	}
}
export function nothing(b: boolean) {
	try {
		if (b) return;
		print("on");
	} catch {
		return;
	}
	print("after");
}
export function last(b: boolean): string {
	try {
		if (b) error("bad");
		return "try";
	} catch {
		return "catch";
	} finally {
		print("finally");
	}
}
export function overrides(): number {
	try {
		return 1;
	} finally {
		return 2;
	}
}
// A statement needed first
export function order(xs: number[]) {
	let i = 0;
	try {
		if (xs.size() === 0) error("empty", 0);
		return xs[i++] + xs[i++];
	} catch (e) {
		print(e, i++, i);
		return i++;
	}
}
