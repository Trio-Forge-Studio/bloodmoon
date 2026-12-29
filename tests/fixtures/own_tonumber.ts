// The program has a variable that is called as the function of Luau with which `text[key]` makes a number of a key.
const tonumber = (value: unknown) => `<${value}>`;
const text = "abcd" as string & { readonly [n: number]: string };
const keys: `${number}`[] = ["0", "3", "4", "-1", "1.5", "01", "1e0"];
for (const key of keys) print(key, text[key], tonumber(key));
const mixed: (number | `${number}`)[] = [0, "1", 2, "3", 9, "9", 0.5, -1];
for (const key of mixed) print(key, text[key]);
let turns = 0;
const turn = () => {
	turns++;
	return `${turns}` as `${number}`;
};
print(text[turn()], text[turn()], turns);
const maybe = (turns > 5 ? undefined : text) as typeof text | undefined;
print(maybe?.[turn()], turns);
const inside = (tonumber: `${number}`) => text[tonumber];
print(inside("2"), inside("7"));
export {};
