// rules: roblox-ts/misleading-lua-tuple-checks
// fixes differ: the plugin's put a bracket or a parenthesis behind a statement without a semicolon, or in parentheses, and go by the name of a type
declare function get(): LuaTuple<[number, string]>;
declare const pair: LuaTuple<[number, string]>;
declare const words: IterableFunction<LuaTuple<[number, string]>>;

export function broken() {
	let one: number;
	([one]) = get();
	print(1)
	[one] = get()
	(pair as LuaTuple<[number, string]>)[0] && print(2)
	for (([one]) of words) {
	}
}

namespace Own {
	type LuaTuple<T> = { first: T };
	declare const box: LuaTuple<number>;
	declare const boxes: IterableFunction<LuaTuple<number>>;
	export const [kept] = box;
	if (box[0]) {
	}
	for (const [one] of boxes) {
	}
}
export const [own] = Own.kept;
