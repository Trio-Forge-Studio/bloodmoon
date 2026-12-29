// `++` and `--` work out their target once, also in parentheses, behind a `!` or a cast. roblox-ts does it twice
// where their value is used.
let calls = 0;
const held: { n: number; z?: number } = { n: 1, z: 3 };
function f() {
	calls++;
	return held;
}
print((f().n)++, calls);
calls = 0;
print(++(f().n), calls);
calls = 0;
print((f().n)--, calls);

// Its key too.
let keys = 0;
const list = [5, 6, 7];
function all() {
	calls++;
	return list;
}
function key() {
	return keys++;
}
calls = 0;
print((all()[key()])--, calls, keys);
calls = 0;
print(++(all()[key()]), calls, keys);
calls = 0;
print(all()[key()]!++, calls, keys);
print(list[0], list[1], list[2]);
// Behind a `!`, a cast and several of them.
calls = 0;
print(f().z!++, --(f().n as number), ((f().n satisfies number)!)++, calls);
print(held.n, held.z);

// Other assignments do it once.
calls = 0;
print(((f().n) += 1), calls);
calls = 0;
held.z = undefined;
(f().z) ??= 1;
print(held.z, calls);
// Without parentheses, or where nothing takes the value, it is once.
calls = 0;
print(f().n++, ++f().n, calls);
calls = 0;
(f().n)++;
(f().n) += 1;
print(held.n, calls);
export {};
