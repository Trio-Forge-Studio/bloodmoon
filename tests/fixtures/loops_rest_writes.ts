// What a pattern writes behind a `...` counts as written for a loop. roblox-ts does not see it.
for (let i = 0; i < 4; i++) {
	[...[i]] = [i + 1];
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
// These it sees.
for (let i = 0; i < 4; i++) {
	[i] = [i + 1];
	print(i);
}
for (let i = 0; i < 4; i++) {
	({ a: i } = { a: i + 1 });
	print(i);
}
