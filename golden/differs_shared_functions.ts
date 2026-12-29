// A function that uses nothing from around it: JavaScript makes a new one each time, and Luau gives the same one again.
const alone = () => () => 1;
const [a, b] = [alone(), alone()];
print("the same:", a === b);
print("in a set:", new Set([a, b]).size());
const counts = new Map<() => number, number>();
for (const f of [a, b]) counts.set(f, (counts.get(f) ?? 0) + 1);
print("as a key:", counts.get(a));
// One that uses something of the call that makes it is new each time in both.
const holding = (n: number) => () => n;
print("with a value:", holding(1) === holding(2));
export {};
