import type { AnyNumber, Between, Max, f32, u16, u8 } from "bloodmoon";

// To TypeScript and in Luau these are ordinary numbers, strings and lists, both ways.
let a: u8 = 5;
let b: u16 = a;
a = b;
let n: number = a;
a = n;
a = n + 1;
a++;
a += b * 2;
print(a + b, `${a} of ${b}`, a > b, a === b, a === 5, -a, a / b, a % b, a ** 2);
let h: Between<u8, 0, 100> = 100;
let g: Between<u8, 0, 50> = h;
h = g;
h = a;
a = h;
h -= 10;
const f: f32 = 0.5;
const y: AnyNumber = f;
if (a) print("yes");
if (h && f) print("yes");
print(typeIs(a, "number"), typeOf(h), y);

const list: Array<u8> = [1, 2, a, n];
list.push(3);
list.push(n);
const nums: number[] = list;
const back: u8[] = nums;
print(list.size(), list[0] + 1, list[a], back.size());
for (const x of list) print(x + 1);
const map = new Map<u8, u16>();
map.set(1, 2);
map.set(n, a);
print(map.get(1)! + 1);
const rec: Record<u8, string> = {};
rec[1] = "a";
print(rec[a], rec[1]);

let short: Max<Array<string>, 20> = ["a"];
const longer: Max<Array<string>, 30> = short;
short = longer;
const plain: string[] = short;
short = plain;
short.push("b");
print(short.size(), short[0], short.map(s => s + "x").size());
for (const s of short) print(s);
const [first, second] = short;
print([...short, first, second].size());
let name: Max<string, 30> = "hey";
name = name + "x";
name += "y";
print(name.size(), name.upper(), `${name}!`, name === "a");
if (name) print(name);
const set: Max<ReadonlySet<string>, 3> = new Set(["a"]);
print(set.has("a"), set.size());

interface Npc {
	id: u16;
	health: Between<u8, 0, 100>;
	tags: Max<string[], 5>;
	title?: Max<string, 5>;
}
const npc: Npc = { id: n, health: 5, tags: [], title: "x" };
npc.health -= 5;
npc.health = math.clamp(npc.health - 3, 0, 100);
function take(x: u8 = 3, ...rest: u8[]) {
	return x + rest.size();
}
print(take(n, 1, n), take(), math.max(a, b, 3), npc.health);
switch (a) {
	case 1:
		print(1);
		break;
	case 5:
		print(5);
}
const either: u8 | string = n > 3 ? "a" : a;
if (typeIs(either, "number")) print(either + 1);
else print(either.size());
const maybe: u8 | undefined = list[3];
print((maybe ?? 0) + 1, maybe !== undefined && maybe > 3);
