const seen: number[] = [];
for (const x of [1, 2, 3, 4, 5]) {
	try {
		if (x === 2) continue;
		if (x === 4) break;
		seen.push(x);
	} catch {
		break;
	} finally {
		seen.push(-x);
	}
}
print(seen.join(" "));
for (let i = 0; i < 5; i++) {
	try {
		if (i === 1) continue;
		if (i === 3) error("three");
		print(i);
	} catch (e) {
		continue;
	}
	print("end", i);
}
// The counter is written, so every `continue` steps it
for (let i = 0; i < 6; i++) {
	try {
		if (i === 1) {
			i += 2;
			continue;
		}
	} catch {}
	print("copied", i);
}
let n = 0;
while (n < 4) {
	n++;
	try {
		try {
			if (n === 1) continue;
			if (n === 3) break;
		} finally {
			print("inner", n);
		}
	} finally {
		print("outer", n);
	}
	print("body", n);
}
do {
	try {
		n--;
		if (n === 1) break;
	} catch {}
} while (n > 0);
// A loop or switch inside the block takes its own `break`
export function find(rows: number[][], wanted: number) {
	for (const row of rows) {
		try {
			for (const x of row) {
				if (x === 0) break;
				if (x < 0) continue;
				if (x === wanted) return row;
			}
			switch (row.size()) {
				case 0:
					continue;
				case 1:
					break;
				default:
					return undefined;
			}
		} catch {
			return undefined;
		}
	}
	return rows[0];
}
export function nested(xs: number[]): string {
	try {
		for (const x of xs) {
			try {
				if (x === 1) return "one";
				if (x === 2) break;
				if (x === 3) continue;
				if (x === 4) error("four");
			} catch {
				return "caught";
			}
			print("x", x);
		}
		try {
			if (xs.size() === 1) return "alone";
		} catch {}
	} finally {
		print("left");
	}
	return "end";
}
// `switch` around the block
export function pick(n: number) {
	switch (n) {
		case 1:
			try {
				if (n > 0) break;
			} catch {}
			print("no");
		case 2:
			try {
				return "two";
			} catch {}
		default:
			print("default");
	}
	return "out";
}
// Functions inside the block keep their own `return`
export function closures(broken?: boolean) {
	try {
		const f = (x: number) => {
			if (x > 1) return x;
			return 0;
		};
		const g = function () {
			try {
				return f(2);
			} catch {
				return 1;
			}
		};
		if (broken) error("broken", 0);
		print(f(1) + g());
	} catch (e) {
		const h = () => e;
		print(h());
	}
}
