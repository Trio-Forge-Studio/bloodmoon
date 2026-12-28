// A `continue` in a `do` still makes the test, also when the test does something.
declare const one: number;

let n = 0;
do {
	if (n === one) continue;
	print("step", n);
} while (n++ < 3);
print("then", n);

do {
	if (n === 2) continue;
	print("step before", n);
} while (--n > 0);
print("then", n);

// The other way around, and with a call.
const queue = [3, 0, 2];
let last: number | undefined;
do {
	if (last === 0) continue;
	print("taken", last);
} while (!((last = queue.pop()) === undefined));

// With `&&`, whose second half is not always asked, and with a call that gets what a step gives.
let tries = 0;
let asked = 0;
do {
	if (tries === 1) continue;
	print("both", tries, asked);
} while (++tries < 4 && ++asked < 3);
print("then", tries, asked);
function below(value: number, limit: number) {
	print("below", value, limit);
	return value < limit;
}
let given = 0;
do {
	if (given > 0) continue;
	print("given", given);
} while (below(given++, 2));

// In a `switch`, in a `try`, and beside a `break` and a `return`.
function mixed(list: Array<number>) {
	let i = 0;
	do {
		const value = list[i];
		switch (value) {
			case 1:
				continue;
			case 2:
				print("two");
		}
		try {
			if (value === 3) continue;
			if (value === 4) return "returned";
			if (value === 5) break;
		} finally {
			print("finally", value);
		}
		print("end", value);
	} while (++i < list.size());
	return `stopped at ${i}`;
}
print(mixed([1, 2, 3, 0]), mixed([0, 4, 1]), mixed([1, 5, 1]));

// A closure keeps the variable of its turn.
const kept = new Array<() => number>();
let turn = 0;
do {
	const mine = turn * 2;
	kept.push(() => mine);
	if (mine > 0) continue;
	print("first");
} while (turn++ < 2);
print(kept.map(f => f()).join(" "));

// One in another.
let outer = 0;
do {
	let inner = 0;
	do {
		if (inner === one) continue;
		print("inner", outer, inner);
	} while (inner++ < 2);
	if (outer === 0) continue;
	print("outer", outer);
} while (outer++ < 1);

// Without a `continue` of its own, and with a test that only asks, it stays as it was.
let left = 2;
do {
	for (const x of [1, 2]) {
		if (x === one) continue;
		print("own loop", x);
	}
} while (left-- > 0);
do {
	left++;
	if (left === 0) continue;
	print("asks", left);
} while (left < 2);

// What waits in the test. Nothing else runs meanwhile, so the order is the same on both sides.
export async function waits(list: Array<number>) {
	const take = async () => list.shift();
	const seen = new Array<number>();
	let value: number | undefined = 0;
	do {
		if (value === 1) continue;
		seen.push(value);
	} while ((value = await take()) !== undefined);
	let count = 0;
	do {
		if (count === 1) continue;
		seen.push(count);
	} while ((await double(count++)) < 4);
	return seen;
}
async function double(n: number) {
	return n * 2;
}
