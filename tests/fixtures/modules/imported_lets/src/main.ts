// What another file exports with `let` is read where it stands each time, so that a later change shows.
import held from "./once";
import { add, count, limit } from "./state";
import { init, name, onHit, player, shown as left, Weapon } from "./state";
import step, { double } from "./only";
import * as state from "./state";

const seen = () => count;
print(count, seen(), left, limit, held);
add();
print(count, seen(), left, state.count);

// In an expression whose parts change it.
print(count, add(), count, count + add() + count);
print([count, add(), count].join(","), `${count} ${add()} ${count}`);
const kept = count;
add();
print(kept, count, { count }.count, { count: count! }.count, (count as number) + 1, typeIs(count, "number"));
// It would never end with a value that stays, but for `turns`.
let turns = 0;
while (count < 10 && turns < 50) {
	add();
	turns++;
}
print(count, turns);
for (let i = 0; i < count - 8; i++) {
	if (i < 3) add();
	print(i, count);
}
switch (add()) {
	case count:
		print("the same");
		break;
	default:
		print("another");
}
switch (count) {
	case add():
		print("no");
		break;
	case limit:
		print("limit");
		break;
	default:
		print("neither");
}

// Set by a function of the other file.
print(name, player?.name, player === undefined, onHit(1), new Weapon().kind);
init("Ada");
print(name, player?.name, player!.score, onHit(2), new Weapon().kind);
if (player !== undefined) {
	player.score += count;
	player.score++;
	const { score, name: who } = player;
	print(score, who, player.score);
}
print(name ?? "nobody", name !== undefined && name.size() > 2 ? "long" : "short", [name, count].size());
const list = [1, 2, 3].map(n => n * count + (add() > 0 ? count : 0));
print(list.join(","));
function byDefault(from = count, { by = count } = {}) {
	return [from, by].join(",");
}
print(byDefault());
add();
print(byDefault(), byDefault(1, { by: 2 }));

// The default of a module.
print(step);
double();
print(step, step + 1);

// An import below what reads it comes first, also with what does not change.
print(ready, LATE);
start();
print(ready);
import { LATE, ready, start } from "./late";

export const last = count;
