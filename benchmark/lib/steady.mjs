// Whether the machine kept its speed: one fixed program, timed at the beginning of a series, in the middle
// and at the end. Compilers are timed in turns, so a change of speed meets them alike within a scenario;
// but one scenario cannot be compared with another when the machine changed between them, and one series
// with another hardly ever: the same program has taken 6.2 s on a shared server one evening and 2.6 s
// the next morning.
import fs from "node:fs";
import path from "node:path";
import { measure } from "./measure.mjs";
import { disturbed, during } from "./quiet.mjs";

// Single runs of a second vary by a fifth, so a median of five moves by a tenth by itself.
const RUNS = 11;
/** A series in which the speed changed by more than this is to be taken again. */
export const TENTH = 0.1;

const median = l => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)];

/** By how much the slowest point is over the fastest, of wall or CPU time: 0.1 is a tenth. */
export function drift(points, what) {
	const all = points.map(p => p[what]);
	return Math.max(...all) / Math.min(...all) - 1;
}

/**
 * Times the program `exe` (a Bloodmoon) on full builds of the project `dir`. `at(moment)` adds a point to
 * `points`: the medians of its runs.
 */
export async function steady({ exe, dir, slot, log }) {
	const points = [];
	const build = async () => {
		for (const p of ["out", "include", "node_modules/.cache"]) fs.rmSync(path.join(dir, p), { recursive: true, force: true });
		const m = await measure(exe, ["-p", dir], { cwd: dir });
		if (m.code !== 0) throw new Error(`the fixed program ${exe} ended with ${m.code}:\n${m.stdout}${m.stderr}`);
		return m;
	};
	const at = moment =>
		slot("measure", `the fixed program, ${moment}`, async () => {
			if (points.length === 0) await build();
			const runs = [];
			let again = 0;
			while (runs.length < RUNS) {
				const run = await build();
				if (disturbed(run) && again < RUNS) again++;
				else runs.push(run);
			}
			points.push({ moment, at: new Date().toISOString(), wall: median(runs.map(r => r.wall)), cpu: median(runs.map(r => r.cpu)), walls: runs.map(r => r.wall), others: during(runs), again });
			log(`  the fixed program, ${moment}: ${points.at(-1).wall.toFixed(2)} s, ${points.at(-1).cpu.toFixed(2)} s of CPU`);
		});
	return { points, at };
}
