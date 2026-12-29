// Curves: every kind, and everything that can be asked of one.
import type { Curve } from "bloodmoon/maths/spline";
import { bezier } from "bloodmoon/maths/spline/bezier";
import { catmullRom } from "bloodmoon/maths/spline/catmull-rom";
import { rounded } from "bloodmoon/maths/spline/rounded";

// A cart on a track, 30 studs a second.
const track = catmullRom([new Vector3(0, 5, 0), new Vector3(40, 8, 5), new Vector3(78, 14, 20), new Vector3(110, 10, 48)]);
let cart = new CFrame();
let travelled = 0;
while (travelled < track.length) {
	travelled += 30 / 60;
	const before = cart;
	cart = track.cframeAt(travelled);
	assert(travelled === 0.5 || cart.Position.sub(before.Position).Magnitude < 0.501);
}
assert(cart.Position.sub(new Vector3(110, 10, 48)).Magnitude < 0.001);

// A closed race track, with cars that lean into the bends.
const corners = [new Vector3(0, 0, 0), new Vector3(80, 0, -10), new Vector3(160, 0, 80), new Vector3(20, 0, 150)];
const circuit = catmullRom(corners, { closed: true });
const bank = circuit.bank({ speed: 100, most: math.rad(30), over: 20 });
const car = circuit.cframeAt(1000, bank.at(1000));
assert(car.UpVector.Y < 1 && car.UpVector.Y >= math.cos(math.rad(30)) - 0.001);
const lap = circuit.nearestAround(car.Position, 1000) / circuit.length;
assert(math.abs(lap - (1000 / circuit.length) % 1) < 0.001);

// A loop, in which a level frame would turn over at once.
const loop = bezier([new Vector3(0, 0, 0), new Vector3(60, 0, 0), new Vector3(60, 60, 1), new Vector3(0, 60, 1)]);
assert(loop.carriedCFrameAt(loop.length).UpVector.Y < -0.99);
const leaning = loop.carriedCFrameAt(0, math.rad(90));
assert(leaning.UpVector.sub(new Vector3(0, 0, -1)).Magnitude < 0.05);

// A rope whose points move every frame.
const rope = catmullRom([new Vector3(0, 10, 0), new Vector3(10, 5, 0), new Vector3(20, 10, 0)]);
for (const frame of $range(1, 10)) {
	const knots = [0, 1, 2, 3, 4].map(i => new Vector3(5 * i, 10 - i * (4 - i), math.sin(frame / 5 + i)));
	rope.move(knots);
}
const gap = rope.length / 9;
const beads = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => rope.positionAt(i * gap));
assert(beads[5].sub(beads[4]).Magnitude <= gap + 0.001);

// A road with round corners, and who is nearest to it.
function reach(road: Curve | undefined, from: Vector3) {
	const studs = road?.nearest(from) ?? 0;
	return $tuple(studs, road!.directionAt(studs));
}
const road = rounded([new Vector3(0, 0, 0), new Vector3(100, 0, 0), new Vector3(100, 0, 100)], { radius: 20 });
const [studs, ahead] = reach(road, new Vector3(40, 3, -8));
assert(math.abs(studs - 40) < 0.001 && ahead.sub(new Vector3(1, 0, 0)).Magnitude < 0.001);
