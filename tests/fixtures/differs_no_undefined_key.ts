// `undefined` as a key: a `Map`, a `Set` and an object of JavaScript hold it, and a table of Luau takes no `nil`.
const none = [1][5];
const map = new Map<number, string>([[1, "one"]]);
const set = new Set<number>([1]);
print("map.set:", pcall(() => map.set(none, "none"))[0]);
print("set.add:", pcall(() => set.add(none))[0]);
print("new Map:", pcall(() => new Map([[none, 1]]))[0]);
print("an object:", pcall(() => ({ [none]: 1 }))[0]);
print("map.delete:", pcall(() => map.delete(none))[0]);
print("set.delete:", pcall(() => set.delete(none))[0]);
const record: Record<number, number> = { 1: 1 };
print(
	"delete:",
	pcall(() => {
		delete record[none];
	})[0],
);
// To ask for it is no error, and gives nothing.
const other = new Map<number, string>([[1, "one"]]);
const others = new Set<number>([1]);
print(other.get(none), other.has(none), others.has(none));
print(other.size(), others.size());
export {};
