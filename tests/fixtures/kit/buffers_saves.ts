// A save whose type changes: the old ones are still read, and what cannot be read is an error, never an empty save.
import { fromBuffer, isBufferOf, toBuffer } from "bloodmoon";
import type { Between, Max, u16 } from "bloodmoon";

interface SaveV1 {
	coins: u16;
}
interface SaveV2 {
	coins: u16;
	gems: u16;
}
interface Save {
	coins: u16;
	gems: u16;
	pets: Max<Array<string>, 3>;
}
function load(data: unknown): Save {
	if (data === undefined) return { coins: 0, gems: 0, pets: [] };
	if (isBufferOf<SaveV1>(data)) return { ...fromBuffer<SaveV1>(data), gems: 0, pets: [] };
	if (isBufferOf<SaveV2>(data)) return { ...fromBuffer<SaveV2>(data), pets: [] };
	return fromBuffer<Save>(data);
}
const fresh = load(undefined);
assert(fresh.coins === 0 && fresh.pets.isEmpty());
const first = load(toBuffer<SaveV1>({ coins: 500 }));
assert(first.coins === 500 && first.gems === 0 && first.pets.isEmpty());
const second = load(toBuffer<SaveV2>({ coins: 500, gems: 7 }));
assert(second.coins === 500 && second.gems === 7 && second.pets.isEmpty());
const packed = toBuffer<Save>({ coins: 500, gems: 7, pets: ["cat"] });
const now = load(packed);
assert(now.coins === 500 && now.gems === 7 && now.pets.join(", ") === "cat");

// It looks at the type alone.
assert(isBufferOf<Save>(packed) && !isBufferOf<SaveV2>(packed));
assert(!isBufferOf<Save>("a string") && !isBufferOf<Save>(undefined) && !isBufferOf<Save>(buffer.create(3)));

// What was packed as another type is still a buffer.
function bytesOfOthers(data: buffer | undefined) {
	if (isBufferOf<SaveV1>(data)) return 0;
	return data ? buffer.len(data) : 0;
}
assert(bytesOfOthers(packed) === buffer.len(packed) && bytesOfOthers(toBuffer<SaveV1>({ coins: 1 })) === 0 && bytesOfOthers(undefined) === 0);

// Each error, at the line of the call.
let line = 0;
function refuses(run: () => void, why: string) {
	const [ok, said] = pcall(run);
	const whole = `:${line + 1}: fromBuffer: ${why}`;
	assert(!ok && tostring(said).sub(-whole.size()) === whole, `${said}, and not ${whole}`);
}
refuses(() => {
	line = debug.info(1, "l")[0];
	fromBuffer<Save>(undefined);
}, "there is no data");
refuses(() => {
	line = debug.info(1, "l")[0];
	fromBuffer<Save>("a string");
}, "this is a string, not a buffer");
refuses(() => {
	line = debug.info(1, "l")[0];
	fromBuffer<Save>(buffer.fromstring("\x01"));
}, "too short");
// What a later version of Bloodmoon may pack.
refuses(() => {
	const later = buffer.fromstring(buffer.tostring(packed));
	buffer.writeu8(later, 0, 7);
	assert(!isBufferOf<Save>(later));
	line = debug.info(1, "l")[0];
	fromBuffer<Save>(later);
}, "format 7, which this version of Bloodmoon does not know");
// A server that was not updated yet, with the save of one that was.
refuses(() => {
	line = debug.info(1, "l")[0];
	fromBuffer<SaveV2>(packed);
}, "this was packed as another type (0xFFBDB260B12F, not 0xE5D3E516CC87)");

function changed(change: (data: buffer) => void, size = buffer.len(packed)) {
	const data = buffer.create(size);
	buffer.copy(data, 0, packed, 0, math.min(size, buffer.len(packed)));
	change(data);
	assert(isBufferOf<Save>(data));
	return data;
}
refuses(() => {
	const cut = changed(() => {}, buffer.len(packed) - 1);
	line = debug.info(1, "l")[0];
	fromBuffer<Save>(cut);
}, "too short");
refuses(() => {
	const longer = changed(() => {}, buffer.len(packed) + 1);
	line = debug.info(1, "l")[0];
	fromBuffer<Save>(longer);
}, "there are more bytes than the type has");
refuses(() => {
	const lie = changed(data => buffer.writeu8(data, 11, 4), 21);
	line = debug.info(1, "l")[0];
	fromBuffer<Save>(lie);
}, "pets: more than 3");

// A limit is not in the type that stands in front, so what was packed before it is looked at, and refused.
refuses(() => {
	const rich = toBuffer<SaveV1>({ coins: 500 });
	assert(isBufferOf<{ coins: Between<u16, 0, 100> }>(rich));
	line = debug.info(1, "l")[0];
	fromBuffer<{ coins: Between<u16, 0, 100> }>(rich);
}, "coins: outside its limits");
