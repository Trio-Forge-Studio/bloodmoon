// rules: @typescript-eslint/restrict-plus-operands
type Digit = Extract<Enum.KeyCode, { Value: 48 | 49 }>;
type Entry = Digit | Digit["Value"] | Digit["Name"];
export function shifted<T extends Entry>(entry: T): number {
	const value = typeIs(entry, "EnumItem") ? entry.Value : typeIs(entry, "string") ? Enum.KeyCode[entry as Digit["Name"]].Value : entry;
	const v = value as Exclude<typeof value, T>;
	return v + 208;
}
export const wrong = (a: number, b: { c: 1 }): unknown => a + (b as never as Digit);
