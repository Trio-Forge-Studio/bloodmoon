// The bits of a number are never negative in Luau, and have a sign in JavaScript.
function flipped(a: number) {
	return ~a;
}
let kept = -1;
print(5 & 3, 5 | 3, 5 ^ 3, 5 << 1, 5 >> 1, 5 >>> 1);
print(flipped(0), ~5);
print(-1 | 0, -8 & -4);
print(-1 ^ 1);
print(1 << 31);
print(-8 >> 1);
kept &= -2;
print(kept);
print(-8 >>> 1, -1 >>> 0);
// `>>> 0` makes one of both.
print(flipped(0) >>> 0, (1 << 31) >>> 0);
export {};
