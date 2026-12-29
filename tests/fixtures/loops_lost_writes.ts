// roblox-ts does not see these writes to the variable of a loop, so Luau's own loop goes on from
// its own count: 4 turns, where JavaScript and Bloodmoon take 2.
let turns = 0;
function taken(what: string) {
	print(what, turns);
	turns = 0;
}
for (let i = 0; i < 4; i++) {
	[...[i]] = [i + 1];
	turns++;
}
taken("behind a rest");
for (let i = 0; i < 4; i++) {
	({ a: [...[, i]] } = { a: [0, i + 1] });
	turns++;
}
taken("behind a rest in a pattern");
for (let i = 0; i < 4; i++) {
	for ([...[i]] of [[i + 1]]) turns++;
}
taken("behind a rest of a loop");
for (let i = 0; i < 4; i++) {
	i! += 1;
	turns++;
}
taken("under a mark");
for (let i = 0; i < 4; i++) {
	(i as number)++;
	turns++;
}
taken("under a cast");
for (let i = 0; i < 4; i++) {
	[i!] = [i + 1];
	turns++;
}
taken("under a mark in a pattern");

// These it sees.
for (let i = 0; i < 4; i++) {
	[{ i }] = [{ i: i + 1 }];
	turns++;
}
taken("a name in patterns");
for (let i = 0; i < 4; i++) {
	({ a: (i) } = { a: i + 1 });
	turns++;
}
taken("in parentheses");
for (let i = 0; i < 4; i++) {
	for (i of [i + 1]) turns++;
}
taken("a loop");
for (let i = 0; i < 4; i++) {
	for ([i] of [[i + 1]]) turns++;
}
taken("a pattern of a loop");
for (let i = 0; i < 4; i++) {
	const add = () => i++;
	add();
	turns++;
}
taken("a function");
for (let i = 0; i < 4; i++) {
	class Add {
		static {
			i++;
		}
	}
	turns++;
}
taken("a class");
