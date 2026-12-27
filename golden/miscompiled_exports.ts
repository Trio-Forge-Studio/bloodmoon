// What roblox-ts gets wrong: exports that get lost. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_exports.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}
declare function pair(): LuaTuple<[number, number]>;

namespace Lists {
	export let [first] = [1];
	export let [left, right] = pair();
	export let [{ inside }] = [{ inside: 3 }];
	const [apart] = [4];
	export let last = apart;
	export let { named } = { named: 5 };
	export const [fixed] = [6];
	last++;
}
show("list", () => Lists.first);
show("several values", () => Lists.left);
show("object in a list", () => Lists.inside);
show("taken apart before", () => Lists.last);
show("object", () => Lists.named);
show("const", () => Lists.fixed);

namespace Inner {
	export let count = 1;
	export const limit = 9;
}
namespace Outer {
	export import shown = Inner.count;
	export import limit = Inner.limit;
	export import whole = Inner;
}
show("alias of a let", () => Outer.shown);
show("alias of a const", () => Outer.limit);
show("through its namespace", () => Outer.whole.count);

let twice = 1;
twice++;
export { twice, twice as again };
let once = 1;
once++;
export { once as only };
const steady = 3;
export { steady, steady as same };
