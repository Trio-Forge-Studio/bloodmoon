// Names of the program that are also those the compiler makes for itself.
declare function next_one(): number;
export function clauses(n: number) {
	switch (n) {
		case 1:
			let _fallthrough = "a name";
			print(_fallthrough);
		case 2:
			print("two");
		case 3:
			print("three");
	}
}
export function called() {
	function _exp() {
		return 2;
	}
	switch (next_one()) {
		case _exp():
			return "found";
	}
	return "none";
}
export function each(list: number[]) {
	for (const _exp of list) {
		switch (next_one()) {
			case 1:
				print("one", _exp);
				break;
			default:
				print("other", _exp);
		}
	}
	for (let _exp = 0; _exp < 2; _exp++) {
		switch (next_one()) {
			case 1:
				print("one", _exp);
		}
	}
}
export function leaves(list: number[]) {
	for (const x of list) {
		switch (x) {
			case 1:
				if (list.size() > 1) {
					const _continue = "a name";
					print(_continue);
					continue;
				}
				print("falls");
			case 2:
				print("two");
		}
		print("after", x);
	}
}
export function inside(list: { n: number }[]) {
	let at = 0;
	const all = [list[at++].n, ((_original: number) => _original + at)(10)];
	const by = (_exp: number) => {
		switch (next_one()) {
			case _exp:
				return "same";
		}
		return "other";
	};
	return [...all, by(1) === "same" ? 1 : 0];
}
// Each name is free where nothing of the program has it.
export function free() {
	switch (next_one()) {
		case 1: {
			const _value = 5;
			return _value;
		}
	}
	return 0;
}
// A place that nobody asks for may hide a name that nobody uses there, and no other.
export function passed_over(list: number[], names: Set<string>) {
	const seen: string[] = [];
	for (const _ of list) seen.push("one");
	for (const _ of names) for (const n of list) seen.push(`${n}`);
	for (const _ of names) for (const n of list) seen.push(`${_}${n}`);
	for (const _value of names) {
		const text = names.size() > 1 ? names.has("b") && _value : _value;
		for (const n of [_value, text]) seen.push(`${n}`);
	}
	return seen.join(" ");
}
// What carries a loop's variable to the next turn.
export function carried(list: number[]) {
	for (let i = 0, n = 0; n < 2; n++) {
		print(++i);
		const _i = list[n];
		print(_i);
	}
	const _i = 0;
	for (let i = 0, _i = 3; _i > 1; ) {
		print(++i);
		if (--_i === 1) {
			const _i = 1;
			print(_i);
			continue;
		}
	}
	return _i;
}
// In what a `for` goes over.
export function gone_over() {
	const _0 = 7;
	let i = 0;
	for (const x of (() => {
		print(i++, _0);
		return ["a"];
	})())
		print(x);
}
// A default does not see what the body declares.
declare function _arg0_1(): number;
export function in_default() {
	function _arg0() {
		return 7;
	}
	const all = [1].map(() => _arg0());
	function read(x = _arg0_1()) {
		const _arg0_1 = x;
		return _arg0_1;
	}
	return [read(), all.size()];
}
