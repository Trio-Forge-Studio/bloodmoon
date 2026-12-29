// `Map`, `Set` and the keys of an object keep no order in Luau, and that of putting in in JavaScript.
// There are so many members that no table gives them back in that order by chance.
const names = "quick brown fox jumps over the lazy dog while seven wizards mix a potion of green jam".split(" ");

const set = new Set<string>();
const map = new Map<string, number>();
const record: Record<string, number> = {};
names.forEach((name, i) => {
	set.add(name);
	map.set(name, i);
	record[name] = i;
});

const fromSet = new Array<string>();
for (const name of set) fromSet.push(name);
const fromMap = new Array<string>();
for (const [name] of map) fromMap.push(name);
const fromEach = new Array<string>();
map.forEach((_, name) => fromEach.push(name));
const fromRecord = new Array<string>();
for (const [name] of pairs(record)) fromRecord.push(name);

const wanted = names.join(" ");
print(`a set in order: ${fromSet.join(" ") === wanted}`);
print(`a map in order: ${fromMap.join(" ") === wanted}`);
print(`forEach in order: ${fromEach.join(" ") === wanted}`);
print(`an object in order: ${fromRecord.join(" ") === wanted}`);

// The same members come, whatever the order.
for (const list of [fromSet, fromMap, fromEach, fromRecord]) print(list.sort().join(" "));

// A list keeps its order in both.
print(names.join(" "));
export {};
