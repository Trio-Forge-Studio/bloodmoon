// What roblox-ts gets wrong: writes to the variable of a counting loop. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_loops.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}

show("spread", () => {
	let turns = 0;
	for (let i = 0; i < 9; i++) {
		[...[i]] = [20];
		turns++;
	}
	return turns;
});
show("!", () => {
	let turns = 0;
	for (let i = 0; i < 9; i++) {
		i! += 20;
		turns++;
	}
	return turns;
});
show("cast", () => {
	let turns = 0;
	for (let i = 9; i > 0; i -= 2) {
		(i as number) = -20;
		turns++;
	}
	return turns;
});
show("in a pattern", () => {
	let turns = 0;
	for (let i = 0; i < 9; i++) {
		[i!] = [20];
		turns++;
	}
	return turns;
});
show("by itself", () => {
	let turns = 0;
	for (let i = 0; i < 9; i++) {
		i = 20;
		turns++;
	}
	return turns;
});
show("in a plain pattern", () => {
	let turns = 0;
	for (let i = 0; i < 9; i++) {
		[i] = [20];
		turns++;
	}
	return turns;
});
show("a limit that is not known", () => {
	let turns = 0;
	const limit = "nine letters".size();
	for (let i = 0; i < limit; i++) {
		i! += 20;
		turns++;
	}
	return turns;
});
show("read in the same turn", () => {
	const seen = new Array<number>();
	for (let i = 0; i < 9; i++) {
		i! += 20;
		seen.push(i);
		break;
	}
	return seen;
});
export {};
