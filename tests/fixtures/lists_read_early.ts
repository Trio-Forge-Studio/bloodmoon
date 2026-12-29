// The code stands above the types, and the list above the alias that leads to it.
export const key: Key = "size";
export const place: Key = 0;
export function holds(key: Key) {
	if (key) return "holds";
	return "zero";
}
export const both = [holds(0), holds("0")];
export const longer: Longer = ["", true, 5];
export const other: Turned = ["", true, 5];
export function first(list: Longer) {
	return list[0] ? "holds" : "empty";
}
export function begin(list: Turned) {
	return list[0] ? "holds" : "empty";
}
export const all = [first(longer), begin(other), `${longer[0]}!`, longer.size()];
type Pair = [string, boolean];
type Key = keyof Pair;
type Longer = [...Pair, 5];
// The other way round.
type Turned = [...Late, 5];
type Late = [string, boolean];
