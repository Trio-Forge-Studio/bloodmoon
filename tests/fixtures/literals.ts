// Numbers are written as in the source, unless Luau has no such form.
export const numbers = [0o7_44, 0O17, 0xff, 0XFF_FF, 0b1010, 0B1_1, 1_000, 1e3, 1_0.0_0e0_1, 1.5e-7, .5, 5., 0.1];
const byNumber = { 0x10: "hex", 1e3: "thousand", 0.5: "half" };
export const hex = byNumber[16];
export const thousand = byNumber[1000];
export const half = byNumber[0.5];

// The one an array index needs joins the number already there.
export function indices(list: Array<number>, i: number) {
	print(list[i], list[i + 1], list[i - 1], list[i - 2], list[i + 0.5], list[i - 0.1], list[i + -1], list[i - -1]);
	print(list[0], list[-1], list[0x10], list[0o10], list[1e3], list[1_0e0_0], list[1e21], list[i - 1e21], list[2.5]);
	print(list[i * 2 + 0.25], list[(i + 1) * 2], list[-i]);
}

// A function takes `self` when what it is given to says so.
interface Handlers {
	list: Array<(this: defined, arg?: string) => void>;
	plain: (this: void, arg: string) => void;
}
export const handlers: Handlers = {
	list: [
		function () {
			print("first");
		},
		function (arg) {
			print(arg);
		},
		arg => print(arg),
		() => print("nothing"),
	],
	plain: function (arg) {
		print(arg);
	},
};
export function own(this: Handlers, n: number) {
	return n;
}

// A tag gets the texts, then the values.
function tag(texts: TemplateStringsArray, ...values: Array<number>) {
	return texts.size() + values.size();
}
function first<T>(texts: TemplateStringsArray, value: T) {
	return value;
}
const tags = { tag: (texts: TemplateStringsArray) => texts[0] };
let n = 0;
export const tagged = [tag`plain`, tag`${1}`, tag`a ${n++} b ${n++} c`, tag`say "hi" \`x\`\t|A ${2}`, tag`it's "both"`];
export const inferred = first`<${"x"}>`.size();
export const given = first<number>`<${1}>`;
export const member = tags.tag`one
two`;
tag`dropped ${3}`;
