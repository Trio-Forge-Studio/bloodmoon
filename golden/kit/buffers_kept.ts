// The bytes that these values have may never change once `toBuffer` is released: games keep them. When this fails, the
// change is wrong, not the file. Something new gets a new line.
import { toBuffer } from "bloodmoon";
import type { AnyNumber, f32, i16, i32, i8, u16, u32, u8 } from "bloodmoon";

function hex(data: buffer) {
	return buffer.tostring(data).gsub(".", c => "%02x".format(c.byte()[0]))[0];
}
function kept(data: buffer, wanted: string) {
	assert(hex(data) === wanted, hex(data));
}

interface Save {
	coins: u16;
	level: u8;
	items: Array<string>;
}
kept(toBuffer<Save>({ coins: 500, level: 3, items: ["sword", "bow"] }), "f1514592" + "f401" + "03" + "02" + "0573776f7264" + "03626f77");

type Numbers = [u8, u16, u32, i8, i16, i32, f32, number, AnyNumber];
kept(
	toBuffer<Numbers>([1, 2, 3, -1, -2, -3, 0.5, 0.1, math.huge]),
	"0dc9e28c" + "01" + "0200" + "03000000" + "ff" + "feff" + "fdffffff" + "0000003f" + "9a9999999999b93f" + "000000000000f07f",
);

type Plain = [string, boolean, buffer, "only", 5, Vector3, Vector2, Color3, UDim, UDim2, NumberRange, CFrame];
const place = new CFrame(1, 2, 3);
kept(
	toBuffer<Plain>(["a", true, buffer.fromstring("b"), "only", 5, new Vector3(1, 2, 3), new Vector2(4, 5), new Color3(0, 0.5, 1), new UDim(1, -2), new UDim2(1, 2, 3, 4), new NumberRange(1, 2), place]),
	"6cd76f1e" + "01" + "0000803f0000004000004040" + "000080400000a040" + "000000000000003f0000803f" + "0000803ffeffffff" + "0000803f020000000000404004000000" + "0000803f00000040" + "0000803f0000004000004040" + "000000000000000000000000" + "0161" + "0162",
);

// The bits, eight to a byte, from the lowest: `a` is there, `b`, `c` is there, `c`, `d` is there. Then `e.f`, then `a` and `d`.
interface Bits {
	d?: string;
	c?: boolean;
	b: boolean;
	a?: u8;
	e: { f: u16 };
}
kept(toBuffer<Bits>({ a: 7, b: false, c: true, d: "x", e: { f: 258 } }), "4ff4aa15" + "1d" + "0201" + "07" + "0178");
kept(toBuffer<Bits>({ b: true, c: false, e: { f: 1 } }), "4ff4aa15" + "06" + "0100");

// The place of each among the others in order, from 1.
type Rarity = "rare" | "common" | 3 | "epic" | true;
kept(toBuffer<Array<Rarity>>(["common", "epic", "rare", 3, true]), "283b846b" + "05" + "01" + "02" + "03" + "04" + "05");
type Shape = { kind: "circle"; r: number } | { kind: "box"; w: f32; label?: string } | { kind: "none" | "off" };
kept(toBuffer<Shape>({ kind: "box", w: 1, label: "x" }), "5fab9e17" + "01" + "01" + "0000803f" + "0178");
kept(toBuffer<Shape>({ kind: "circle", r: 1 }), "5fab9e17" + "02" + "000000000000f03f");
kept(toBuffer<Shape>({ kind: "off" }), "5fab9e17" + "03" + "02");
type Mixed = Array<string | number | { a: u8 } | Vector3 | boolean>;
kept(toBuffer<Mixed>(["x", 1, { a: 9 }, new Vector3(1, 2, 3), true]), "d94cd076" + "05" + "040178" + "03000000000000f03f" + "0509" + "010000803f0000004000004040" + "0201");

kept(toBuffer<Map<string, u16>>(new Map([["a", 1]])), "51f700df" + "01" + "0161" + "0100");
kept(toBuffer<Record<string, u16>>({ a: 1 }), "51f700df" + "01" + "0161" + "0100");
kept(toBuffer<Set<u8>>(new Set([5])), "8a2e9a99" + "01" + "05");
kept(toBuffer<Enum.Material>(Enum.Material.Wood), "af57e494" + "0002");
kept(toBuffer<string>("x".rep(255)), "d8a88556" + "ffff000000" + "78".rep(255));
type Folder = { name: string; files: Array<Folder> };
kept(toBuffer<Folder>({ name: "a", files: [{ name: "b", files: [] }] }), "a0590672" + "01" + "00" + "0162" + "0161");
