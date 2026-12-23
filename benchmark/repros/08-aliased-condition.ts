// A condition kept in a `const` narrows where it is tested, closures included.
type Item = { kind: "weapon"; slot: "weapon" } | { kind: "armor"; slot: "head" | "body" } | { kind: "material" };

export function slotOf(item: Item) {
	const wearable = item.kind === "weapon" || item.kind === "armor";
	return wearable ? () => item.slot : undefined;
}
