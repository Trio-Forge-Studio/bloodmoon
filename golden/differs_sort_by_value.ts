// `sort` without a function: JavaScript goes by the text of each value, and Bloodmoon by `<`, as the types say.
print([10, 9, 1, -2].sort().join(" "));
print([1.5, 1, 15, 2].sort().join(" "));
// Texts come out the same, and with a function there is no difference.
print(["b", "a", "B"].sort().join(" "));
print([10, 9, 1, -2].sort((a, b) => a < b).join(" "));
export {};
