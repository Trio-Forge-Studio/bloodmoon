// The cases that two reviews of the format found: each was packed wrong, read wrong, or an error of Luau.
import { fromBuffer, is, isBufferOf, toBuffer } from "bloodmoon";
import type { AnyNumber, Between, i8, Max, u16, u8 } from "bloodmoon";
import { serializer } from "bloodmoon/serialization";

function fails(run: () => void, why: string) {
	const [ok, said] = pcall(run);
	assert(!ok && string.find(tostring(said), why, 1, true)[0] !== undefined, `${said}, and not ${why}`);
}

// Two types of a game that had the same code of 32 bits.
interface Potion {
	bonus: u8;
	health: u8;
	hours: u16;
}
interface Skin {
	count: i8;
	skinId: u16;
	wood: u8;
}
const potion = toBuffer<Potion>({ bonus: 255, health: 2, hours: 3 });
assert(!isBufferOf<Skin>(potion));
fails(() => fromBuffer<Skin>(potion), "this was packed as another type");

// A limit changes nothing for a type that holds itself: neither its code, nor where its bytes are.
interface Item {
	name: string;
	inside: Array<Item>;
}
interface OldBag {
	bag: Array<Item>;
	coins: u16;
}
interface Bag {
	bag: Max<Array<Item>, 2>;
	coins: Between<u16, 0, 100>;
}
const item: Item = { name: "box", inside: [{ name: "key", inside: [] }] };
const old = toBuffer<OldBag>({ bag: [item], coins: 7 });
assert(buffer.tostring(old) === buffer.tostring(toBuffer<Bag>({ bag: [item], coins: 7 })));
const bag = fromBuffer<Bag>(old);
assert(bag.coins === 7 && bag.bag[0].inside[0].name === "key");
fails(() => fromBuffer<Bag>(toBuffer<OldBag>({ bag: [item, item, item], coins: 7 })), "bag: more than 2");
// The same where an object has the limit, alone, in a list and where it may be missing.
interface Leaf {
	size: u8;
	on: boolean;
	next?: Leaf;
}
interface SmallLeaf {
	size: Between<u8, 0, 9>;
	on: boolean;
	next?: Leaf;
}
interface OldTree {
	first: Leaf;
	all: Array<Leaf>;
	last?: Leaf;
	pair: [Leaf, u8];
}
interface Tree {
	first: SmallLeaf;
	all: Array<SmallLeaf>;
	last?: SmallLeaf;
	pair: [SmallLeaf, u8];
}
const leaf: Leaf = { size: 3, on: true, next: { size: 200, on: false } };
const tree: Tree = { first: leaf, all: [leaf, { size: 1, on: false }], last: leaf, pair: [leaf, 5] };
const grown = toBuffer<OldTree>(tree);
assert(buffer.tostring(grown) === buffer.tostring(toBuffer<Tree>(tree)));
const read = fromBuffer<Tree>(grown);
assert(read.first.next!.size === 200 && read.first.on && !read.first.next!.on && read.all.size() === 2 && read.last!.next!.size === 200);
assert(read.pair[0].size === 3 && read.pair[1] === 5);
fails(() => fromBuffer<Tree>(toBuffer<OldTree>({ ...tree, first: { size: 10, on: true } })), "SmallLeaf.size: outside its limits");
fails(() => toBuffer<Tree>({ ...tree, last: { size: 10, on: true } }), "SmallLeaf.size: 10 is not a u8 from 0 to 9");

// A limit that no number reaches.
type FromZero = Between<number, 0, 1e999>;
assert(fromBuffer<FromZero>(toBuffer<FromZero>(1e300)) === 1e300 && is<FromZero>(0) && !is<FromZero>(math.huge));
fails(() => toBuffer<FromZero>(-1), "-1 is not a number from 0 to");
fails(() => toBuffer<FromZero>(math.huge), "inf is not a number from 0 to");

// Nothing at all is a limit too.
type Empty = Max<string, 0>;
assert(fromBuffer<Empty>(toBuffer<Empty>("")) === "");
fails(() => toBuffer<Empty>("x"), "1 bytes are more than 0");
fails(() => fromBuffer<Empty>(toBuffer<string>("x")), "longer than 0");
fails(() => toBuffer<Max<Array<u8>, 0>>([1]), "1 entries are more than 0");
fails(() => fromBuffer<Max<Set<u8>, 0>>(toBuffer<Set<u8>>(new Set([1]))), "more than 0");

// `NaN` where a key may be a number or something else.
type Keys = Set<string | AnyNumber>;
const nan = toBuffer<Keys>(new Set<string | AnyNumber>([1.5]));
buffer.writeu8(nan, buffer.len(nan) - 1, 0x7f);
fails(() => fromBuffer<Keys>(nan), "fromBuffer: [key]: not a number");
const names = serializer<Map<"a" | AnyNumber, u8>>();
const body = buffer.create(11);
assert(names.write(body, 0, new Map<"a" | AnyNumber, u8>([[1.5, 1]])) === 11);
buffer.writeu8(body, 9, 0x7f);
assert(names.read(body, 0)[1] === "[key]: not a number");

// An item that Roblox may add, in a union of only some.
type Two = Enum.Material.Wood | Enum.Material.Plastic;
const late = setmetatable({ Value: 65536 + 256, Name: "Wood" }, { __tostring: () => "Enum.Material.Late" }) as unknown as Two;
fails(() => toBuffer<Two>(late), "Enum.Material.Late needs a newer version of Bloodmoon");

// As deep as it may be, for all that count it.
interface Link {
	on: boolean;
	next?: Link;
}
const chainOf = (links: number) => {
	let link: Link = { on: false };
	for (let i = 1; i < links; i++) link = { on: false, next: link };
	return link;
};
const links = serializer<Link>();
const room = buffer.create(2000);
const deepest = chainOf(1000);
assert(links.size(deepest) === 1000 && links.write(room, 0, deepest) === 1000 && links.read(room, 0)[0] === 1000);
assert(fromBuffer<Link>(toBuffer<Link>(deepest)).next !== undefined);
const deeper = chainOf(1001);
fails(() => links.size(deeper), "Link: more than 1000 inside each other");
fails(() => links.write(room, 0, deeper), "Link: more than 1000 inside each other");
interface Holder {
	link: Link;
}
assert(fromBuffer<Holder>(toBuffer<Holder>({ link: deepest })).link.next !== undefined);
fails(() => toBuffer<Holder>({ link: deeper }), "Link: more than 1000 inside each other");

// A limit on the outermost one alone makes it no deeper.
interface LowLink {
	on: boolean;
	next?: Link;
	n?: Between<u8, 0, 9>;
}
interface HighLink {
	on: boolean;
	next?: Link;
	n?: u8;
}
interface Chain {
	n: u8;
	next?: Chain;
}
interface LowChain {
	n: Between<u8, 0, 9>;
	next?: Chain;
}
const chained = (count: number) => {
	let chain: Chain = { n: 1 };
	for (let i = 1; i < count; i++) chain = { n: 1, next: chain };
	return chain;
};
assert(fromBuffer<Chain>(toBuffer<LowChain>(chained(1000))).next !== undefined);
fails(() => toBuffer<LowChain>(chained(1001)), "more than 1000 inside each other");
fails(() => toBuffer<Chain>(chained(1001)), "more than 1000 inside each other");
assert(fromBuffer<LowLink>(toBuffer<HighLink>({ on: true, n: 3, next: deepest })).next !== undefined);

// A type that holds a list of itself with a limit, asked for from its list first.
interface Branch {
	n: u8;
	children: Max<Branch[], 3>;
}
const branches = serializer<Branch[]>();
const forest: Branch[] = [{ n: 1, children: [{ n: 2, children: [] }] }];
assert(branches.fromBuffer(branches.toBuffer(forest))[0].children[0].n === 2);
fails(() => branches.toBuffer([{ n: 1, children: [forest[0], forest[0], forest[0], forest[0]] }]), "children: 4 entries are more than 3");

// A boolean that is not there is not `false`: from an old table, and where TypeScript has one name for `1` and `"1"`.
interface Muted {
	n: u8;
	muted: boolean;
}
fails(() => toBuffer<Muted>({ n: 1 } as Muted), "muted: nil is not a boolean");
fails(() => toBuffer<{ "1": boolean }>({ 1: true }), "nil is not a boolean");
interface Marks {
	"1"?: boolean;
	2?: u8;
	three?: u8;
}
fails(() => toBuffer<Marks>({ 1: true }), "1 is the key here, and that of the type is '1'");
fails(() => toBuffer<Marks>({ "2": 7 }), "'2' is the key here, and that of the type is 2");
const marks = fromBuffer<Marks>(toBuffer<Marks>({ "1": true, 2: 7 }));
assert(marks["1"] === true && marks[2] === 7);
assert(!fromBuffer<Muted>(toBuffer<Muted>({ n: 1, muted: false })).muted);

// What is skipped is written as well, in a buffer that had something else in it.
const used = buffer.create(3);
buffer.fill(used, 0, 0x55);
assert(serializer<Array<"a">>().write(used, 0, ["a", "a"]) === 3);
assert(buffer.tostring(used) === "\x02\0\0");

// Lists inside lists that each claim all the bytes there are.
interface Pile {
	n: u8;
	piles: Array<Pile>;
}
const piles = serializer<Pile>();
const claims = buffer.create(8192);
for (let i = 0; i < 900; i++) {
	buffer.writeu8(claims, i * 6 + 1, 255);
	buffer.writeu32(claims, i * 6 + 2, 1000);
}
const before = gcinfo();
assert(piles.read(claims, 0)[0] === undefined);
assert(gcinfo() - before < 1000, "a table for entries that are not there");
type Deep = string[][][][][][][][][][][][][][][][];
const layers = buffer.create(8192);
for (let i = 0; i < 16; i++) {
	buffer.writeu8(layers, i * 5, 255);
	buffer.writeu32(layers, i * 5 + 1, 8192 - i * 5 - 5);
}
buffer.fill(layers, 80, 255, 5);
const sooner = gcinfo();
assert(serializer<Deep>().read(layers, 0)[0] === undefined);
assert(gcinfo() - sooner < 200, "a table for entries that are not there, in lists that end");
