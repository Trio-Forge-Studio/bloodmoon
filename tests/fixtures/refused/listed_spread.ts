declare const list: Omit<number[], "push">; declare const maybe: Omit<number[], "push"> | undefined; declare const at: number; declare const name: "tag"; declare const named: { tag: number }; declare const held: Record<number, number>; declare const texts: Record<string, number>;
// ---
print({ ...list });
print({ ...list, tag: 1, "a b": 3 });
print({ ...list, [name]: 2 });
print({ ...list, 0: 5 }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at 0
print({ 0: 5, ...list }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at 0
print({ ...maybe, "0": 5 }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at 0
print({ ...list, [at]: 5 }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at its place in JavaScript
print({ ...{ 1: 2 }, 0: 5 });
print({ ...list, ...{ 0: 5 } }); // missed: the list counts from 1 in Luau, and the 5 comes to 0
print({ ...held, ...list }); // missed: the list counts from 1 in Luau, and the object from 0
print({ ...list, ...list, ...maybe });
print({ ...list, ...named, ...texts });
