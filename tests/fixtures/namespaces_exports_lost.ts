// What roblox-ts makes of a class that a namespace exports, behind a namespace of its name that only holds types:
// the export goes behind the first of the two, where the class is not there yet, or nowhere when that stands
// in another block. The class behind them is the way round it.
namespace Early {
	export namespace Point {
		export type Axis = "x" | "y";
	}
	export class Point {
		x = 1;
	}
}
namespace Apart {
	export namespace Point {
		export type Axis = "x" | "y";
	}
}
namespace Apart {
	export class Point {
		x = 2;
	}
	export const made = new Point();
}
namespace Right {
	export class Point {
		x = 3;
	}
	export namespace Point {
		export type Axis = "x" | "y";
	}
}
const axis: Early.Point.Axis | Apart.Point.Axis | Right.Point.Axis = "x";
print(axis);
print("Early", Early.Point !== undefined);
print("Apart", Apart.Point !== undefined);
print("Right", Right.Point !== undefined);
print(Apart.made.x, new Right.Point().x);
export {};
