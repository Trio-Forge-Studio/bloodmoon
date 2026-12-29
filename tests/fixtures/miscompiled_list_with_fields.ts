// A list that has a named field too: a loop over it goes through that field as well.
const list: Array<number> & { tag?: number } = [2, 3];
list.tag = 7;
let sum = 0;
for (const n of list) sum += n;
print("for of:", sum);
const each = pcall(() => {
	let all = 0;
	list.forEach(n => (all += n));
	return all;
});
print("forEach:", ...each);
print("map:", pcall(() => list.map(n => n * 2).size())[1]);
print("a spread:", [...list].size());
print("size:", list.size(), list.tag);
print("filter:", pcall(() => list.filter(n => n > 2).size())[1]);
export {};
