// A `let`, a `const` or a class that is read before its line: JavaScript stops there, Luau goes on and finds nothing.
const tell = (name: string, f: () => unknown) => {
	const [ok, value] = pcall(f);
	print(`${name}: ${ok ? `goes on with ${tostring(value)}` : "stops"}`);
};

tell("variable", () => {
	const early = () => late;
	const found = early();
	const late = 1;
	return found;
});
tell("variable that changes", () => {
	let found: number | undefined;
	const early = () => late;
	found = early();
	let late = 2;
	late++;
	return found;
});
tell("class", () => {
	const early = () => Late;
	const found = early();
	class Late {}
	return found;
});
tell("behind its line", () => {
	const early = () => late;
	const late = 1;
	return early();
});
export {};
