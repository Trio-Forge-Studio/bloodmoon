// What a clause of a `switch` declares is there for the others: a function from the start, a variable, a class and an enum
// from their line on. What only its own clause uses stays in it.
declare function print(...values: Array<unknown>): void;
declare const one: number;

function functions(n: number) {
	switch (n) {
		case 1:
			return early() + 1;
		case 2:
			// Says ten.
			function early() {
				return 10;
			}
			return early() + 2;
		default:
			return early() + 3;
	}
}
print("functions", functions(one), functions(one + 1), functions(one + 2));

function together(n: number) {
	switch (n) {
		case 1:
			return isEven(4);
		case 2:
			let depth = 0;
			function isEven(m: number): boolean {
				depth++;
				return m === 0 ? true : isOdd(m - 1);
			}
			function isOdd(m: number): boolean {
				return m === 0 ? false : isEven(m - 1);
			}
			function apart() {
				return "apart";
			}
			print(apart(), isOdd(3), depth);
		case 3:
			return isEven(3);
	}
	return undefined;
}
print("together", together(one + 1));

function in_label(n: number) {
	switch (n) {
		case wanted():
			return "asked";
		case 2:
			function wanted() {
				return 1;
			}
			return "two";
	}
	return "none";
}
print("in a label", in_label(one), in_label(one + 1), in_label(one + 2));

function later(n: number) {
	const reads = new Array<() => unknown>();
	switch (n) {
		case 1:
			reads.push(() => held, () => first + second, () => last);
		case 2:
			const held = "held";
			const [first, second] = [1, 2];
			const { size: big, name } = { size: 3, name: "name" };
			reads.push(() => big, () => name);
		default:
			let last = "last";
			last += "!";
	}
	return reads.map((read) => tostring(read())).join(" ");
}
print("later", later(one), later(one + 1), later(one + 2));

function hides(value: number) {
	const key = value;
	const seen = new Array<defined>();
	switch (key) {
		case 1:
			let key: defined = "inside";
			seen.push(key);
		case 2:
			if (value === 1) key = "changed";
			const read = () => key;
			seen.push(value === 1 ? read() : "two");
	}
	seen.push(key);
	return seen.join(" ");
}
print("hides", hides(one), hides(one + 1), hides(one + 2));

function hides_function(value: number) {
	const pick = value;
	switch (pick) {
		case 1:
			return tostring(pick());
		case 2:
			function pick() {
				return "picked";
			}
	}
	return tostring(pick);
}
print("hides a function", hides_function(one), hides_function(one + 1), hides_function(one + 2));

function outside(n: number) {
	let held = "outside";
	switch (n) {
		case 1:
			let held = "inside";
		case 2:
			if (n === 1) held = "changed";
			else print("two");
	}
	return held;
}
print("outside", outside(one));

function classes(n: number) {
	switch (n) {
		case 1:
			class Box {
				value = size() + Kind.Two;
			}
			enum Kind {
				One = 1,
				Two,
			}
		case 2:
			function size() {
				return 5;
			}
			return new Box().value + Kind.One;
	}
	return 0;
}
print("classes", classes(one));

function waits(n: number) {
	const seen = new Array<number>();
	switch (n) {
		case 1:
			seen.push(wait() !== undefined ? 7 : 0);
			for (const v of count(2)) seen.push(v);
			break;
		default:
			async function wait() {
				return 1;
			}
			function* count(to: number): Generator<number> {
				for (let i = 1; i <= to; i++) yield i;
				if (to > 1) yield* count(to - 1);
			}
	}
	return seen.join(" ");
}
print("waits", waits(one));

// Without a loop, for the `continue`.
for (const n of [1, 2, 3]) {
	const kind = n;
	switch (kind) {
		case 1:
			print("chain", name_of(kind));
			break;
		case 2:
			function name_of(m: number) {
				return `number ${m}`;
			}
			continue;
		default:
			print("chain", name_of(4));
	}
	print("chain", "after", n);
}

function nested(n: number, m: number) {
	switch (n) {
		case 1:
			switch (m) {
				case 2:
					return inner() + outer();
				case 3:
					function inner() {
						return "inner ";
					}
			}
		case 2:
			function outer() {
				return "outer";
			}
	}
	return "";
}
print("nested", nested(one, 1), nested(one, 2), nested(one, 3), nested(one + 1, 1));

function own(n: number) {
	switch (n) {
		case 1: {
			const held = "block";
			return held;
		}
		case 2:
			function held() {
				return "own";
			}
			const value = held();
			return value;
		default:
			const rest = "rest";
			return rest;
	}
}
print("own", own(one), own(one + 1), own(one + 2));

// All clauses are one, in a loop that goes on: what it declares is not for the code after the `switch`.
function grouped(list: number[]) {
	const wanted = () => "outside";
	const held = "outside";
	for (const n of list) {
		switch (n) {
			case wanted():
			default:
				if (n === 1) continue;
				print(wanted(), n);
				function wanted() {
					return 2;
				}
		}
		print(wanted(), n);
		switch (n) {
			case 5:
			default:
				function other() {
					return "inside";
				}
				const held = other();
				if (n === 2) continue;
				print(held, n);
		}
		print(held, n);
	}
}
grouped([1, 2, 3]);
export {};
