// A value whose type leads back to itself, given to variables that have none.
type Tree = string | Tree[] | { item: Tree };

export function first(tree: Tree) {
	let at = tree;
	const held = { item: tree };
	const all = [tree, "end"];
	while (typeIs(at, "table") && all.size() > 1) {
		at = all[1];
	}
	return $tuple(at, held.item);
}
