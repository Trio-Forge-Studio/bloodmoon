// Every way out of a `try`, its `catch` and its `finally`: the last one wins, and what comes after runs or not as in JavaScript.
declare function print(...values: Array<unknown>): void;
declare function pair(n: number): LuaTuple<[number, string]>;
declare const calls: Array<string>;

function fail(what: unknown): never {
	throw what;
}
/** Prints what `f` gives, or the error. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok, typeIs(value, "table") ? "table" : value);
}

// `return` in each part, with and without an error.
function returns(from: string, broken: boolean) {
	try {
		if (broken) fail({});
		if (from.find("t")[0] !== undefined) return "try";
	} catch {
		if (from.find("c")[0] !== undefined) return "catch";
	} finally {
		print("finally runs");
		if (from.find("f")[0] !== undefined) return "finally";
	}
	return "after";
}
for (const from of ["", "t", "c", "f", "tc", "tf", "cf", "tcf"]) {
	print("returns", from, returns(from, false), returns(from, true));
}

// An error in the `catch`: the `finally` runs, and may drop it.
show("error in catch", () => {
	try {
		fail("first");
	} catch {
		throw { second: true };
	} finally {
		print("still runs");
	}
});
show("dropped error", () => {
	try {
		fail("first");
	} catch {
		fail("second");
	} finally {
		return "dropped";
	}
});
show("error in finally", () => {
	try {
		return "try";
	} finally {
		throw { last: true };
	}
});
show("no catch", () => {
	try {
		throw { one: 1 };
	} finally {
		print("cleaned");
	}
});

// `break` and `continue` out of each part.
function loops(part: string, jump: string) {
	const seen = new Array<string>();
	for (const n of [1, 2, 3]) {
		seen.push(`${n}`);
		try {
			if (part === "try" && n === 2) {
				if (jump === "break") break;
				continue;
			}
			if (part === "catch" && n === 2) fail({});
			seen.push("t");
		} catch {
			if (jump === "break") break;
			continue;
		} finally {
			seen.push("f");
			if (part === "finally" && n === 2) {
				if (jump === "break") break;
				else continue;
			}
		}
		seen.push("a");
	}
	return seen.join("");
}
for (const part of ["try", "catch", "finally"]) print("loops", part, loops(part, "break"), loops(part, "continue"));

function only_catch(jump: string) {
	const seen = new Array<number>();
	for (let i = 0; i < 4; i++) {
		try {
			if (i === 1) fail({});
			if (i === 3) return `returned ${seen.join("")}`;
		} catch {
			if (jump === "break") break;
			if (jump === "return") return "from catch";
			continue;
		}
		seen.push(i);
	}
	return seen.join("");
}
print("only catch", only_catch("break"), only_catch("return"), only_catch("continue"));

// A `try` in a `try`: each way goes through all of them.
function deep(way: string) {
	const seen = new Array<string>();
	for (const n of [1, 2]) {
		try {
			try {
				try {
					if (way === "return") return seen.join("") + "r";
					if (way === "break") break;
					if (way === "continue") continue;
					if (way === "error") fail({});
				} finally {
					seen.push(`a${n}`);
				}
				seen.push("in");
			} catch {
				seen.push("caught");
				if (n === 2) return seen.join("");
				fail({});
			}
			seen.push("mid");
		} catch {
			seen.push("outer");
		} finally {
			seen.push("last");
		}
		seen.push("end");
	}
	return seen.join(" ");
}
for (const way of ["return", "break", "continue", "error", "none"]) print("deep", way, deep(way));

// In a `catch` that stands as it is, and in a `finally`.
function in_the_others(broken: boolean) {
	const seen = new Array<string>();
	for (const n of [1, 2, 3]) {
		try {
			fail({});
		} catch {
			try {
				if (broken) fail({});
				if (n === 1) continue;
				if (n === 2) return "inner try";
			} catch {
				if (n === 3) break;
			} finally {
				seen.push(`f${n}`);
			}
		} finally {
			try {
				if (n === 2 && broken) fail({});
				seen.push(`g${n}`);
			} catch {
				seen.push("h");
			}
		}
		seen.push(`e${n}`);
	}
	return seen.join(" ");
}
print("in the others", in_the_others(false), in_the_others(true));

// What is thrown stays what it is.
show("no value", () => {
	try {
		throw undefined;
	} catch (e) {
		return e === undefined ? "nothing" : "something";
	}
});
show("no value goes on", () => {
	try {
		throw undefined;
	} finally {
		print("cleaned");
	}
});
show("false", () => {
	try {
		throw false;
	} catch (e) {
		return e === false;
	}
});
show("the word that says how it left", () => {
	for (const n of [1, 2]) {
		try {
			if (n === 2) return "ended";
			throw { word: "return" };
		} catch (e) {
			print((e as { word: string }).word);
		}
	}
	return "after";
});
show("the same table", () => {
	const problem = { n: 1 };
	try {
		try {
			throw problem;
		} finally {
			problem.n++;
		}
	} catch (e) {
		return e === problem && problem.n;
	}
});

// `return` of nothing, of `false` and of `undefined`.
function nothing(way: number) {
	try {
		if (way === 0) return;
		if (way === 1) return false;
		if (way === 2) return undefined;
		if (way === 3) return 0;
	} catch {}
	return "after";
}
for (const way of [0, 1, 2, 3, 4]) print("nothing", way, nothing(way));
function just_leaves(early: boolean) {
	try {
		if (early) return;
	} finally {
		print("on the way");
	}
	print("to the end");
}
just_leaves(true);
just_leaves(false);

// Several values.
function tuples(way: number): LuaTuple<[number?, string?, boolean?]> {
	try {
		if (way === 0) return pair(1);
		if (way === 1) return $tuple(undefined, "two", undefined);
		if (way === 2) fail({});
	} catch {
		return $tuple(3);
	} finally {
		print("tuple");
	}
	return $tuple(undefined, undefined, true);
}
for (const way of [0, 1, 2, 3]) {
	const [a, b, c] = tuples(way);
	print("tuples", way, a, b, c);
}
function passes<T extends LuaTuple<[number, string]>>(f: () => T): T {
	try {
		try {
			return f();
		} finally {
			print("passes");
		}
	} catch {
		return fail({});
	}
}
const [first, second] = passes(() => pair(5));
print("passed", first, second);

// The name of the error, and names that the parts share with what is around.
show("names", () => {
	const name = "outside";
	try {
		const name = "try";
		print(name);
		fail("e");
	} catch (e) {
		const name = "catch";
		e = name;
		print(e);
	} finally {
		const name = "finally";
		print(name);
	}
	return name;
});
show("a finally that ends", () => {
	const kept = "kept";
	try {
		fail({});
	} finally {
		const inner = kept;
		return inner;
		// and a comment
	}
});

// In a `switch`, which is a loop in Luau.
function switches(n: number) {
	const seen = new Array<number>();
	for (const m of [n, n + 1]) {
		switch (m) {
			case 1:
				try {
					break;
				} finally {
					seen.push(1);
				}
			case 2:
				try {
					switch (m + 1) {
						case 3:
							continue;
					}
				} catch {}
				seen.push(-1);
			default:
				try {
					fail({});
				} catch {
					if (m === 4) continue;
					break;
				}
		}
		seen.push(m);
	}
	return seen.join(" ");
}
print("switches", switches(1), switches(3));

// `this`, a generator, and a loop whose variable a function keeps.
class Box {
	held = 1;
	take(broken: boolean) {
		try {
			if (broken) fail({});
			return this.held;
		} catch {
			this.held++;
			return -this.held;
		} finally {
			this.held += 10;
		}
	}
}
const box = new Box();
print("this", box.take(false), box.take(true), box.held);
function* steps() {
	try {
		yield 1;
		yield fail({});
	} catch {
		yield 2;
	} finally {
		yield 3;
	}
	return 4;
}
const walk = steps();
print("steps", walk.next().value, walk.next().value, walk.next().value, walk.next().value, walk.next().done);
function kept() {
	const reads = new Array<() => number>();
	for (let i = 0; i < 3; i++) {
		try {
			reads.push(() => i);
			if (i === 1) continue;
			i += 0;
		} finally {
			calls.push(`${i}`);
		}
	}
	return reads.map((read) => read()).join(" ");
}
print("kept", kept(), calls.join(" "));

// It waits in the middle.
async function waits(broken: boolean) {
	try {
		const n = await Promise.resolve(1);
		if (broken) await Promise.reject({});
		return n;
	} catch {
		return await Promise.resolve(2);
	} finally {
		await Promise.resolve();
		calls.push("waited");
	}
}
export async function waited() {
	return `${await waits(false)} ${await waits(true)} ${calls.join(" ")}`;
}
