declare const joinless: Omit<number[], "join">; declare const list: number[];
// ---
for (const n of joinless) print(n); // missed: it is a list, and roblox-ts takes this type for none
print([...joinless]); // missed: it is a list, and roblox-ts takes this type for none
const a: { [n: number]: number } = { ...joinless, 0: 1 }; // missed: the list counts from 1 in the new table, and the object from 0
for (const n of list as Pick<number[], number>) print(n);
