// The differences from stock roblox-ts that a compiler documents as deliberate, recognized in a file it wrote. A file that differs only in
// these ways is right; any other difference is not.
//
// Bloodmoon has none. A compiler from a file (`addCompilers` in lib/compilers.mjs) brings its own, as `divergences: { NAME: rewrite }`: each
// `rewrite` turns a text into a form where that one difference disappears. Both texts go through it, and what is left is compared, ignoring only
// whitespace. Each has to be narrow: when unsure, a file is "different".

const HEADER = /^-- Compiled with roblox-ts v\S+\r?\n/;

const squeeze = text => text.replace(HEADER, "").replace(/\s+/g, "");

/** The kinds of `divergences` that account for every difference between `got` and `want`, or `undefined` when they do not. */
export function explain(got, want, divergences) {
	// A difference in whitespace alone is no documented kind.
	if (squeeze(got) === squeeze(want)) return undefined;
	// Every subset, smallest first, so that a file is put down to the fewest kinds.
	const subsets = [[]];
	for (const kind of Object.keys(divergences)) for (const s of [...subsets]) subsets.push([...s, kind]);
	subsets.sort((a, b) => a.length - b.length);
	for (const subset of subsets.slice(1)) {
		const apply = text => subset.reduce((t, k) => divergences[k](t), text);
		if (squeeze(apply(got)) === squeeze(apply(want))) return subset;
	}
	return undefined;
}
