// A `default` with cases after it: those cases are reached, and a clause falls into the one written after it.
declare function print(...values: Array<unknown>): void;
declare const one: number;
declare const limits: { low: number; high: number };
const FOUR = 4;
enum Kind {
	Small = "small",
	Large = "large",
	Other = "other",
}

function middle(kind: string) {
	switch (kind) {
		case "x":
			return 1;
		default:
			return 2;
		case "y":
			return 3;
		case "z":
			return 4;
	}
}
for (const kind of ["x", "y", "z", "w"]) print("middle", kind, middle(kind));

function first(n: number) {
	const seen = new Array<string>();
	switch (n) {
		default:
			seen.push("default");
		case 1:
			seen.push("one");
		case 2:
			seen.push("two");
			break;
		case 3:
			seen.push("three");
	}
	return seen.join(" ");
}
for (const n of [0, 1, 2, 3]) print("first", n, first(n));

function through(n: number) {
	const seen = new Array<string>();
	switch (n) {
		case 1:
			seen.push("one");
		case 2:
			seen.push("two");
		default:
			seen.push("default");
			if (n > 5) break;
		case FOUR:
			seen.push("four");
		case -5:
			seen.push("five");
	}
	return seen.join(" ");
}
for (const n of [1, 2, 3, 4, -5, 6]) print("through", n, through(n));

// Clauses with nothing of their own.
function grouped(n: number) {
	switch (n) {
		case 1:
		default:
		case 2:
			return "one, two or another";
		case 3:
		case 4:
			return "three or four";
	}
}
for (const n of [1, 2, 3, 4, 5]) print("grouped", n, grouped(n));
function alone(n: number) {
	switch (n) {
		default:
			return "another";
		case 1:
		case 2:
	}
	return "one or two";
}
for (const n of [1, 2, 3]) print("alone", n, alone(n));
function nothing(n: number) {
	switch (n) {
		case 1:
			return "one";
		default:
		case 2:
	}
	return "nothing";
}
for (const n of [1, 2, 3]) print("nothing", n, nothing(n));

function kinds(kind: Kind) {
	switch (kind) {
		default: {
			const name = "neither";
			return name;
		}
		case Kind.Small: {
			const name = "small";
			return name;
		}
		case Kind.Large:
			return "large";
	}
}
for (const kind of [Kind.Small, Kind.Large, Kind.Other]) print("kinds", kinds(kind));

// All labels are asked for before the `default` is taken, each once, and none after the one that is right.
function ask(n: number) {
	print("asked for", n);
	return n;
}
function asked(n: number) {
	switch (n) {
		case ask(1):
			print("one");
		default:
			print("default");
			break;
		case ask(2):
			print("two");
		case 3:
			print("three");
			break;
		case ask(4):
			print("four");
	}
}
for (const n of [1, 2, 3, 4, 5]) asked(n);
function askedFirst(n: number) {
	switch (n) {
		default:
			print("default");
		case ask(1):
			print("one");
			break;
		case limits.low:
			print("low");
			break;
		case limits.high:
			print("high");
	}
}
for (const n of [0, 1, 2, 3]) askedFirst(n);
function changed(n: number) {
	let limit = 2;
	switch (n) {
		default:
			limit = n;
			n = 100;
		case limit:
			n++;
			break;
		case one:
			n--;
	}
	return [n, limit];
}
for (const n of [1, 2, 3]) print("changed", n, changed(n).join(" "));

// What one clause declares and another uses, when it was fallen into.
function shared(n: number) {
	switch (n) {
		case 1:
			let a: string | undefined = "a";
		default:
			if (n === 1) a = `${a}b`;
			let b: string | undefined = "c";
			const get = () => `${b}!`;
		case 2:
			if (n === 2) return "two";
			b = `${b}d`;
			return n === 1 ? `${a} ${b} ${get!()}` : `${b} ${get!()}`;
		case 3:
			return "three";
	}
}
for (const n of [0, 1, 2, 3]) print("shared", n, shared(n));

// One inside another, in loops and in a `try`.
function inside(n: number, m: number) {
	switch (n) {
		default:
			switch (m) {
				default:
					return "neither";
				case 1:
					break;
			}
			return "m";
		case 1:
			return "n";
	}
}
print("inside", inside(1, 1), inside(2, 1), inside(2, 2));
function loops(list: Array<number>) {
	const seen = new Array<string>();
	for (const n of list) {
		try {
			switch (n) {
				default:
					seen.push("default");
					break;
				case 1:
					seen.push("one");
				case 2:
					if (n === 2) return seen.join(" ");
			}
			seen.push("after");
		} catch {}
	}
	return "all";
}
print("loops", loops([0, 1, 2, 3]));

export function text(value: string | number | undefined) {
	switch (typeIs(value, "nil")) {
		default:
			return "never";
		case true:
			return "nothing";
		case false:
			return `${value}`;
	}
}
