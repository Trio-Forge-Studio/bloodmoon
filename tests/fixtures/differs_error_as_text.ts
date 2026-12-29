// What a `catch` gets when the language itself stops: an object in JavaScript, a text in Luau.
interface Box {
	inner?: { n: number };
}
const box: Box = {};
try {
	print(box.inner!.n);
} catch (e) {
	print("a text:", typeIs(e, "string"));
	print("a table:", typeIs(e, "table"));
}
// What the program throws itself comes as it is.
try {
	throw { code: 1 };
} catch (e) {
	print((e as { code: number }).code);
}
export {};
