// Types around loops: what comes back round joins what came in.
interface Item {
	next?: Item;
	value: number;
}

function last(item: Item) {
	let at: Item | undefined = item;
	let found = item;
	while (at) {
		found = at;
		at = at.next;
	}
	return [at, found];
}

function kept(s: string | undefined, n: number) {
	if (s === undefined) return 0;
	let sum = 0;
	for (let i = 0; i < n; i++) sum += s.size();
	return sum;
}

function lost(s: string | undefined, n: number) {
	let total = 0;
	for (let i = 0; i < n; i++) {
		if (s !== undefined) total += s.size();
		s = i > 2 ? undefined : "x";
		const now = s;
		print(now);
	}
	return s;
}

function grows(n: number) {
	let x: string | number | boolean = 0;
	while (n > 0) {
		const before = x;
		if (n > 5) x = "a";
		else if (n > 3) x = true;
		n--;
		print(before);
	}
	return x;
}

function breaks(list: Array<number | undefined>) {
	let found: number | undefined;
	for (const x of list) {
		if (x === undefined) continue;
		found = x;
		if (x > 3) break;
	}
	return found;
}

function twice(limit: number) {
	let value: number | undefined;
	do {
		value = value === undefined ? 1 : value + 1;
	} while (value < limit);
	return value;
}

function forever() {
	let n: number | undefined = 1;
	while (true) {
		if (n > 10) break;
		n += 1;
	}
	return n;
}

function nested(grid: Array<Array<Item | undefined>>) {
	let best: Item | undefined;
	for (const row of grid) {
		for (const cell of row) {
			if (!cell) continue;
			if (!best || cell.value > best.value) best = cell;
		}
		if (best) print(best.value);
	}
	return best;
}

function states(n: number) {
	let state: "start" | "middle" | "end" = "start";
	while (state !== "end") {
		if (state === "start") state = "middle";
		else state = n > 0 ? "end" : "start";
	}
	return state;
}

print(last({ value: 1 }), kept("a", 2), lost("a", 2), grows(7), breaks([1, 5]), twice(3), forever());
print(nested([[{ value: 1 }]]), states(1));
