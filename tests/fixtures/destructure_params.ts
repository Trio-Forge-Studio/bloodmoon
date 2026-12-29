// Parameters whose type comes from their pattern and its defaults alone.
export const h1 = ({ a = 1, b = 3, c: { d = "x" } = {} }) => a + b + d.size();
export const h2 = ([a = 1, [b = 2] = []]) => a + b;
export const h3 = ({ a = 1, ...rest } = {}) => [a, rest];
export const h4 = ({ a = 1, b } = { b: "x" }) => b.size() + a;
export const h5 = ([a, b = 2] = [1]) => a + b;
export const h6 = ([a, b] = [1, "x"]) => b.size() + a;
export function h7({ x = 1, y = 2 } = {}, [z = x, ...more] = [3]) { return x + y + z + more.size(); }
export class C { constructor({ a = 1 } = {}) { print(a); } m([p = 1, q = "a"]) { return q.size() + p; } }
h1({}); h2([]); h2([1, [3]]); h3(); h3({ a: 2 }); h4(); h5([1]); h6([1, "y"]); h7({ x: 2 }); new C({ a: 4 }).m([]);
