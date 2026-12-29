const fns: Array<() => number> = [];
for (let i = 0; i < 3; i++) fns.push(() => i);
for (let i = 0; i < 10; i++) {
	if (i === 3) i++;
	if (i === 5) continue;
	print(i);
}
for (let i = 0, j = 10; i < j; i++, j--) print(i, j);
let k = 0;
for (; k < 3; ) k++;
for (;;) {
	break;
}
for (let i = 0; i <= 10; i += 2) print(i);
for (let i = 5; i >= 0; i--) {
	for (const f of fns) {
		if (f() === i) break;
	}
}
for (let i = 0.5; i < 3; i++) print(i);
const n = 4;
for (let i = 1; i < n; i++) print(i);
let m = 4;
for (let i = 0; i < m; i++) m--;
for (const c of "abc") print(c);
for (const { a, b } of [{ a: 1, b: 2 }]) print(a, b);
for (const [x, y] of [[1, 2]]) print(x, y);
for (let i = 0; i < 3; i++) {
	fns.push(() => {
		i++;
		return i;
	});
	if (i > 1) continue;
	print(i);
}
let w = 0;
while (true) {
	w += 1;
	if (w > 5) break;
	else continue;
}
export {};
