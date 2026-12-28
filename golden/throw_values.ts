// What is thrown is what is caught: a text gets no place in front of it, and a number stays a number, however often it is
// thrown again on the way.
function find(id: string): string {
	if (id === "") throw "not found";
	if (id === "?") throw `no ${id} here`;
	return id;
}

function count(n: number): number {
	if (n < 0) throw n;
	return n;
}

async function load(id: string) {
	return find(id);
}

async function show(id: string) {
	return `<${await load(id)}>`;
}

export function plain(id: string) {
	try {
		return find(id);
	} catch (err) {
		return err === "not found" ? "none" : err;
	}
}

/** Two calls up, and through the `finally` of another. */
export function through(id: string) {
	const seen: Array<string> = [];
	const inner = () => {
		try {
			return find(id);
		} finally {
			seen.push("closed");
		}
	};
	try {
		seen.push(inner());
	} catch (err) {
		seen.push(err !== "not found" ? "another" : "none");
	}
	return seen.join(" ");
}

export async function awaited(id: string) {
	try {
		return await show(id);
	} catch (err) {
		if (err !== "not found") throw err;
		return "none";
	}
}

export function numbers(n: number) {
	try {
		return count(n);
	} catch (err) {
		return err === -1 ? "minus one" : typeIs(err, "number") ? err + 1 : "a text";
	}
}

export function again(id: string) {
	let tries = 0;
	try {
		try {
			return find(id);
		} catch (err) {
			tries++;
			throw err;
		} finally {
			tries++;
		}
	} catch (err) {
		return `${tries} ${err}`;
	}
}

export function changed(id: string) {
	try {
		try {
			return find(id);
		} catch (err) {
			throw `${err}!`;
		}
	} catch (err) {
		return err;
	}
}

function* steps(id: string) {
	yield 1;
	yield find(id).size();
}

export function generated(id: string) {
	let sum = 0;
	try {
		for (const n of steps(id)) sum += n;
	} catch (err) {
		return `${sum} ${err}`;
	}
	return `${sum}`;
}

/** Of these only what can be a text or a number is written otherwise than before. */
export function kinds(which: number, any: unknown, bare: { size(): number }) {
	try {
		if (which === 0) throw undefined;
		if (which === 1) throw which === 1;
		if (which === 2) throw { why: "an object" };
		if (which === 3) throw any;
		if (which === 4) throw bare;
		throw which > 5 ? "a text" : undefined;
	} catch (err) {
		return err === undefined ? "nothing" : err;
	}
}

export function generic<T, S extends string, O extends object>(some: T, text: S, object: O, which: number) {
	try {
		if (which === 0) throw some;
		if (which === 1) throw text;
		throw object;
	} catch (err) {
		return err;
	}
}
