// What since.mjs says of builds of two programs made in turns.

export const median = values => {
	const s = [...values].sort((a, b) => a - b);
	return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

/**
 * The mean of the faster half of `values`. Whatever else runs only ever adds to a build, so the slower half says more of
 * the machine than of the program. Of the ways tried on builds of one program this moved least, before the median and the least.
 */
export function typical(values) {
	const half = [...values].sort((a, b) => a - b).slice(0, Math.ceil(values.length / 2));
	return half.reduce((a, b) => a + b) / half.length;
}

/** Numbers from 0 to 1 that come the same in each run, so that the same builds always give the same answer. */
let seed = 1;
function random() {
	seed = (seed * 48271) % 2147483647;
	return seed / 2147483647;
}

/**
 * How much more the builds of `a` take than those of `b`, and the range that says how sure this is: 97 of 100 draws from the same
 * builds lie in it. `parts` holds an `[a, b]` for each series. Each is compared within itself, as the machine may be faster in one
 * than in another, and counts by its number of builds.
 */
export function more(...parts) {
	const weight = parts.reduce((n, [a]) => n + a.length, 0);
	const ratio = pick => parts.reduce((sum, [a, b]) => sum + (typical(pick(a)) / typical(pick(b)) - 1) * a.length, 0) / weight;
	const draw = values => values.map(() => values[Math.floor(random() * values.length)]);
	const drawn = Array.from({ length: 2000 }, () => ratio(draw)).sort((x, y) => x - y);
	return { value: ratio(values => values), low: drawn[30], high: drawn[1969] };
}

export const percent = x => `${x >= 0 ? "+" : "−"}${Math.abs(100 * x).toFixed(1)} %`;
export const range = m => `${percent(m.value)} (${percent(m.low)} to ${percent(m.high)})`;
