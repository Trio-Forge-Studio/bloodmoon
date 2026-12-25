// What is left of a union without the type parameter in it.
type Entry = Enum.KeyCode.One | Enum.KeyCode.Two | "1" | "2" | 49;
function withKeypad<T extends Entry>(entry: T) {
	const value = typeIs(entry, "EnumItem") ? entry.Value : typeIs(entry, "string") ? Enum.KeyCode.Two.Value : entry;
	const code = value as Exclude<typeof value, T>;
	return code >= 48 && code <= 57 ? code + 208 : 0;
}
print(withKeypad("2"));

function shorter<T extends string>(value: T | 5) {
	const size = value as Exclude<typeof value, T>;
	const text = value as Extract<typeof value, T>;
	return size > 3 ? size * 2 : text.size();
}
print(shorter(5));
