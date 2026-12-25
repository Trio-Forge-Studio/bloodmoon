// rules: @typescript-eslint/array-type
// fixes differ: `readonly A[]?` in a tuple is no type.
type A = [readonly number[]?, number[]?];
type B = [readonly (string | number)[]?];
