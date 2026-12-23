// Refused by Flamework's transformer, and by Bloodmoon before Flamework runs.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

guard<string>();
guard<null>();
guard<`a${string}`>();
