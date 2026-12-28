// The body has a variable with the name of the loop's own, where the turn ends.
declare const list: number[];
export function clause() {
	for (let i = 0; i < 4; i++) {
		switch (i) {
			case 0:
				const i = "text";
				print(i);
				continue;
		}
		if (i === 2) i++;
		print(i);
	}
}
export function number() {
	for (let i = 0; i < 3; i++) {
		switch (i) {
			case 0:
				let i = 1;
				print(i);
				continue;
		}
		print(i++);
	}
}
// In a block of the `case`, and the loop has two.
export function second() {
	let total = 0;
	for (let turn = 0, bonus = 1; turn < 3; turn++) {
		switch (turn) {
			case 1: {
				const bonus = 10;
				total += bonus;
				continue;
			}
		}
		if (turn !== 1) total += bonus++;
	}
	return total;
}
export function branch() {
	for (let i = 0; i < 6; i++) {
		if (i === 2) {
			const i = "one";
			print(i);
			continue;
		}
		i++;
		print(i);
	}
}
export function whole() {
	for (let i = 0; i < 3; i++) {
		const change = () => (i += 1);
		if (i === 0) change();
		{
			const i = "inner";
			print(i);
		}
		print(i);
	}
	for (let at = 0, last = 5; at < last; at++) {
		last--;
		if (at === 1) {
			const [last, at] = ["last", "at"];
			print(at, last);
			continue;
		}
		print(at, last);
	}
}
export function kept() {
	const all: (() => number)[] = [];
	for (let i = 0; i < 3; i++) {
		all.push(() => i);
		if (i > 0) {
			const i = list.size();
			print(i);
			continue;
		}
	}
	return all.map(f => f());
}
export function caught() {
	for (let e = 0; e < 4; e++) {
		e++;
		try {
			if (e > 1) throw ["text"];
		} catch (e) {
			print((e as string[])[0]);
			continue;
		}
	}
}
// The name `i_1` is taken.
export function taken(i_1: number) {
	for (let i = 0; i < 4; i++) {
		i += i_1;
		if (i > 1) {
			const i = "text";
			print(i);
			continue;
		}
		print(i);
	}
}
// Nothing hides it where a turn ends.
export function plain() {
	for (let i = 0; i < 4; i++) {
		if (i === 1) {
			const i = "text";
			print(i);
		}
		i++;
		if (i > 2) continue;
		print(i);
	}
}
// A name counts as it is meant, not as it is written.
export function escaped() {
	const n_\u0031 = 9;
	for (let n = 0; n++ < 1; ) {
		const n = 1;
		print(n, n_\u0031);
	}
	for (let i = 0; i < 2; ) {
		print(++i);
		if (i === 1) {
			const \u0069 = 9;
			continue;
		}
	}
	for (let i = 0; i < 2; ) {
		print(++i);
		try {
			if (i === 1) throw "text";
		} catch (\u0069) {
			continue;
		}
	}
}
