// How often `sort` calls its function, and with which two, is nobody's promise. The order that comes out is one.
const list = [5, 3, 8, 1, 9, 2, 7];
const asked = new Array<string>();
list.sort((a, b) => {
	asked.push(`${a}${b}`);
	return a < b;
});
print(asked.join(" "));
print(list.join(" "));
// This function says of each two that both of them come first.
const [sorted] = pcall(() => [1, 2, 3, 1].sort(() => true));
print("goes on:", sorted);
export {};
