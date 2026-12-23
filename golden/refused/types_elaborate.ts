interface Point {
	x: number;
	y?: number;
}
interface Shape {
	at?: Point;
	many?: Array<Point>;
	pair?: [Point, number];
	by?: { [name: string]: Point };
	make?: (n: number) => Point;
}
type Either = { kind: "a"; a: number } | { kind: "b"; b: string };
declare const flag: boolean;
declare const point: Point;
declare function take(shape: Shape, more?: Point): void;
declare function each<T>(items: Array<T>, run: (item: T) => void): void;
// ---
{ const s: Shape = { at: { x: 1, z: 2 } }; }
{ const s: Shape = { at: { x: 1, z: 2 }, other: 1 }; }
{ const s: Shape = { other: 1, more: 2 }; }
{ const s: Shape = { many: [{ x: 1 }, { x: 1, z: 2 }] }; }
{ const s: Shape = { many: [{ x: 1, z: 1 }, { x: 1, z: 2 }] }; }
{ const s: Shape = { pair: [{ x: 1, z: 1 }, 1] }; }
{ const s: Shape = { by: { a: { x: 1 }, b: { x: 1, z: 1 } } }; }
{ const s: Shape = { make: n => ({ x: n, z: 1 }) }; }
{ const s: Shape = { at: flag ? { x: 1, z: 1 } : point }; }
{ const s: Shape = { at: flag ? { x: 1 } : { x: 1, z: 1 } }; }
{ const s: Shape = { at: ({ x: 1, z: 1 }) }; }
{ const s: Shape = { at: { x: "a", z: 1 } }; }
{ const s: Shape = { at: { x: "a" }, many: [{ x: "b" }] }; }
{ const s: Shape = { at: { y: 1 } }; }
{ const s: Shape | undefined = { other: 1 }; }
{ const e: Either = { kind: "a", a: 1, b: "b" }; }
{ const e: Either = { kind: "b", b: 1 }; }
{ const e: Either = { kind: "a", b: "b" }; }
{ const e: Array<Either> = [{ kind: "a", a: 1 }, { kind: "b", b: "b", a: 1 }]; }
{ take({ at: { x: 1, z: 1 } }); }
{ take({}, { x: 1, z: 1 }); }
{ take({ at: { x: 1 } }, { x: 1, y: "a" }); }
{ take({ many: [{ x: 1 }, { x: "a" }] }); }
{ each([{ x: 1 }], item => item.x); }
{ const p: Point[] = [{ x: 1 }, { x: 1, z: 1 }]; }
{ const p: Point = { ...point, z: 1 }; }
{ const p: Point = { x: 1, ...{ z: 1 } }; }
{ const p = { x: 1, z: 1 } as Point; }
{ const p: Point = { x: 1, z: 1 } as { x: number; z: number }; }
{ const p: {} = { x: 1 }; }
{ const p: object = { x: 1 }; }
{ const p: Point = { x: 1, z: 1 } satisfies { x: number; z: number }; }
{ const p = { at: { x: 1, z: 1 } } satisfies Shape; }
{ let s: Shape; s = { at: { x: 1, z: 1 } }; }
{ function f(): Shape { return { at: { x: 1, z: 1 } }; } }
{ const f = (): Shape => ({ at: { x: 1, z: 1 } }); }
{ const s: Shape = { make: () => "a" }; } // wording: the lines under the message
{ const s: Shape = { make: (n: number) => "a" }; } // wording: the lines under the message
{ const s: Shape = { make: (n: string) => point }; } // wording: the lines under the message
{ const s: { [name: string]: number } = { a: 1, b: "b" }; }
