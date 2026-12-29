// What a function calls in a `try` may give several values where no type says so: all of them reach the caller.
declare function print(...values: Array<unknown>): void;
declare function pair(n: number): LuaTuple<[number, string]>;
type Two = LuaTuple<[number, string]>;
type Runs = (f: () => Two) => Two;

function plain<R>(f: () => R): R {
	return f();
}
function tried<R>(f: () => R): R {
	try {
		return f();
	} catch (e) {
		throw e;
	}
}
function caught<R>(f: () => R): R {
	try {
		throw ["no"];
	} catch {
		return f();
	}
}
function cleaned<R>(f: () => R): R {
	try {
		return f();
	} finally {
		print("cleaned");
	}
}
function caughtAndCleaned<R>(f: () => R): R {
	try {
		throw ["no"];
	} catch {
		return f();
	} finally {
		print("cleaned too");
	}
}
function bound<R extends ReadonlyArray<unknown>>(f: () => R): R {
	try {
		return f();
	} finally {
	}
}
function maybe<R>(f: () => R, skip: boolean): R | undefined {
	try {
		if (skip) return undefined;
		return f();
	} finally {
		print("maybe");
	}
}
function result<F extends (n: number) => unknown>(f: F): ReturnType<F> {
	try {
		return f(4) as ReturnType<F>;
	} finally {
		print("result");
	}
}
function branded<R>(f: () => R & { readonly own?: true }): R & { readonly own?: true } {
	try {
		return f();
	} finally {
		print("branded");
	}
}
function unknown(f: () => unknown): unknown {
	try {
		return f();
	} finally {
		print("unknown");
	}
}
function any(f: Callback) {
	try {
		return f(5);
	} catch (e) {
		throw e;
	}
}
// The outer one hands on what the inner one has packed, and a value that is only one.
function nested<R>(f: () => R, own: R | undefined): R {
	for (const _ of [1]) {
		try {
			try {
				if (own !== undefined) return own;
			} finally {
				print("inner");
			}
			try {
				return f();
			} finally {
				print("second");
			}
		} catch (e) {
			throw e;
		}
	}
	return f();
}

const [a, b] = (plain as Runs)(() => pair(0));
print("plain", a, b);
const [c, d] = (tried as Runs)(() => pair(1));
print("tried", c, d);
const [e, f] = (caught as Runs)(() => pair(2));
print("caught", e, f);
const [g, h] = (cleaned as Runs)(() => pair(3));
print("cleaned", g, h);
const [i, j] = (caughtAndCleaned as Runs)(() => pair(4));
print("caught and cleaned", i, j);
const [k, l] = (bound as unknown as Runs)(() => pair(5));
print("bound", k, l);
const [m, n] = (maybe as unknown as (f: () => Two, skip: boolean) => Two)(() => pair(6), false);
print("maybe", m, n);
print("skipped", maybe(() => 1, true), maybe(() => 1, false));
const [o, p] = (result as unknown as (f: (n: number) => Two) => Two)(pair);
print("result", o, p);
const [q, r] = (branded as unknown as Runs)(() => pair(7));
print("branded", q, r);
const [s, t] = (unknown as unknown as Runs)(() => pair(8));
print("unknown", s, t);
const [u, v] = (any as unknown as (f: (n: number) => Two) => Two)(pair);
print("any", u, v);
const [w, x] = (nested as unknown as (f: () => Two, own: undefined) => Two)(() => pair(9), undefined);
print("nested", w, x);
print("one", nested(() => 1, 2), tried(() => 3));
export {};
