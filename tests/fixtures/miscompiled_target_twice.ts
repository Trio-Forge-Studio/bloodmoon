// `++` and `--` work out a target in parentheses twice where their value is used.
let calls = 0;
const held: { n: number; z?: number } = { n: 1 };
function f() {
	calls++;
	return held;
}
print((f().n)++, calls);
calls = 0;
print(++(f().n), calls);
calls = 0;
print((f().n)--, calls);

// Other assignments do it once.
calls = 0;
print(((f().n) += 1), calls);
calls = 0;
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
