// The three functions that are there so far.
import { stream } from "bloodmoon/maths/random";
import type { Stream } from "bloodmoon/maths/random";

const deck = stream(1234, "deck");
const cards = [1, 2, 3, 4, 5];
deck.shuffle(cards);
assert(cards.size() === 5);

function roll(dice: Stream, count: number) {
	let sum = 0;
	for (let i = 0; i < count; i++) sum += dice.integer(1, 6);
	return sum;
}
const sum = roll(deck, 3);
assert(sum >= 3 && sum <= 18);
