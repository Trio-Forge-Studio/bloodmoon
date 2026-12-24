// Lists whose elements may be such lists again.
type Tree = string | readonly Tree[];

function count(tree: Tree): number {
	const seen = tree;
	let at = seen;
	if (typeIs(at, "string")) return 1;
	let sum = 0;
	for (const part of at) sum += count(part);
	at = "";
	return sum;
}

print(count(["a", ["b", ["c", "d"]], []]));
