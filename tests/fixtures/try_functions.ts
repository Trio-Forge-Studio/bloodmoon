// A `return` in a `try` that gives a function: the caller gets it, whatever the function is written as.
declare function num(): number;
declare function fails(): void;

/** Prints what `f` gives. If that is a function, what it gives, and so on. */
function show(name: string, f: () => unknown) {
	let given = f();
	while (typeIs(given, "function")) given = (given as () => unknown)();
	print(name, given);
}

function later(n: number) {
	try {
		if (n < 0) fails();
		return () => n;
	} catch {
		return () => -1;
	}
}
show("try", () => later(1));
show("its catch", () => later(-2));

function caught(n: number) {
	try {
		if (n > 1) fails();
		return () => n;
	} catch (e) {
		return () => `${n} ${e}`;
	}
}
show("no catch", () => caught(1));
show("catch", () => caught(2));

function last(wins: boolean) {
	try {
		return () => "try";
	} finally {
		if (wins) return () => "finally";
	}
}
show("finally", () => last(true));
show("not finally", () => last(false));
show("before finally", () => {
	try {
		return () => "kept";
	} finally {
		print("cleaned");
	}
});

show("function", () => {
	try {
		return function () {
			return num();
		};
	} catch {}
	return "after";
});
show("arguments", () => {
	try {
		return (a = 1, ...rest: Array<number>) => a + rest.size();
	} catch {}
});
show("parentheses", () => {
	try {
		return (() => 3);
	} catch {}
});
show("as", () => {
	try {
		return (() => 4) as () => number;
	} catch {}
});
show("satisfies", () => {
	try {
		return (() => 5) satisfies () => number;
	} catch {}
});
show("not null", () => {
	try {
		return (() => 6)!;
	} catch {}
});
show("one of two", () => {
	try {
		return num() > 100 ? () => 7 : () => 8;
	} catch {}
});
show("in an object", () => {
	try {
		return { f: () => 9 }.f;
	} catch {}
});

// The `return` belongs to the inner function, which is in no `try`.
show("inside", () => {
	try {
		const inner = () => {
			return () => 10;
		};
		print(inner()());
	} catch {}
	return "after";
});
// Here both are in one.
function twice(inner: boolean) {
	try {
		return () => {
			try {
				if (inner) return () => 11;
			} catch {}
			return "after the inner one";
		};
	} catch {}
}
show("twice", () => twice(true));
show("once", () => twice(false));
show("nested", () => {
	try {
		try {
			if (num() > 0) fails();
		} catch {
			return () => 12;
		}
		print("not here");
	} finally {
		print("outer");
	}
	return "after";
});

// Beside a `break` and a `continue`, which ask for something else.
function find(wanted: number) {
	for (const x of [1, 2, 3, 4]) {
		try {
			if (wanted < 0) fails();
			if (x < wanted) continue;
			if (x > 3) break;
			return () => x;
		} catch {
			return () => 0;
		}
	}
	return () => "none";
}
show("first", () => find(1));
show("third", () => find(3));
show("fourth", () => find(4));
show("failed", () => find(-1));
show("while", () => {
	while (true) {
		try {
			switch (num() > 0) {
				case true:
					return () => 13;
			}
			break;
		} catch {}
	}
	return "after";
});

class Maker {
	constructor(private readonly n: number) {}
	make() {
		try {
			if (this.n < 0) fails();
			return () => this.n;
		} catch {
			return () => 0;
		}
	}
	static of(n: number) {
		try {
			return () => new Maker(n).make()();
		} catch {}
	}
}
show("method", () => new Maker(14).make());
show("its catch", () => new Maker(-14).make());
show("static", () => Maker.of(15));

function* each(n: number) {
	try {
		yield 16;
		if (n < 0) fails();
		return () => 17;
	} catch {
		return () => 0;
	}
}
for (const n of [1, -1]) {
	const steps = each(n);
	print(steps.next().value);
	show("generator", () => steps.next().value);
}

function pick(first: boolean) {
	try {
		if (first) return () => 18;
		return 19;
	} catch {
		return undefined;
	}
}
show("one of the two", () => pick(true));
show("the other", () => pick(false));

// A function in parentheses, and a class.
function kinds(flag: boolean, broken: boolean) {
	try {
		if (broken) fails();
		if (flag) return () => flag;
		return (() => "not");
	} catch {
		return class {
			value = 1;
		};
	}
}
show("flag", () => kinds(true, false));
show("no flag", () => kinds(false, false));
print("class", new (kinds(true, true) as new () => { value: number })().value);

async function waits(n: number) {
	try {
		if (n < 0) fails();
		return () => 20;
	} catch {
		return () => 0;
	}
}
export async function waited(n: number) {
	const given = await waits(n);
	return given();
}
