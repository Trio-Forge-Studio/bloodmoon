// rules: @typescript-eslint/no-duplicate-type-constituents [{ "ignoreIntersections": true }]
type A = string  ;
type B = { a: 1 } & { a: 1 };
type C = (A & A)  ;
function f(a?: string  ): void {}
