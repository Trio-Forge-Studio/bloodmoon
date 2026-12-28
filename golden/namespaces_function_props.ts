// A property that a file gives a function of a namespace by a name it works out: that declares nothing. TypeScript 7.1 refuses the
// plain assignment, `called.foo.bar = 1`.
namespace called { export function foo() {} }
declare const key: string;
(called.foo as unknown as { [k: string]: number })[key] = 1;
called.foo();
