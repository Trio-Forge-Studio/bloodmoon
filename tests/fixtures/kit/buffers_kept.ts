// The bytes that these values have may never change once `toBuffer` is released: games keep them. When this fails, the
// change is wrong, not the file. Something new gets a new line.
// Each value is also read back from the text of its type alone: `packages/library/modules/buffer_text.help.luau` says why.
import { toBuffer } from "bloodmoon";
import type { AnyNumber, f32, i16, i32, i8, Max, u16, u32, u8 } from "bloodmoon";

/** Of `packages/library/modules/buffer_text.help.luau`: reads `data` from the text of its type, and compares it with `value`. */
declare function readsFromText(this: void, data: buffer, text: string, value: unknown): void;

function hex(data: buffer) {
	return buffer.tostring(data).gsub(".", c => "%02x".format(c.byte()[0]))[0];
}
function kept(value: unknown, data: buffer, text: string, wanted: string) {
	assert(hex(data) === wanted, hex(data));
	readsFromText(data, text, value);
}
/** For a turn of `CFrame.Angles`, whose last bits differ between machines. What is read are the kept bytes themselves. */
function keptTurn(value: CFrame, data: buffer, text: string, wanted: string) {
	const old = buffer.create(wanted.size() / 2);
	for (const i of $range(0, buffer.len(old) - 1)) buffer.writeu8(old, i, tonumber(wanted.sub(2 * i + 1, 2 * i + 2), 16)!);
	// Seven bytes in front, and six numbers.
	assert(buffer.len(data) === buffer.len(old) && hex(data).sub(1, 14) === wanted.sub(1, 14), hex(data));
	for (const i of $range(7, 27, 4)) assert(math.abs(buffer.readf32(data, i) - buffer.readf32(old, i)) < 1e-5, hex(data));
	readsFromText(old, text, value);
	readsFromText(data, text, value);
}

interface Save {
	coins: u16;
	level: u8;
	items: Array<string>;
}
const value1: Save = { coins: 500, level: 3, items: ["sword", "bow"] };
kept(value1, toBuffer<Save>(value1), "{coins:u16;items:[string];level:u8}", "0103ef2e75ab1c" + "f401" + "03" + "02" + "0573776f7264" + "03626f77");

type Numbers = [u8, u16, u32, i8, i16, i32, f32, number, AnyNumber];
const value2: Numbers = [1, 2, 3, -1, -2, -3, 0.5, 0.1, math.huge];
kept(value2, toBuffer<Numbers>(value2), "(u8;u16;u32;i8;i16;i32;f32;f64;f64)", "01d079f7903d83" + "01" + "0200" + "03000000" + "ff" + "feff" + "fdffffff" + "0000003f" + "9a9999999999b93f" + "000000000000f07f");

type Plain = [string, boolean, buffer, "only", 5, Vector3, Vector2, Color3, UDim, UDim2, NumberRange, CFrame];
const place = new CFrame(1, 2, 3);
const value3: Plain = ["a", true, buffer.fromstring("b"), "only", 5, new Vector3(1, 2, 3), new Vector2(4, 5), new Color3(0, 0.5, 1), new UDim(1, -2), new UDim2(1, 2, 3, 4), new NumberRange(1, 2), place];
kept(value3, toBuffer<Plain>(value3), "(string;boolean;buffer;'only';5;Vector3;Vector2;Color3;UDim;UDim2;NumberRange;CFrame)", "01e75878fb79ba" + "01" + "0000803f0000004000004040" + "000080400000a040" + "000000000000003f0000803f" + "0000803ffeffffff" + "0000803f020000000000404004000000" + "0000803f00000040" + "0000803f0000004000004040" + "000000000000000000000000" + "0161" + "0162");

// The bits, eight to a byte, from the lowest: `a` is there, `b`, `c` is there, `c`, `d` is there. Then `e.f`, then `a` and `d`.
interface Bits {
	d?: string;
	c?: boolean;
	b: boolean;
	a?: u8;
	e: { f: u16 };
}
const value4: Bits = { a: 7, b: false, c: true, d: "x", e: { f: 258 } };
kept(value4, toBuffer<Bits>(value4), "{a?:u8;b:boolean;c?:boolean;d?:string;e:{f:u16}}", "01a7f67af688f3" + "1d" + "0201" + "07" + "0178");
const value5: Bits = { b: true, c: false, e: { f: 1 } };
kept(value5, toBuffer<Bits>(value5), "{a?:u8;b:boolean;c?:boolean;d?:string;e:{f:u16}}", "01a7f67af688f3" + "06" + "0100");

// The place of each among the others in order, from 1.
type Rarity = "rare" | "common" | 3 | "epic" | true;
const value6: Array<Rarity> = ["common", "epic", "rare", 3, true];
kept(value6, toBuffer<Array<Rarity>>(value6), "['common'|'epic'|'rare'|3|true]", "0106adc3e85815" + "05" + "01" + "02" + "03" + "04" + "05");
type Shape = { kind: "circle"; r: number } | { kind: "box"; w: f32; label?: string } | { kind: "none" | "off" };
const value7: Shape = { kind: "box", w: 1, label: "x" };
kept(value7, toBuffer<Shape>(value7), "by 'kind'<'box'={label?:string;w:f32};'circle'={r:f64};'none'|'off'={kind:'none'|'off'}>", "017e8924301d12" + "01" + "01" + "0000803f" + "0178");
const value8: Shape = { kind: "circle", r: 1 };
kept(value8, toBuffer<Shape>(value8), "by 'kind'<'box'={label?:string;w:f32};'circle'={r:f64};'none'|'off'={kind:'none'|'off'}>", "017e8924301d12" + "02" + "000000000000f03f");
const value9: Shape = { kind: "off" };
kept(value9, toBuffer<Shape>(value9), "by 'kind'<'box'={label?:string;w:f32};'circle'={r:f64};'none'|'off'={kind:'none'|'off'}>", "017e8924301d12" + "03" + "02");
type Mixed = Array<string | number | { a: u8 } | Vector3 | boolean>;
const value10: Mixed = ["x", 1, { a: 9 }, new Vector3(1, 2, 3), true];
kept(value10, toBuffer<Mixed>(value10), "[either<Vector3;boolean;f64;string;{a:u8}>]", "018bcb4877ad8a" + "05" + "040178" + "03000000000000f03f" + "0509" + "010000803f0000004000004040" + "0201");

const value11: Map<string, u16> = new Map([["a", 1]]);
kept(value11, toBuffer<Map<string, u16>>(value11), "map<string;u16>", "016eaa40931a1d" + "01" + "0161" + "0100");
const value12: Record<string, u16> = { a: 1 };
kept(value12, toBuffer<Record<string, u16>>(value12), "map<string;u16>", "016eaa40931a1d" + "01" + "0161" + "0100");
const value13: Set<u8> = new Set([5]);
kept(value13, toBuffer<Set<u8>>(value13), "set<u8>", "019f7a3fc8174d" + "01" + "05");
const value14: Enum.Material = Enum.Material.Wood;
kept(value14, toBuffer<Enum.Material>(value14), "Enum.Material", "01b6127e3ba972" + "0002");
const value15: string = "x".rep(255);
kept(value15, toBuffer<string>(value15), "string", "01138caffad8e0" + "ffff000000" + "78".rep(255));
type Folder = { name: string; files: Array<Folder> };
const value16: Folder = { name: "a", files: [{ name: "b", files: [] }] };
kept(value16, toBuffer<Folder>(value16), "#0={files:#1=[@0];name:string}", "016ad7b79afada" + "01" + "00" + "0162" + "0161");

// A rotation, and half a turn: the axis, as long as the angle.
const value17: CFrame = new CFrame(1, 2, 3).mul(CFrame.Angles(1, 2, 3));
keptTurn(value17, toBuffer<CFrame>(value17), "CFrame", "01cab6cb980858" + "0000803f0000004000004040" + "560ef8bf1279073f27c9a4bf");
const value18: CFrame = new CFrame(4, 5, 6).mul(CFrame.Angles(0, math.pi, 0));
keptTurn(value18, toBuffer<CFrame>(value18), "CFrame", "01cab6cb980858" + "000080400000a0400000c040" + "00000080da0f49c000000080");
// Entries with nothing to write take a byte each, so do those that are only bits.
const value19: Array<"sword"> = ["sword", "sword"];
kept(value19, toBuffer<Array<"sword">>(value19), "['sword']", "0178ee1f86d06a" + "02" + "00" + "00");
const value20: Map<"only", true> = new Map([["only", true]]);
kept(value20, toBuffer<Map<"only", true>>(value20), "map<'only';true>", "015510f27e5e47" + "01" + "00");
const value21: Array<boolean> = [true, false];
kept(value21, toBuffer<Array<boolean>>(value21), "[boolean]", "01c66f45d5a9b6" + "02" + "01" + "00");
// What may be missing inside a list, and more than eight bits.
const value22: Array<[name: string, note?: u8, muted?: boolean]> = [["a"], ["b", 7, false], ["c", undefined, true]];
kept(value22, toBuffer<Array<[name: string, note?: u8, muted?: boolean]>>(value22), "[(string;u8?;boolean?)]", "01dff1101f1de5" + "03" + "000161" + "03016207" + "060163");
const value23: [boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean] = [true, false, true, false, false, false, false, false, true];
kept(value23, toBuffer<[boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean]>(value23), "(boolean;boolean;boolean;boolean;boolean;boolean;boolean;boolean;boolean)", "012dbcf3628fbf" + "0501");
const value24: Map<string, { a: u8; b?: string }> = new Map([["k", { a: 1, b: "x" }]]);
kept(value24, toBuffer<Map<string, { a: u8; b?: string }>>(value24), "map<string;{a:u8;b?:string}>", "011f48e39a80b0" + "01" + "016b" + "01010178");
const value25: Set<string | number> = new Set<string | number>(["x"]);
kept(value25, toBuffer<Set<string | number>>(value25), "set<either<f64;string>>", "014e00e8926d0b" + "01" + "020178");
// Names and values with the signs of the text itself in them.
type Odd = { "odd key": "a;b"; x: u8 } | { "odd key": "it's"; y: string };
const value26: Array<Odd> = [{ "odd key": "it's", y: "z" }, { "odd key": "a;b", x: 9 }];
kept(value26, toBuffer<Array<Odd>>(value26), "[by 'odd key'<'a;b'={x:u8};'it\\'s'={y:string}>]", "013c45340b1284" + "02" + "02017a" + "0109");
type Signs = "a|b" | "c;d" | "it's" | "back\\slash" | "}" | "é";
const value27: Array<Signs> = ["a|b", "back\\slash", "c;d", "it's", "}", "é"];
kept(value27, toBuffer<Array<Signs>>(value27), "['a|b'|'back\\\\slash'|'c;d'|'it\\'s'|'}'|'é']", "01639beff955a4" + "06" + "010203040506");
type Steps = 10 | -1 | 0.5 | 1e21 | -2.25;
const value28: Array<Steps> = [-1, -2.25, 0.5, 10, 1e21];
kept(value28, toBuffer<Array<Steps>>(value28), "[-1|-2.25|0.5|10|1e+21]", "01147beed58fab" + "05" + "0102030405");
interface Names {
	"odd;key"?: u8;
	"}": u8;
	end: u8;
	"1a": string;
}
const value29: Names = { "odd;key": 1, "}": 2, end: 3, "1a": "x" };
kept(value29, toBuffer<Names>(value29), "{'1a':string;end:u8;'odd;key'?:u8;'}':u8}", "01fdbce1f0a48f" + "01" + "03" + "02" + "0178" + "01");
const value30: { 1: u8; two: u8 } = { 1: 5, two: 6 };
kept(value30, toBuffer<{ 1: u8; two: u8 }>(value30), "{1:u8;two:u8}", "0140070e2c6ba8" + "05" + "06");
const value31: Enum.ReservedHighlightId = Enum.ReservedHighlightId.Active;
kept(value31, toBuffer<Enum.ReservedHighlightId>(value31), "Enum.ReservedHighlightId:4", "01193e24364be6" + "00000200");
// Types that hold each other, and themselves.
interface Dir {
	name: string;
	files: Array<Entry>;
}
interface Entry {
	size: u8;
	within?: Dir;
}
const value32: Dir = { name: "a", files: [{ size: 1, within: { name: "b", files: [] } }, { size: 2 }] };
kept(value32, toBuffer<Dir>(value32), "#0={files:#1=[#2={size:u8;within?:@0}];name:string}", "01542784f9f4b0" + "02" + "0101000162" + "0002" + "0161");
type Chain = [u8, Chain?];
const value33: Chain = [1, [2]];
kept(value33, toBuffer<Chain>(value33), "#0=(u8;@0?)", "01dbdd87a41176" + "0101" + "0002");
type Tree = { kind: "leaf"; value: f32 } | { kind: "node"; left: Tree; right?: Tree };
const value34: Tree = { kind: "node", left: { kind: "leaf", value: 1 }, right: { kind: "leaf", value: 2 } };
kept(value34, toBuffer<Tree>(value34), "#0=by 'kind'<'leaf'={value:f32};'node'={left:@0;right?:@0}>", "01c1ccb59ff92d" + "0201" + "010000803f" + "0100000040");
// One that leads to itself has bits of its own, and a limit changes nothing about that.
interface Inner {
	n: string;
	next?: Inner;
}
interface Outer {
	n: Max<string, 5>;
	next?: Inner;
}
const value35: { a: Outer; z: u8 } = { a: { n: "x", next: { n: "y" } }, z: 9 };
kept(value35, toBuffer<{ a: Outer; z: u8 }>(value35), "{a:#0={n:string;next?:@0};z:u8}", "01fa19d519505d" + "09" + "010178" + "000179");
const value36: { a: Inner; z: u8 } = { a: { n: "x", next: { n: "y" } }, z: 9 };
kept(value36, toBuffer<{ a: Inner; z: u8 }>(value36), "{a:#0={n:string;next?:@0};z:u8}", "01fa19d519505d" + "09" + "010178" + "000179");
const many: Array<u8> = [];
for (let i = 0; i < 300; i++) many.push(i % 256);
kept(many, toBuffer<Array<u8>>(many), "[u8]", "01cd679a3767ef" + "ff2c010000" + many.map(x => "%02x".format(x)).join(""));
// A field that can only be `undefined` takes no bit.
const value37: { a: undefined; b?: undefined; c: boolean } = { a: undefined, c: true };
kept(value37, toBuffer<{ a: undefined; b?: undefined; c: boolean }>(value37), "{a?:undefined;b?:undefined;c:boolean}", "012a576316096a" + "01");
// The objects of a union in the order of their first tag. Where one has several, its field says which it is.
type Grouped = { kind: "box"; n: u8 } | { kind: "a" | "b"; n: u8 };
const value38: Array<Grouped> = [{ kind: "b", n: 5 }, { kind: "box", n: 6 }];
kept(value38, toBuffer<Array<Grouped>>(value38), "[by 'kind'<'a'|'b'={kind:'a'|'b';n:u8};'box'={n:u8}>]", "01af5c6afb6891" + "02" + "010205" + "0206");
// Of two fields that could be the tag, it is the first by name.
type Twice = { z: "1"; a: "y" } | { z: "2"; a: "x" };
const value39: Array<Twice> = [{ z: "1", a: "y" }, { z: "2", a: "x" }];
kept(value39, toBuffer<Array<Twice>>(value39), "[by 'a'<'x'={z:'2'};'y'={z:'1'}>]", "016f8629c504f9" + "02" + "02" + "01");
