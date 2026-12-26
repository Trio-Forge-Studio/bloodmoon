// rules: @typescript-eslint/dot-notation [{ "allowKeywords": false }]
interface Box { a: number; b?: { c: string; end: number; m(x: number): number }; "x-y": number; $: number; _1: number; end: number; class: string; null: number; true: number; f: () => void; m(x?: number): number; [Symbol.iterator]: number }
declare const box: Box;
declare const maybe: Box | undefined;
declare const map: Record<string, number>;
declare const words: Record<"a" | "b", number>;
declare const list: number[];
declare const loose: any;
declare const key: "a";
declare function get(): Box;
enum E { One, Two }
const enum C { One }
namespace N { export const a = 1; export function f() {} }
box["a"];
box['a'];
box[`a`];
box["b"]!["c"];
box["b"]?.["c"];
box?.["a"];
box.b?.["m"](1);
box.b?.["m"]?.(1);
box["x-y"];
box[""];
box["1a"];
box["é"];
box["$"];
box["_1"];
box["end"];
box["class"];
box["null"];
box[null];
box[true];
box[undefined];
box[key];
box[("a")];
box["a" as const];
box["a"];
box[`a`];
box[`${"a"}`];
box["f"]();
box["m"]();
box["m"](box["a"]);
box [ "a" ];
box
	["a"];
box[
	"a"
];
box/* one */["a"];
box[/* one */"a"];
box["a"/* one */];
box["a"]/* one */;
box["a"] // one
;
(box)["a"];
(box["a"]);
(maybe ?? box)["a"];
(maybe?.["b"])["c"];
maybe!["a"];
(maybe as Box)["a"];
get()["a"];
map["a"];
map["a"] = 1;
map["a"]++;
map["if"];
delete map["a"];
words["a"];
list["length"];
list["size"]();
list["push"](1);
loose["a"];
loose["a"]["b"];
E["One"];
C["One"];
N["a"];
N["f"]();
5["toString"]();
5.0["toString"]();
5..toString;
"a"["size"]();
if (box["a"]in map) {}
if (box["a"]instanceof E) {}
const t = box["a"]as number;
for (const k of [box["a"]]) {}
for (const k in box["b"]) {}
`${box["a"]}`;
typeof box["a"];
const { ["a"]: a1, "b": b1 } = box;
const made = { ["a"]: 1, "b": 2 };
type T1 = Box["a"];
type T2 = typeof box["a"];
[box["a"]] = [1];
({ a: box["a"] } = box);
box["a"] = box["a"] + box["b"]!["end"];
class K {
	private secret = 1;
	protected near = 2;
	public open = 3;
	["d"] = 4;
	private static hidden = 5;
	private go() {}
	m() { this["secret"]; this["near"]; this["open"]; this["d"]; this["go"](); K["hidden"]; }
}
declare const k: K;
k["open"];
class L extends K { n() { this["near"]; super["m"](); return (o: L) => o["near"]; } }
box.a;
box.class;
const el = box["a"]
(box).a;
maybe?.["b"]!["c"];
maybe?.["b"]!.c["size"]();
box.end;
box?.class;
box.null = 1;
box. /* one */ class;
box.true;
new box.class();
let.class;
declare const q: typeof box.class;
