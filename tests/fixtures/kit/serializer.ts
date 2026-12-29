import { Between, f32, fromBuffer, Max, toBuffer, u16, u8 } from "bloodmoon";
import { Serializer, serializer } from "bloodmoon/serialization";

interface Shoot {
	weapon: "bow" | "sword";
	charge: u16;
	aim: f32;
}
interface Save {
	coins: u16;
	pets: Max<Array<{ name: string; level: u8 }>, 3>;
}
interface Folder {
	name: string;
	inside: Array<Folder>;
}

const shoot = serializer<Shoot>();
const saves = serializer<Save>();
const folders = serializer<Folder>();

const arrow: Shoot = { weapon: "bow", charge: 900, aim: 0.5 };
const save: Save = { coins: 7, pets: [{ name: "Rex", level: 3 }] };
const folder: Folder = { name: "a", inside: [{ name: "b", inside: [] }] };

// With the type in front: the same bytes as `toBuffer`, and either reads what the other one packed.
assert(buffer.tostring(shoot.toBuffer(arrow)) === buffer.tostring(toBuffer<Shoot>(arrow)));
assert(buffer.tostring(saves.toBuffer(save)) === buffer.tostring(toBuffer<Save>(save)));
assert(fromBuffer<Save>(saves.toBuffer(save)).pets[0].name === "Rex");
assert(saves.fromBuffer(toBuffer<Save>(save)).coins === 7);
assert(folders.fromBuffer(folders.toBuffer(folder)).inside[0].name === "b");

// Several values in one buffer, with nothing in front.
const size = shoot.size(arrow) + saves.size(save) + folders.size(folder);
const out = buffer.create(size);
let at = shoot.write(out, 0, arrow);
assert(at === shoot.size(arrow));
at = saves.write(out, at, save);
at = folders.write(out, at, folder);
assert(at === size);

const [first, one] = shoot.read(out, 0);
assert(first !== undefined, "shoot");
assert(one.weapon === "bow" && one.charge === 900 && one.aim === 0.5);
const [second, two] = saves.read(out, first);
assert(second !== undefined, "save");
assert(two.coins === 7 && two.pets[0].level === 3);
const [last, three] = folders.read(out, second);
assert(last === size && three.inside[0].name === "b");

// Whatever the bytes are, `read` gives a value or says why there is none.
const [none, why] = shoot.read(buffer.create(3), 0);
assert(none === undefined && why === "too short");
assert(folders.read(out, size)[0] === undefined);
const whole = saves.read(out, first);
assert(whole[0] === second);

// The value is looked at also where its size is always the same.
let made = 0;
function make(): Shoot {
	made += 1;
	return arrow;
}
assert(shoot.size(make()) === 7 && made === 1);

// The error of a value that does not fit names the line that writes it. Luau may put a function as small as the writer of
// `Coins` into its caller, also when it stands in a table, and an error in there would name another line.
interface Coins {
	n: u16;
}
const purse = serializer<Coins>();
export const shared = serializer<Coins>();
const tooMany: Coins = { n: 70000 };
function namesLine(line: number, run: () => void, why: string) {
	const [isFine, message] = pcall(run);
	const whole = `:${line}: ${why}`;
	assert(!isFine && tostring(message).sub(-whole.size()) === whole, `${message}, and not ${whole}`);
}
namesLine(debug.info(1, "l")[0] + 2, () => {
	for (const i of $range(0, 3)) {
		purse.write(out, i, tooMany);
	}
}, "n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	purse.write(out, 0, tooMany);
}, "n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	return purse.write(out, 0, tooMany);
}, "n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 2, () => {
	for (const i of $range(0, 3)) {
		shared.write(out, i, tooMany);
	}
}, "n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	purse.toBuffer(tooMany);
}, "n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	shared.toBuffer(tooMany);
}, "n: 70000 does not fit in u16");
// Two types that hold each other, and one that holds itself.
interface A {
	n: u16;
	b?: B;
}
interface B {
	a?: A;
}
interface Chain {
	n: u16;
	next?: Chain;
}
const both = serializer<B>();
const chains = serializer<Chain>();
const inBoth: B = { a: { n: 1, b: { a: { n: 70000 } } } };
const inChain: Chain = { n: 1, next: { n: 70000 } };
const round: B = {};
round.a = { n: 1, b: round };
const roundChain: Chain = { n: 1 };
roundChain.next = roundChain;
namesLine(debug.info(1, "l")[0] + 1, () => {
	both.write(out, 0, inBoth);
}, "A.n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	both.toBuffer(inBoth);
}, "A.n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	both.size(round);
}, "B: more than 1000 inside each other");
namesLine(debug.info(1, "l")[0] + 1, () => {
	chains.write(out, 0, inChain);
}, "Chain.n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	chains.toBuffer(inChain);
}, "Chain.n: 70000 does not fit in u16");
namesLine(debug.info(1, "l")[0] + 1, () => {
	chains.size(roundChain);
}, "Chain: more than 1000 inside each other");

// `out` needs all the room that `size` says. One byte less is an error, with a fixed size and with a list.
assert(shoot.write(buffer.create(11), 4, arrow) === 11);
assert(!pcall(() => shoot.write(buffer.create(10), 4, arrow))[0]);
const needed = saves.size(save);
assert(saves.write(buffer.create(needed), 0, save) === needed);
assert(!pcall(() => saves.write(buffer.create(needed - 1), 0, save))[0]);

// A list or a function can have one too.
assert(shared.code === purse.code && shared.size({ n: 5 }) === 2);
const all = { limited: serializer<Between<u8, 1, 6>>(), saves };
const five = all.limited.toBuffer(5);
assert(all.limited.fromBuffer(five) === 5 && all.limited.size(5) === 1);
assert(all.limited.code !== all.saves.code);

function copy<T>(by: Serializer<T>, value: T): T {
	const held = buffer.create(by.size(value) + 1);
	const stop = by.write(held, 1, value);
	const [after, again] = by.read(held, 1);
	assert(after === stop && stop === buffer.len(held));
	return by.fromBuffer(by.toBuffer(again as T));
}
// A `number` takes what a `u8` gives, and the bytes are still those of the one that was made.
const small = serializer<{ n: u8 }>();
const wide: Serializer<{ n: number }> = small;
assert(wide.size({ n: 5 }) === 1 && copy(wide, { n: 5 }).n === 5);
assert(!pcall(() => wide.toBuffer({ n: 300 }))[0]);
assert(copy(shared, { n: 5 }).n === 5 && copy(shoot, arrow).charge === 900);
assert(copy(all.saves, save).pets[0].name === "Rex");
assert(copy(folders, folder).inside[0].inside.size() === 0);
