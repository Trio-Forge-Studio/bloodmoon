// Past its fixed items a LuaTuple only has its number index, which knows every item.
export function caught(callback: Callback) {
	const result: LuaTuple<[true, ...defined[]] | [false, ...undefined[]]> = pcall(callback);
	if (result[0] === false) return result[1] as defined;
	return "ran";
}

export function second(values: LuaTuple<[string, number?]>) {
	return (values[1] ?? 0) + 1;
}
