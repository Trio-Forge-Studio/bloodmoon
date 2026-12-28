declare const at: number; declare const held: Record<number, number>; declare const list: number[]; declare const joinless: Omit<number[], "join">;
// ---
const a: Pick<number[], number> = list;
const a: Pick<number[], number> = [1, 2];
const a: Pick<number[], number> = {};
const a: Pick<number[], number> = { 3: 1 }; // missed: a list counts from 1 in Luau, and roblox-ts takes this type for none
const a: Pick<number[], number> = { "3": 1 }; // missed: a list counts from 1 in Luau, and roblox-ts takes this type for none
const a: Pick<number[], number> = { [at]: 1 }; // missed: a list counts from 1 in Luau, and roblox-ts takes this type for none
const a: Pick<number[], number> = { ...held }; // missed: a list counts from 1 in Luau, and roblox-ts takes this type for none
const a: Pick<number[], number> = { ...list };
const a: Pick<Record<number, number>, number> = { 3: 1 };
for (const n of joinless) print(n); // missed: it is a list, and roblox-ts takes this type for none
print([...joinless]); // missed: it is a list, and roblox-ts takes this type for none
