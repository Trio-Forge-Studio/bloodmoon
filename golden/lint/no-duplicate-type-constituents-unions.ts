// rules: @typescript-eslint/no-duplicate-type-constituents [{ "ignoreIntersections": true }]
type A = string | string;
type B = { a: 1 } & { a: 1 };
type C = (A & A) | (A & A);
function f(a?: string | undefined): void {}
