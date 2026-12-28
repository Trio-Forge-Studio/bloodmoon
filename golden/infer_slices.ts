// Functions inside literals passed for a type parameter that is only bounded: they are told
// what the call has found by then, so that the literals they return keep what they say.

interface Menu {
	readonly page: "home" | "shop";
	readonly turn: { readonly side: "left" | "right"; readonly count: number };
}

type Actions<S> = { [name: string]: (state: S, ...args: any[]) => S };

function createSlice<S, A extends Actions<S>>(initial: S, actions: A) {
	return { initial, actions };
}

function side(from: number, to: number) {
	if (from === -1) error("nowhere");
	return from < to ? "right" : "left";
}

const start: Menu = { page: "home", turn: { side: "left", count: 0 } };

const menu = createSlice(start, {
	turn: (state, to: number) => ({ ...state, turn: { side: side(1, to), count: state.turn.count + 1 } }),
	open(state, page: Menu["page"]) {
		return { ...state, page };
	},
	reset: () => ({ page: "home", turn: { side: "left", count: 0 } }),
});

function runAll<S, R extends { run: (state: S, by: number) => S; name: string }[]>(state: S, rules: R) {
	let now = state;
	for (const rule of rules) now = rule.run(now, 2);
	return now;
}

function chain<S, F extends (state: S) => (by: number) => S>(state: S, make: F) {
	return make(state)(3);
}

export function slices() {
	const turned = menu.actions.turn(start, 5);
	const opened = menu.actions.open(turned, "shop");
	const ran = runAll(start, [
		{ run: (state, by) => ({ ...state, turn: { side: side(3, by), count: by } }), name: "back" },
		{ run: (state, by) => ({ ...state, turn: { side: side(1, by), count: state.turn.count + by } }), name: "forth" },
	]);
	const chained = chain(start, state => by => ({ page: state.page, turn: { side: side(by, 1), count: by } }));
	return [turned.turn.side, turned.turn.count, opened.page, menu.actions.reset().page, ran.turn.side, ran.turn.count, chained.turn.side, chained.turn.count];
}
