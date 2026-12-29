// Comments and odd places
/* before */ try /* a */ {
	print("in"); // after in
	// last of the block
} /* b */ catch /* c */ (e /* d */) /* e */ {
	// only a comment
} /* f */ finally /* g */ {
	/* first */ print("fin");
} // behind
let hits = 0;
const bump = () => ++hits;
for (const n of [0, 1]) if (n === 0) try {
	bump();
} catch {}
else try {
	bump();
} finally {
	bump();
}
for (const x of [1, 2]) try {
	if (x === 1) continue;
	bump();
} catch {}
while (hits < 9) try {
	bump();
	if (hits === 6) break;
} finally {}
// Declared in one place, used in another
export function hoisted(n: number) {
	const later = () => {
		try {
			return value + helper();
		} catch {
			return -1;
		}
	};
	const value = n;
	function helper() {
		try {
			return deep;
		} finally {
			bump();
		}
	}
	const deep = 10;
	return later();
}
export function cases(n: number) {
	switch (n) {
		case 1:
			let shared = "one";
			try {
				shared += "!";
			} catch {}
			print(shared);
		case 2:
			try {
				shared = "two";
				print(shared);
				break;
			} catch {
				break;
			}
		case 3: {
			try {
				return "three";
			} finally {
				print("leaving");
			}
		}
		default:
			try {
				break;
			} finally {
				print("default");
			}
	}
	return "end";
}
// Methods, and `this`
export const counter = {
	n: 0,
	add(by: number) {
		try {
			if (by < 0) throw "negative";
			this.n += by;
			return this.n;
		} catch (e) {
			print(e);
			return this.n;
		}
	},
	read() {
		try {
			const inner = () => this.n;
			return inner();
		} finally {
			this.n = 0;
		}
	},
};
print(counter.add(2), counter.add(-1), counter.add(3), counter.read(), counter.n);
// Statements a value needs first, in each way out
export function needs(o: { a?: { b: number } }, xs: number[]) {
	let i = 0;
	for (;;) {
		try {
			if (xs[i++] === undefined) return o.a?.b ?? i;
			if (i > 2) throw `${i++}${i}`;
			xs[i] ??= 7;
			continue;
		} catch (e) {
			return e === "34" ? (i += 2) : i;
		}
	}
}
// The value of an expression, dropped or kept
export function voids(f: () => void) {
	try {
		return f();
	} catch {
		return void 0;
	}
}
export function nothingLeft(b: boolean): void {
	try {
		if (b) return;
	} catch (e) {
		throw e;
	} finally {
		if (!b) return;
	}
}
// Three deep, leaving by all of them
export function deep(way: number) {
	const seen: number[] = [];
	for (let i = 0; i < 3; i++) {
		try {
			try {
				try {
					seen.push(i);
					if (way === 1) return seen.size();
					if (way === 2) break;
					if (way === 3 && i < 2) continue;
					if (way === 4) error("lost");
				} finally {
					seen.push(10);
				}
				seen.push(20);
			} catch (e) {
				seen.push(30);
				if (way === 4) throw e;
			} finally {
				seen.push(40);
			}
			seen.push(50);
		} catch {
			seen.push(60);
		}
	}
	return seen.join(" ");
}
export function finallyWins(way: number) {
	for (const x of [1, 2, 3]) {
		try {
			if (way === 1) return "try";
			error("bad");
		} catch {
			if (way === 2) return "catch";
			throw "again";
		} finally {
			if (x < 3) continue;
			if (way === 3) break;
		}
	}
	return "after";
}
