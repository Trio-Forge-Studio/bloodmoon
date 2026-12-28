// A property of a function: Luau cannot give a function any.
const [set] = pcall(() => {
	const f = () => 1;
	f.held = 2;
	return f.held + f();
});
print(set);
interface Told {
	(): string;
	text: string;
}
const [read] = pcall(() => {
	const told: Told = () => told.text;
	told.text = "a";
	return told();
});
print(read);
export {};
