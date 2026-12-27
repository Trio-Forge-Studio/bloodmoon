// Random values of many types go into a buffer and come back, and bytes that are no good give an error of `fromBuffer`, never one of Luau.
import { fromBuffer, toBuffer } from "bloodmoon";
import type { AnyNumber, Between, f32, i16, i32, i8, Max, u16, u32, u8 } from "bloodmoon";

let seed = 1;
function draw(most: number) {
	seed = (seed * 48271) % 2147483647;
	return seed % (most + 1);
}
const chance = () => draw(1000) < 500;
const pick = <T extends defined>(list: ReadonlyArray<T>) => list[draw(list.size() - 1)];
const maybe = <T>(make: () => T) => (chance() ? make() : undefined);
// Now and then around the length where a count takes five bytes.
const many = () => (draw(40) === 0 ? 250 + draw(10) : draw(4));
function text() {
	const letters = new Array<string>();
	for (let i = many(); i > 0; i--) letters.push(string.char(draw(255)));
	return letters.join("");
}
const float = () => (chance() ? draw(100) : ((draw(2000000) - 1000000) / 7) * 10 ** (draw(40) - 20));
function single() {
	const lane = buffer.create(4);
	buffer.writef32(lane, 0, float());
	return buffer.readf32(lane, 0);
}
function list<T extends defined>(make: () => T) {
	const out = new Array<T>();
	for (let i = many(); i > 0; i--) out.push(make());
	return out;
}
const vector = () => new Vector3(single(), single(), single());

// In Lune an equal `Vector3` is another key. In Roblox it is the same one.
function at(map: Map<unknown, unknown>, wanted: unknown) {
	const found = map.get(wanted);
	if (found !== undefined || !typeIs(wanted, "Vector3")) return found;
	for (const [key, value] of pairs(map)) if (key === wanted) return value;
}
function same(a: unknown, b: unknown): boolean {
	if (typeOf(a) !== typeOf(b)) return false;
	if (typeIs(a, "CFrame") && typeIs(b, "CFrame")) return a.Position === b.Position && a.LookVector.sub(b.LookVector).Magnitude < 1e-5;
	if (typeIs(a, "buffer") && typeIs(b, "buffer")) return buffer.tostring(a) === buffer.tostring(b);
	if (!typeIs(a, "table") || !typeIs(b, "table")) return a === b;
	for (const [key, value] of pairs(a as Map<unknown, unknown>)) if (!same(value, at(b as Map<unknown, unknown>, key))) return false;
	for (const [key] of pairs(b as Map<unknown, unknown>)) if (at(a as Map<unknown, unknown>, key) === undefined) return false;
	return true;
}

function goesThrough<T>(name: string, make: () => T, pack: (value: T) => buffer, read: (data: unknown) => T) {
	const attempt = (data: buffer, what: string) => {
		const [ok, got] = pcall(read, data);
		if (!ok) {
			assert(string.find(tostring(got), ": fromBuffer: ", 1, true)[0] !== undefined, `${name}, ${what}: ${got}`);
			return false;
		}
		// What can be read can be written.
		const [fits, why] = pcall(pack, got as T);
		assert(fits, `${name}, ${what}: ${why}`);
		return true;
	};
	for (let turn = 1; turn <= 100; turn++) {
		const value = make();
		const data = pack(value);
		const size = buffer.len(data);
		assert(same(read(data), value), `${name} does not come back`);
		for (let cut = 0; cut < size; cut += math.max(1, size.idiv(60))) {
			const short = buffer.create(cut);
			buffer.copy(short, 0, data, 0, cut);
			assert(!attempt(short, "cut"), `${name}: ${cut} of ${size} bytes were taken`);
		}
		const longer = buffer.create(size + 1);
		buffer.copy(longer, 0, data);
		assert(!attempt(longer, "longer"), `${name}: a byte too many was taken`);
		for (let i = 0; i < 30; i++) {
			const changed = buffer.fromstring(buffer.tostring(data));
			if (size > 5) buffer.writeu8(changed, 5 + draw(size - 6), chance() ? 255 : draw(255));
			attempt(changed, "changed");
			const noise = buffer.create(5 + draw(60));
			buffer.copy(noise, 0, data, 0, 5);
			for (let at = 5; at < buffer.len(noise); at++) buffer.writeu8(noise, at, chance() ? draw(3) : draw(255));
			attempt(noise, "noise");
		}
	}
	// Counts of 4294967295, with the bytes of a few entries.
	const lie = buffer.create(200);
	buffer.fill(lie, 0, 255);
	buffer.copy(lie, 0, pack(make()), 0, 5);
	const before = gcinfo();
	attempt(lie, "lie");
	assert(gcinfo() - before < 200, `${name}: a table for entries that are not there`);
}

interface Numbers { a: u8; b: u16; c: u32; d: i8; e: i16; f: i32; g: f32; h: number; i: Between<f32, 0, 0.1>; j: Between<number, -1, 1>; k: Between<i8, -5, 5> }
goesThrough<Numbers>(
	"Numbers",
	() => ({
		a: draw(255), b: draw(65535), c: draw(65535) * 65537, d: draw(255) - 128, e: draw(65535) - 32768, f: draw(65535) * 65537 - 2147483648,
		g: single(), h: float(), i: pick([0, 0.0999755859375, 0.03125]), j: draw(1000) / 500 - 1, k: draw(10) - 5,
	}),
	v => toBuffer<Numbers>(v),
	d => fromBuffer<Numbers>(d),
);

// More than eight bits, and names that Luau or the functions have a use for.
interface Bits {
	a?: boolean; b?: boolean; c?: boolean; d?: boolean; e: boolean; f: boolean;
	out?: string; at: u8; end?: u8; "odd key"?: Vector3; level: string; data?: { len: u8 }; inner: { on: boolean; at?: u16; deep: { on: boolean } };
}
goesThrough<Bits>(
	"Bits",
	() => ({
		a: maybe(chance), b: maybe(chance), c: maybe(chance), d: maybe(chance), e: chance(), f: chance(), out: maybe(text), at: draw(255), end: maybe(() => draw(255)),
		"odd key": maybe(vector), level: text(), data: maybe(() => ({ len: draw(255) })), inner: { on: chance(), at: maybe(() => draw(65535)), deep: { on: chance() } },
	}),
	v => toBuffer<Bits>(v),
	d => fromBuffer<Bits>(d),
);

const words = ["a", "b\"'`{\\\n", "c", "d", "e", "f"] as const;
type Lists = [Array<boolean>, Array<Array<u8>>, Array<"only">, Array<(typeof words)[number]>, Array<{ on: boolean; name?: string }>, Array<[u8, string?]>];
goesThrough<Lists>(
	"Lists",
	() => [
		list(chance), list(() => list(() => draw(255))), list(() => "only" as const), list(() => pick(words)), list(() => ({ on: chance(), name: maybe(text) })),
		list(() => [draw(255), maybe(text)] as [u8, string?]),
	],
	v => toBuffer<Lists>(v),
	d => fromBuffer<Lists>(d),
);

interface Tables {
	byItem: Map<Enum.Material, Array<string>>;
	byPlace: Map<Vector3, boolean>;
	any: Set<AnyNumber>;
	kinds: Set<"x" | "y" | 3>;
	mixed: Map<string | number, { on?: boolean }>;
	short: Max<Set<u8>, 6>;
}
const materials = Enum.Material.GetEnumItems();
goesThrough<Tables>(
	"Tables",
	() => {
		const mixed = new Map<string | number, { on?: boolean }>();
		for (const key of list(() => (chance() ? text() : draw(50)))) mixed.set(key, { on: maybe(chance) });
		return {
			// The items of an enum are not even equal in Lune, so there are none here.
			byItem: new Map<Enum.Material, Array<string>>(),
			byPlace: new Map([[new Vector3(1, 2, 3), true]]),
			any: new Set([float(), math.huge]),
			kinds: new Set([pick(["x", "y", 3] as const)]),
			mixed,
			short: new Set([draw(255), draw(255)]),
		};
	},
	v => toBuffer<Tables>(v),
	d => fromBuffer<Tables>(d),
);

type Data = { at: CFrame; color: Color3; size: UDim2; pad: UDim; range: NumberRange; flat: Vector2; material: Enum.Material; one: Enum.Material.Wood | Enum.Material.Plastic; raw: buffer };
goesThrough<Data>(
	"Data",
	() => ({
		at: CFrame.Angles(draw(6), draw(6), draw(6)).add(vector()), color: new Color3(draw(255) / 255, single(), 0), size: new UDim2(single(), draw(500), single(), -draw(500)),
		pad: new UDim(single(), draw(9)), range: new NumberRange(draw(5), 5 + draw(5)), flat: new Vector2(single(), single()), material: pick(materials),
		one: chance() ? Enum.Material.Wood : Enum.Material.Plastic, raw: buffer.fromstring(text()),
	}),
	v => toBuffer<Data>(v),
	d => fromBuffer<Data>(d),
);

// Types that hold themselves, or each other.
type Json = string | number | boolean | Array<Json>;
const json = (depth: number): Json => (depth > 3 || chance() ? pick<Json>([text(), float(), chance()]) : list(() => json(depth + 2)));
goesThrough<Json>("Json", () => json(0), v => toBuffer<Json>(v), d => fromBuffer<Json>(d));

interface Folder { name: string; files: Array<File>; parent?: Folder }
interface File { size: u32; folder?: Folder }
const folder = (depth: number): Folder => ({
	name: text(),
	files: depth > 2 ? [] : [{ size: draw(9), folder: maybe(() => folder(depth + 1)) }],
	parent: depth > 2 ? undefined : maybe(() => folder(depth + 1)),
});
goesThrough<Folder>("Folder", () => folder(0), v => toBuffer<Folder>(v), d => fromBuffer<Folder>(d));

type Tree = { kind: "leaf"; value: f32 } | { kind: "node" | "root"; left: Tree; right?: Tree } | { kind: "empty" };
const tree = (depth: number): Tree =>
	depth > 4 || chance() ? pick<Tree>([{ kind: "leaf", value: single() }, { kind: "empty" }]) : { kind: pick(["node", "root"] as const), left: tree(depth + 1), right: maybe(() => tree(depth + 1)) };
goesThrough<Tree>("Tree", () => tree(0), v => toBuffer<Tree>(v), d => fromBuffer<Tree>(d));

// A value that holds itself ends in an error.
const ring: Folder = { name: "ring", files: [] };
ring.parent = ring;
const [ended, why] = pcall(() => toBuffer<Folder>(ring));
assert(!ended && string.find(tostring(why), "Folder: more than 1000 inside each other", 1, true)[0] !== undefined, `${why}`);
