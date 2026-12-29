// rules: @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-misused-promises, @typescript-eslint/no-unnecessary-type-assertion
declare function watch<V>(from: () => V, each: (value: V, key: any) => (() => void) | void): () => void;
declare function data(name: string): { money: number } | undefined;
declare const source: () => Map<string, number>;
watch(source, (_, key) => {
	const get = () => {
		return data(key)?.money ?? 0;
	};
	return watch(get, value => print(value));
});
watch(source, (_, key) => {
	const get = () => data(key);
	print(get());
});
watch(source, (_, key) => {
	const get = () => {
		const inner = () => data(key as string);
		return inner() ?? data(key);
	};
	const raw = () => key;
	return () => print(get(), raw());
});
