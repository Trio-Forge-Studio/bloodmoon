// `new Map(...)` takes its type arguments from the declared type of what it initializes.
interface Style {
	readonly name: "a" | "b";
}

export const STYLES: ReadonlyMap<number, Style> = new Map([[1, { name: "a" }]]);

export const BY_ID: ReadonlyMap<string, number> = new Map(["x", "y"].map((id, i) => [id, i]));

export function fill(): Map<string, number> {
	let found: Map<string, number> | undefined;
	if (!found) found = new Map();
	return found;
}
