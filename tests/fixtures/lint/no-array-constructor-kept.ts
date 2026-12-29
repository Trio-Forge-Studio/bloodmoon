// rules: @typescript-eslint/no-array-constructor
// fixes differ: `new Array(5, 0)` is five times 0 in Roblox, and `[]` alone may be a list of anything.
const a: number[] = new Array(5, 0);
const b = new Array();
b.push(1);
const c = Array(1, 2);
const d = new Array(1, 2, 3);
const e: number = new Array().size();
const f: unknown = new Array();
function g() {
	class Array {}
	const h: object = new Array();
	return h;
}
let i: number[] = []
new Array()
i = [1]
print(a, b, c, d, e, f, g, i);
