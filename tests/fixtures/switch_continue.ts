// A `continue` in a `switch` goes on with the loop around it, whatever comes after the `switch`.
declare function print(...values: Array<unknown>): void;
declare function fails(): void;
declare const one: number;
const FOUR = 4;
enum Kind {
	Skip = "skip",
	Take = "take",
	Stop = "stop",
}

function ask(n: number) {
	return n * one;
}
function throwing(f: () => void) {
	const [ok] = pcall(f);
	print("threw", !ok);
}

// Each clause ends by itself, so the `switch` needs no loop of its own.
function kinds(list: Array<Kind>) {
	const seen = new Array<string>();
	for (const kind of list) {
		switch (kind) {
			case Kind.Skip:
				continue;
			case Kind.Stop:
				return seen.join(" ");
			default:
				seen.push("default");
		}
		seen.push("after");
	}
	return seen.join(" ");
}
print("kinds", kinds([Kind.Take, Kind.Skip, Kind.Take, Kind.Stop, Kind.Take]));
for (const n of [1, 2, 3, FOUR, -5, 6]) {
	switch (n) {
		case 1:
		case 2: {
			const text = "one or two";
			print(text);
			break;
		}
		case FOUR:
			if (one > 0) continue;
			print("never");
			break;
		case -5:
			print("minus five");
		case 7:
		default:
			if (n === 6) continue;
			print("default", n);
	}
	print("grouped", n);
}
for (const n of [1, 2, 3, 4]) {
	switch (n) {
		case 1:
		case 2:
			continue;
		case 3:
			break;
		case 9:
	}
	print("no default", n);
}
for (const n of [1, 2, 3]) {
	switch (n) {
		case 1: {
			break;
		}
		case 2:
			throwing(() => {
				throw "two";
			});
			break;
		default:
			continue;
	}
	print("only the default", n);
}
// The name behind the `switch` is the one outside of it.
for (const n of [1, 2]) {
	const text = "outside";
	switch (n) {
		case 1:
			let text = "inside";
			print(text);
			break;
		case 2:
			continue;
	}
	print("names", text);
}

// One falls into another, or stops early.
for (const n of [0, 1, 2, 3, 4]) {
	switch (n) {
		case 0:
			print("zero");
		case 1:
			print("one");
			if (n === 1) continue;
			break;
		case 2:
		case 4:
			if (n === 2) break;
			continue;
	}
	print("through", n);
}
for (const n of [1, 2, 3]) {
	switch (n) {
		case ask(1):
			continue;
		case ask(2):
			break;
	}
	print("asked", n);
}

// The other loops.
for (let i = 0; i < 6; i++) {
	switch (i) {
		case 1:
			i++;
			continue;
		case 4:
			continue;
	}
	print("for", i);
}
const kept = new Array<() => number>();
for (let i = 0; i < 4; i++) {
	kept.push(() => i);
	switch (i) {
		case 1:
			if (i > one) break;
			i++;
			continue;
	}
	print("kept", i);
}
print("kept", kept.map(f => f()).join(" "));
let left = 4;
while (left > 0) {
	left--;
	switch (left) {
		case 2:
			continue;
		case 1:
			break;
	}
	print("while", left);
}
do {
	left++;
	switch (left) {
		case 2:
			continue;
		case 3:
			if (one > 0) break;
	}
	print("do", left);
} while (left < 5);
for (const n of [0, 1, 2, 3]) {
	switch (n) {
		case 1:
			while (left > 0) {
				left--;
				if (left > 1) continue;
				break;
			}
			print("left", left);
			break;
		case 2:
			for (const m of [1, 2]) {
				switch (m) {
					case 1:
						continue;
				}
				print("inner", m);
			}
			continue;
	}
	print("own loop", n);
}

// A `switch` in a `switch`.
for (const n of [0, 1, 2, 3]) {
	switch (n) {
		case 0:
		case 1:
			switch (n + one) {
				case 1:
					continue;
				case 2:
					break;
			}
			print("between", n);
			break;
		case 2:
			switch (n + one) {
				case 3:
					print("three");
				default:
					if (one > 0) continue;
			}
			print("never");
		case 3:
			print("fell", n);
	}
	print("nested", n);
}

// In a `try`, and one in it.
function tries(list: Array<number>) {
	for (const n of list) {
		try {
			switch (n) {
				case 0:
					continue;
				case 1:
					try {
						if (one > 0) continue;
						fails();
					} finally {
						print("cleaned", n);
					}
					break;
				case 2:
					fails();
				case 3:
					break;
				case 4:
					return "returned";
			}
			print("in try", n);
		} catch {
			switch (n) {
				case 2:
					print("caught", n);
					continue;
			}
		} finally {
			print("finally", n);
		}
		print("after try", n);
	}
	return "all";
}
print(tries([0, 1, 2, 3, 4, 5]));
for (const n of [0, 1, 2, 3, 4]) {
	switch (n) {
		case 0:
			try {
				if (one > 0) continue;
			} catch {}
			break;
		case 1:
			try {
				fails();
			} catch {
				continue;
			}
		case 2:
		case 4:
			try {
				if (n < 3) break;
				continue;
			} finally {
				print("cleaned", n);
			}
	}
	print("try in it", n);
}

// Nothing is left of the turn, so to leave the `switch` is enough.
for (const n of [0, 1, 2]) {
	if (n > 0) {
		switch (n) {
			case 1:
				continue;
			default:
				print("last", n);
		}
	}
}
for (const n of [0, 1]) {
	try {
		switch (n) {
			case 0:
				continue;
		}
	} catch {}
	continue;
}

// All clauses are one, and what it declares is not for the code after the `switch`.
for (const n of [0, 1]) {
	const held = "outside";
	switch (n) {
		case 5:
		default:
			const held = "inside";
			if (n === 0) continue;
			print(held, n);
	}
	print(held, n);
}

export function spawns(list: Array<number>) {
	const out = new Array<number>();
	list.forEach(n => {
		for (const m of [n, n + 1]) {
			switch (m) {
				case 2:
					continue;
			}
			out.push(m);
		}
	});
	return out;
}
