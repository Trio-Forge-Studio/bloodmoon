// Every function of `bloodmoon/maths`, for each type it takes.
import { damp, moveTowards, roundTo } from "bloodmoon/maths";

const price = roundTo(12.345, 0.01);
assert(price === 12.35);
const angle = roundTo(-52, 15);
assert(angle === -45);

// A door that opens at a steady speed.
let height = 0;
for (const _ of $range(1, 10)) height = moveTowards(height, 8, 12 * 0.1);
assert(height === 8);

// A camera that follows a head, and a number on the screen that follows the real one.
let camera = new CFrame(0, 10, 20);
let head = new Vector3(0, 5, 0);
let coins = 0;
const goal = new CFrame(4, 10, 20);
function step(dt: number) {
	camera = damp(camera, goal, 0.1, dt);
	head = damp(head, goal.Position, 0.2, dt);
	coins = damp(coins, 100, 0.5, dt);
}
for (const _ of $range(1, 60)) step(1 / 60);
assert(camera.Position.sub(goal.Position).Magnitude < 0.01);
assert(math.abs(coins - 75) < 0.001);

const stick = moveTowards(new Vector2(0, 0), new Vector2(3, 4), 2.5);
assert(stick.sub(new Vector2(1.5, 2)).Magnitude < 0.001);
const place = moveTowards(head, goal.Position, math.huge);
assert(place === goal.Position);
const cursor = damp(stick, Vector2.zero, 0.05, math.huge);
assert(cursor === Vector2.zero);

function chase<T extends Vector3>(from: T, to: Vector3) {
	return moveTowards(from, to, 1).X;
}
assert(chase(new Vector3(0, 0, 0), new Vector3(9, 0, 0)) === 1);
