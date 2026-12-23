declare const xs: Array<number>;
declare const pairsList: Array<[string, number]>;
declare const key: object;
declare const key2: object;
declare function make(): Array<[string, number]>;
let i = 0;

const m1 = new Map<string, number>();
const m2 = new Map([
	["a", 1],
	["b", 2],
]);
const m3 = new Map<string, number>([["a b", 1]]);
const m4 = new Map<number, string>([
	[1, "x"],
	[i, "y"],
]);
const m5 = new Map(pairsList);
const m6 = new Map(make());
const m7 = new Map<string, number>([]);
const m8 = new Map<string, number>([...pairsList, ["z", 3]]);
const m9 = new Map<string, number>([["a", i++]]);
const m10 = new Map<string, number>([["a", i++], pairsList[0]]);
const m11 = new Map<string, Map<string, Set<number>>>([["in", new Map([["deep", new Set([1])]])]]);
const s1 = new Set<string>();
const s2 = new Set(["a", "b", "c d"]);
const s3 = new Set([1, 2, i, i++]);
const s4 = new Set(xs);
const s5 = new Set([...xs, 1]);
const s6 = new Set<number>([]);
const s7 = new Set(["a"] as Array<string>);
const s8 = new Set([i++, i, i++]);
const wm1 = new WeakMap<object, number>();
const wm2 = new WeakMap<object, number>([[key, 1]]);
const wm3 = new WeakMap<object, number>([[key, i++]]);
const ws1 = new WeakSet<object>();
const ws2 = new WeakSet<object>([key, key2]);
const ws3 = new WeakSet<object>([...[key], key2]);
const rm1 = new ReadonlyMap<string, number>([["a", 1]]);
const rm2 = new ReadonlyMap<string, number>();
const rs1 = new ReadonlySet<number>([1, 2]);
const rs2 = new ReadonlySet<number>(xs);
const a1 = new Array<number>();
const a2 = new Array<number>(5);
const a3 = new Array<number>(5, 0);
const a4 = new Array(3, "x");
const a5 = new Array<number>(i++, i++);
const typed: Map<string, Array<number>> = new Map();
const typedSet: Set<number> = new Set();
new Map<string, number>();
new Map(pairsList);
new Set(xs);
new Array<number>(3);

print(new Map([["a", 1]]).size(), new Set([1]).has(1), new Array<number>(3).size());
new Map<string, number>().set("a", 1);
new Set<number>().add(1).add(2);
for (const [k, v] of new Map([["a", 1]])) print(k, v);
for (const v of new Set([1, 2])) print(v);
print([...new Set(xs)], ...new Set([1, 2]));
print(`${new Set([1])} ${new Map([["a", 1]])}`);
print({ a: new Set<number>(), b: new Map<string, number>([["x", i++]]), c: [new Set([1])] });

const v1 = new Vector3();
const v2 = new Vector3(1, 2, 3);
const v3 = new Vector3(1, 2, 3).add(new Vector3(i++, i, 0)).mul(2);
const cf = new CFrame(0, 1, 0).mul(new CFrame(v1)).add(v2);
const ud = new UDim2(0, i, 1, 0).add(new UDim2(new UDim(), new UDim(1, 2)));
print(new Vector2(1, 1).Magnitude, new Vector2int16(1, 2).add(new Vector2int16()), new Vector3int16(1));
print(Vector3.zero.add(Vector3.one), CFrame.identity, UDim2.fromScale(1, 1).X.Scale);
new Vector3(1);
