// A function in the head of a loop that reads a variable the head declares after it. Luau takes the name for a global in what
// roblox-ts writes.
for (let f = () => i, i = 0; i < 2; i++) print(f());
// Its own name.
for (let count = (n: number): number => (n > 0 ? 1 + count(n - 1) : 0), i = 0; i < 2; i++) print(count(i + 3));
// More than one, a pattern, and one without a value.
for (let sum = () => a + b, [a, b] = [1, 2], i = 0; i < 2; i++) print(sum());
for (let [get, five]: [() => number, number] = [() => five, 5], i = 0; i < 2; i++) print(get());
const none: { get?: () => number; last: number } = { last: 7 };
for (let { get = () => last, last } = none, i = 0; i < 2; i++) print(get());
for (let f = () => held, held: number | undefined, i = 0; i < 2; i++) {
	held = i;
	print(f(), held);
}
// Each turn has its own, which the function of the head does not see, but those of the body do.
const kept = new Array<() => number>();
for (let f = () => i, i = 0; i < 3; i++) {
	kept.push(() => i * 10 + f());
	if (i === 1) continue;
	i += 0;
}
for (const f of kept) print(f());
// The same where the turn ends inside of a `switch`.
const turns = new Array<() => number>();
for (let f = () => i, i = 0; i < 4; i++) {
	turns.push(() => i * 10 + f());
	switch (i) {
		case 1:
			continue;
		case 2:
			i += 0;
			break;
		default:
			print("turn", i);
	}
	print("after", i);
}
for (const f of turns) print(f());
// Declared before it, the variable is found.
for (let i = 0, f = () => i; i < 2; i++) print(f());
export {};
