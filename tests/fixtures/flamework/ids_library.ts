// Identifiers of what packages declare.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;

id<string[]>();
id<Map<string, number>>();
id<Part>();
id<Vector3>();
id<RBXScriptSignal>();
id<Promise<void>>();
