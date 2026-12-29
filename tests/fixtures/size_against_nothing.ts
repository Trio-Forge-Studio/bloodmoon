// `size()` of a map or a set that is only asked whether anything is there: `next` tells it without counting.
const empty = new Map<string, number>();
const full = new Map([["a", 1], ["b", 2]]);
const one = new Set(["a"]);
const read: ReadonlyMap<string, number> = full;
const readSet: ReadonlySet<string> = new Set<string>();
const maybe = undefined as Map<string, number> | undefined;

print("equal:", empty.size() === 0, full.size() === 0, 0 === empty.size(), one.size() !== 0, 0 !== one.size());
print("above:", empty.size() > 0, full.size() > 0, 0 < empty.size(), one.size() >= 1, 1 <= full.size());
print("below:", empty.size() < 1, full.size() < 1, 1 > one.size(), empty.size() <= 0, 0 >= full.size());
print("read-only:", read.size() > 0, readSet.size() === 0);
print("not:", !empty.size(), !full.size(), !!one.size(), !(readSet.size()), !(full.size() === 0));
print("chosen:", empty.size() ? "some" : "none", full.size() > 0 ? "some" : "none");
print("cast:", (full.size() as number) > 0, (one.size())! === 0);

if (empty.size()) print("wrong");
if (full.size()) print("if");
if (empty.size() === 0 && full.size() > 0) print("both");
while (full.size() > 0) for (const [key] of full) full.delete(key);
print("after while:", full.size());
do one.delete("a"); while (one.size());
do one.add("b"); while (!one.size());
do one.delete("b"); while (one.size() !== 0);
do one.add("c"); while ((!one.size()));
while (!!one.size()) one.delete("c");
print("after both:", one.size());
for (full.set("c", 3); full.size(); full.clear()) print("for");

// What stands before `.size()` runs once, and before what comes after it.
let asked = 0;
function made() {
	asked++;
	return new Set([asked]);
}
print("once:", made().size() > 0, asked);
const emptied = (map: Map<string, number>) => {
	map.clear();
	return map.size();
};
full.set("d", 4);
print("before:", full.size() > 0, emptied(full));
full.set("e", 5);
const held = full.size() > 0;
full.clear();
print("held:", held);

// The number itself, or another question.
full.set("f", 6).set("g", 7);
print("counted:", full.size(), full.size() === 2, full.size() > 1, full.size() >= 0, full.size() - 1 > 0);
print("value:", full.size() && "yes", empty.size() || "no");
print("optional:", maybe?.size() === 0, maybe?.size() !== 0);
const list = [1, 2];
print("list:", list.size() > 0, list.size() === 0, "text".size() > 0);
// JavaScript's own have no size, so a run gives it a plain one of each.
export const weak = (map: WeakMap<object, number>, set: WeakSet<object>) => [map.size() === 0, set.size() > 0, !map.size()];
