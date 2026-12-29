// Type parameters of a method whose bounds have each other in them, beside the one of the class.
declare class Janitor<U extends object | void = void> {
	Add<
		O extends keyof U extends never
			? object
			: I extends keyof U
				? U[I]
				: M extends true
					? Callback | thread
					: M extends undefined
						? { Destroy(): void } | RBXScriptConnection
						: object,
		M extends ((_: O) => void) | ((this: O) => void) | ExtractKeys<O, () => void> | true | undefined,
		I extends keyof U | undefined = undefined,
	>(object: O, methodName?: M, index?: I): O;
}

export function adds(j: Janitor<{ instances: Instance }>, part: Part) {
	const a = j.Add(part, "Destroy");
	const b = j.Add(part, undefined, "instances");
	const c = j.Add(() => print(1), true);
	return [a.Position, b.Name, c, j.Add({ x: 1, go: () => {} }, "go").x];
}
