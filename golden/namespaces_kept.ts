// What one block of a namespace keeps to itself has nothing to do with what another one exports
// under the same name.
namespace types {
	export interface Point { x: number }
	export type Id = string;
	export namespace deep { export type Size = 1; }
	export type Own = Point;
}
namespace types {
	interface Point { y: string }
	type Id = number;
	namespace deep { export type Size = 2; }
	export type Other = Point;
	export type Number = Id;
	export type Two = deep.Size;
}
namespace types {
	type Id = boolean;
	export type Flag = Id;
	export type First = Point;
}
const own: types.Own = { x: 1 };
const other: types.Other = { y: "a" };
const point: types.Point = { x: 2 };
const first: types.First = point;
const id: types.Id = "b";
const n: types.Number = 3;
const two: types.Two = 2;
const one: types.deep.Size = 1;
const flag: types.Flag = true;
print(own.x, other.y, point.x, first.x, id, n, two, one, flag);
export type { types };
