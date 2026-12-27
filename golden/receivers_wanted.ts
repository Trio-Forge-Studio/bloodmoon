// A function that says nothing of `this` takes the one it is expected to have. TypeScript 6 and 7 leave it out where the body has
// none. Then roblox-ts would refuse the first of these, and write a function without `self` for the second that is called with `:`.
interface Codec<T> {
	Serialize: (this: void, value: T) => string;
	Deserialize: (this: void, text: string) => T;
}
export const numbers = {
	Serialize(value: number) {
		return `${value}`;
	},
	Deserialize(text: string) {
		return tonumber(text) ?? 0;
	},
} satisfies Codec<number>;
const { Serialize } = numbers;
print(Serialize(4), numbers.Deserialize("5"));
const codec: Codec<number> = numbers;
print(codec.Serialize(6));

interface Button {
	click: (this: defined, by: string) => void;
}
function make<F extends (this: defined, by: string) => void>(f: F): { click: F } {
	return { click: f };
}
export const button = make(function (by: string) {
	print("clicked by", by);
});
const asked: Button = button;
asked.click("me");

function plain<F extends (this: void, by: string) => void>(f: F) {
	return { click: f };
}
export const free = plain(function (by: string) {
	print("called by", by);
});
const { click } = free;
click("you");
