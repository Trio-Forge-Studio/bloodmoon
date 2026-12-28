declare function load(): string | undefined;
declare function num(): number;
// Given in both blocks
export function both() {
	let x: number;
	try {
		x = num();
	} catch {
		x = 0;
	}
	return x + 1;
}
// Given where it goes on
export function leaves() {
	let x: number;
	try {
		x = num();
	} catch {
		return 0;
	}
	return x + 1;
}
// Given in `finally`
export function always() {
	let x: number;
	try {
		num();
	} finally {
		x = 1;
	}
	return x;
}
// A write in the block shows in the handler, a test does not
export function widened(s: string | undefined) {
	let v: string | number | undefined = undefined;
	try {
		v = "a";
		v = num();
		if (s === undefined) return 0;
		print(s.size());
	} catch {
		const seen: string | number | undefined = v;
		print(seen, s ?? "none");
	}
	return typeIs(v, "number") ? v : 1;
}
// `finally` runs with everything, then flow goes on with what ended well
export function through() {
	let v: string | undefined = load();
	try {
		if (v === undefined) throw "none";
	} finally {
		const either: string | undefined = v;
		print(either);
	}
	return v.size();
}
export function relayed() {
	let v: string | undefined;
	try {
		try {
			v = load();
			if (v === undefined) return "none";
		} finally {
			print(v ?? "early");
		}
		print(v.size());
	} catch {
		print(v ?? "failed");
	}
	return v ?? "end";
}
// The end cannot be reached
export function ends(b: boolean): number {
	try {
		if (b) return 1;
		error("no", 0);
	} catch (e) {
		throw e;
	}
}
export function endless(): number {
	for (;;) {
		try {
			return num();
		} catch {
			continue;
		}
	}
}
// Types that come out of a block
export const kind = (n: number) => {
	try {
		if (n > 1) return "many";
		return n;
	} catch {
		return undefined;
	}
};
const k: string | number | undefined = kind(1);
print(k);
