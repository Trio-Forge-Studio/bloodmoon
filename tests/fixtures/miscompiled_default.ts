// A `default` that is not the last clause. For roblox-ts no clause below it is ever reached.
function middle(kind: string) {
	switch (kind) {
		case "x":
			return 1;
		default:
			return 2;
		case "y":
			return 3;
	}
}
print(middle("x"), middle("z"));
print(middle("y"));
function first(n: number) {
	let said = "";
	switch (n) {
		default:
			said += "default ";
		case 1:
			said += "one";
	}
	return said;
}
print(first(1));
print(first(2));

// At the end roblox-ts has it right, also where the clause above falls into it.
function last(n: number) {
	let said = "";
	switch (n) {
		case 1:
			said += "one ";
		default:
			said += "default";
	}
	return said;
}
print(last(1), last(2));
export {};
