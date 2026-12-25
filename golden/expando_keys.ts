// Functions whose assigned properties are named by a constant, a member of an enum or a unique
// symbol. As with other such properties, none of it runs: Luau cannot index a function.
const NAME = "size";
const PLACE = 1;
const KEYS = { deep: "deep" } as const;
enum Kind {
	Small,
	Big = "big",
}
declare const mark: unique symbol;

export function box(n: number) {
	return n * box[NAME] + box.size + box[PLACE];
}
box[NAME] = 2;
box[PLACE] = 3;
box[KEYS.deep] = "d";
box[Kind.Big] = true;
box[mark] = new Array<number>();

export const label = () => `${label[NAME]}${label.size}`;
label[NAME] = "s";
label.color = "red";

export function read() {
	const parts = box[mark];
	parts.push(box[1]);
	const key: keyof typeof label = "color";
	return [parts.size(), box.deep, box.big, box["size"] + 1, label[key]];
}

export function inner(list: string[]) {
	const run = () => run[NAME].size();
	run[NAME] = list;
	return run;
}
