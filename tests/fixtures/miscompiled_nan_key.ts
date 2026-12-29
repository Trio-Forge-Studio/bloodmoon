// `NaN` as a key.
const scores = new Map<number, number>();
print("set:", pcall(() => scores.set(0 / 0, 7))[0]);
print("get:", scores.get(0 / 0));
const seen = new Set<number>();
print("add:", pcall(() => seen.add(0 / 0))[0]);
print("has:", seen.has(0 / 0));
export {};
