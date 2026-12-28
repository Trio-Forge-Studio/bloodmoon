// Two programs of one turn, compared round by round: what the machine does in a round hits both. The same rule as the website's
// (site/src/lib/ahead.ts): the mean of the ratios within each round, and the 95 % interval of that mean.

/** Student's t for 95 %, by Cornish and Fisher's series: right to a hundredth from 7 degrees of freedom on. */
const student = df => {
	const z = 1.959964;
	return z + (z ** 3 + z) / (4 * df) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * df ** 2) + (3 * z ** 7 + 19 * z ** 5 + 17 * z ** 3 - 15 * z) / (384 * df ** 3);
};
const counted = builds => builds.filter(b => !b.disturbed);

/** The middle build that counts, of `wall`, `cpu` or `rss`. */
export function of(builds, what) {
	const all = counted(builds).map(b => b[what]).sort((a, b) => a - b);
	const half = all.length >> 1;
	return all.length % 2 ? all[half] : (all[half - 1] + all[half]) / 2;
}

/** How much more `a` takes than `b`, and between what: 0.1 is a tenth more. */
export function pair(a, b, what) {
	const theirs = new Map(counted(b).map(x => [x.round, x]));
	const logs = counted(a).filter(x => theirs.has(x.round)).map(x => Math.log(x[what] / theirs.get(x.round)[what]));
	const n = logs.length;
	const mean = logs.reduce((s, x) => s + x, 0) / n;
	const half = student(n - 1) * Math.sqrt(logs.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1) / n);
	return { mean: Math.exp(mean) - 1, low: Math.exp(mean - half) - 1, high: Math.exp(mean + half) - 1, rounds: n };
}

export const percent = x => `${x < 0 ? "−" : "+"}${Math.abs(100 * x).toFixed(1)} %`;
