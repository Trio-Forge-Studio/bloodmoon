// rules: @typescript-eslint/no-wrapper-object-types
// fixes differ: a condition on a `string` or a `number` also asks whether it is "" or 0, and one on a `String` or a `Number` does not.
let a: string;
let b: number;
interface Extends extends String {}
if (a) b = 1;
