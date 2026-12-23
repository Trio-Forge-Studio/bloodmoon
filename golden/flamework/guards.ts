// Guards for the types a single file can write, with a macro of its own.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

interface Empty {}

interface Point {
	x: number;
	y: number;
}

interface Named extends Point {
	name: string;
	tags: Array<string>;
	parent?: Named2;
}

interface Named2 {
	nested: { deep: { value: boolean } };
	"quoted key": string;
	method(a: number): void;
	callback: (a: number) => string;
	later?: () => void;
}

interface Ignored {
	kept: string;
	skipped: unknown;
	never: never;
	any: any;
}

type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };

guard<string>();
guard<number>();
guard<boolean>();
guard<undefined>();
guard<any>();
guard<unknown>();
guard<"one">();
guard<5>();
guard<-5>();
guard<true>();
guard<"a" | "b">();
guard<"a" | "b" | "c">();
guard<string | number>();
guard<string | number | boolean>();
guard<string | undefined>();
guard<string | number | undefined>();
guard<"x" | 1 | true>();
guard<"x" | boolean>();
guard<"x" | number | undefined>();
guard<string[]>();
guard<Array<Array<number>>>();
guard<ReadonlyArray<string | number>>();
guard<[string, number]>();
guard<[string, number, boolean]>();
guard<() => void>();
guard<Empty>();
guard<{}>();
guard<Point>();
guard<Named>();
guard<Named2>();
guard<Ignored>();
guard<Shape>();
guard<Shape | undefined>();
guard<Array<Shape>>();
guard<Point & { z: number }>();
guard<Point & { z: number } & { w: number }>();
guard<{ [key: string]: number }>();
guard<{ [key: number]: Point }>();
guard<{ size: number } & { [key: string]: number }>();
guard<string & { _nominal: never }>();
