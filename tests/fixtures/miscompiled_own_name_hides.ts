// `_exp` and `_result` are names of the program, and Bloodmoon gives variables of its own these names in the same place: the
// program's are hidden. That is so in the body of a loop without braces, and for a function that the program declares.
const list = [4];
const given = () => list;
print(
	...pcall(() => {
		for (const _exp of [1, 2]) given()[0] <<= _exp;
		return list[0];
	}),
);
print(
	...pcall(() => {
		list[0] = 4;
		for (const other of [1, 2]) given()[0] <<= other;
		return list[0];
	}),
);
print(
	...pcall(() => {
		function _result() {
			return 7;
		}
		const sum = [1, 2].reduce((all, n) => all + n * _result(), 0);
		return sum + _result();
	}),
);
export {};
