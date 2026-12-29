// `undefined` in a text reads as Luau calls it.
function label(n?: number) {
	return `x${n}y`;
}
print(label());
print(label(1));
export {};
