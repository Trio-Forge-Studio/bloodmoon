// What a pattern writes behind a `...` does not count as written for a loop.
for (let i = 0; i < 2; i++) {
	[...[i]] = [i];
	print(i);
}
for (let left = [1, 2, 3]; left.size() > 0; ) {
	print(left.size());
	[, ...left] = left;
}
for (let rest: { a?: number; b?: number } = { a: 1, b: 2 }; rest.b !== undefined; ) {
	print(rest.b);
	({ b: rest.b, ...rest } = { ...rest, b: undefined });
}
// These do.
for (let i = 0; i < 4; i++) {
	[i] = [i + 1];
	print(i);
}
for (let i = 0; i < 4; i++) {
	({ a: i } = { a: i + 1 });
	print(i);
}
