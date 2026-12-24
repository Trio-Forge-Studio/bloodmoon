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
print(list.forEach());
print(list.push());
print(list.insert(1));
print(list.insert(1, 2));
print(map.set("a"));
map.set("a", 1);
print(map.delete());
keys.delete();
print(keys.delete("a"));
