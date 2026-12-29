// What `toBuffer` and `fromBuffer` become. Each type has its functions once, at the top.
import { fromBuffer, toBuffer } from "bloodmoon";
import type { Between, f32, i32, Max, u16, u8 } from "bloodmoon";

interface Save {
	coins: u16;
	level: u8;
	items: Array<string>;
}
const save: Save = { coins: 500, level: 3, items: ["sword", "bow"] };
const packed = toBuffer<Save>(save);
assert(buffer.len(packed) === 7 + 3 + 1 + 6 + 4);
const again = fromBuffer<Save>(packed);
assert(again.coins === 500 && again.level === 3 && again.items.join(", ") === "sword, bow");

// The same type packed twice.
assert(buffer.tostring(toBuffer<typeof save>(save)) === buffer.tostring(packed));

type Enemies = Array<{ id: u16; position: Vector3; health: Between<u8, 0, 100> }>;
const enemies: Enemies = [
	{ id: 1, position: new Vector3(1, 2.5, -3), health: 100 },
	{ id: 65535, position: new Vector3(0, 0, 0), health: 0 },
];
const packedEnemies = toBuffer<Enemies>(enemies);
assert(buffer.len(packedEnemies) === 7 + 1 + 2 * 15);
const readEnemies1 = fromBuffer<Enemies>(packedEnemies);
assert(readEnemies1.size() === 2 && readEnemies1[0].position === new Vector3(1, 2.5, -3) && readEnemies1[1].id === 65535);

type Shape = { kind: "circle"; r: number } | { kind: "box"; w: f32; h: f32; label?: string };
const shapes: Array<Shape> = [
	{ kind: "circle", r: 0.1 },
	{ kind: "box", w: 1, h: 2, label: "door" },
	{ kind: "box", w: 1, h: 2 },
];
for (const shape of shapes) {
	const back = fromBuffer<Shape>(toBuffer<Shape>(shape));
	assert(back.kind === shape.kind);
	if (back.kind === "circle") assert(back.r === 0.1);
	else assert(shape.kind === "box" && back.label === shape.label && back.h === 2);
}

interface Profile {
	name: Max<string, 20>;
	muted: boolean;
	title?: string;
	seen?: boolean;
	pet?: { kind: "cat" | "dog" | "fox"; age?: u8; hungry: boolean };
	home: { at: Vector2; tint: Color3; offset: UDim2 };
	range: [low: i32, high: i32];
}
const profile: Profile = {
	name: "Ada",
	muted: true,
	seen: false,
	pet: { kind: "fox", hungry: true },
	home: { at: new Vector2(1, 2), tint: Color3.fromRGB(255, 0, 128), offset: new UDim2(0.5, -10, 1, 20) },
	range: [-5, 5],
};
const profile2 = fromBuffer<Profile>(toBuffer<Profile>(profile));
assert(profile2.name === "Ada" && profile2.muted && profile2.seen === false && profile2.title === undefined);
assert(profile2.pet && profile2.pet.kind === "fox" && profile2.pet.age === undefined && profile2.pet.hungry);
assert(profile2.home.tint === profile.home.tint && profile2.home.offset === profile.home.offset && profile2.range[0] === -5);

type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";
interface Bag {
	counts: Map<string, u16>;
	best: Record<string, Rarity>;
	seen: Set<number>;
	picture?: buffer;
}
const bag: Bag = {
	counts: new Map([
		["apple", 3],
		["pear", 0],
	]),
	best: { apple: "epic" },
	seen: new Set([1, 2.5]),
	picture: buffer.fromstring("abc"),
};
const bag2 = fromBuffer<Bag>(toBuffer<Bag>(bag));
assert(bag2.counts.get("apple") === 3 && bag2.counts.get("pear") === 0 && bag2.counts.size() === 2);
assert(bag2.best.apple === "epic" && bag2.seen.has(2.5) && !bag2.seen.has(3) && buffer.tostring(bag2.picture!) === "abc");

interface Part {
	cframe: CFrame;
	material: Enum.Material;
	tag: string | number;
	parts: Array<Part>;
}
const part: Part = {
	cframe: new CFrame(1, 2, 3),
	material: Enum.Material.Wood,
	tag: "root",
	parts: [{ cframe: CFrame.Angles(0, 1, 0), material: Enum.Material.Plastic, tag: 7, parts: [] }],
};
const part2 = fromBuffer<Part>(toBuffer<Part>(part));
assert(part2.cframe === part.cframe && part2.material === Enum.Material.Wood && part2.tag === "root");
assert(part2.parts.size() === 1 && part2.parts[0].tag === 7 && part2.parts[0].parts.isEmpty());

// What does not fit is an error that names the field.
const [fits, why] = pcall(() => toBuffer<Save>({ coins: 70000, level: 1, items: [] }));
assert(!fits && string.find(tostring(why), "coins: 70000 does not fit in u16", 1, true)[0] !== undefined);
// Roblox may add an item that has no room in two bytes. It must not come back as another one.
const late = (Value: number) => setmetatable({ Value }, { __tostring: () => "Enum.Material.Late" }) as unknown as Enum.Material;
type Floors = Array<{ material: Enum.Material }>;
assert(buffer.len(toBuffer<Floors>([{ material: Enum.Material.Wood }, { material: late(65535) }])) === 7 + 1 + 2 * 2);
const [packs, because] = pcall(() => toBuffer<Floors>([{ material: Enum.Material.Wood }, { material: late(65536) }]));
assert(!packs && string.find(tostring(because), "[1].material: Enum.Material.Late needs a newer version of Bloodmoon, as its number is above 65535", 1, true)[0] !== undefined);
