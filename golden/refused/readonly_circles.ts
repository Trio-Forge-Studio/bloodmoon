// Aliases that lead back to themselves through a `readonly` that stands before no list, as before
// someone types the `[]` behind it.
export {};
// ---
type Tree = string | readonly Tree; const t: Tree = 0;
type Tree = string | readonly Tree; function count(tree: Tree) { return 1; } count(0);
type Tree = readonly Tree; const t: Tree = 0;
type Tree = string | readonly (Tree); const t: Tree = 0;
type A = { a: 1 } | readonly B; type B = readonly A; const t: A = "x"; const u: { b: B } = { b: 1 };
type Tree = string | readonly Tree[]; const t: Tree = 0;
type Tree = string | readonly (readonly Tree[]); const t: Tree = ["a", ["b"]];
type Tree = string | readonly [Tree?]; const t: Tree = [["b"]];
type One = readonly string; const t: One = 0;
