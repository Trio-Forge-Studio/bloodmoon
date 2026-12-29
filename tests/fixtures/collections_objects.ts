interface Point { x: number; y?: string }
declare const point: Point;
declare const maybe: Point | undefined;
declare const either: Point | false;
declare const text: "" | Point;
declare function make(): Point | undefined;
declare const value: unknown;

const a = { ...point };
const b = { ...maybe };
const c = { ...maybe, z: 1 };
const d = { z: 1, ...maybe };
const e = { ...either, ...point };
const f = { ...make() };
const g = { ...point, ...make(), ...maybe };
const h = { ...text };
const i = { ...{ x: 1 } };
const j = { ...{ x: 1 }, x: 2, ...maybe };
function copy<T extends object>(from: T, more?: T) {
	return [{ ...from }, { ...more }];
}
print(a, b, c, d, e, f, g, h, i, j, copy(point));

if (typeIs(value, "Vector3")) print(value.X, value.add(new Vector3()));
if (typeIs(value, "CFrame")) print(value.mul(value));
if (typeIs(value, "UDim2") || typeIs(value, "UDim")) print(value);
if (typeIs(value, "function")) print(value(1));
if (typeIs(value, "nil")) print(value);
if (typeIs(value, "table")) print(value);
