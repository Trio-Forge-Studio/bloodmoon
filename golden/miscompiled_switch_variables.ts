// The clauses of a `switch` share their variables. In Luau a variable that a function reads before its line, or that
// has the name of what is switched over, is taken for another one, without an error.
declare const one: number;
const tell = (name: string, f: () => unknown) => print(`${name}: ${tostring(f())}`);

tell("read by a function of the clause before", () => {
	let read: () => unknown = () => "nothing";
	switch (one) {
		case 1:
			read = () => late;
		case 2:
			const late = "late";
	}
	return read();
});
tell("the name of what is switched over", () => {
	const key = one as number | string;
	switch (key) {
		case 1:
			let key = "inside";
		case 2:
			return key!;
	}
	return "no clause";
});
tell("the name of one outside", () => {
	let held = "outside";
	switch (one) {
		case 1:
			const read = () => held;
			let held = "inside";
			read();
		case 2:
			held = "changed";
	}
	return held;
});
tell("set in the next clause", () => {
	switch (one) {
		case 1:
			let held = 1;
		case 2:
			held = 2;
			const read = () => held;
			return read();
	}
	return undefined;
});
tell("in one clause", () => {
	switch (one) {
		case 1:
			const held = "held";
			return held;
	}
	return undefined;
});
export {};
