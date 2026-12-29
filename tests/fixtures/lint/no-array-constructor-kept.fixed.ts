// rules: @typescript-eslint/no-array-constructor
// fixes differ: `new Array(5, 0)` is five times 0 in Roblox, and `[]` alone may be a list of anything.
const a: number[] = [5, 0];
const b = [];
b.push(1);
const c = [1, 2];
const d = [1, 2, 3];
const e: number = [].size();
const f: unknown = [];
function g() {
	class Array {}
	const h: object = [];
	return h;
}
let i: number[] = []
[]
i = [1]
print(a, b, c, d, e, f, g, i);
