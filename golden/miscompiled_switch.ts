// What roblox-ts gets wrong: declarations in a case. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_switch.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}
declare const one: number;

show("function of an earlier case", () => {
	switch (one + 1) {
		case 1:
			function helper() {
				return 1;
			}
		case 2:
			return helper();
	}
});
show("function of a later case", () => {
	switch (one) {
		case 1:
			return helper();
		default:
			function helper() {
				return 1;
			}
	}
});
show("class of an earlier case", () => {
	switch (one) {
		case 1:
			class Box {
				value = 1;
			}
		case 2:
			return new Box().value;
	}
});
show("enum of an earlier case", () => {
	switch (one) {
		case 1:
			enum Kind {
				Only = 1,
			}
		case 2:
			return Kind.Only;
	}
});
show("variable of an earlier case", () => {
	switch (one) {
		case 1:
			let value = 1;
		case 2:
			value = 2;
			return value;
	}
});
show("in the same case", () => {
	switch (one) {
		case 1:
			function helper() {
				return 1;
			}
			return helper();
	}
});
show("before the switch", () => {
	function helper() {
		return 1;
	}
	switch (one + 1) {
		case 1:
		case 2:
			return helper();
	}
});
export {};
