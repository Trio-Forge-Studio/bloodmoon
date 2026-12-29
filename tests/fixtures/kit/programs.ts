// Typed programs: what `yield*` runs, what `return` gives, and where a failure ends them. `node packages/library/run.mjs` runs what becomes of it.
import { Effect, TaggedError } from "bloodmoon";

class NoCoins extends TaggedError("NoCoins")<{ missing: number }> {}
class Closed extends TaggedError("Closed") {}

const said = new Array<string>();
const say = (text: string) => {
	said.push(text);
	return said.size();
};
/** What was said since the last time. */
const heard = () => {
	const all = said.join(", ");
	said.clear();
	return all;
};

const PRICE = 50;

// Only run by other programs: a plain function
const pay = Effect.fn(function* (coins: number) {
	if (coins < PRICE) return yield* new NoCoins({ missing: PRICE - coins });
	say(`paid of ${coins}`);
	return coins - PRICE;
});

// In the middle of expressions: what stands before is worked out before
const mixed = Effect.fn(function* (coins: number) {
	let left = coins;
	const total = left + (yield* pay(left)) + (left -= PRICE) + (yield* pay(left));
	const none = left > 1000 ? yield* pay(left) : -1;
	const some = left > 1000 && (yield* pay(left)) > 0;
	return `${total} ${none} ${some}`;
});

// Taken as a value, and run directly as well
const twice = Effect.fn(function* (text: string) {
	say(text);
	return say(text);
});
const makers = [twice];
Effect.run(
	Effect.gen(function* () {
		const later = makers[0]("later");
		say("first");
		const count = yield* twice("now");
		const again = (yield* later) + (yield* later);
		say(`${count} ${again}`);
	}),
);
assert(heard() === "first, now, now, later, later, later, later, 3 12");

// Only a value, and each run has its own parameters
const count = { from: Effect.fn(function* (at: number, step = 2) {
	at += step;
	say(`at ${at}`);
}) };
const counting = count.from(1);
Effect.run(counting);
Effect.run(counting);
assert(heard() === "at 3, at 3");

// Any number of values
const all = { of: Effect.fn(function* (...words: string[]) {
	say(words.join("+"));
}) };
Effect.run(all.of("a", "b", "c"));
assert(heard() === "a+b+c");

// A failure ends the program, and the ones that run it, where it happens
const steps = Effect.fn(function* (coins: number, isOpen: boolean) {
	for (const at of $range(1, 5)) {
		say(`step ${at}`);
		if (!isOpen && at === 2) yield* new Closed();
		coins = yield* pay(coins);
	}
	return "never";
});
const outer = Effect.fn(function* (coins: number, isOpen: boolean) {
	const last = yield* steps(coins, isOpen);
	say(last);
});
/** Nothing answers a failure yet, so this runs a program as the Luau of other programs does. */
const ran = (program: unknown) => {
	const [failure, value] = (program as { readonly run: () => LuaTuple<[failure?: { _tag: string; missing?: number }, value?: unknown]> }).run();
	return failure ? `${failure._tag} ${failure.missing}` : `gave ${value}`;
};
assert(ran(outer(120, true)) === "NoCoins 30");
assert(heard() === "step 1, paid of 120, step 2, paid of 70, step 3");
assert(ran(outer(120, false)) === "Closed nil");
assert(heard() === "step 1, paid of 120, step 2");
assert(ran(outer(300, true)) === "gave nil");
assert(heard() === "step 1, paid of 300, step 2, paid of 250, step 3, paid of 200, step 4, paid of 150, step 5, paid of 100, never");
assert(
	ran(
		Effect.gen(function* () {
			say(yield* mixed(120));
		}),
	) === "gave nil",
);
assert(heard() === "paid of 120, paid of 70, 280 -1 false");
assert(ran(mixed(60)) === "NoCoins 40");
assert(heard() === "paid of 60");

// A program in a program, and one that gives nothing
Effect.run(
	Effect.gen(function* () {
		const inner = yield* Effect.gen(function* () {
			return yield* Effect.gen(function* () {
				say("in");
				return 7;
			});
		});
		const nothing = yield* Effect.gen(function* () {});
		if (nothing === undefined) say(`${inner}`);
	}),
);
assert(heard() === "in, 7");
