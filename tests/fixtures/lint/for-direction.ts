// rules: for-direction
declare const n: number;
declare function use(...args: Array<unknown>): void;
const STEP = 2;
const BACK = -STEP;
const { size } = { size: 1 };
let kept = -1;
let moved = -1;
moved = 1;
let later: number;
later = -1;

for (let i = 0; i < 10; i++) use(i);
for (let i = 0; i < 10; i--) use(i);
for (let i = 0; i <= 10; --i) use(i);
for (let i = 10; i > 0; i++) use(i);
for (let i = 10; i >= 0; ++i) { use(i); }
for (let i = 10; i >= 0; i--) use(i);
for (let i = 0; 10 > i; i--) use(i);
for (let i = 0; 10 < i; i++) use(i);
for (let i = 0; 10 < i; i--) use(i);
for (let i = 0; i !== 10; i--) use(i);
for (let i = 0; i < 10; i += 1) use(i);
for (let i = 0; i < 10; i -= 1) use(i);
for (let i = 0; i < 10; i += -1) use(i);
for (let i = 0; i < 10; i -= -1) use(i);
for (let i = 0; i < 10; i -= STEP) use(i);
for (let i = 0; i < 10; i += BACK) use(i);
for (let i = 0; i < 10; i += STEP) use(i);
for (let i = 0; i < 10; i += kept) use(i);
for (let i = 0; i < 10; i += moved) use(i);
for (let i = 0; i < 10; i += later) use(i);
for (let i = 0; i < 10; i -= size) use(i);
for (let i = 0; i < 10; i -= n) use(i);
for (let i = 0; i < 10; i += 0) use(i);
for (let i = 0; i < 10; i *= -1) use(i);
for (let i = 0; i < 10; i = i - 1) use(i);
for (let i = 0; i < 10; i -= STEP * 2 + 1) use(i);
for (let i = 0; i < 10; i += STEP - 2 * STEP) use(i);
for (let i = 0; i < 10; i += ~1) use(i);
for (let i = 0; i < 10; i -= 1 << 2) use(i);
for (let i = 0; i < 10; i -= 2 ** 3 % 5) use(i);
for (let i = 0; i < 10; i -= STEP > 1 ? 1 : -1) use(i);
for (let i = 0; i < 10; i -= STEP < 1 ? 1 : -1) use(i);
for (let i = 0; i < 10; i -= STEP || n) use(i);
for (let i = 0; i < 10; i -= STEP && n) use(i);
for (let i = 0; i < 10; i -= 0 || 1) use(i);
for (let i = 0; i < 10; i -= STEP ?? n) use(i);
for (let i = 0; i < 10; i -= (n, 1)) use(i);
for (let i = 0; i < 10; i -= STEP as number) use(i);
for (let i = 0; i < 10; i -= STEP!) use(i);
for (let i = 0; i < 10; i -= 0 / 0) use(i);
for (let i = 0, j = 0; i < 10; j++, i--) use(i, j);
for (let i = 0, j = 0; i < 10; (j--, i++)) use(i, j);
for (let i = 0, j = 0; i < 10; j--) use(i, j);
for (let i = 0; i < 10; i--, i++) use(i);
for (let i = 0; i < 10; i++, i--) use(i);
for (let i = 0; i < 10; use(i--)) use(i);
for (let i = 0; (i) < 10; ((i)--)) use(i);
for (let i = 0, j = 9; i < j; i--) use(i, j);
for (let i = 0, j = 9; i < j; j++) use(i, j);
for (let i = 0, j = 9; i < j; i--, j++) use(i, j);
for (let i = 0, j = 9; i < j; i++, j--) use(i, j);
for (let i = 0; i < 10 && n > 1; i--) use(i);
for (let i = 0; i < 10;) use(i);
for (let i = 0; ; i--) use(i);
for (let i = 0; i < 10; i-- /* why */) /* there */ {
	use(i);
}
for (const box = { i: 0 }; box.i < 10; box.i--) use(box);
{
	const STEP = -1;
	for (let i = 0; i < 10; i += STEP) use(i);
}
export {};
