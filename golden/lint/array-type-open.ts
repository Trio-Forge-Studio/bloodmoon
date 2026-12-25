// rules: @typescript-eslint/array-type
// fixes differ: `readonly A[]?` in a tuple is no type.
type A = [ReadonlyArray<number>?, Array<number>?];
type B = [ReadonlyArray<string | number>?];
