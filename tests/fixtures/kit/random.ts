// Every call of `bloodmoon/maths/random`, as people write them. `node packages/library/run.mjs` runs what becomes of it.
import { pity, restore, stream } from "bloodmoon/maths/random";
import type { Stream, StreamState } from "bloodmoon/maths/random";

const worldSeed = 1234;
const loot = stream(worldSeed, "loot");
const trees = stream(worldSeed, "trees", 3, -7);
const anything = stream();

// Numbers
const die = loot.integer(1, 6);
const part = loot.number();
const scale = loot.number(0.8, 1.2);
const height = trees.normal(12, 2);
if (loot.chance(0.25)) print("one time in four");
assert(die >= 1 && die <= 6 && part < 1 && scale >= 0.8 && scale <= 1.2 && height > 0);
assert(anything.integer(5, 5) === 5);

// Lists
const names = ["Ada", "Ben", "Cleo", "Dan"];
const winner = loot.pick(names);
const always: string = loot.pick(["red", "blue"]);
const three = loot.sample(names, 3);
loot.shuffle(names);
const pieces = loot.bag(["I", "O", "T", "S", "Z"]);
const piece = pieces.draw();
assert(winner !== undefined && always !== piece && three.size() === 3 && names.size() === 4);

// Weights
interface Enemy {
	name: string;
	weight: number;
}
const enemies: Array<Enemy> = [
	{ name: "bat", weight: 3 },
	{ name: "bear", weight: 1 },
];
const enemy = loot.weighted(enemies, e => e.weight);
const prize = loot.weighted({ common: 70, rare: 25, legendary: 5 });
const share: "a" | "b c" = loot.weighted({ a: 0.5, "b c": 1.25 });
let luck = 2;
const rare = 25;
const better = loot.weighted({ common: 70, rare, never: 0, legendary: 5 * luck++ });
assert(luck === 3 && better !== "never" && enemy !== undefined);
// It makes no difference to the draw whether a weight is written as a number.
const one = stream(7);
const other = stream(7);
for (const _ of $range(1, 100)) {
	assert(one.weighted({ common: 70, rare: 25, legendary: 5 }) === other.weighted({ common: 70, rare, legendary: 5 }));
}
function reward(from: Stream | undefined) {
	const found = from?.weighted({ coin: 3, gem: 1 });
	return `${found} ${prize} ${share}`;
}
reward(loot);
loot.weighted({ only: 1 });
loot.weighted({ even: luck, odd: 1 });

// Bad luck protection
const legendary = pity({ chance: 0.01, sureOn: 100 });
let misses = 99;
const won = legendary.roll(loot, misses);
misses = won ? 0 : misses + 1;
assert(won && math.abs(legendary.odds - 0.0158) < 0.0001);

// Places
const place = trees.inDisk(50);
const away = loot.onSphere();
const shot = loot.inCone(new Vector3(0, 0, -1), math.rad(3));
assert(place.Magnitude <= 50 && math.abs(away.Magnitude - 1) < 0.001 && shot.Z < -0.99);
const hills = trees.noise({ size: 80, octaves: 4 });
const ground = 20 * hills.at(10, 20);
assert(math.abs(ground) < 22 && trees.noise().at(1, 2, 3) < 1.1);

// Keeping
const data: { loot?: StreamState } = {};
data.loot = loot.save();
const again = restore(data.loot);
assert(again.integer(1, 1e6) === loot.integer(1, 1e6));
