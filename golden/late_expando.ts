// Properties that assignments give a function under a constant key: a text, a number, a member of an
// enum or of an object, a symbol. Luau cannot index a function, so none of this is run.
const NAME = "size";
const PLACE = 1;
const BELOW = -2;
const KEYS = { deep: "deep", more: { inner: "inner" } } as const;
declare const mark: unique symbol;
enum Kind {
	Small,
	Big = "big",
}
const enum Hidden {
	First = 4,
	Text = "hidden text",
}
namespace Words {
	export const word = "word";
}

export function box(n: number): number {
	return n * box[NAME] + box.size + box[PLACE];
}
print(box[NAME], box.size);
box[NAME] = 2;
box[PLACE] = 3;
box[BELOW] = "below";
box[KEYS.deep] = "d";
box[KEYS.more.inner] = [1, 2].size();
box[Kind.Small] = "small";
box[Kind.Big] = true;
box[Hidden.First] = "first";
box[Hidden.Text] = "text";
box[Words.word] = 1;
box[mark] = new Array<number>();
box[mark].push(box[1], box.word);

// Several assignments to one property, spelled out or not.
export const label = () => `${label[NAME]}${label.size}`;
label[NAME] = "s";
label.size = 1;
label["color"] = "red";
label[NAME] = 2;
label[NAME] += 1;
label.size++;
if (typeIs(label[NAME], "number")) label[NAME] = 3;

// What it is given may be a function that has a name, an object of a class or a cast.
const area = (w: number, h: number) => w * h;
const written = function (this: void) {
	return written[Kind.Big](2, 3);
};
written[Kind.Big] = area;
written[KEYS.deep] = { a: 1 } as { a: number };
written[NAME] = written.size2 = 1;
written["big"](1, 2);

// One that a variable holds has them too, but not those that are spelled out.
let changes = () => 1;
changes[NAME] = 1;
print(changes.size);

// What is written for the constant says what they are.
interface Tagged {
	(): string;
	tag: string;
	list: number[];
	onDone?: (after: (n: number) => void) => void;
}
const TAG = "tag";
const LIST = "list";
const DONE = "onDone";
const tagged: Tagged = () => tagged.tag;
tagged[TAG] = "a";
tagged[LIST] = [];
tagged[DONE] = (after) => after(3);

export function holder<T>(value: T) {
	const inner = () => inner[NAME];
	inner[NAME] = value;
	{
		const NAME = "other";
		inner[NAME] = [value].size();
	}
	return inner;
}

export namespace Space {
	export function inside() {}
	inside[NAME] = 5;
	export const near = "here";
	export const arrow = () => 1;
	arrow[near] = arrow();
}

export function read() {
	const out = new Array<defined>();
	const key: keyof typeof label = "color";
	out.push(box.deep, box.big, box.inner, box["size"] + 1, box[0], box[4], box["hidden text"], label[key]);
	out.push(holder("x")[NAME].size(), holder(1).size + holder(1).other);
	out.push(Space.inside.size, Space.arrow[Space.near] + Space.arrow.here);
	const { size, [PLACE]: first, ...rest } = box;
	const sized: { size: number } = box;
	out.push(size, first, rest.big, sized.size, tagged());
	return out;
}
