// Random numbers that come again with their seed, for the scripts that edit programs at random:
// `rebuild.mjs`, `edits.mjs`, `cores.mjs` and `broken.mjs`, and for `dealt.mjs`.

/** `below(n)` is the next number below `n`, `pick(list)` one of a list, and `restart(seed)` begins anew. */
export function random(seed) {
	let state = seed;
	const below = n => {
		state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
		return Math.floor((state / 2 ** 32) * n);
	};
	return { below, pick: list => list[below(list.length)], restart: from => void (state = from) };
}
