// `%` takes the sign of its right side in Luau, and of its left side in JavaScript.
function remainder(a: number, b: number) {
	return a % b;
}
function assigned(a: number, b: number) {
	let left = a;
	left %= b;
	return left;
}
print(7 % 3, remainder(7, 3), assigned(7, 3));
print(-7 % 3, remainder(-7, 3), assigned(-7, 3));
print(7 % -3, remainder(7, -3), assigned(7, -3));
print(-7 % -3, remainder(-7, -3), assigned(-7, -3));
print(-6 % 3 === 0, remainder(6, -3) === 0);
print(remainder(-0.5, 2));
// What comes out right in both, for a place in a ring.
print(((-7 % 3) + 3) % 3);
export {};
