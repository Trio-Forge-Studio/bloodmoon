// A list, an object or a function in a text. JavaScript writes what is in a list, and `[object Object]` for the rest; Luau writes
// `table:` and a place in memory. Of these only the beginnings are printed.
const start = (text: string) => text.sub(1, 6);
print(start(`${[1, 2]}`));
print(start(`${{ a: 1 }}`));
print(start(`${new Map([["a", 1]])}`));
print(start(tostring([1, 2])));
print(start(`${"a"} ${1} ${true}`));
print(start(`${() => 1}`));
export {};
