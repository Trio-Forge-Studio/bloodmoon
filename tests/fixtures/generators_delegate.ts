declare function get(): Generator<number, string, unknown>;

export function* inner() {
	yield 1;
	return "inner";
}
export function* outer() {
	yield* inner();
	const got = yield* inner();
	yield got;
	let last = "";
	last = yield* inner();
	last += yield* inner();
	print(1, yield* inner(), last);
	if ((yield* inner()) === "inner") yield "yes";
	(yield* inner());
	for (let i = 0; i < 1; i++) {
		const again = yield* inner();
		yield again;
	}
	return yield* get();
}
export function* chosen(first: boolean) {
	yield* first ? inner() : get();
	const x = first && (yield* inner());
	yield x;
}
export function* tried(): Generator<number, number> {
	try {
		yield 1;
		yield* inner() as Generator<number, string>;
	} catch (e) {
		yield 2;
	} finally {
		yield 3;
	}
	return 4;
}
const held = inner();
export function* fromVariable() {
	yield* held;
	const gen = get();
	return yield* gen;
}
export function* nested() {
	const make = function* () {
		yield "deep";
	};
	const arrow = () => 1;
	yield arrow();
	yield* make();
}
export const typed: () => Generator<"a" | "b", void, undefined> = function* () {
	yield "a";
	yield "b";
};

export function drained() {
	const out = new Array<defined>();
	const keep = (value: unknown) => {
		if (value === undefined) return;
		const some = value as defined;
		out.push(some);
	};
	const go = (gen: Generator<unknown, unknown, never>) => {
		let step = gen.next();
		while (!step.done) {
			keep(step.value);
			step = gen.next();
		}
		keep("end");
		keep(step.value);
	};
	go(outer());
	go(chosen(true));
	go(chosen(false));
	go(fromVariable());
	go(nested());
	go(typed());
	return out;
}
export function drainedTry() {
	const out = new Array<number>();
	for (const v of tried()) out.push(v);
	return out;
}
