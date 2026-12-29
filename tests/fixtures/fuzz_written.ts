// What is written to, or called, in a literal where it stands: its type is widened first.
[{}][0] = 1;
({ a: {} }).a = { b: 1 };
[{}, {}][0] = "a";
for ([{}][0] of [1]) {}
[[{}][0]] = [1];
({ a: 1 }).a++;
[{ a: 1 }, { b: 2 }][0].a = 1;
export const called = [{ f: () => 1 }][0].f();
export const maybe = [{ f: () => 1 }, {}][0].f?.();
