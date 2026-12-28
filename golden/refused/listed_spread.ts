declare const list: Omit<number[], "push">; declare const maybe: Omit<number[], "push"> | undefined; declare const at: number; declare const name: "tag";
// ---
print({ ...list });
print({ ...list, tag: 1, [name]: 2, "a b": 3 });
print({ ...list, 0: 5 }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at 0
print({ 0: 5, ...list }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at 0
print({ ...maybe, "0": 5 }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at 0
print({ ...list, [at]: 5 }); // missed: the list counts from 1 in Luau, and roblox-ts writes the 5 at its place in JavaScript
print({ ...{ 1: 2 }, 0: 5 });
