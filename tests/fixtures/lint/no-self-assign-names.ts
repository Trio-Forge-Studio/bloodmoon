// rules: no-self-assign [{ "props": false }]
declare let a: number;
declare let b: number;
declare let list: Array<number>;
declare let key: "x" | "y";
declare const box: { x: number; y: number; in: { x: number; list: Array<number> }; get: () => { x: number } };
declare function use(...args: Array<unknown>): void;
interface Held { x: number; y: number; at: Record<string, number> }

a = a;
a = (a);
(a) = a;
a = b;
a += a;
a ||= a;
a &&= a;
a ??= a;
a = a + 0;
a = a as number;
a = a!;
[a] = [a];
[a, b] = [b, a];
[a, b] = [a, b];
[a, b] = [a, b, 1];
[a, , b] = [a, 2, b];
[a = 1] = [a];
[a, ...list] = [a, ...list];
[...list] = [...list, 1];
[a, b] = [...list, b];
[[a], b] = [[a], b];
({ a } = { a });
({ a, b } = { a: a, b });
({ a, b } = { a: b, b: a });
({ a: b } = { a: b });
({ a = 2 } = { a });
({ "a": a, ["b"]: b } = { a, [`b`]: b });
({ a, b } = { a, ...box, b } as never);
({ a, b } = { a, ...{ b: 1 }, b });
({ a, b } = { b, a });
({ a: [b] } = { a: [b] });
({ 1: a, 0x2: b } = { 1.0: a, "2": b });
box.x = box.x;
box.x = box["x"];
box["x"] = box.x;
box[`x`] = box['x'];
box.x = box.y;
box.in.x = box . in /* there */ . x;
box[key] = box[key];
box[key] = box["x"];
box.get().x = box.get().x;
list[0] = list[0];
list[0] = list[0x0];
list[0] = list[1];
list[a] = list[ a ];
list[a + 1] = list[a + 1];
box.in.list[0] = (box.in).list[0];
box!.x = box!.x;
box.x = box.x as number;
class Some implements Held {
	public x = 1;
	public y = 2;
	public at: Record<string, number> = {};
	public same(): void {
		this.x = this.x;
		this["x"] = this.x;
		[this.x, this.y] = [this.x, this.y];
		this.at.a = this.at["a"];
		({ x: this.x } = { x: this.x });
	}
}
use(Some, a = a, (b = a, a = a));
export {};
