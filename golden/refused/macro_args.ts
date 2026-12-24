// A signature of their own lets a macro be called without what it needs.
export {};
interface Loose {
	forEach(): number;
	push(): string;
	insert(at: number): string;
	set(key: "a"): number;
	delete(): number;
}
declare const list: number[] & Loose;
declare const map: Map<string, number> & Loose;
declare const keys: Set<string> & Loose;
// ---
print(list.forEach()); // differs: roblox-ts crashes
print(list.push());
print(list.insert(1)); // differs: roblox-ts crashes
print(list.insert(1, 2));
print(map.set("a")); // differs: roblox-ts crashes
map.set("a", 1);
print(map.delete()); // differs: roblox-ts crashes
keys.delete(); // differs: roblox-ts crashes
print(keys.delete("a"));
