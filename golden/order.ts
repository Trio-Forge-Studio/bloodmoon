// Evaluation order.
let i = 0;
const xs = [1, 2, 3];
function f(a: number, b: number, c = 2) {
	return a + b * c;
}
print(i++, i++, ++i);
print(f(i, i++), xs[i++], xs[i]);
const o = { a: i++, b: i, ["k" + i]: i++ };
const arr = [i, i++, f(1, 2), i--];
xs[i++] += 2;
xs[0]++;
const y = xs[0]++;
let z = (i += 2);
z = i = 4;
const n = -xs[0] + (z - 1) * 2 - (3 - 1);
const m = (1 + 2) * 3 ** 2;
const t = `a${i++}b${i}c`;
let s = "x";
s += 1;
s += "y";
s = s + i + "z";
const b1 = i & 3;
const b2 = (i | 1) ^ (i << 2);
const b3 = ~i >> 1;
const b4 = i >>> 2;
i <<= 1;
i |= 4;
void 0;
void f(1, 2);
const cond = i > 2 ? f(1, i) : i++;
i > 1 ? print("a") : print("b");
print(o, arr, y, n, m, t, b1, b2, b3, b4, cond, z === 3, z !== 4);
/* block comment */
export {};
