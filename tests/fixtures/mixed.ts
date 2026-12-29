//!strict
// A file with a bit of everything at once.
interface Point {
	x: number;
	y: number;
}
interface Entity {
	id: number;
	pos: Point;
	tags: string[];
	parent?: Entity;
	onHit?: (damage: number) => boolean;
	scale(by: number): void;
}
type Pred<T> = (value: T) => boolean;
let nextId = 0;
function make(x: number, y = x, ...tags: string[]): Entity {
	return {
		id: ++nextId,
		pos: { x, y },
		tags,
		scale(by) {
			this.pos.x *= by;
			this.pos.y *= by;
		},
	};
}
export function where<T extends defined>(list: readonly T[], pred: Pred<T>): T[] {
	const out: T[] = [];
	for (const item of list) {
		if (!pred(item)) continue;
		out.push(item);
	}
	return out;
}
const world = [make(1), make(2, 3, "a", "b"), make(4)];
world[1].parent = world[0];
world[0].scale(2);
world.forEach(e => e.scale(nextId++));
const tagged = where(world, e => e.tags.size() > 0);
print(tagged[0].tags.join(", "), tagged[0].parent?.pos.x);
world[nextId > 100 ? 1 : 0].pos.x += nextId++;
world[0].pos[nextId % 2 === 0 ? "x" : "y"] = 5;
const total = world.map(e => e.pos.x).reduce((a, b) => a + b, nextId++) + nextId;
const hit = world[0].onHit?.(3) ?? false;
const best = world.filter(e => e.pos.x > 1 && e.tags.size() === 0).find(e => e.id > 1)?.pos;
/** Doc comment.
 * second line
 */
export const clamp = (n: number, lo = 0, hi = 1) => (n < lo ? lo : n > hi ? hi : n);
const nested = (a: number) => (b: number) => (c: number) => a + b * c;
print(nested(1)(2)(3), clamp(5), clamp(-1), clamp(0.5), (() => 3)());
let str = "";
for (let i = 0; i < 3; i++) {
	str += i; // trailing
	str += `${i}${str}`;
	// last
}
const table1: { [key: string]: number } = {};
table1["a"] = 1;
table1.b = 2;
table1[str] = table1["a"]++ + --table1.b;
const count = table1["zz"] ?? 0;
let val: string | number = 1 as string | number;
if (typeIs(val, "string")) {
	print(val.size());
} else {
	print(val + 1);
}
assert(world[0]);
assert(world.size() > 0 && str, "message");
print(total, hit, best, count, typeOf(val), tostring(5) + tonumber("3"), math.random() < 2);
if (hit) {
} else {
	// nothing
}
let q = 0, r: number;
r = q = 3;
q -= r *= 2;
const chain = q > 0 && r > 0 ? "both" : q > 0 || (r > 0 && str !== "") ? "one" : "none";
print(chain, q, r, [world.size(), ...[1, 2]], "a" < "b", q !== r);
