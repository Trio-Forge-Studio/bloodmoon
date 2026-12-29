// Typed programs: what `yield*` runs, what `return` gives, and where a failure ends them. `node packages/library/run.mjs` runs what becomes of it.
import { Effect, TaggedError, type Body } from "bloodmoon";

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

// What a `function*` gives may be written, as it will be on the body of a service
const told = Effect.fn(function* (coins: number): Body<string, Effect<number, NoCoins>> {
	return `left ${yield* pay(coins)}`;
});
assert(ran(told(80)) === "gave left 30");
assert(ran(told(10)) === "NoCoins 40");
assert(heard() === "paid of 80");

// In a `try`: what a program returns gets out, with its value. A failure is no error: it passes a `catch` by, and runs a `finally`
const guarded = Effect.fn(function* (coins: number, how: string) {
	try {
		if (how === "throw") throw "broke";
		if (how === "value") return coins;
		if (how === "of another") return yield* pay(coins);
		const left = yield* pay(coins);
		say(`left ${left}`);
	} catch (error) {
		say("caught");
		return yield* pay(coins);
	}
	return "end";
});
const cleaned = Effect.fn(function* (coins: number, how: string) {
	try {
		try {
			if (how === "value") return coins;
			say(`left ${yield* pay(coins)}`);
		} finally {
			say("inner");
		}
	} catch (error) {
		yield* pay(coins);
	} finally {
		say("outer");
	}
	return "end";
});
/** One `break` and a failure in the same `try` */
const looped = Effect.fn(function* (coins: number) {
	for (const at of $range(1, 3)) {
		try {
			if (at === 3) break;
			coins = yield* pay(coins);
		} finally {
			say(`at ${at}`);
		}
	}
	return coins;
});
assert(ran(guarded(80, "value")) === "gave 80");
assert(ran(guarded(80, "of another")) === "gave 30");
assert(ran(guarded(10, "of another")) === "NoCoins 40");
assert(ran(guarded(80, "on")) === "gave end");
assert(ran(guarded(10, "on")) === "NoCoins 40");
assert(ran(guarded(80, "throw")) === "gave 30");
assert(ran(guarded(10, "throw")) === "NoCoins 40");
assert(heard() === "paid of 80, paid of 80, left 30, caught, paid of 80, caught");
assert(ran(cleaned(80, "value")) === "gave 80");
assert(ran(cleaned(80, "on")) === "gave end");
assert(ran(cleaned(10, "on")) === "NoCoins 40");
assert(heard() === "inner, outer, paid of 80, left 30, inner, outer, inner, outer");
assert(ran(looped(200)) === "gave 100");
assert(heard() === "paid of 200, at 1, paid of 150, at 2, at 3");
assert(ran(looped(60)) === "NoCoins 40");
assert(heard() === "paid of 60, at 1, at 2");

// In a loop over an iterator that has a `return`: the same gets out, and the iterator is closed
class Turns {
	at = 0;
	next(): IteratorResult<number, undefined> {
		this.at += 1;
		return this.at > 3 ? { done: true, value: undefined } : { done: false, value: this.at };
	}
	return(): IteratorResult<number, undefined> {
		say("closed");
		return { done: true, value: undefined };
	}
	[Symbol.iterator]() {
		return this;
	}
}
const turned = Effect.fn(function* (coins: number, how: string) {
	for (const at of new Turns()) {
		if (how === "value") return `value ${at}`;
		if (how === "of another") return `left ${yield* pay(coins)}`;
		if (how === "directly") return yield* pay(coins);
		if (how === "break") break;
		coins = yield* pay(coins);
	}
	return `end ${coins}`;
});
assert(ran(turned(80, "value")) === "gave value 1");
assert(ran(turned(80, "of another")) === "gave left 30");
assert(ran(turned(80, "directly")) === "gave 30");
assert(ran(turned(80, "break")) === "gave end 80");
assert(ran(turned(200, "on")) === "gave end 50");
assert(ran(turned(60, "on")) === "NoCoins 40");
assert(
	heard() ===
		"closed, paid of 80, closed, paid of 80, closed, closed, paid of 200, paid of 150, paid of 100, paid of 60, closed",
);

// What a variable holds shows when it runs: TypeScript goes by what it was given last, also after a function gave it something else
const changed = Effect.fn(function* (isSpoiled: boolean) {
	let held: Effect<number, NoCoins> | NoCoins = Effect.gen(function* () {
		return yield* pay(80);
	});
	const spoil = () => {
		if (isSpoiled) held = new NoCoins({ missing: 1 });
	};
	spoil();
	return yield* held;
});
const mended = Effect.fn(function* (isMended: boolean) {
	let held: Effect<number, NoCoins> | NoCoins = new NoCoins({ missing: 2 });
	const mend = () => {
		if (isMended)
			held = Effect.gen(function* () {
				return yield* pay(90);
			});
	};
	mend();
	return yield* held;
});
assert(ran(changed(false)) === "gave 30");
assert(ran(changed(true)) === "NoCoins 1");
assert(ran(mended(true)) === "gave 40");
assert(ran(mended(false)) === "NoCoins 2");
assert(heard() === "paid of 80, paid of 90");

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
