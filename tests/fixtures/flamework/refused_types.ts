// Types Flamework has no guard or identifier for.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
/** @metadata macro */
declare function odd<T>(meta?: Generic<T, "nothing">): unknown;

interface Two {
	[key: string]: string | number;
	[key: number]: number;
}
interface Holder {
	fine: string;
	inner: { bad: object };
}

guard<string>();
guard<object>();
guard<Two>();
guard<Holder>();
guard<object | string>();
guard<Array<object>>();
guard<never>();
guard<null>();
guard<`a${string}`>();
id<{}>();
id<string | number>();
id<"a" | "b">();
odd<string>();
function open<T>() {
	guard<T>();
	guard<Array<T>>();
}
function bounded<T extends string>() {
	guard<T>();
}
open<string>();
bounded<"a">();
