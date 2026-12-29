declare const list: number[];
declare const ages: Map<string, number>;
declare const own: number[] | { size: () => number };
declare const word: string;
declare const open: [number, ...number[]];
// ---
const f = list.push as unknown; // missed: roblox-ts takes it, and the Luau would read a method that a table does not have
const f = ages.get as unknown as (key: string) => number; // missed: roblox-ts takes it, and the Luau would read a method that a table does not have
print(list["push"] as unknown); // missed: roblox-ts takes it, and the Luau would read a method that a table does not have
(list.push as (v: number) => void)?.(1); // missed: a macro has no function to ask for, with a cast as without
const f = list.push;
list.push?.(1);
print((own.size as () => number)()); // missed: roblox-ts takes it, and calls a `size` that a list does not have
print(word.size as unknown); // missed: roblox-ts takes it, and the Luau would read a method that a text does not have
(word.upper as () => string)?.(); // missed: roblox-ts takes it, and calls the method without the text
(list.push as (v: number, w?: number) => void)(...open); // missed: roblox-ts takes it, and calls a `push` that a table does not have
