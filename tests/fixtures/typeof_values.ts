// `typeof` before a value, which stock roblox-ts refuses altogether: compared with a name, it is `type` of Luau. It goes by
// the language, not by types of ours: there is no declaration here.
type Value = string | number | boolean | undefined | (() => void);

function described(value: Value) {
	if (typeof value === "string") return "a text of " + value;
	if ("number" === typeof value) return `number ${value + 1}`;
	if (typeof value !== "boolean") {
		if (typeof value === `undefined`) return "nothing";
		if (typeof value === "function") {
			value();
			return "a function";
		}
		return "?";
	}
	return value ? "yes" : "no";
}

function switched(value: Value) {
	switch (typeof value) {
		case "string":
			return "s";
		case "number":
			return "n";
		case "boolean":
			return "b";
		case "undefined":
			return "u";
		case "function":
			return "f";
	}
}

function fallen(value: Value) {
	let said = "";
	switch (typeof value) {
		case "undefined":
			said += "u";
		case "boolean":
			said += "b";
			break;
		default:
			said += "else";
	}
	return said;
}

function between(value: Value) {
	switch (typeof value) {
		default:
			return "else";
		case "undefined":
			return "u";
	}
}

function nothing(): void {}

export function run() {
	const values: Array<Value> = ["a", 2, true, false, () => print("called")];
	for (const value of values) print(described(value), switched(value), fallen(value), between(value));
	print(described(undefined), switched(undefined), fallen(undefined), between(undefined));
	// A call that gives nothing.
	print(typeof nothing() === "undefined", typeof nothing() === "string", typeof nothing() !== "undefined");
	let count = 0;
	const following = () => ++count;
	print(typeof following() === "number", count);
}
