// What roblox-ts gets wrong: functions that are used above their declaration. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_early.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}

show("called", () => {
	return helper();
	function helper() {
		return 1;
	}
});
show("async, called", () => {
	const started = helper() !== undefined;
	async function helper() {
		return 1;
	}
	return started;
});
show("called by another", () => {
	function first() {
		return helper();
	}
	const value = first();
	function helper() {
		return 1;
	}
	return value;
});
show("called by an arrow", () => {
	const first = () => helper();
	const value = first();
	function helper() {
		return 1;
	}
	return value;
});
show("called by a constructor", () => {
	class Box {
		value = helper();
	}
	const { value } = new Box();
	function helper() {
		return 1;
	}
	return value;
});
show("called in a block", () => {
	let value = 0;
	if (value === 0) value = helper();
	function helper() {
		return 1;
	}
	return value;
});
show("handed over", () => {
	const answers = pcall(helper);
	function helper() {
		return 1;
	}
	return answers[0];
});
show("put in an object", () => {
	const box = { helper };
	function helper() {
		return 1;
	}
	return box.helper();
});
show("called behind it", () => {
	function first() {
		return helper();
	}
	function helper() {
		return 1;
	}
	return first();
});
show("declared above", () => {
	function helper() {
		return 1;
	}
	return helper();
});
show("only called later", () => {
	const box = { run: () => helper() };
	function helper() {
		return 1;
	}
	return box.run();
});
show("called when it is not needed", () => {
	function first(n: number): number {
		return n > 0 ? helper(n) : 0;
	}
	const value = first(0);
	function helper(n: number) {
		return n;
	}
	return value + first(1);
});
show("called for a decorator", () => {
	@marked
	class Box {
		value = 1;
	}
	function marked(box: unknown) {}
	return new Box().value;
});

export function beforeAwait() {
	async function first() {
		const value = helper();
		await Promise.resolve();
		return value;
	}
	const answer = first();
	function helper() {
		return 1;
	}
	return answer;
}
export function behindAwait() {
	async function first() {
		await Promise.resolve();
		return helper();
	}
	const answer = first();
	function helper() {
		return 1;
	}
	return answer;
}
