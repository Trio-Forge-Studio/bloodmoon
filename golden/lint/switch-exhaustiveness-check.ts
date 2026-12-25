// rules: @typescript-eslint/switch-exhaustiveness-check
type Kind = "small" | "Large" | "extra large" | "10" | "9";
enum Fruit { Apple, Pear, "red plum", "it's" = 12 }
enum Single { Only }
declare function count(): number;
enum Worked { Out = count(), Given = 3 }
namespace Shop {
	export enum Door { Open = "open", Shut = "shut" }
	export namespace Back {
		export enum Door { Open, Shut }
	}
}
export enum Exported { One, Two }
enum Whole { One, Two }
export default Whole;
enum Other { One, Two }
namespace Near { export enum In { One, "a b" } export namespace Deep { export enum In { One, Two } } }
export { Other as Renamed, Near as Far };
declare const sign: unique symbol;
declare const other: unique symbol;
declare const kind: Kind;
declare const fruit: Fruit;
declare const flag: boolean;
declare const n: number;
declare const worked: Worked;
declare const door: Shop.Door;
declare const back: Shop.Back.Door | Shop.Door.Open;
declare const exported: Exported;
declare const maybe: "a" | undefined;
declare const optional: { a?: 1 | 2 | -1 | 0.5 };
declare const symbols: typeof sign | typeof other;
declare const branded: ("x" & { brand: 1 }) | "y";
declare const loose: any;
declare const never: never;
declare const some: "a" | number;
switch (kind) {
	case "small":
		break;
}
switch (kind) {}
switch (kind) {
	case "small":
	case "Large":
	case "extra large":
	case "10":
	case "9":
}
switch (kind) {
	case "small":
		break;
	default:
		print(1);
}
switch ((fruit)) {
	case Fruit.Apple:
}
switch (fruit) {
	case 0:
	case Fruit.Pear:
	case Fruit["red plum"]:
	case Fruit["it's"]:
}
switch (Single.Only as Single) {
}
switch (worked) {
	case Worked.Out:
}
switch (worked) {
	case Worked.Given:
}
switch (door) {
	case Shop.Door.Open:
}
switch (back) {
}
switch (exported) {
	case Exported.Two:
}
switch (flag) {
	case true:
}
switch (true) {
	case n > 1:
}
switch (maybe) {
	case "a":
}
switch (maybe) {
	case undefined:
}
switch (optional.a) {
	case undefined:
}
switch (symbols) {
	case sign:
}
switch (symbols) {
}
switch (branded) {
	case "y":
}
switch (loose) {}
switch (never) {}
switch (n) {
	case 1:
}
switch (some) {
	case 1:
}
switch (n) {
	// no default
}
declare const pair: "a" | "b";
declare const a: "a";
switch (kind) {
	case "small":
	case pair as unknown as Kind:
}
switch (pair) {
	case pair:
}
switch (pair) {
	case a:
	case "b" as const:
}
function generic<T extends "a" | "b", U extends { kind: "one" | "two" }, V>(t: T, u: U, v: V) {
	switch (t) {
		case "a":
	}
	switch (u.kind) {
		case "one":
	}
	switch (v) {}
	switch (typeOf(t)) {
		case "string":
	}
}
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number } | { kind: "line" };
declare const shape: Shape;
switch (shape.kind) {
	case "circle":
		print(shape.r);
		break;
	case "square":
}
if (shape.kind !== "line") {
	switch (shape.kind) {
		case "circle":
	}
}
switch (Enum.PartType.Ball as Enum.PartType) {
	case Enum.PartType.Ball:
}
export { generic };
function renamed(whole: Whole, other: Other, near: Near.In, deep: Near.Deep.In) {
	switch (whole) {
		case Whole.One:
	}
	switch (other) {
		case Other.One:
	}
	switch (near) {
		case Near.In.One:
	}
	switch (deep) {
		case Near.Deep.In.One:
	}
}
