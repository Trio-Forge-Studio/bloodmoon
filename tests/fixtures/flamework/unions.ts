// The order of a union's members is the order TypeScript first met them in.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

interface B {
	b: "second" | "first";
}

interface A {
	a: "first" | "second" | "third";
}

const early: "third" = "third";

guard<A | B>();
guard<B | A>();
guard<A>();
guard<B>();
guard<"fourth" | "third" | "second">();
guard<number | string>();
guard<undefined | boolean | number>();
guard<true | "z" | "y">();
guard<3 | 2 | 1 | "y">();
guard<(() => void) | string | A>();
guard<A | undefined | string[] | number[]>();
print(early);
