// Assignments to a variable without a type, used as a value: what is written is not `any`.
let out;
export const chained = out = out = 1;
print((out = "x"));
if ((out = 2)) print(out);
export const later = (x: number | string) => out = x;
let list = [];
export const fill = () => list = [1];
let maybe;
print((maybe ??= 1), (maybe = 2) + 1);
let either;
print((either ||= 1));
let both;
print((both &&= 1));
// Written by a pattern, where it is the only one in a list.
let single;
[single] = [1];
[single] = ["a"];
print(single);
let part;
let other = 0;
({ part, other } = { part: 1, other: 2 });
[[part], other] = [["b"], 3];
print(part, other);
