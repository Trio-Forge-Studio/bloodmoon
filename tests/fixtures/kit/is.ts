// `is<T>(value)`: small checks in place, larger ones as a function for each type.
import { is } from "bloodmoon";
import type { AnyNumber, Between, Max, f32, i16, u16, u32, u8 } from "bloodmoon";

// A check that says no leaves nothing of a `number`, so these two are `unknown`.
const nan: unknown = 0 / 0;
const huge: unknown = math.huge;

// In place.
const word: unknown = "hey";
assert(is<string>(word) && word.size() === 3);
assert(!is<number>(word) && !is<boolean>(word) && is<defined>(word) && !is<undefined>(word));
assert(is<number>(1.5 as unknown) && !is<number>(nan) && !is<number>(huge));
assert(is<AnyNumber>(nan) && is<AnyNumber>(huge));
const level: unknown = 200;
assert(is<u8>(level) && !is<Between<u8, 0, 100>>(level) && is<i16>(level) && is<f32>(level) && is<u32>(level));
assert(is<Between<number, -1, 1>>(-0.5) && !is<Between<number, -1, 1>>(nan));
assert(is<"hey" | "you">(word) && is<string | undefined>(word) && !is<Max<string, 2>>(word));
assert(!is<Vector3>(word) && !is<buffer>(word) && !is<Enum.KeyCode>(word) && !is<Enum.KeyCode.A | Enum.KeyCode.B>(word));
assert(!is<BasePart>(word) && !is<Instance | undefined>(word));
assert(is<Vector3>(new Vector3(1, 2, 3)) && is<Enum.Axis>(Enum.Axis.X) && !is<Enum.Axis>(Enum.KeyCode.A));
assert(is<{ name: string }>({ name: "a" }) && !is<{ name: string }>({}));
if (!is<string>(level)) print("no string");

// What is worked out is worked out once.
let calls = 0;
function draw(): unknown {
	calls++;
	return calls;
}
assert(is<u8>(draw()) && calls === 1);

interface Item {
	id: u16;
	name: Max<string, 20>;
	note?: string;
}
type Kind = "idle" | "walk" | "run" | "jump" | "swim" | "fly";
interface Save {
	coins: u16;
	level: u8;
	items: Array<Item>;
	tags: Max<Array<string>, 3>;
	first?: Item;
	kind: Kind;
	extra: unknown;
	settings: { music: boolean; volume: Between<number, 0, 1> };
	prices: Map<string, number>;
	owned: ReadonlySet<string>;
	place: [number, number, string?];
	color?: Color3;
	"odd name": boolean;
}
const good = (): Record<string, unknown> => ({
	coins: 5,
	level: 1,
	items: [{ id: 1, name: "bow" }],
	tags: ["a", "b"],
	kind: "run",
	settings: { music: true, volume: 0.5 },
	prices: new Map([["bow", 3]]),
	owned: new Set(["bow"]),
	place: [1, 2],
	"odd name": false,
	more: "is allowed",
});
const save: unknown = good();
assert(is<Save>(save) && save.coins === 5 && save.items[0].name === "bow");
const wrong: Array<[string, unknown]> = [
	["coins", 65536],
	["coins", 1.5],
	["coins", nan],
	["coins", undefined],
	["items", undefined],
	["items", [{ id: 1, name: "bow" }, { id: 1 }]],
	["items", { a: { id: 1, name: "bow" } }],
	["items", [{ id: 1, name: "a name of more than twenty" }]],
	["tags", ["a", "b", "c", "d"]],
	["tags", ["a", 1]],
	["first", { id: -1, name: "bow" }],
	["first", 1],
	["kind", "sit"],
	["settings", { music: true, volume: 2 }],
	["settings", { volume: 1 }],
	["prices", new Map([["bow", "3"]])],
	["prices", [3]],
	["owned", ["bow"]],
	["place", [1]],
	["place", [1, 2, 3]],
	["color", 1],
	["odd name", undefined],
];
for (const [name, value] of wrong) {
	const other = good();
	other[name] = value;
	assert(!is<Save>(other), name);
}
assert(!is<Save>(undefined) && !is<Save>("text") && !is<Save>({}));
// The same function again.
assert(is<Item>({ id: 3, name: "bow", note: "old" }) && !is<Item>({ id: 3, name: "bow", note: 3 }));

// Objects that a tag tells apart.
type Form = { kind: "circle"; r: number } | { kind: "box"; w: number; h: number } | { kind: "none" };
const form: unknown = { kind: "box", w: 1, h: 2 };
assert(is<Form>(form) && form.kind === "box" && form.w === 1);
assert(is<Form>({ kind: "none" }) && !is<Form>({ kind: "box", w: 1 }) && !is<Form>({ kind: "line" }) && !is<Form>(3));
type Answer = { ok: true; value: string } | { ok: false; why: string };
assert(is<Answer>({ ok: false, why: "late" }) && !is<Answer>({ ok: true, why: "late" }));

// Types that hold themselves, and each other.
interface Tree {
	value: number;
	left?: Tree;
	right?: Tree;
}
assert(is<Tree>({ value: 1, left: { value: 2 } }) && !is<Tree>({ value: 1, left: { value: "2" } }));
interface Folder {
	files: Array<File>;
}
interface File {
	within?: Folder;
}
assert(is<Folder>({ files: [{ within: { files: [] } }, {}] }) && !is<Folder>({ files: [{ within: { files: [1] } }] }));
type Json = string | number | boolean | Array<Json> | { [key: string]: Json };
assert(is<Json>({ a: [1, "2", { b: true }] }) && !is<Json>({ a: [1, () => 1] }) && !is<Json>(undefined));

// Lists and the like by themselves.
assert(is<Array<string>>([]) && is<Array<string>>(["a"]) && !is<Array<string>>({ a: "b" }) && !is<Array<string>>(["a", 1]));
assert(is<[string, ...Array<number>]>(["a", 1, 2]) && !is<[string, ...Array<number>]>(["a", 1, "b"]) && !is<[string, ...Array<number>]>([]));
assert(is<string | Array<number>>([1]) && is<string | Array<number>>("a") && !is<string | Array<number>>(["a"]));
assert(is<Record<string, number>>({ a: 1 }) && !is<Record<string, number>>([1]));

// A field called as one around it, and one that a program may call as something of Luau.
interface Deep {
	a: { b: { a: number; c: u8 }; d: u8; value: u8 };
	count: u8;
	type: Max<string, 5>;
}
assert(is<Deep>({ a: { b: { a: 1, c: 2 }, d: 3, value: 4 }, count: 5, type: "x" }));
assert(!is<Deep>({ a: { b: { a: 1, c: 2 }, d: 300, value: 4 }, count: 5, type: "x" }));
type Odd = "a\\b" | "\"" | "line\nbreak" | "`{x}`";
assert(is<Odd>("a\\b") && is<Odd>("\"") && is<Odd>("line\nbreak") && is<Odd>("`{x}`") && !is<Odd>("a\b"));
assert(is<{ "a\\b": string }>({ "a\\b": "x" }));
