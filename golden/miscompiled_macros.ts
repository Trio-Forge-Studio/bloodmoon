// Functions that roblox-ts writes out where they are called, but not behind a cast.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}

show("typeIs", () => (typeIs as (v: unknown, name: string) => boolean)(1, "number"));
show("typeOf", () => (typeOf as (v: unknown) => string)(1));
show("identity", () => (identity as (v: number) => number)(1));
show("typeIs in parentheses", () => (typeIs)(1, "number"));
show("typeIs under a !", () => typeIs!(1, "number"));
show("typeIs as what it is", () => (typeIs as typeof typeIs)(1, "number"));
show("pcall", () => (pcall as unknown as (f: () => number) => number[])(() => 1) !== undefined);
export {};
