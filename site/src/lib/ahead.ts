// Which of several programs is really ahead, by the builds of one turn of the benchmark. In each round every program builds once, in random
// order, so two of them are compared round by round: what the machine does in a round hits both. One is ahead of another when the 95 %
// interval of the mean ratio, over the rounds, does not hold 1. The same rule for every row and program, for time and for memory.

export interface Build {
	wall: number;
	rss: number;
	/** The round it was built in, from 1. Results from before the turns have none: there the builds are in the order of the rounds. */
	round?: number;
	/** Other programs used the machine meanwhile, so it does not count. */
	disturbed?: boolean;
}
export type Measure = "wall" | "rss";

/** What lies between -t and t of Student's distribution is 95 % of it: from the table, and from 5 degrees of freedom on by Cornish and Fisher's series. */
const student = (df: number) => {
	if (df < 5) return [12.706, 4.303, 3.182, 2.776][df - 1];
	const z = 1.959964;
	return z + (z ** 3 + z) / (4 * df) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * df ** 2) + (3 * z ** 7 + 19 * z ** 5 + 17 * z ** 3 - 15 * z) / (384 * df ** 3);
};

/** How much more `a` takes than `b`, 0.1 for a tenth: the mean over the rounds, and between what it is for sure. Undefined with fewer than three rounds in common. */
export interface Difference {
	mean: number;
	low: number;
	high: number;
}
export function difference(a: Build[], b: Build[], of: Measure): Difference | undefined {
	const byRound = (builds: Build[]) => new Map(builds.map((x, i) => [x.round ?? i + 1, x] as const).filter(([, x]) => !x.disturbed));
	const [ours, theirs] = [byRound(a), byRound(b)];
	const ratios = [...ours].flatMap(([round, x]) => (theirs.has(round) ? [Math.log(x[of] / theirs.get(round)![of])] : []));
	const n = ratios.length;
	if (n < 3) return undefined;
	const mean = ratios.reduce((sum, r) => sum + r, 0) / n;
	const variance = ratios.reduce((sum, r) => sum + (r - mean) ** 2, 0) / (n - 1);
	const half = student(n - 1) * Math.sqrt(variance / n);
	return { mean: Math.exp(mean) - 1, low: Math.exp(mean - half) - 1, high: Math.exp(mean + half) - 1 };
}

/** Whether `a` needs less than `b`, for sure. */
export const ahead = (a: Build[], b: Build[], of: Measure): boolean => (difference(a, b, of)?.high ?? 0) < 0;

/** The place of the one that is ahead of every other, or undefined when none is. What was not timed is undefined, and takes no part. */
export function first(all: (Build[] | undefined)[], of: Measure): number | undefined {
	const there = all.flatMap((builds, i) => (builds ? [i] : []));
	if (there.length < 2) return undefined;
	return there.find((i) => there.every((j) => j === i || ahead(all[i]!, all[j]!, of)));
}
