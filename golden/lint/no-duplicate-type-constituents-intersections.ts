// rules: @typescript-eslint/no-duplicate-type-constituents [{ "ignoreUnions": true }]
interface I { a: 1 }
type A = I | I;
type B = I & I;
type C = (I | I) & (I | I);
function f(a?: string | undefined): void {}
