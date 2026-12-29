declare const tag: unique symbol;
declare const s: symbol;
// ---
print([1][Symbol.iterator]);
print(typeof s);
print({ [tag]: 1 }[tag]);
const a1 = { [tag]() { return 1; } }; print(a1[tag]());
const a2 = { [tag]() { return 1; } }; print(a2[tag]);
print(s === tag, s ? 1 : 2, s && 1);
const a3 = new Set<symbol>(); a3.add(tag); print(a3.has(s));
delete ({ [tag]: 1 } as { [tag]?: number })[tag];
