// `join` behind `?.` on a list of what is neither text nor a number.
const flags = [true, false] as boolean[] | undefined;
const [optional] = pcall(() => flags?.join(", "));
print(optional);
print(flags!.join(", "), ([1, 2] as number[] | undefined)?.join(", "), (["a"] as string[] | undefined)?.join(", "));
export {};
